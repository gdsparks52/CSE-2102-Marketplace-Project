import React from "react";
import "./PurchasesHover.css";
import { X } from "lucide-react";

interface PurchasesHoverProps {
  isOpen: boolean;
  onClose: () => void;
  item: any;
}

const PurchasesHover: React.FC<PurchasesHoverProps> = ({
  isOpen,
  onClose,
  item,
}) => {
  if (!isOpen || !item) return null;

  return (
    <div className="purchases-hover-overlay" onClick={onClose}>
      <div className="purchases-hover-box" onClick={(e) => e.stopPropagation()}>
        <button className="purchases-hover-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="purchases-hover-content">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="purchases-hover-image"
          />

          <div className="purchases-hover-text">
            <p className="hover-line">
              <b>Item:</b>{" "}
              <span className="hover-value-blue">{item.name}</span>
            </p>

            <p className="hover-line">
              <b>Price:</b>{" "}
              <span className="hover-value-bold">
                ${item.price.toFixed(2)}
              </span>
            </p>

            {/* STATUS REMOVED AS REQUESTED */}

            <p className="hover-line">
              <b>Description:</b>
            </p>

            <div className="hover-description-box">
              {item.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchasesHover;
