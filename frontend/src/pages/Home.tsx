import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css";
import HomepageItem from "../components/HomepageItem";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();

  // SAMPLE ITEM FOR HOMEPAGE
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

          {/* TWO CARDS NEXT TO EACH OTHER */}
          <div style={{ display: "flex", flexDirection: "row", gap: "15px" }}>
            <HomepageItem
              id={sampleItem.id}
              imageUrl={sampleItem.imageUrl}
              title={sampleItem.title}
              price={sampleItem.price}
              description={sampleItem.description}
              owner_id={sampleItem.owner_id}
            />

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

        {/* BOTTOM SECTION */}
        <div className="home-other-section">

          {/* LEFT COLUMN — Last Purchase */}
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

          {/* RIGHT COLUMN — Notifications */}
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

      <Footer />
    </div>
  );
};

export default Home;
