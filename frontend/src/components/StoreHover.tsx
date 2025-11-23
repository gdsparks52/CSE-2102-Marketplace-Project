import React from "react";
import "./StoreHover.css";
import { X } from "lucide-react";

interface StoreHoverProps {
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

const StoreHover: React.FC<StoreHoverProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="hover-overlay" onClick={onClose}>
      <div
        className="hover-box"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="hover-close-btn" onClick={onClose}>
          <X size={18} />
        </button>

        {children}
      </div>
    </div>
  );
};

export default StoreHover;
