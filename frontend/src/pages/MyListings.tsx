import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MyListings.css";
import ListingsHover from "../components/ListingsHover"; // ← ADDED

interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  status: string;
  image_path: string;
}

const API_BASE_URL = "http://localhost:5000";

const MyListings: React.FC = () => {
  const [listings, setListings] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Replace with logged-in user's ID once you connect auth
  const CURRENT_USER_ID = 100;

  // Hover popup state
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  useEffect(() => {
    const fetchMyListings = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/MyListings`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ user_id: CURRENT_USER_ID }),
        });

        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

        const data: Item[] = await res.json();
        setListings(data);
      } catch (err) {
        console.error("Failed to fetch listings:", err);
        setError("Could not load your item listings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyListings();
  }, []);

  if (loading) {
    return (
      <div className="sales-page">
        <Header title="My Listings" />
        <main className="sales-content">
          <p>Loading your listings...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="sales-page">
        <Header title="My Listings" />
        <main className="sales-content">
          <p className="error-message">Error: {error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="sales-page">
      <Header title="My Listings" />

      <main className="sales-content">
        <h2>My Listings ({listings.length})</h2>

        {listings.length === 0 ? (
          <p>You haven't posted any items for sale yet.</p>
        ) : (
          <div className="sales-list">
            {listings.map((item) => (
              <div
                key={item.id}
                className="sale-item-card"
                onClick={() => setSelectedItem(item)}  // ← OPEN HOVER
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
                  className="sale-item-image"
                />

                <div className="sale-item-details">
                  <h3>{item.name}</h3>

                  <p className="sale-item-price">
                    ${item.price.toFixed(2)}
                  </p>

                  <p className="sale-item-desc">
                    {item.description || "No description provided."}
                  </p>

                  <p className={`sale-item-status status-${item.status}`}>
                    Status: <strong>{item.status.toUpperCase()}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* HOVER POPUP */}
      <ListingsHover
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
        sellerUsername=""   // ← BLANK AS YOU REQUESTED
        onRemove={() => {}} // ← DOES NOTHING
      />

      <Footer />
    </div>
  );
};

export default MyListings;
