import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css";
import HomepageItem from "../components/HomepageItem";
import StoreHover from "../components/StoreHover";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  // Bring in cart functionality EXACTLY like Store.tsx
  const { addToCart, buyItems } = useCart();

  // Format item identically to Store.tsx
  const formatItem = (item: any) => ({
    id: item.id,
    name: item.title,
    price: item.price,
    description: item.description,
    owner_id: item.owner_id,
    imageUrl: item.imageUrl,
  });

  const handleAddToCart = () => {
    if (!selectedItem) return;

    const formattedItem = formatItem(selectedItem);
    addToCart(formattedItem);

    console.log(`Added "${formattedItem.name}" to cart.`);
  };

  const handleBuyNow = async () => {
    if (!selectedItem) return;

    const formattedItem = formatItem(selectedItem);
    addToCart(formattedItem, 1);

    const success = await buyItems();

    if (success) {
      alert(`Successfully bought ${formattedItem.name}! Check My Purchases page.`);
    } else {
      alert(`Failed to complete purchase.`);
    }
  };

  // Sample items for homepage
  const sampleItem = {
    id: 999,
    imageUrl: "https://placehold.co/180x180/b5b5b5/363636?text=Recommended",
    title: "Recommended Item",
    price: 19.99,
    description: "This item is shown in the recommended section.",
    owner_id: 1,
  };

  return (
    <div className="home-page">
      <Header title="Home" />

      <main className="home-body">

        {/* TOP SECTION */}
        <div className="home-recommended-section">
          <p className="recommended-label">Recommended Listings For You:</p>

          <div style={{ display: "flex", flexDirection: "row", gap: "15px" }}>

            {/* Card 1 */}
            <div onClick={() => setSelectedItem(sampleItem)} style={{ cursor: "pointer" }}>
              <HomepageItem
                id={sampleItem.id}
                imageUrl={sampleItem.imageUrl}
                title={sampleItem.title}
                price={sampleItem.price}
                description={sampleItem.description}
                owner_id={sampleItem.owner_id}
              />
            </div>

            {/* Card 2 */}
            <div
              onClick={() =>
                setSelectedItem({
                  ...sampleItem,
                  id: sampleItem.id + 1,
                  title: sampleItem.title + " 2",
                })
              }
              style={{ cursor: "pointer" }}
            >
              <HomepageItem
                id={sampleItem.id + 1}
                imageUrl={sampleItem.imageUrl}
                title={sampleItem.title + " 2"}
                price={sampleItem.price}
                description={sampleItem.description}
                owner_id={sampleItem.owner_id}
              />
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="home-other-section">

          {/* LAST PURCHASE SECTION */}
          <div className="home-last-purchase">
            <p className="last-purchase-label">Your Last Purchase:</p>

            <div className="last-purchase-split">
              <div className="last-purchase-image-box">
                <p className="last-purchase-image-text">Image</p>
              </div>

              <div className="last-purchase-details-box">
                <p className="last-purchase-details-text">Item details go here</p>
              </div>
            </div>
          </div>

          {/* NOTIFICATIONS SECTION */}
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
                <p className="notif-bottom-text">Click here to request an item</p>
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

      {/* STOREHOVER POPUP — IDENTICAL TO Store.tsx */}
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
                <span className="hover-value-blue">{selectedItem.title}</span>
              </p>

              <p className="hover-line">
                <b>Seller ID:</b> {selectedItem.owner_id}
              </p>

              <p className="hover-line">
                <b>Date Added:</b>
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
