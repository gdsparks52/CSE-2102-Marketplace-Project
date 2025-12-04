//imports all necessary modules and components from pages folder
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./context/AuthContext"; // Import AuthProvider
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
import ProtectedRoute from "./components/ProtectedRoute";
import Logout from "./components/Logout";
import { NotificationProvider } from "./context/NotificationContext";

//Main App component that sets up routing for the application. All used routes are defined below.
function App() {
  return (
    // AuthProvider must be the outermost provider so CartProvider can access user data
    <AuthProvider>
      <NotificationProvider>
        <CartProvider>
          <Router>
            <Routes>

            {/*Public Routes*/}
            <Route path="/" element={<Login />} />
            <Route path="/createaccount" element={<CreateAccount />} />
            <Route path="/logout" element={<Logout />} />

            {/*Protected Routes - need to login*/}
            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/postitem" element={<ProtectedRoute><PostItem /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/store" element={<ProtectedRoute><Store /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
            <Route path="/requestitem" element={<ProtectedRoute><RequestItem /></ProtectedRoute>} />
            <Route path="/mylistings" element={<ProtectedRoute><MyListings /></ProtectedRoute>} />
            <Route path="/mypurchases" element={<ProtectedRoute><MyPurchases /></ProtectedRoute>} />

            </Routes>
          </Router>
        </CartProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;