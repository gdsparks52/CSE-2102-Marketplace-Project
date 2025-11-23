import React from "react";
import "./ListingsHover.css";
import { X } from "lucide-react";

interface ListingsHoverProps {
  isOpen: boolean;
  onClose: () => void;
  item: any;
  sellerUsername: string;     // now required but can be ""
  onRemove: (id: number) => void;
}

const ListingsHover: React.FC<ListingsHoverProps> = ({
  isOpen,
  onClose,
  item,
  sellerUsername,
}) => {
  if (!isOpen || !item) return null;

  return (
    <div className="listings-hover-overlay" onClick={onClose}>
      <div className="listings-hover-box" onClick={(e) => e.stopPropagation()}>
        <button className="listings-hover-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="listings-hover-content">
          <img
            src={item.imageUrl || item.image_path}
            alt={item.name}
            className="listings-hover-image"
          />

          <div className="listings-hover-text">
            <p className="hover-line">
              <b>Item:</b>{" "}
              <span className="hover-value-blue">{item.name}</span>
            </p>

            {/* BLANK SELLER USERNAME */}
            <p className="hover-line">
              <b>Seller Username:</b> {sellerUsername}
            </p>

            <p className="hover-line">
              <b>Price:</b>{" "}
              <span className="hover-value-bold">
                ${item.price.toFixed(2)}
              </span>
            </p>

            <p className="hover-line"><b>Description:</b></p>

            <div className="hover-description-box">
              {item.description}
            </div>

            <div className="hover-buttons-row">
              <button className="hover-remove-btn">Remove Listing</button>
              <button className="hover-edit-btn">Edit Listing</button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingsHover;
