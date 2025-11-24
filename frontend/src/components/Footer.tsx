import { useNavigate } from "react-router-dom";
import "./Footer.css";
import { FaHome, FaStore, FaShoppingCart } from "react-icons/fa"; //Footer icons

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer"> {/*Footer container*/}
      <nav className="footer-nav"> {/*Footer navigation bar*/}

        <button className="footer-btn" onClick={() => navigate("/store")}> {/*Store button*/}
          <FaStore />
          <span>Store</span>
        </button>

        <button className="footer-btn" onClick={() => navigate("/home")}> {/*Home button*/}
          <FaHome />
          <span>Home</span>
        </button>

        <button className="footer-btn" onClick={() => navigate("/cart")}> {/*Cart button*/}
          <FaShoppingCart />
          <span>Cart</span>
        </button>

      </nav>
    </footer>
  );
};

export default Footer;
