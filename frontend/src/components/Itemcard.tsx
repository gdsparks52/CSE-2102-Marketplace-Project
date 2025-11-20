// src/components/Itemcard.tsx
import React from "react";
import "./Itemcard.css";

type ItemcardProps = {
  imageUrl: string;
  title: string;
  price: string;
  description: string;
};

const Itemcard: React.FC<ItemcardProps> = ({ imageUrl, title, price, description }) => {
  return (
    <div className="itemcard-container">
      <img src={imageUrl} alt={title} className="itemcard-image" />

      <div className="itemcard-content">
        <p className="itemcard-title">{title}</p>
        <p className="itemcard-price">{price}</p>
        <p className="itemcard-description">{description}</p>
      </div>
    </div>
  );
};

export default Itemcard;
