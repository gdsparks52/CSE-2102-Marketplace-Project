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

const Itemcard: React.FC<ItemcardProps> = ({
  id,
  imageUrl,
  title,
  price,
  description,
  owner_id
}) => {
  const { addToCart, buyItems } = useCart();

  const item = { id, name: title, price, description, owner_id, imageUrl };

  const handleAddToCart = () => {
    addToCart(item);
    console.log(`Added "${title}" to cart.`);
  };

  const handleBuyNow = async () => {
    addToCart(item, 1);
    const success = await buyItems();

    if (success) {
      alert(`Successfully bought ${title}! Check My Purchases page.`);
    } else {
      alert(`Failed to complete purchase for ${title}.`);
    }
  };

  return (
    <div className="item-card">
      
      {/* LEFT IMAGE */}
      <img src={imageUrl} alt={title} className="item-card-image" />

      {/* MIDDLE CONTENT */}
      <div className="item-card-content">
        <h3 className="item-card-title">{title}</h3>
        <p className="item-card-price">${price.toFixed(2)}</p>
        <p className="item-card-description">{description}</p>
      </div>

      {/* RIGHT VERTICAL BUTTON COLUMN */}
      <div className="item-card-buttons">
        <button className="add-to-cart-button" onClick={handleAddToCart}>
          Add to Cart
        </button>

        <button className="buy-now-button" onClick={handleBuyNow}>
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Itemcard;
