import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Notifications.css";

const mockNotifications = [
  {
    sender: "Liamprt",
    message: "Hey! I can’t do 45, can you do 35?",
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

  {
    sender: "Samarth",
    message: "Can we reschedule the meet-up?",
    date: "Tue, Sept 28",
    unread: true,
  }
];

const Notifications: React.FC = () => {
  return (
    <div className="notifications-page">
      <Header title="Notifications" />
      <main className="notifications-body">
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
      <Footer />
    </div>
  );
};

export default Notifications;
