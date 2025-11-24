import React from "react";
import "./PurchasesHover.css";
import { X } from "lucide-react";

interface PurchasesHoverProps { /*Hover modal props*/
  isOpen: boolean;
  onClose: () => void;
  item: any;
}

const PurchasesHover: React.FC<PurchasesHoverProps> = ({
  isOpen,
  onClose,
  item
}) => {
  if (!isOpen || !item) return null; /*Do not render when closed*/

  return (
    <div
      className="purchases-hover-overlay"
      onClick={onClose}
    > {/*Overlay click closes modal*/}
      <div
        className="purchases-hover-box"
        onClick={(e) => e.stopPropagation()} /*Prevent closing on box click*/
      >
        <button
          className="purchases-hover-close-btn"
          onClick={onClose}
        > {/*Close button*/}
          <X size={18} />
        </button>

        <div className="purchases-hover-content"> {/*Left image + right text*/}
          <img
            src={item.imageUrl}
            alt={item.name}
            className="purchases-hover-image"
          />

          <div className="purchases-hover-text"> {/*Item details*/}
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

            {/* Status intentionally removed */}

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
