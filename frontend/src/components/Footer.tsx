import { useNavigate } from "react-router-dom";
import "./Footer.css";
import { FaHome, FaStore, FaShoppingCart} from "react-icons/fa";


const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <nav className="footer-nav">

        <button className="footer-btn" onClick={() => navigate("/store")}>
          <FaStore />
          <span>Store</span>
        </button>

        <button className="footer-btn" onClick={() => navigate("/home")}>
          <FaHome />
          <span>Home</span>
        </button>

        <button className="footer-btn" onClick={() => navigate("/cart")}>
          <FaShoppingCart />
          <span>Cart</span>
        </button>

        {/* <button className="footer-btn" onClick={() => navigate("/notifications")}>
          <FaBell />
          <span>Notifications</span>
        </button> */}

        {/* <button className="footer-btn" onClick={() => navigate("/settings")}>
          <FaCog />
          <span>Settings</span>
        </button> */}
      </nav>
    </footer>
  );
};

export default Footer;
