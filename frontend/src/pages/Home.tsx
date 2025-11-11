import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css"; // ✅ make sure this import is here

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <Header title="Home" />

      <main className="home-content">
        {/* Recommended Section */}
        <section className="recommended-section">
          <h3>Recommended</h3>
          <div className="recommended-box"></div>
        </section>

        {/* Purchase + Notifications */}
        <div className="bottom-section">
          {/* Your last purchase */}
          <div className="purchase-box">
            <h4>Your last purchase</h4>
            <div className="purchase-card">
              <div className="purchase-image"></div>
              <div className="purchase-details">
                <p>
                  <strong>Seller:</strong> Jxlia
                </p>
                <p>
                  <strong>Listing:</strong> #23342
                </p>
                <p>
                  <strong>Date:</strong> Mon, Sept 28
                </p>
                <p>
                  <strong>Status:</strong> Delivered
                </p>
                <p className="small-text">
                  Click for more details and to schedule meet-ups for pick up
                  orders.
                </p>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="notifications-box">
            <h4>Notifications</h4>
            <div className="notification-card">
              <div className="notification-content">
                <p style={{ fontWeight: "bold" }}>
                  Unread message from Liamprt
                </p>
                <p>Hey! I can’t do 45, can you do 35?</p>
              </div>
              <div className="notification-date">Fri, Oct 1</div>
            </div>
          </div>
        </div>

        {/* Post / Request Items */}
        <div className="post-section">
          <div className="post-card">
            <h4>Post an item</h4>
            <button
              className="post-button"
              onClick={() => navigate("/postitem")}
            >
              Click here →
            </button>
          </div>

          <div className="post-card">
            <h4>Request an item</h4>
            <button
              className="request-button"
              onClick={() => navigate("/requestitem")}
            >
              Click here →
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
