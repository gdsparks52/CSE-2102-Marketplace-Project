import React from 'react';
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
  const { addToCart, buyItems } = useCart();

  // Create the item object needed for context functions
  const item = { id, name: title, price, description, owner_id, imageUrl };

  const handleAddToCart = () => {
    addToCart(item);
    // Use console.log for success feedback instead of alert
    console.log(`Added "${title}" to cart.`);
  };

  const handleBuyNow = async () => {
    // 1. Add the single item to the cart (if not already there)
    // We update quantity to 1 for a 'Buy Now' action, assuming single purchase.
    addToCart(item, 1);
    
    // 2. Perform the checkout transaction for items currently in the cart
    const success = await buyItems(); 
    
    if (success) {
      alert(`Successfully bought ${title}! Check My Purchases page.`);
    } else {
      alert(`Failed to complete purchase for ${title}.`);
    }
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