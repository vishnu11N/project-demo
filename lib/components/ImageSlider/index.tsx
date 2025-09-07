import React, { useState, useEffect } from "react";
import { type ReactNode } from "react";
import "./imageslider.css";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";

interface ImageSliderProps {
  children?: ReactNode;
  multiple?: boolean;
  imagesLength: number;
  border?: string;
  imageWidth?: string;
}

const ImageSlider: React.FC<ImageSliderProps> = ({
  children,
  multiple,
  imagesLength,
  border,
  imageWidth,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderWidth, setSliderWidth] = useState(0);
  const [offset, setOffset] = useState(0);
  const totalSliderWidth = imagesLength * Number(imageWidth);

  const onLeftClick = () => {
    if (multiple) {
      setOffset((prevOffset) =>
        Math.min(Number(prevOffset) + Number(imageWidth), 0)
      );
    } else {
      setCurrentIndex(Math.max(currentIndex - 1, 0));
    }
  };

  const onRightClick = () => {
    if (multiple) {
      setOffset((prevOffset) =>
        Math.max(
          prevOffset - Number(imageWidth),
          -(totalSliderWidth - sliderWidth)
        )
      );
    } else {
      setCurrentIndex(Math.min(currentIndex + 1, imagesLength - 1));
    }
  };

  useEffect(() => {
    const container = document.querySelector(".main-div") as HTMLElement | null;
    if (container) {
      setSliderWidth(container.offsetWidth);
    }
  }, [imagesLength, imageWidth]);

  return (
    <div className="main-div" style={{ border: border }}>
      {multiple
        ? offset !== 0 && (
            <div className="left-arrow-slider">
              <ChevronLeft onClick={onLeftClick} />
            </div>
          )
        : currentIndex !== 0 && (
            <div className="left-arrow-slider">
              <ChevronLeft onClick={onLeftClick} />
            </div>
          )}

      <div
        className="slides"
        style={
          multiple
            ? {
                transform: `translateX(${offset}px)`,
              }
            : { transform: `translateX(-${currentIndex * 100}%)` }
        }
      >
        {children}
      </div>

      {multiple
        ? offset > -(totalSliderWidth - sliderWidth) && (
            <div className="right-arrow-slider">
              <ChevronRight onClick={onRightClick} />
            </div>
          )
        : currentIndex !== imagesLength - 1 && (
            <div className="right-arrow-slider">
              <ChevronRight onClick={onRightClick} />
            </div>
          )}
    </div>
  );
};

export default ImageSlider;
