"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
require("./inputfieldtextbox.css");
var InputField = function (_a) {
    var label = _a.label, inputType = _a.inputType, _b = _a.inputformValue, inputformValue = _b === void 0 ? "" : _b, onValueInput = _a.onValueInput, placeholder = _a.placeholder, isUpdateDisabled = _a.isUpdateDisabled;
    var _c = (0, react_1.useState)(""), error = _c[0], setError = _c[1];
    (0, react_1.useEffect)(function () {
        if (isUpdateDisabled) {
            setError("* Can not Update Price due to active bookings");
        }
    }, [isUpdateDisabled]);
    var validateNumberAndAlphabetInput = function (inputValue) {
        return /^[a-zA-Z0-9]*$/.test(inputValue);
    };
    var validateLetterInput = function (inputValue) {
        return /^[a-zA-Z\s]*$/.test(inputValue);
    };
    var validateEmailInput = function (inputValue) {
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(inputValue);
    };
    var handleChange = function (e) {
        var inputValue = e.target.value;
        var isValid = true;
        if (inputType === "letter") {
            isValid = validateLetterInput(inputValue);
            if (!isValid) {
                setError("Invalid input: only letters are allowed.");
            }
            else {
                setError("");
            }
        }
        else if (inputType === "letterandnumber") {
            isValid = validateNumberAndAlphabetInput(inputValue);
            if (!isValid)
                setError("Invalid input: only letters and digits are allowed.");
            else {
                setError("");
            }
        }
        else if (inputType === "email") {
            isValid = validateEmailInput(inputValue);
            if (!isValid)
                setError("Invalid input: please enter a valid email.");
            else {
                setError("");
            }
        }
        if (isValid || inputType === "email") {
            onValueInput(inputValue);
        }
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "text-input-box", children: [(0, jsx_runtime_1.jsx)("label", { className: "input-label", children: label }), (0, jsx_runtime_1.jsxs)("div", { className: "input-value-error", children: [(0, jsx_runtime_1.jsx)("input", { type: inputType === "number" ? inputType : "text", value: inputformValue, onChange: handleChange, className: "Input-field-text", placeholder: placeholder, disabled: isUpdateDisabled }), error && (0, jsx_runtime_1.jsx)("p", { className: "error-message", children: error })] })] }));
};
exports.default = InputField;
