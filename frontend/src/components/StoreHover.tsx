import React from "react";
import "./StoreHover.css";
import { X } from "lucide-react";

interface StoreHoverProps { /*Hover wrapper props*/
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

const StoreHover: React.FC<StoreHoverProps> = ({
  isOpen,
  onClose,
  children
}) => {
  if (!isOpen) return null; /*Do not render when closed*/

  return (
    <div
      className="hover-overlay"
      onClick={onClose}
    > {/*Overlay click closes*/}
      <div
        className="hover-box"
        onClick={(e) => e.stopPropagation()} /*Prevent closing on inner click*/
      >
        <button
          className="hover-close-btn"
          onClick={onClose}
        > {/*Close button*/}
          <X size={18} />
        </button>

        {children} {/*Injected hover content*/}
      </div>
    </div>
  );
};

export default StoreHover;
