import React, { type ReactNode } from "react";
import "./button.css";

interface ButtonProps {
  label?: ReactNode;
  type?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button: React.FC<ButtonProps> = ({ label, type = "", onClick }) => {
  const buttonclass = `btn ${type}`;
  return (
    <button className={buttonclass} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
