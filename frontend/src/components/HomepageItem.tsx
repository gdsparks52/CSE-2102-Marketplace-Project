import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface HomepageItemProps {
  id: number;
  imageUrl: string;
  title: string;
  price: number;
  description: string;
  owner_id: number;
}

const HomepageItem: React.FC<HomepageItemProps> = ({
  id,
  imageUrl,
  title,
  price,
  description,
  owner_id
}) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Construct item to match StoreItem interface
  const item = { id, name: title, price, description, owner_id, imageUrl };

  const handleAddToCart = async () => {
    await addToCart(item); // Removed the '1' (quantity) argument
    alert("Item added to cart!");
  };

  const handleBuyNow = async () => {
    // 1. Add to cart (awaited to ensure DB update)
    await addToCart(item); 
    
    // 2. Navigate to Cart page to complete checkout
    // This avoids race conditions where buyItems() runs before the cart state updates
    navigate('/cart');
  };

  return (
    <div className="homepage-item">

      <img src={imageUrl} alt={title} className="homepage-item-image" />

      <div className="homepage-item-content">
        <h3 className="homepage-item-title">{title}</h3>
        <p className="homepage-item-price">${price.toFixed(2)}</p>
        <p className="homepage-item-description">{description}</p>
      </div>

      <div className="homepage-item-buttons">
        <button className="homepage-add-button" onClick={handleAddToCart}>
          Add to Cart
        </button>
        <button className="homepage-buy-button" onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>

    </div>
  );
};

export default HomepageItem;