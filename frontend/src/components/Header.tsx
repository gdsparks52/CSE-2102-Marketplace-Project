import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";
import "./Header.css";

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

  return (
    <header className="header">
      <button className="icon-button" onClick={handleBack} aria-label="Go Back">
        <ArrowLeft size={26} strokeWidth={2.5} />
      </button>

      <h1 className="header-title">{title}</h1>

      <button className="icon-button" onClick={handleProfile} aria-label="Profile">
        <User size={24} strokeWidth={2} />
      </button>
    </header>
  );
};

export default Header;
