import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MyListings.css";

// Define the structure for an item based on your DB schema
interface Item {
  id: number;
  name: string;
  description: string;
  price: number;
  status: string; // 'available', 'sold', etc.
  image_path: string;
}

// Placeholder for the base URL of your Flask server
const API_BASE_URL = "http://localhost:5000";

const MyListings: React.FC = () => {
  const [listings, setListings] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Replace with logged-in user's ID once you connect auth
  const CURRENT_USER_ID = 100;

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

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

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

  // --- LOADING SCREEN ---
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

  // --- ERROR SCREEN ---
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

  // --- MAIN RENDER ---
  return (
    <div className="sales-page">
      <Header title="My Listings" />

      <main className="sales-content">
        <h2>My Postings ({listings.length})</h2>

        {listings.length === 0 ? (
          <p>You haven't posted any items for sale yet.</p>
        ) : (
          <div className="sales-list">
            {listings.map((item) => (
              <div key={item.id} className="sale-item-card">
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

      <Footer />
    </div>
  );
};

export default MyListings;