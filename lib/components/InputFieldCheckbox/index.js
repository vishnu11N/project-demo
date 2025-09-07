"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
require("./inputfieldcheckbox.css");
var InputFieldCheckbox = function (_a) {
    var label = _a.label, onChange = _a.onChange, checked = _a.checked;
    return ((0, jsx_runtime_1.jsxs)("div", { className: "filter", children: [(0, jsx_runtime_1.jsx)("input", { className: "filter-checkbox", type: "checkbox", name: label, onChange: onChange, checked: checked }), (0, jsx_runtime_1.jsx)("label", { className: "filter-name", children: label })] }));
};
exports.default = InputFieldCheckbox;
