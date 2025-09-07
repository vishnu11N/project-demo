"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
require("./textarea.css");
var Textarea = function (_a) {
    var label = _a.label, inputformValue = _a.inputformValue, onValueInput = _a.onValueInput, placeholder = _a.placeholder;
    var handleChange = function (e) {
        var inputValue = e.target.value;
        onValueInput(inputValue);
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "textarea-container", children: [(0, jsx_runtime_1.jsx)("label", { className: "textarea-label", children: label }), (0, jsx_runtime_1.jsx)("textarea", { className: "text-area-input", value: inputformValue, onChange: handleChange, placeholder: placeholder })] }));
};
exports.default = Textarea;
