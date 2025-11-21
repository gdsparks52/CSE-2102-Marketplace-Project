import React from "react";
import { useNavigate, useLocation } from "react-router-dom"; //Importing necessary routes
import { ArrowLeft, User, LogOut } from "lucide-react"; //Importing Lucide icons
import "./Header.css";
import { FaBell } from "react-icons/fa"; //Importing bell icon

interface HeaderProps { //Header component props
  title: string;}

const Header: React.FC<HeaderProps> = ({ title }) => { //Header component
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => { //Handle back button click
    if (
      location.pathname === "/login" ||
      location.pathname === "/createaccount")
      {return;}
    navigate(-1);};

  const handleProfile = () => { //Handle profile button click
    navigate("/profile");};

  const handleNotifications = () => { //Handle notifications button click
    navigate("/notifications");};

  const handleLogout = () => {
    sessionStorage.removeItem("user"); // clear login state
    navigate("/", { replace: true });  // redirect to login
  };

  return (
    <header className="header">
      <button className="icon-button" onClick={handleBack} aria-label="Go Back"> {/*Back button*/}
        <ArrowLeft size={26} strokeWidth={2.5} /> {/*Back arrow icon*/}
      </button>

      <h1 className="header-title">{title}</h1>

      <div className="header-right"> {/*Right side icons container*/}
        
        {location.pathname === "/profile" && (
          <button className="icon-button" onClick={handleLogout} aria-label="Logout"> {/*Logout button*/}
            <LogOut size={22} strokeWidth={2} /> {/*Logout icon*/}
          </button>
        )}

        <button className="icon-button" onClick={handleNotifications} aria-label="Notifications"> {/*Notifications button*/}
          <FaBell size={20} /> {/*Bell icon*/}
        </button>

        <button className="icon-button" onClick={handleProfile} aria-label="Profile"> {/*Profile button*/}
          <User size={24} strokeWidth={2} /> {/*User icon*/}
        </button>
        
      </div>
    </header>
  );
};

export default Header;
