import React from "react";
import "./ListingsHover.css";
import { X } from "lucide-react";

interface ListingsHoverProps { /*Hover modal props*/
  isOpen: boolean;
  onClose: () => void;
  item: any;
  sellerUsername: string; /*May be empty string*/
  onRemove: (id: number) => void;
}

const ListingsHover: React.FC<ListingsHoverProps> = ({
  isOpen,
  onClose,
  item,
  sellerUsername
}) => {
  if (!isOpen || !item) return null; /*If closed, render nothing*/

  return (
    <div
      className="listings-hover-overlay"
      onClick={onClose}
    > {/*Overlay click closes modal*/}
      <div
        className="listings-hover-box"
        onClick={(e) => e.stopPropagation()} /*Prevent closing when clicking inside*/
      >
        <button
          className="listings-hover-close-btn"
          onClick={onClose}
        > {/*Close button*/}
          <X size={18} />
        </button>

        <div className="listings-hover-content"> {/*Left image + right text*/}
          <img
            src={item.imageUrl || item.image_path}
            alt={item.name}
            className="listings-hover-image"
          />

          <div className="listings-hover-text"> {/*Right column*/}
            <p className="hover-line">
              <b>Item:</b>{" "}
              <span className="hover-value-blue">{item.name}</span>
            </p>

            <p className="hover-line">
              <b>Seller Username:</b> {sellerUsername} {/*May be blank*/}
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

            <div className="hover-buttons-row"> {/*Action buttons*/}
              <button className="hover-remove-btn">
                Remove Listing
              </button>

              <button className="hover-edit-btn">
                Edit Listing
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingsHover;
