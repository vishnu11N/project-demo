import React, { useEffect, useState } from "react";
import "./productrowcard.css";
import Button from "../Button";
import { Pencil, Archive } from "lucide-react";
//import NewRating from "../Rating";
import { Expand } from "lucide-react";
import NewPopUp from "../PopUp";
import ImageSlider from "../ImageSlider";

interface ProductRowCardProps {
  imageSrc: string | string[];
  altText?: string;
  brand: string;
  model: string;
  transmission: string;
  fuelType: string;
  description: string;
  category: string;
  purchasePrice: number | string;
  registrationNumber: string;
  rentPricePerHour: number | string;
  onUpdate?: () => void;
  onArchieve?: () => void;
}

const ProductRowCard: React.FC<ProductRowCardProps> = ({
  imageSrc,
  altText,
  brand,
  model,
  transmission,
  fuelType,
  description,
  category,
  purchasePrice,
  registrationNumber,
  rentPricePerHour,
  onUpdate,
  onArchieve,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [imagePopUpEnlarge, setImagePopUpEnlarge] = useState<boolean>(false);

  let images: string[] = [];
  let carousellength = 0;

  if (Array.isArray(imageSrc)) {
    images = imageSrc;
    carousellength = images.length;
  } else if (typeof imageSrc === "string") {
    images = [imageSrc];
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

  const onEnlarge = () => {
    setImagePopUpEnlarge(true);
  };

  return (
    <div className="N_image-description-container">
      <div className="N_image-description">
        <div className="N_image-container">
          <div
            className="carousel-images"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images ? (
              images.map((image, index) => (
                <img
                  key={index}
                  className={`carousel-slide ${
                    index === currentIndex ? "active" : ""
                  }`}
                  src={image}
                  alt={altText}
                />
              ))
            ) : (
              <img
                className="carousel-slide"
                src={typeof imageSrc === "string" ? imageSrc : ""}
                alt={altText}
              />
            )}
          </div>
          {carousellength > 1 && (
            <div className="carousel-dots">
              {images.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === currentIndex ? "active" : ""}`}
                  onClick={() => changeSlide(index)}
                ></span>
              ))}
            </div>
          )}
          <div className="image-enlarge" onClick={onEnlarge}>
            <Expand />
          </div>
        </div>
        <div className="N_description-container">
          <strong className="N_description-heading">
            <h2 className="N_heading">
              {brand} - {model}
            </h2>
            ({category})
          </strong>

          <p className="N_description">{description}</p>

          <p className="vehicle-details-description">
            <strong>Transmission : </strong>
            <span className="vehicle-details-description-details">
              {transmission}
            </span>
          </p>
          <p className="vehicle-details-description">
            <strong>Fuel Type : </strong>
            <span className="vehicle-details-description-details">
              {fuelType}
            </span>
          </p>
          <p className="vehicle-details-description">
            <strong>Purchase Price : </strong>
            <span className="vehicle-details-description-details">
              ₹{purchasePrice}
            </span>
          </p>
          <p className="vehicle-details-description">
            <strong>Registration No : </strong>
            <span className="vehicle-details-description-details">
              {registrationNumber}
            </span>
          </p>
          <p className="vehicle-details-description">
            <strong>Rent Per Hour : </strong>
            <span className="vehicle-details-description-details">
              ₹{rentPricePerHour}
            </span>
          </p>
        </div>
        <div className="N_vehicle-update-buttons">
          <div className="N_update_buttons">
            <Button label={<Pencil size={30} />} onClick={onUpdate} />
            <Button label={<Archive size={30} />} onClick={onArchieve} />
          </div>
        </div>
      </div>
      <NewPopUp
        isOpen={imagePopUpEnlarge}
        setIsOpen={setImagePopUpEnlarge}
        height={"90%"}
        width={"85%"}
        bodyContentHeight={true}
        children={
          <ImageSlider
            children={images.map((image) => (
              <img className="image-slider-image" alt={image} src={image} />
            ))}
            imagesLength={images.length}
          />
        }
      />
    </div>
  );
};

export default ProductRowCard;
