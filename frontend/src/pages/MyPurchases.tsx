import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MyPurchases.css";
import { useAuth } from "../context/AuthContext";
import PurchasesHover from "../components/PurchasesHover";

interface PurchasedItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image_path: string;
  status?: string; /* status exists in DB but intentionally unused because purchases are always "sold" */
}

const API_BASE_URL = "http://localhost:5000";

const MyPurchases: React.FC = () => {
  const { user } = useAuth();                        /* current logged-in user */

  const [purchases, setPurchases] = useState<PurchasedItem[]>([]);
  const [loading, setLoading] = useState(true);      /* fetch loading state */
  const [error, setError] = useState<string | null>(null);

  /* Hover preview popup for selected item */
  const [selectedItem, setSelectedItem] = useState<PurchasedItem | null>(null);

  /* Fetch all items purchased by this user */
  useEffect(() => {
    if (!user) return;

    const fetchMyPurchases = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/MyPurchases`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user_id: user.uid }),
        });

        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

        const data: PurchasedItem[] = await res.json();
        setPurchases(data);
      } catch (err) {
        console.error("Failed to fetch purchases:", err);
        setError("Could not load your purchases. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyPurchases();
  }, [user]);

  /* Loading screen */
  if (loading) {
    return (
      <div className="purchases-page">
        <Header title="My Purchases" />
        <main className="purchases-content">
          <p>Loading your purchases...</p>
        </main>
        <Footer />
      </div>
    );
  }

  /* Error screen */
  if (error) {
    return (
      <div className="purchases-page">
        <Header title="My Purchases" />
        <main className="purchases-content">
          <p className="error-message">Error: {error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="purchases-page">
      <Header title="My Purchases" />

      <main className="purchases-content">
        <h2>Items I've Purchased ({purchases.length})</h2>

        {/* When user has no purchases yet */}
        {purchases.length === 0 ? (
          <p>You haven't purchased any items yet.</p>
        ) : (
          <div className="purchases-list">
            {purchases.map((item) => (
              <div
                key={item.id}
                className="purchase-item-card"
                onClick={() => setSelectedItem(item)} /* open hover popup */
                style={{ cursor: "pointer" }}
              >
                <img
                  src={
                    item.image_path
                      ? `${API_BASE_URL}/uploads/${item.image_path
                          .split("/")
                          .pop()}`
                      : "/placeholder.png"
                  }
                  alt={item.name}
                  className="purchase-item-image"
                />

                <div className="purchase-item-details">
                  <h3>{item.name}</h3>

                  <p className="purchase-item-price">
                    Purchased for: ${item.price.toFixed(2)}
                  </p>

                  <p className="purchase-item-desc">
                    {item.description || "No description provided."}
                  </p>

                  {/* Item status intentionally hidden */}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Hover popup — structure matches MyListings exactly */}
      <PurchasesHover
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        item={
          selectedItem
            ? {
                ...selectedItem,
                imageUrl: selectedItem.image_path
                  ? `${API_BASE_URL}/uploads/${selectedItem.image_path
                      .split("/")
                      .pop()}`
                  : "/placeholder.png",
              }
            : null
        }
      />

      <Footer />
    </div>
  );
};

export default MyPurchases;
