"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
require("./search.css");
var SearchBox = function (_a) {
    var onClick = _a.onClick;
    var _b = (0, react_1.useState)(""), searchInput = _b[0], setSearchInput = _b[1];
    var handleSearchChange = function (e) {
        setSearchInput(e.target.value);
    };
    var handleSearchSubmit = function () {
        if (searchInput.trim()) {
            onClick(searchInput.trim());
        }
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "search-box", children: [(0, jsx_runtime_1.jsx)("input", { type: "text", placeholder: "SEARCH BY BOOKING ID", className: "search-input", onChange: handleSearchChange, value: searchInput }), (0, jsx_runtime_1.jsx)("button", { className: "search-button", onClick: handleSearchSubmit, children: (0, jsx_runtime_1.jsx)(lucide_react_1.Search, { className: "search-icon" }) })] }));
};
exports.default = SearchBox;
