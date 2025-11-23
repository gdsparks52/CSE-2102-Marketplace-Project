import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css";
import HomepageItem from "../components/HomepageItem";
import StoreHover from "../components/StoreHover";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

interface Item {
  id: number;
  name: string;
  price: number;
  description: string;
  owner_id: number;
  image_path?: string;
}

const Home: React.FC = () => {
  const navigate = useNavigate();

  // --- RECOMMENDED ITEMS FROM DB ---
  const [recommendedItems, setRecommendedItems] = useState<Item[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then((data) => {
        setRecommendedItems(data.slice(0, 2)); // show only first 2 items
      })
      .catch((err) => console.error("Error fetching recommended items:", err));
  }, []);

  // --- STORE HOVER LOGIC (FROM Store.tsx) ---
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  const { addToCart, buyItems } = useCart();

  const formatItem = (item: any) => ({
    id: item.id,
    name: item.name || item.title,
    price: item.price,
    description: item.description,
    owner_id: item.owner_id,
    imageUrl:
      item.image_path
        ? `http://localhost:5000/uploads/${item.image_path.split("/").pop()}`
        : item.imageUrl,
  });

  const handleAddToCart = () => {
    if (!selectedItem) return;

    const formatted = formatItem(selectedItem);
    addToCart(formatted);
    alert(`Added "${formatted.name}" to cart.`);
  };

  const handleBuyNow = async () => {
    if (!selectedItem) return;

    const formatted = formatItem(selectedItem);
    addToCart(formatted);

    const success = await buyItems();

    if (success) {
      alert(`Bought "${formatted.name}" successfully.`);
    } else {
      alert("Purchase failed.");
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
          <div className="home-last-purchase">
            <p className="last-purchase-label">Your Last Purchase:</p>

            <div className="last-purchase-split">
              <div className="last-purchase-image-box">
                <p className="last-purchase-image-text">Image</p>
              </div>

              <div className="last-purchase-details-box">
                <p className="last-purchase-details-text">
                  Item details go here
                </p>
              </div>
            </div>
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
                <p className="notifications-first-line">From: Liamprt</p>

                <p className="notifications-second-line">
                  Your item has been shipped. Estimated Delivery: 10 Oct 2025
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
                  Click here to request an item
                </p>
              </div>

              <div
                className="notifications-bottom-right"
                onClick={() => navigate("/postitem")}
                style={{ cursor: "pointer" }}
              >
                <p className="notif-bottom-text">Click here to post an item</p>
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
              src={selectedItem.imageUrl}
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
