import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";
import "./Header.css";
import { FaBell } from "react-icons/fa";

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    if (
      location.pathname === "/login" ||
      location.pathname === "/createaccount"
    ) {
      return;
    }
    navigate(-1);
  };

  const handleProfile = () => {
    navigate("/profile");
  };

  const handleNotifications = () => {
    navigate("/notifications");
  };

  return (
    <header className="header">
      <button className="icon-button" onClick={handleBack} aria-label="Go Back">
        <ArrowLeft size={26} strokeWidth={2.5} />
      </button>

      <h1 className="header-title">{title}</h1>

      <div className="header-right">
        <button className="icon-button" onClick={handleNotifications} aria-label="Notifications">
          <FaBell size={20} />
        </button>
        <button className="icon-button" onClick={handleProfile} aria-label="Profile">
          <User size={24} strokeWidth={2} />
        </button>
      </div>
    </header>
  );
};

export default Header;
