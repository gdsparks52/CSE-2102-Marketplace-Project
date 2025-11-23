import React from "react";

interface HomepageItemProps {
  id: number;
  imageUrl: string;
  title: string;
  price: number;
  description: string;
  owner_id: number;
  onClick?: () => void;
}

const HomepageItem: React.FC<HomepageItemProps> = ({
  imageUrl,
  title,
  price,
  description,
  onClick
}) => {
  return (
    <div 
      className="homepage-item" 
      onClick={onClick} 
      style={{ cursor: "pointer" }}
    >
      <img src={imageUrl} alt={title} className="homepage-item-image" />

      <div className="homepage-item-content">
        <h3 className="homepage-item-title">{title}</h3>
        <p className="homepage-item-price">${price.toFixed(2)}</p>
        <p className="homepage-item-description">{description}</p>
      </div>
    </div>
  );
};

export default HomepageItem;
