"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
require("./imageslider.css");
var lucide_react_1 = require("lucide-react");
var lucide_react_2 = require("lucide-react");
var ImageSlider = function (_a) {
    var children = _a.children, multiple = _a.multiple, imagesLength = _a.imagesLength, border = _a.border, imageWidth = _a.imageWidth;
    var _b = (0, react_1.useState)(0), currentIndex = _b[0], setCurrentIndex = _b[1];
    var _c = (0, react_1.useState)(0), sliderWidth = _c[0], setSliderWidth = _c[1];
    var _d = (0, react_1.useState)(0), offset = _d[0], setOffset = _d[1];
    var totalSliderWidth = imagesLength * Number(imageWidth);
    var onLeftClick = function () {
        if (multiple) {
            setOffset(function (prevOffset) {
                return Math.min(Number(prevOffset) + Number(imageWidth), 0);
            });
        }
        else {
            setCurrentIndex(Math.max(currentIndex - 1, 0));
        }
    };
    var onRightClick = function () {
        if (multiple) {
            setOffset(function (prevOffset) {
                return Math.max(prevOffset - Number(imageWidth), -(totalSliderWidth - sliderWidth));
            });
        }
        else {
            setCurrentIndex(Math.min(currentIndex + 1, imagesLength - 1));
        }
    };
    (0, react_1.useEffect)(function () {
        var container = document.querySelector(".main-div");
        if (container) {
            setSliderWidth(container.offsetWidth);
        }
    }, [imagesLength, imageWidth]);
    return ((0, jsx_runtime_1.jsxs)("div", { className: "main-div", style: { border: border }, children: [multiple
                ? offset !== 0 && ((0, jsx_runtime_1.jsx)("div", { className: "left-arrow-slider", children: (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronLeft, { onClick: onLeftClick }) }))
                : currentIndex !== 0 && ((0, jsx_runtime_1.jsx)("div", { className: "left-arrow-slider", children: (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronLeft, { onClick: onLeftClick }) })), (0, jsx_runtime_1.jsx)("div", { className: "slides", style: multiple
                    ? {
                        transform: "translateX(".concat(offset, "px)"),
                    }
                    : { transform: "translateX(-".concat(currentIndex * 100, "%)") }, children: children }), multiple
                ? offset > -(totalSliderWidth - sliderWidth) && ((0, jsx_runtime_1.jsx)("div", { className: "right-arrow-slider", children: (0, jsx_runtime_1.jsx)(lucide_react_2.ChevronRight, { onClick: onRightClick }) }))
                : currentIndex !== imagesLength - 1 && ((0, jsx_runtime_1.jsx)("div", { className: "right-arrow-slider", children: (0, jsx_runtime_1.jsx)(lucide_react_2.ChevronRight, { onClick: onRightClick }) }))] }));
};
exports.default = ImageSlider;
