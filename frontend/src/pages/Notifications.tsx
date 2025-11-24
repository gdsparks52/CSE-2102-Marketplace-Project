import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Notifications.css";

/* Temporary mock notifications for display */
const mockNotifications = [
  {
    sender: "Liamprt",
    message: "Your item has been shipped. Estimated Delivery: 10 Oct 2025",
    date: "Fri, Oct 1",
    unread: true,
  },
  {
    sender: "Jxlia",
    message: "Your item has been delivered.",
    date: "Thu, Sept 30",
    unread: false,
  },
  {
    sender: "StoreBot",
    message: "New listing matches your saved search.",
    date: "Wed, Sept 29",
    unread: true,
  },
];

const Notifications: React.FC = () => {
  return (
    <div className="notifications-page">
      <Header title="Notifications" />   {/* Page header */}

      <main className="notifications-body">
        {/* Render each notification */}
        {mockNotifications.map((note, index) => (
          <div
            key={index}
            className={`notification-card ${note.unread ? "unread" : ""}`}
          >
            <div className="notification-content">
              <p className="sender">{note.sender}</p>
              <p className="message">{note.message}</p>
            </div>

            <div className="notification-date">{note.date}</div>
          </div>
        ))}
      </main>

      <Footer />   {/* Page footer */}
    </div>
  );
};

export default Notifications;
