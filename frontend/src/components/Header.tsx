import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";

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
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#cdb3b2",
        height: "60px",
        width: "100%",
        position: "fixed",
        top: 0,
        left: 0,
        padding: "0 20px",
        zIndex: 1000,
        boxSizing: "border-box",
        color: "black",
      }}
    >
      <button
        onClick={handleBack}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "4px",
          color: "black",
        }}
        aria-label="Go Back"
      >
        <ArrowLeft size={26} strokeWidth={2.5} color="black" />
      </button>

      <h1
        style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          margin: 0,
          textAlign: "center",
          flexGrow: 1,
          color: "black",
        }}
      >
        {title}
      </h1>

      <button
        onClick={handleProfile}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "4px",
          color: "black",
        }}
        aria-label="Profile"
      >
        <User size={24} strokeWidth={2} color="black" />
      </button>
    </header>
  );
};

export default Header;
