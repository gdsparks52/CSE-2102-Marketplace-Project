import { useNavigate } from "react-router-dom";
import "./Footer.css";
import { FaHome, FaStore, FaShoppingCart} from "react-icons/fa"; //Importing necessary icons


const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer"> {/*Footer component*/}
      <nav className="footer-nav"> {/*Footer navigation*/}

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
