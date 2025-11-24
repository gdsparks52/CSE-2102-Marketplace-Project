import React from "react";

interface PurchaseItemProps { /*Purchase item props*/
  id: number;
  imageUrl: string;
  title: string;
  price: number;
  description: string;
  owner_id: number;
  onClick?: () => void; /*Optional click*/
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
      style={{ cursor: "pointer" }} /*Clickable card*/
    >
      <img
        src={imageUrl}
        alt={title}
        className="purchase-item-image"
      /> {/*Item image*/}

      <div className="purchase-item-content"> {/*Details section*/}
        <h3 className="purchase-item-title">{title}</h3>
        <p className="purchase-item-price">${price.toFixed(2)}</p>
        <p className="purchase-item-description">{description}</p>
      </div>
    </div>
  );
};

export default PurchaseItem;
