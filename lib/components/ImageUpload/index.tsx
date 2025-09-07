import React from "react";
import "./imageupload.css";
import Button from "../Button/index";
import upload from "./cloud-upload-button.png";

interface ImageUploadProps {
  onUpload: (files: File[]) => void;
  onImagesUploaded: (images: string[], files: File[]) => void;
  images: string[];
  setImages: React.Dispatch<React.SetStateAction<string[]>>;
  imageFiles: File[];
  setImageFiles: React.Dispatch<React.SetStateAction<File[]>>;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onUpload,
  onImagesUploaded,
  images,
  setImages,
  setImageFiles,
  imageFiles,
}) => {
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    const newImages = files.map((file) => URL.createObjectURL(file));

    setImages((prev) => [...prev, ...newImages]);
    setImageFiles((prev) => [...prev, ...files]);
    onImagesUploaded([...images, ...newImages], [...imageFiles, ...files]);
  };

  const handleUpload = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.preventDefault();
    if (imageFiles.length === 0) {
      console.error("No images to upload.");
      return;
    }

    onUpload(imageFiles);
    setImages([]);
    setImageFiles([]);
  };

  return (
    <div className="image-upload-container">
      <div className="image-Input">
        <label className="file-upload-label">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="file-upload-input"
          />
          <img className="image-upload-icon" src={upload} alt="Image-upload" />
        </label>
      </div>

      <Button type="primary" label={"Upload Image"} onClick={handleUpload} />
    </div>
  );
};

export default ImageUpload;
