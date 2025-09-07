import React from "react";
import "./popup.css";

interface PopUpProps {
  children: React.ReactNode;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  width?: string | number;
  height?: string | number;
  minWidth?: string | number;
  minHeight?: string | number;
  bodyContentHeight?: string | number | boolean;
}

const PopUp: React.FC<PopUpProps> = ({
  children,
  isOpen,
  setIsOpen,
  width,
  height,
  minWidth,
  minHeight,
  bodyContentHeight,
}) => {
  return (
    isOpen && (
      <div className="popup-overlay">
        <div
          className="popup-content"
          style={{ width, height, minHeight, minWidth }}
        >
          <div className="popup-body">
            <button className="close-btn" onClick={() => setIsOpen(!isOpen)}>
              ×
            </button>

            <div
              className="popup-body-content"
              style={{ height: bodyContentHeight ? "100%" : "" }}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default PopUp;
