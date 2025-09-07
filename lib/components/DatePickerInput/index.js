"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
require("./datepickerinput.css");
var DatePickerInput = function (_a) {
    var label = _a.label, _b = _a.date, date = _b === void 0 ? "" : _b, setDateInput = _a.setDateInput, _c = _a.allowPastDates, allowPastDates = _c === void 0 ? true : _c;
    var _d = (0, react_1.useState)(""), error = _d[0], setError = _d[1];
    var today = new Date().toISOString().split("T")[0];
    var handleDateChange = function (e) {
        if (setDateInput) {
            setDateInput(e.target.value);
        }
    };
    (0, react_1.useEffect)(function () {
        if (date === "") {
            setError("");
        }
        else {
            setError("");
        }
    }, [date]);
    return ((0, jsx_runtime_1.jsxs)("div", { className: "date-input-container", children: [(0, jsx_runtime_1.jsx)("label", { className: "date-label", children: label }), (0, jsx_runtime_1.jsxs)("div", { className: "input-error", children: [(0, jsx_runtime_1.jsx)("input", { type: "date", value: date || "", onChange: handleDateChange, className: "date-input", min: allowPastDates ? undefined : today }), error && (0, jsx_runtime_1.jsx)("p", { className: "error-message", children: error })] })] }));
};
exports.default = DatePickerInput;
