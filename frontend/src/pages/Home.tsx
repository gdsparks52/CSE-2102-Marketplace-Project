import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Home.css";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <Header title="Home" />

      <main className="home-content">
        {/* Independent titles */}
        <h3 className="recommended-title">Recommended</h3>
        <h4 className="purchase-title">Your Last Purchase</h4>
        <h4 className="notifications-title">Notifications</h4>

        {/* Recommended Box */}
        <div className="recommended-box"></div>

        {/* Your Last Purchase Box */}
        <div className="purchase-box">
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

        {/* Notifications Box */}
        <div className="notifications-box">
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

        {/* Post / Request Item Boxes */}
        <div className="post-box">
          <button
            className="post-button"
            onClick={() => navigate("/postitem")}
          >
            Click here to post an item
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
