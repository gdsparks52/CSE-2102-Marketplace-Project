import React from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingCart as ShoppingCartIcon } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart, getTotal, getItemCount } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    // TODO: Implement checkout logic
    alert(`Proceeding to checkout for ${getItemCount()} item(s) totaling $${getTotal().toFixed(2)}`);
    // After checkout, you might want to clear the cart
    // clearCart();
  };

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

  return (
    <div className="cart-page">
      <Header title="Cart" />
      <div className="cart-container">
        <div className="cart-header">
          <h2>Your Cart ({getItemCount()} {getItemCount() === 1 ? 'item' : 'items'})</h2>
          <button className="clear-cart-button" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.item_id} className="cart-item">
              <div className="cart-item-info">
                <h3 className="cart-item-name">{item.name}</h3>
                {item.description && (
                  <p className="cart-item-description">{item.description}</p>
                )}
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
              </div>

              <div className="cart-item-controls">
                <div className="quantity-controls">
                  <button
                    className="quantity-button"
                    onClick={() => updateQuantity(item.item_id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button
                    className="quantity-button"
                    onClick={() => updateQuantity(item.item_id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.item_id)}
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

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
