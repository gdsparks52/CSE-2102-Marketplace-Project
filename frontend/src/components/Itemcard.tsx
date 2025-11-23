import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface ItemcardProps {
  id: number;
  imageUrl: string;
  title: string;
  price: number;
  description: string;
  owner_id: number;
}

const Itemcard: React.FC<ItemcardProps> = ({ id, imageUrl, title, price, description, owner_id }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Create the item object needed for context functions
  const item = { id, name: title, price, description, owner_id, imageUrl };

  const handleAddToCart = async () => {
    await addToCart(item); // Removed the '1' argument
    // Use console.log for success feedback
    console.log(`Added "${title}" to cart.`);
    alert(`Added "${title}" to cart.`); // Optional: added alert for better user feedback
  };

  const handleBuyNow = async () => {
    // 1. Add the item to the cart (await ensures DB is updated first)
    await addToCart(item);
    
    // 2. Navigate to Cart page to complete checkout
    navigate('/cart');
  };

  return (
    <div className="item-card">
      <img src={imageUrl} alt={title} className="item-card-image" />
      <div className="item-card-content">
        <h3 className="item-card-title">{title}</h3>
        <p className="item-card-price">${price.toFixed(2)}</p>
        <p className="item-card-description">{description}</p>
        
        <div className="item-card-actions">
          <button className="add-to-cart-button" onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button className="buy-now-button" onClick={handleBuyNow}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Itemcard;