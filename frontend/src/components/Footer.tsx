import React from 'react';
import './Footer.css';
import { FaHome, FaStore, FaShoppingCart, FaEnvelope, FaCog } from 'react-icons/fa';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <nav className="footer-nav">
        <button className="footer-btn">
          <FaShoppingCart />
          <span>Cart</span>
        </button>
        <button className="footer-btn">
          <FaStore />
          <span>Store</span>
        </button>
        <button className="footer-btn">
          <FaHome />
          <span>Home</span>
        </button>
        <button className="footer-btn">
          <FaEnvelope />
          <span>Messages</span>
        </button>
        <button className="footer-btn">
          <FaCog />
          <span>Settings</span>
        </button>
      </nav>
    </footer>
  );
};

export default Footer;
