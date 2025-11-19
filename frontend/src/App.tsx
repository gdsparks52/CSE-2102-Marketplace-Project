import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { CartProvider } from "./context/CartContext";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import PostItem from "./pages/PostItem";
import Cart from "./pages/Cart";
import Store from "./pages/Store";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import RequestItem from "./pages/RequestItem";

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/postitem" element={<PostItem />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/store" element={<Store />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/requestitem" element={<RequestItem />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
