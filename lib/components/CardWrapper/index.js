"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
require("./cardwrapper.css");
var CardWrapper = function (_a) {
    var children = _a.children, height = _a.height, border = _a.border;
    return ((0, jsx_runtime_1.jsx)("div", { className: "card-wrapper", style: { height: height, border: border }, children: children }));
};
exports.default = CardWrapper;
