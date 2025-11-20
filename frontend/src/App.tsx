//imports all necessary modules and components from pages folder
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { CartProvider } from "./context/CartContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import PostItem from "./pages/PostItem";
import Cart from "./pages/Cart";
import Store from "./pages/Store";
import RequestItem from "./pages/RequestItem";
import Notifications from "./pages/Notifications";
import CreateAccount from "./pages/CreateAccount";
import MyListings from "./pages/MyListings";
import MyPurchases from "./pages/MyPurchases";
// import ProtectedRoute from "./components/ProtectedRoute";


//Main App component that sets up routing for the application. All used routes are defined below.
function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>

        {/*Public Routes*/}
        <Route path="/" element={<Login />} />
        <Route path="/createaccount" element={<CreateAccount />} />

        {/*Protected Routes - need to login*/}

        {/* <Route element={<ProtectedRoute />}> */}

        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/postitem" element={<PostItem />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/store" element={<Store />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/requestitem" element={<RequestItem />} />
        <Route path="/mysales" element={<MyListings />} />
        <Route path="/mypurchases" element={<MyPurchases />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
