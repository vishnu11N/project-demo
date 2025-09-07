import React, { useState, useEffect } from "react";
import "./productlistcard.css";

interface ProductListCardProps {
  imagePath: string | string[];
  category: string;
  rentPricePerHour: number | string;
  description: string;
  onClick?: () => void;
}

const ProductListCard: React.FC<ProductListCardProps> = ({
  imagePath,
  category,
  rentPricePerHour,
  description,
  onClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  let images: string[] = [];
  let carousellength = 0;

  if (Array.isArray(imagePath)) {
    images = imagePath;
    carousellength = images.length;
  } else if (typeof imagePath === "string") {
    images = [imagePath];
    carousellength = 1;
  }

  useEffect(() => {
    if (carousellength > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % carousellength);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [carousellength]);

  const changeSlide = (index: number) => {
    setCurrentIndex(index);
  };
  return (
    <div className="card-container">
      <center>
        <div className="card">
          <div className="card-image">
            <div
              className="card-images"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {images ? (
                images.map((image, index) => (
                  <img
                    key={index}
                    className={`card-slide ${
                      index === currentIndex ? "active" : ""
                    }`}
                    src={image}
                    alt={category}
                    onClick={onClick}
                  />
                ))
              ) : (
                <img
                  className="card-slide"
                  src={typeof imagePath === "string" ? imagePath : ""}
                  alt={category}
                  onClick={onClick}
                />
              )}
            </div>
            {carousellength > 1 && (
              <div className="card-dots">
                {images.map((_, index) => (
                  <span
                    key={index}
                    className={`dot ${index === currentIndex ? "active" : ""}`}
                    onClick={() => changeSlide(index)}
                  ></span>
                ))}
              </div>
            )}
          </div>

          <div className="card-header">
            <h2 className="card-title">{category}</h2>
            <p className="card-price">₹{rentPricePerHour}/hour</p>
          </div>
          <div className="card-description">
            <p>{description}</p>
          </div>
        </div>
      </center>
    </div>
  );
};

export default ProductListCard;
