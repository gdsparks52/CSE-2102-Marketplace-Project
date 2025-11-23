import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css";
import HomepageItem from "../components/HomepageItem";
import StoreHover from "../components/StoreHover";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

interface Item {
  id: number;
  name: string;
  price: number;
  description: string;
  owner_id: number;
  image_path?: string;
  status?: string;
}

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  // --- RECOMMENDED ITEMS FROM DB ---
  const [recommendedItems, setRecommendedItems] = useState<Item[]>([]);
  const [lastPurchase, setLastPurchase] = useState<Item | null>(null);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then((data) => {
        setRecommendedItems(data.slice(0, 2)); // show only first 2 items
      })
      .catch((err) => console.error("Error fetching recommended items:", err));
  }, []);

  // --- STORE HOVER LOGIC (FROM Store.tsx) ---
  useEffect(() => {
    if (user) {
      fetch("http://localhost:5000/MyPurchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.uid }),
      })
      .then((res) => res.json())
      .then((data: Item[]) => {
        if (data.length > 0) {
          // Sort by ID descending to get the newest
          const sorted = data.sort((a, b) => b.id - a.id);
          setLastPurchase(sorted[0]);
        }
      })
      .catch((err) => console.error("Error fetching purchases:", err));
    }
  }, [user]);

  const formatItem = (item: any) => ({
    id: item.id,
    name: item.name || item.title,
    price: item.price,
    description: item.description,
    owner_id: item.owner_id,
    imageUrl: item.image_path
        ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
        : item.imageUrl,
  });

  const handleAddToCart = async () => {
    if (!selectedItem) return;

    const formatted = formatItem(selectedItem);
    const success = await addToCart(formatted);
    if (success) {
    alert(`Added "${formatted.name}" to cart.`);
    }
  };

  const handleBuyNow = async () => {
    if (!selectedItem) return;

    const formatted = formatItem(selectedItem);
    const success = await addToCart(formatted);

    if (success) {
      navigate('/cart');
    }
  };

  return (
    <div className="home-page">
      <Header title="Home" />

      <main className="home-body">
        {/* TOP SECTION */}
        <div className="home-recommended-section">
          <p className="recommended-label">Recommended Listings For You:</p>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            {recommendedItems.length > 0 ? (
              recommendedItems.map((item) => (
                <HomepageItem
                  key={item.id}
                  id={item.id}
                  imageUrl={
                    item.image_path
                      ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
                      : "https://placehold.co/180x180?text=No+Image"
                  }
                  title={item.name}
                  price={item.price}
                  description={item.description}
                  owner_id={item.owner_id}
                  onClick={() =>
                    setSelectedItem({
                      ...item,
                      title: item.name,
                      imageUrl: item.image_path
                        ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
                        : "https://placehold.co/180x180?text=No+Image",
                    })
                  }
                />
              ))
            ) : (
              <p>No items available for recommendation yet.</p>
            )}
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="home-other-section">
          
          {/* --- UPDATED: DYNAMIC LAST PURCHASE SECTION --- */}
          <div className="home-last-purchase">
            <p className="last-purchase-label">Your Last Purchase:</p>

            {lastPurchase ? (
              <div 
                className="last-purchase-split" 
                onClick={() => setSelectedItem({
                    ...lastPurchase,
                    title: lastPurchase.name,
                    imageUrl: lastPurchase.image_path ? `http://localhost:5000/uploads/${lastPurchase.image_path.split("/").pop()}` : undefined
                })}
                style={{ cursor: "pointer" }}
              >
                <div className="last-purchase-image-box">
                  <img 
                    src={lastPurchase.image_path ? `http://localhost:5000/uploads/${lastPurchase.image_path.split("/").pop()}` : "https://placehold.co/100x100?text=Item"} 
                    alt={lastPurchase.name}
                    style={{width: "100%", height: "100%", objectFit: "cover"}}
                  />
                </div>

                <div className="last-purchase-details-box">
                  <p className="last-purchase-details-text">
                    <strong>{lastPurchase.name}</strong><br/>
                    ${lastPurchase.price.toFixed(2)}<br/>
                    <span style={{fontSize: "0.8em", color: "green"}}>
                        STATUS: {lastPurchase.status?.toUpperCase()}
                    </span>
                  </p>
                </div>
              </div>
            ) : (
                <div style={{padding: "20px"}}>No recent purchases.</div>
            )}
          </div>

          {/* NOTIFICATIONS */}
          <div className="home-notifications">
            <p className="notifications-label">Notifications:</p>

            <div className="notifications-top-half">
              <div
                className="notifications-pink-box"
                onClick={() => navigate("/notifications")}
                style={{ cursor: "pointer" }}
              >
                <p className="notifications-first-line">From: System</p>

                <p className="notifications-second-line">
                  Welcome back, {user?.username || "Guest"}!
                </p>
              </div>
            </div>

            <div className="notifications-bottom-half">
              <div
                className="notifications-bottom-left"
                onClick={() => navigate("/requestitem")}
                style={{ cursor: "pointer" }}
              >
                <p className="notif-bottom-text">
                  Request an item
                </p>
              </div>

              <div
                className="notifications-bottom-right"
                onClick={() => navigate("/postitem")}
                style={{ cursor: "pointer" }}
              >
                <p className="notif-bottom-text">Post an item</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* STORE HOVER POPUP */}
      <StoreHover isOpen={!!selectedItem} onClose={() => setSelectedItem(null)}>
        {selectedItem && (
          <div className="hover-box-content">
            <img
              src={selectedItem.imageUrl || "https://placehold.co/180x180?text=No+Image"}
              alt={selectedItem.title}
              className="hover-box-image"
            />

            <div className="hover-box-text">
              <p className="hover-line">
                <b>Item:</b>{" "}
                <span className="hover-value-blue">
                  {selectedItem.title}
                </span>
              </p>

              <p className="hover-line">
                <b>Seller ID:</b> {selectedItem.owner_id}
              </p>

              <p className="hover-line">
                <b>Price:</b>{" "}
                <span className="hover-value-bold">
                  ${selectedItem.price.toFixed(2)}
                </span>
              </p>

              <p className="hover-line">
                <b>Description:</b>
              </p>

              <div className="hover-description-box">
                {selectedItem.description}
              </div>

              <div className="hover-box-bottom-buttons">
                <button className="hover-add-btn" onClick={handleAddToCart}>
                  Add to Cart
                </button>

                <button className="hover-buy-btn" onClick={handleBuyNow}>
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        )}
      </StoreHover>

      <Footer />
    </div>
  );
};

export default Home;
