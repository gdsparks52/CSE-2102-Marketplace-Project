import React from "react";
import { useCart } from "../context/CartContext";

interface ItemcardProps { /*Card props*/
  id: number;
  imageUrl: string;
  title: string;
  price: number;
  description: string;
  owner_id: number;
  onClick?: () => void; /*Optional card click*/
}

const Itemcard: React.FC<ItemcardProps> = ({
  id,
  imageUrl,
  title,
  price,
  description,
  owner_id,
  onClick
}) => {
  const { addToCart, buyItems } = useCart(); /*Cart actions*/

  const item = { id, name: title, price, description, owner_id, imageUrl }; /*Item structure*/

  const handleAddToCart = (e: React.MouseEvent) => { /*Add-to-cart*/
    e.stopPropagation(); /*Prevent card click*/
    addToCart(item);
    console.log(`Added "${title}" to cart.`);
    alert(`Added "${title}" to cart.`);
  };

  const handleBuyNow = async (e: React.MouseEvent) => { /*Buy-now*/
    e.stopPropagation();
    addToCart(item);
    const success = await buyItems();

    if (success) {
      alert(`Successfully bought ${title}! Check My Purchases page.`);
    } else {
      alert(`Failed to complete purchase for ${title}.`);
    }
  };

  return (
    <div
      className="item-card"
      onClick={onClick}
      style={{ cursor: "pointer" }} /*Indicate clickable card*/
    >
      <img
        src={imageUrl}
        alt={title}
        className="item-card-image"
      /> {/*Item image*/}

      <div className="item-card-content"> {/*Item info*/}
        <h3 className="item-card-title">{title}</h3>
        <p className="item-card-price">${price.toFixed(2)}</p>
        <p className="item-card-description">{description}</p>
      </div>

      <div
        className="item-card-buttons"
        onClick={(e) => e.stopPropagation()} /*Stop parent click*/
      >
        <button
          className="add-to-cart-button"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>

        <button
          className="buy-now-button"
          onClick={handleBuyNow}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Itemcard;
