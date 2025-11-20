import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MyPurchases.css";

interface PurchasedItem {
  id: number;
  name: string;
  description: string;
  price: number;
  status: string;
  image_path: string;
  buyer_id: number;
}

const API_BASE_URL = "http://localhost:5000";
const CURRENT_USER_ID = 1;

const MyPurchases: React.FC = () => {
  const [purchases, setPurchases] = useState<PurchasedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMyPurchases = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/MyPurchases`, {
          method: "POST", // Use POST to send user_id in the body
          headers: {
            "Content-Type": "application/json",
          },
          // Send the current user's ID to fetch their purchases
          body: JSON.stringify({ user_id: CURRENT_USER_ID }), 
        });

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data: PurchasedItem[] = await res.json();
        setPurchases(data);
      } catch (err) {
        console.error("Failed to fetch purchases:", err);
        setError("Could not load your purchases data. Please ensure the backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyPurchases();
  }, []); // Empty dependency array means this runs once on mount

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

        {purchases.length === 0 ? (
          <p>You haven't purchased any items yet.</p>
        ) : (
          <div className="purchases-list">
            {purchases.map((item) => (
              <div key={item.id} className="purchase-item-card">
                <img
                  src={`https://placehold.co/100x100/343a40/FFFFFF?text=ID+${item.id}`}
                  alt={item.name}
                  className="purchase-item-image"
                />
                <div className="purchase-item-details">
                  <h3>{item.name}</h3>
                  <p className="purchase-item-price">Purchased for: ${item.price.toFixed(2)}</p>
                  <p className="purchase-item-desc">{item.description || "No description provided."}</p>
                  <p className="purchase-item-status">
                    Status: <strong className="status-sold">SOLD</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MyPurchases;