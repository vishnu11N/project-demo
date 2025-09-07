"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
require("./productlistcard.css");
var ProductListCard = function (_a) {
    var imagePath = _a.imagePath, category = _a.category, rentPricePerHour = _a.rentPricePerHour, description = _a.description, onClick = _a.onClick;
    var _b = (0, react_1.useState)(0), currentIndex = _b[0], setCurrentIndex = _b[1];
    var images = [];
    var carousellength = 0;
    if (Array.isArray(imagePath)) {
        images = imagePath;
        carousellength = images.length;
    }
    else if (typeof imagePath === "string") {
        images = [imagePath];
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
    return ((0, jsx_runtime_1.jsx)("div", { className: "card-container", children: (0, jsx_runtime_1.jsx)("center", { children: (0, jsx_runtime_1.jsxs)("div", { className: "card", children: [(0, jsx_runtime_1.jsxs)("div", { className: "card-image", children: [(0, jsx_runtime_1.jsx)("div", { className: "card-images", style: { transform: "translateX(-".concat(currentIndex * 100, "%)") }, children: images ? (images.map(function (image, index) { return ((0, jsx_runtime_1.jsx)("img", { className: "card-slide ".concat(index === currentIndex ? "active" : ""), src: image, alt: category, onClick: onClick }, index)); })) : ((0, jsx_runtime_1.jsx)("img", { className: "card-slide", src: typeof imagePath === "string" ? imagePath : "", alt: category, onClick: onClick })) }), carousellength > 1 && ((0, jsx_runtime_1.jsx)("div", { className: "card-dots", children: images.map(function (_, index) { return ((0, jsx_runtime_1.jsx)("span", { className: "dot ".concat(index === currentIndex ? "active" : ""), onClick: function () { return changeSlide(index); } }, index)); }) }))] }), (0, jsx_runtime_1.jsxs)("div", { className: "card-header", children: [(0, jsx_runtime_1.jsx)("h2", { className: "card-title", children: category }), (0, jsx_runtime_1.jsxs)("p", { className: "card-price", children: ["\u20B9", rentPricePerHour, "/hour"] })] }), (0, jsx_runtime_1.jsx)("div", { className: "card-description", children: (0, jsx_runtime_1.jsx)("p", { children: description }) })] }) }) }));
};
exports.default = ProductListCard;
