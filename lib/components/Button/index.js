"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
require("./button.css");
var Button = function (_a) {
    var label = _a.label, _b = _a.type, type = _b === void 0 ? "" : _b, onClick = _a.onClick;
    var buttonclass = "btn ".concat(type);
    return ((0, jsx_runtime_1.jsx)("button", { className: buttonclass, onClick: onClick, children: label }));
};
exports.default = Button;
