"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var react_datepicker_1 = __importDefault(require("react-datepicker"));
require("react-datepicker/dist/react-datepicker.css");
require("./calendarwidget.css");
var CalendarWidget = function (_a) {
    var selectedDate = _a.selectedDate, onSelectedDate = _a.onSelectedDate;
    var _b = (0, react_1.useState)(false), open = _b[0], setOpen = _b[1];
    var handlePrevDate = function () {
        setOpen(false);
        return handleSelectingDate(new Date(selectedDate.setDate(selectedDate.getDate() - 1)));
    };
    var handleNextDate = function () {
        setOpen(false);
        return handleSelectingDate(new Date(selectedDate.setDate(selectedDate.getDate() + 1)));
    };
    var isToday = function () {
        setOpen(false);
        return handleSelectingDate(new Date());
    };
    var formatDate = function (date) {
        var day = String(date.getDate()).padStart(2, "0");
        var month = date.toLocaleString("default", { month: "short" });
        var year = date.getFullYear();
        return "".concat(day, " ").concat(month, " ").concat(year);
    };
    var handleSelectingDate = function (date) {
        if (date !== null) {
            setOpen(false);
            onSelectedDate(date);
        }
    };
    return ((0, jsx_runtime_1.jsx)("div", { className: "date-picker-input", children: (0, jsx_runtime_1.jsx)(react_datepicker_1.default, { selected: selectedDate, onChange: handleSelectingDate, open: open, onClickOutside: function () { return setOpen(!open); }, customInput: (0, jsx_runtime_1.jsxs)("div", { className: "cal-container", children: [(0, jsx_runtime_1.jsx)("button", { onClick: handlePrevDate, className: "cal-button", children: "<" }), (0, jsx_runtime_1.jsxs)("div", { className: "cal-input", onClick: function (e) { return e.preventDefault(); }, children: [(0, jsx_runtime_1.jsx)("div", { onClick: function () { return setOpen(true); }, children: formatDate(selectedDate) }), (0, jsx_runtime_1.jsx)("button", { className: "cal-today", onClick: isToday, children: "Today" })] }), (0, jsx_runtime_1.jsx)("button", { onClick: handleNextDate, className: "cal-button", children: ">" })] }) }) }));
};
exports.default = CalendarWidget;
