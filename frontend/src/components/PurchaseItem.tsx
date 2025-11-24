import React from "react";

interface PurchaseItemProps {
  id: number;
  imageUrl: string;
  title: string;
  price: number;
  description: string;
  owner_id: number;
  onClick?: () => void;
}

const PurchaseItem: React.FC<PurchaseItemProps> = ({
  imageUrl,
  title,
  price,
  description,
  onClick
}) => {
  return (
    <div 
      className="purchase-item"
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <img src={imageUrl} alt={title} className="purchase-item-image" />

      <div className="purchase-item-content">
        <h3 className="purchase-item-title">{title}</h3>
        <p className="purchase-item-price">${price.toFixed(2)}</p>
        <p className="purchase-item-description">{description}</p>
      </div>
    </div>
  );
};

export default PurchaseItem;
