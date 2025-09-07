"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
require("./accordion.css");
var Accordion = function (_a) {
    var header = _a.header, _b = _a.defaultStatus, defaultStatus = _b === void 0 ? "open" : _b, children = _a.children, minheight = _a.minheight;
    var _c = (0, react_1.useState)(defaultStatus === "open" ? true : false), isExpanded = _c[0], setIsExpanded = _c[1];
    var toggleAccordion = function () {
        setIsExpanded(!isExpanded);
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "accordion", children: [(0, jsx_runtime_1.jsxs)("div", { className: "accordionheader", children: [(0, jsx_runtime_1.jsx)("div", { className: "accordionheadertitle", children: header }), (0, jsx_runtime_1.jsx)("button", { className: "accordiontogglebutton", onClick: toggleAccordion, children: isExpanded ? "-" : "+" })] }), isExpanded && ((0, jsx_runtime_1.jsx)("div", { className: "accordionbody", style: { minHeight: minheight }, children: (0, jsx_runtime_1.jsx)("div", { className: "accordionbodycontent", children: children }) }))] }));
};
exports.default = Accordion;
