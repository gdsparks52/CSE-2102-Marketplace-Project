import React from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Minus, ShoppingCart as ShoppingCartIcon } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, getTotal, getItemCount, buyItems } = useCart();

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    const success = await buyItems();
    if (success) {
      alert("Checkout successful! Items marked as sold.");
      navigate("/my-purchases");
    } else {
      alert("Checkout failed. Please try again.");
    }
  };

  /* EMPTY CART VIEW */
  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <Header title="Cart" />
        <div className="cart-container">
          <div className="empty-cart">
            <ShoppingCartIcon size={64} className="empty-cart-icon" />
            <h2>Your cart is empty</h2>
            <p>Add some items to get started!</p>
            <button className="shop-button" onClick={() => navigate("/store")}>
              Browse Store
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  /* CART WITH ITEMS */
  return (
    <div className="cart-page">
      <Header title="Cart" />

      <div className="cart-container">
        <div className="cart-header">
          <h2>Your Cart ({getItemCount()} {getItemCount() === 1 ? "item" : "items"})</h2>
          <button className="clear-cart-button" onClick={clearCart}>Clear Cart</button>
        </div>

        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">

              <div className="cart-item-info">
                <h3 className="cart-item-name">{item.name}</h3>
                {item.description && (
                  <p className="cart-item-description">{item.description}</p>
                )}
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
              </div>

              <div className="cart-item-controls">

                {/* QUANTITY CONTROLS */}
                <div className="quantity-controls">
                  <button
                    className="quantity-button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus size={16} color="black" />
                  </button>

                  <span className="quantity-display">{item.quantity}</span>

                  <button
                    className="quantity-button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus size={16} color="black" />
                  </button>
                </div>

                {/* TOTAL */}
                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                {/* REMOVE BUTTON — white X icon */}
                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>

          <div className="summary-row total">
            <span>Total:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>

          <button className="checkout-button" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
