import React from "react";

interface HomepageItemProps { /*Homepage item props*/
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
      style={{ cursor: "pointer" }} /*Clickable card*/
    >
      <img
        src={imageUrl}
        alt={title}
        className="homepage-item-image"
      /> {/*Item image*/}

      <div className="homepage-item-content"> {/*Text content*/}
        <h3 className="homepage-item-title">{title}</h3>
        <p className="homepage-item-price">${price.toFixed(2)}</p>
        <p className="homepage-item-description">{description}</p>
      </div>
    </div>
  );
};

export default HomepageItem;
