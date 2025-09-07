"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
require("./productrowcard.css");
var Button_1 = __importDefault(require("../Button"));
var lucide_react_1 = require("lucide-react");
//import NewRating from "../Rating";
var lucide_react_2 = require("lucide-react");
var PopUp_1 = __importDefault(require("../PopUp"));
var ImageSlider_1 = __importDefault(require("../ImageSlider"));
var ProductRowCard = function (_a) {
    var imageSrc = _a.imageSrc, altText = _a.altText, brand = _a.brand, model = _a.model, transmission = _a.transmission, fuelType = _a.fuelType, description = _a.description, category = _a.category, purchasePrice = _a.purchasePrice, registrationNumber = _a.registrationNumber, rentPricePerHour = _a.rentPricePerHour, onUpdate = _a.onUpdate, onArchieve = _a.onArchieve;
    var _b = (0, react_1.useState)(0), currentIndex = _b[0], setCurrentIndex = _b[1];
    var _c = (0, react_1.useState)(false), imagePopUpEnlarge = _c[0], setImagePopUpEnlarge = _c[1];
    var images = [];
    var carousellength = 0;
    if (Array.isArray(imageSrc)) {
        images = imageSrc;
        carousellength = images.length;
    }
    else if (typeof imageSrc === "string") {
        images = [imageSrc];
        carousellength = 1;
    }
    (0, react_1.useEffect)(function () {
        if (carousellength > 1) {
            var interval_1 = setInterval(function () {
                setCurrentIndex(function (prevIndex) { return (prevIndex + 1) % carousellength; });
            }, 3000);
            return function () { return clearInterval(interval_1); };
        }
    }, [carousellength]);
    var changeSlide = function (index) {
        setCurrentIndex(index);
    };
    var onEnlarge = function () {
        setImagePopUpEnlarge(true);
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "N_image-description-container", children: [(0, jsx_runtime_1.jsxs)("div", { className: "N_image-description", children: [(0, jsx_runtime_1.jsxs)("div", { className: "N_image-container", children: [(0, jsx_runtime_1.jsx)("div", { className: "carousel-images", style: { transform: "translateX(-".concat(currentIndex * 100, "%)") }, children: images ? (images.map(function (image, index) { return ((0, jsx_runtime_1.jsx)("img", { className: "carousel-slide ".concat(index === currentIndex ? "active" : ""), src: image, alt: altText }, index)); })) : ((0, jsx_runtime_1.jsx)("img", { className: "carousel-slide", src: typeof imageSrc === "string" ? imageSrc : "", alt: altText })) }), carousellength > 1 && ((0, jsx_runtime_1.jsx)("div", { className: "carousel-dots", children: images.map(function (_, index) { return ((0, jsx_runtime_1.jsx)("span", { className: "dot ".concat(index === currentIndex ? "active" : ""), onClick: function () { return changeSlide(index); } }, index)); }) })), (0, jsx_runtime_1.jsx)("div", { className: "image-enlarge", onClick: onEnlarge, children: (0, jsx_runtime_1.jsx)(lucide_react_2.Expand, {}) })] }), (0, jsx_runtime_1.jsxs)("div", { className: "N_description-container", children: [(0, jsx_runtime_1.jsxs)("strong", { className: "N_description-heading", children: [(0, jsx_runtime_1.jsxs)("h2", { className: "N_heading", children: [brand, " - ", model] }), "(", category, ")"] }), (0, jsx_runtime_1.jsx)("p", { className: "N_description", children: description }), (0, jsx_runtime_1.jsxs)("p", { className: "vehicle-details-description", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Transmission : " }), (0, jsx_runtime_1.jsx)("span", { className: "vehicle-details-description-details", children: transmission })] }), (0, jsx_runtime_1.jsxs)("p", { className: "vehicle-details-description", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Fuel Type : " }), (0, jsx_runtime_1.jsx)("span", { className: "vehicle-details-description-details", children: fuelType })] }), (0, jsx_runtime_1.jsxs)("p", { className: "vehicle-details-description", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Purchase Price : " }), (0, jsx_runtime_1.jsxs)("span", { className: "vehicle-details-description-details", children: ["\u20B9", purchasePrice] })] }), (0, jsx_runtime_1.jsxs)("p", { className: "vehicle-details-description", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Registration No : " }), (0, jsx_runtime_1.jsx)("span", { className: "vehicle-details-description-details", children: registrationNumber })] }), (0, jsx_runtime_1.jsxs)("p", { className: "vehicle-details-description", children: [(0, jsx_runtime_1.jsx)("strong", { children: "Rent Per Hour : " }), (0, jsx_runtime_1.jsxs)("span", { className: "vehicle-details-description-details", children: ["\u20B9", rentPricePerHour] })] })] }), (0, jsx_runtime_1.jsx)("div", { className: "N_vehicle-update-buttons", children: (0, jsx_runtime_1.jsxs)("div", { className: "N_update_buttons", children: [(0, jsx_runtime_1.jsx)(Button_1.default, { label: (0, jsx_runtime_1.jsx)(lucide_react_1.Pencil, { size: 30 }), onClick: onUpdate }), (0, jsx_runtime_1.jsx)(Button_1.default, { label: (0, jsx_runtime_1.jsx)(lucide_react_1.Archive, { size: 30 }), onClick: onArchieve })] }) })] }), (0, jsx_runtime_1.jsx)(PopUp_1.default, { isOpen: imagePopUpEnlarge, setIsOpen: setImagePopUpEnlarge, height: "90%", width: "85%", bodyContentHeight: true, children: (0, jsx_runtime_1.jsx)(ImageSlider_1.default, { children: images.map(function (image) { return ((0, jsx_runtime_1.jsx)("img", { className: "image-slider-image", alt: image, src: image })); }), imagesLength: images.length }) })] }));
};
exports.default = ProductRowCard;
