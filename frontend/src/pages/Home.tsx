import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css";
import HomepageItem from "../components/HomepageItem";
import PurchaseItem from "../components/PurchaseItem";
import StoreHover from "../components/StoreHover";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";

/* Item shape coming from backend */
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
  const { notifications } = useNotification();

  /* Recommended items shown at top */
  const [recommendedItems, setRecommendedItems] = useState<Item[]>([]);

  /* Latest 3 purchases shown in left bottom column */
  const [latestPurchases, setLatestPurchases] = useState<Item[]>([]);

  /* Controls the hover modal for recommended listings */
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  /* Fetch recommended items from backend */
  useEffect(() => {
    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then((data) => {
        setRecommendedItems(data.slice(0, 2)); // show first 2 items
      })
      .catch((err) =>
        console.error("Error fetching recommended items:", err)
      );
  }, []);

  /* Fetch user’s last 3 purchases */
  useEffect(() => {
    if (user) {
      fetch("http://localhost:5000/MyPurchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.uid }),
      })
        .then((res) => res.json())
        .then((data: Item[]) => {
          setLatestPurchases(data.slice(0, 3)); // limit to 3
        })
        .catch((err) =>
          console.error("Error fetching purchases:", err)
        );
    }
  }, [user]);

  /* Formats item for cart system */
  const formatItem = (item: any) => ({
    id: item.id,
    name: item.name || item.title,
    price: item.price,
    description: item.description,
    owner_id: item.owner_id,
    imageUrl: item.image_path
      ? `http://localhost:5000/uploads/${item.image_path
          .split("/")
          .pop()}`
      : item.imageUrl,
  });

  /* Add-to-cart from hover box */
  const handleAddToCart = async () => {
    if (!selectedItem) return;
    const formatted = formatItem(selectedItem);
    const success = await addToCart(formatted);

    if (success) {
      alert(`Added "${formatted.name}" to cart.`);
    }
  };

  /* Buy-now from hover box */
  const handleBuyNow = async () => {
    if (!selectedItem) return;
    const formatted = formatItem(selectedItem);
    const success = await addToCart(formatted);

    if (success) {
      navigate("/cart");
    }
  };

  const latestNotification = notifications.length > 0 ? notifications[0] : null;

  return (
    <div className="home-page">
      <Header title="Home" />

      <main className="home-body">
        {/* =======================
            TOP: Recommended Listings
            ======================= */}
        <div className="home-recommended-section">
          <p className="recommended-label">Recommended Listings For You:</p>

          {/* Row layout for recommended items */}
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
                      ? `http://localhost:5000/uploads/${item.image_path
                          .split("/")
                          .pop()}`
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
                        ? `http://localhost:5000/uploads/${item.image_path
                            .split("/")
                            .pop()}`
                        : "https://placehold.co/180x180?text=No+Image",
                    })
                  }
                />
              ))
            ) : (
              <p className="no-recommendations-text">
                No items available for recommendation yet.
              </p>
            )}
          </div>
        </div>

        {/* =======================
            BOTTOM SECTION (Purchases + Notifs)
            ======================= */}
        <div className="home-other-section">
          {/* ---- Left column: Latest purchases ---- */}
          <div className="home-latest-purchases">
            <p className="latest-purchases-label">
              Your Latest purchases:
            </p>

            <div className="latest-purchases-scroll">
              {latestPurchases.length > 0 ? (
                latestPurchases.map((item) => (
                  <PurchaseItem
                    key={item.id}
                    id={item.id}
                    imageUrl={
                      item.image_path
                        ? `http://localhost:5000/uploads/${item.image_path
                            .split("/")
                            .pop()}`
                        : "https://placehold.co/180x180?text=No+Image"
                    }
                    title={item.name}
                    price={item.price}
                    description={item.description}
                    owner_id={item.owner_id}
                    onClick={() => navigate("/MyPurchases")} // clicking card → purchases page
                  />
                ))
              ) : (
                <p className="no-purchases-text">
                  No recent purchases.
                </p>
              )}
            </div>
          </div>

          {/* ---- Right column: Notifications ---- */}
          <div className="home-notifications">
            <p className="notifications-label">Notifications:</p>

            {/* Main system welcome box */}
            <div className="notifications-top-half">
              <div
                className="notifications-pink-box"
                onClick={() => navigate("/notifications")}
                style={{ cursor: "pointer" }}
              >
                <p className="notifications-first-line">
                  From: {latestNotification ? latestNotification.sender : "System"}
                </p>
                <p className="notifications-second-line">
                  {latestNotification
                    ? latestNotification.message
                    : `Welcome back, ${user?.username || "Guest"}!`}
                </p>
              </div>
            </div>

            {/* Two action boxes */}
            <div className="notifications-bottom-half">
              <div
                className="notifications-bottom-left"
                onClick={() => navigate("/requestitem")}
                style={{ cursor: "pointer" }}
              >
                <p className="notif-bottom-text">Request an item</p>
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

      {/* Hover modal used for recommended listings */}
      <StoreHover
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      >
        {selectedItem && (
          <div className="hover-box-content">
            <img
              src={
                selectedItem.imageUrl ||
                "https://placehold.co/180x180?text=No+Image"
              }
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

              {/* Description scroll box */}
              <div className="hover-description-box">
                {selectedItem.description}
              </div>

              {/* Buttons inside hover modal */}
              <div className="hover-box-bottom-buttons">
                <button
                  className="hover-add-btn"
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </button>

                <button
                  className="hover-buy-btn"
                  onClick={handleBuyNow}
                >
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
