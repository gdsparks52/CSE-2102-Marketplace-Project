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

const MyListings: React.FC = () => { // <-- COMPONENT NAME CHANGE
  const [listings, setListings] = useState<Item[]>([]); // <-- STATE NAME CHANGE
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get the logged-in user from sessionStorage
const storedUser = sessionStorage.getItem("user");
const currentUser = storedUser ? JSON.parse(storedUser) : null;
const CURRENT_USER_ID = currentUser?.id;


useEffect(() => {
  const fetchMyListings = async () => {
    if (!CURRENT_USER_ID) {
      setError("No user logged in.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/MyListings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
}, [CURRENT_USER_ID]);


  // --- RENDERING LOGIC ---

  if (loading) {
    return (
      <div className="sales-page">
        <Header title="My Listings" /> {/* <-- TITLE CHANGE */}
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
        <Header title="My Listings" /> {/* <-- TITLE CHANGE */}
        <main className="sales-content">
          <p className="error-message">Error: {error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="sales-page">
      <Header title="My Listings" /> {/* <-- TITLE CHANGE */}

      <main className="sales-content">
        <h2>My Postings ({listings.length})</h2> {/* <-- TEXT CHANGE */}

        {listings.length === 0 ? (
          <p>You haven't posted any items for sale yet.</p>
        ) : (
          <div className="sales-list">
            {listings.map((item) => ( // <-- STATE MAPPING
              <div key={item.id} className="sale-item-card">
                <img
                  // The image path must be constructed to point to your Flask server's uploads endpoint
                  src={item.image_path ? `${API_BASE_URL}/uploads/${item.image_path.split('/').pop()}` : "/placeholder.png"}
                  alt={item.name}
                  className="sale-item-image"
                />
                <div className="sale-item-details">
                  <h3>{item.name}</h3>
                  <p className="sale-item-price">${item.price.toFixed(2)}</p>
                  <p className="sale-item-desc">{item.description || "No description provided."}</p>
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

export default MyListings; // <-- EXPORT NAME CHANGE