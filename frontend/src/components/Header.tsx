import React from "react";
import { useNavigate, useLocation } from "react-router-dom"; //Route utilities
import { ArrowLeft, User, LogOut } from "lucide-react"; //Lucide icons
import "./Header.css";
import { FaBell } from "react-icons/fa"; //Bell icon

interface HeaderProps { /*Header props*/
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => { /*Header component*/
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => { /*Back button behavior*/
    if (
      location.pathname === "/login" ||
      location.pathname === "/createaccount"
    ) {
      return;
    }
    navigate(-1);
  };

  const handleProfile = () => { /*Go to profile*/
    navigate("/profile");
  };

  const handleNotifications = () => { /*Go to notifications*/
    navigate("/notifications");
  };

  const handleLogout = () => { /*Logout & redirect*/
    sessionStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  return (
    <header className="header">
      <button
        className="icon-button"
        onClick={handleBack}
        aria-label="Go Back"
      > {/*Back button*/}
        <ArrowLeft size={26} strokeWidth={2.5} />
      </button>

      <h1 className="header-title">{title}</h1>

      <div className="header-right"> {/*Right side icons*/}
        {location.pathname === "/profile" && (
          <button
            className="icon-button"
            onClick={handleLogout}
            aria-label="Logout"
          > {/*Logout button*/}
            <LogOut size={22} strokeWidth={2} />
          </button>
        )}

        <button
          className="icon-button"
          onClick={handleNotifications}
          aria-label="Notifications"
        > {/*Notifications button*/}
          <FaBell size={20} />
        </button>

        <button
          className="icon-button"
          onClick={handleProfile}
          aria-label="Profile"
        > {/*Profile button*/}
          <User size={24} strokeWidth={2} />
        </button>
      </div>
    </header>
  );
};

export default Header;
