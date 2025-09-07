"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
require("./popup.css");
var PopUp = function (_a) {
    var children = _a.children, isOpen = _a.isOpen, setIsOpen = _a.setIsOpen, width = _a.width, height = _a.height, minWidth = _a.minWidth, minHeight = _a.minHeight, bodyContentHeight = _a.bodyContentHeight;
    return (isOpen && ((0, jsx_runtime_1.jsx)("div", { className: "popup-overlay", children: (0, jsx_runtime_1.jsx)("div", { className: "popup-content", style: { width: width, height: height, minHeight: minHeight, minWidth: minWidth }, children: (0, jsx_runtime_1.jsxs)("div", { className: "popup-body", children: [(0, jsx_runtime_1.jsx)("button", { className: "close-btn", onClick: function () { return setIsOpen(!isOpen); }, children: "\u00D7" }), (0, jsx_runtime_1.jsx)("div", { className: "popup-body-content", style: { height: bodyContentHeight ? "100%" : "" }, children: children })] }) }) })));
};
exports.default = PopUp;
