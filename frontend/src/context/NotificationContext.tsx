import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

//define Notification Type
export interface AppNotification {
  id: number;
  sender: string; //"System", "StoreBot", "Order Update"
  message: string;
  date: string;
  unread: boolean;
  type?: 'success' | 'error' | 'info';
}

//define Context Type
interface NotificationContextType {
  notifications: AppNotification[];
  addNotification: (sender: string, message: string, type?: 'success' | 'error' | 'info') => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
  unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within a NotificationProvider');
  return context;
};

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  //Load from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('app_notifications');
    if (stored) {
      setNotifications(JSON.parse(stored));
    }
  }, []);

  //Save to LocalStorage whenever notifications change
  useEffect(() => {
    localStorage.setItem('app_notifications', JSON.stringify(notifications));
  }, [notifications]);

  //Function to add a new notification
  const addNotification = (sender: string, message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const newNote: AppNotification = {
      id: Date.now(), // Unique ID based on timestamp
      sender,
      message,
      date: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      unread: true,
      type
    };
    // Add new notification to the TOP of the list
    setNotifications(prev => [newNote, ...prev]);
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markAllAsRead, clearNotifications, unreadCount }}>
      {children}
    </NotificationContext.Provider>
  );
};