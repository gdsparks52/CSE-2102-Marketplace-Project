import React, { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Notifications.css";
import { useNotification } from "../context/NotificationContext"; // Import Context

const Notifications: React.FC = () => {
  const { notifications, markAllAsRead, clearNotifications } = useNotification();

  // Optional: Mark as read automatically when visiting the page
  useEffect(() => {
    markAllAsRead();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="notifications-page">
      <Header title="Notifications" />

      <main className="notifications-body">
        
        {/* Header Controls */}
        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '15px'}}>
            <h3 style={{color: 'black'}}>Your Updates</h3>
            {notifications.length > 0 && (
                <button 
                    onClick={clearNotifications}
                    style={{background: 'none', border: 'none', color: 'red', cursor: 'pointer', textDecoration: 'underline'}}
                >
                    Clear All
                </button>
            )}
        </div>

        {notifications.length === 0 ? (
            <p style={{textAlign: 'center', marginTop: '50px', color: '#666'}}>
                No new notifications.
            </p>
        ) : (
            notifications.map((note) => (
            <div
                key={note.id}
                className={`notification-card ${note.unread ? "unread" : ""}`}
                style={{ borderLeft: note.type === 'error' ? '5px solid red' : note.type === 'success' ? '5px solid green' : '5px solid #007bff' }}
            >
                <div className="notification-content">
                <p className="sender">{note.sender}</p>
                <p className="message">{note.message}</p>
                </div>

                <div className="notification-date">{note.date}</div>
            </div>
            ))
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Notifications;