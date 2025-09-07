import { type ReactNode } from "react";
import "./cardwrapper.css";

interface CardWrapperProps {
  children?: ReactNode;
  height?: string;
  border?: string;
}

const CardWrapper: React.FC<CardWrapperProps> = ({
  children,
  height,
  border,
}) => {
  return (
    <div className="card-wrapper" style={{ height: height, border: border }}>
      {children}
    </div>
  );
};

export default CardWrapper;
