import React from 'react';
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
  const { addToCart, buyItems } = useCart();

  const item = { id, name: title, price, description, owner_id, imageUrl };

  const handleAddToCart = () => {
    addToCart(item);
  };

  const handleBuyNow = async () => {
    addToCart(item, 1);
    await buyItems();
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
