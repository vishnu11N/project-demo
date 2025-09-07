"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
require("./singleselectdropdown.css");
var SingleSelectDropdown = function (_a) {
    var options = _a.options, optionlabel = _a.optionlabel, _b = _a.formselectedOption, formselectedOption = _b === void 0 ? "" : _b, label = _a.label, onSelect = _a.onSelect;
    var _c = (0, react_1.useState)(""), error = _c[0], setError = _c[1];
    var handleSelect = function (event) {
        var selectedValue = event.target.value;
        if (selectedValue === "") {
            setError("Please select Valid Input");
        }
        else {
            setError("");
            onSelect(selectedValue);
        }
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "drop-down-input", children: [(0, jsx_runtime_1.jsx)("label", { className: "input-label-dropdown", children: label }), (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("select", { value: formselectedOption, onChange: handleSelect, className: "select-options", children: [(0, jsx_runtime_1.jsx)("option", { value: "", disabled: true, children: optionlabel }), options.map(function (option) { return ((0, jsx_runtime_1.jsx)("option", { value: option, children: option }, option)); })] }), error && (0, jsx_runtime_1.jsx)("p", { className: "message-error", children: error })] })] }));
};
exports.default = SingleSelectDropdown;
