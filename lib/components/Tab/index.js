"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = __importStar(require("react"));
require("./tab.css");
var Tab = function (_a) {
    var children = _a.children, _b = _a.initialActiveTab, initialActiveTab = _b === void 0 ? 0 : _b;
    var _c = (0, react_1.useState)(initialActiveTab), activeTab = _c[0], setActiveTab = _c[1];
    (0, react_1.useEffect)(function () {
        setActiveTab(initialActiveTab);
    }, [initialActiveTab]);
    var handleTabClick = function (index) {
        setActiveTab(index);
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "tabs-container", children: [(0, jsx_runtime_1.jsx)("div", { className: "tabs-header", children: react_1.default.Children.map(children, function (child, index) {
                    if (react_1.default.isValidElement(child)) {
                        return ((0, jsx_runtime_1.jsx)("button", { className: "tab-button ".concat(activeTab === index ? "active" : ""), onClick: function () { return handleTabClick(index); }, children: "label" in child.props
                                ? child.props.label
                                : "Tab ".concat(index + 1) }, index));
                    }
                    return null;
                }) }), (0, jsx_runtime_1.jsx)("div", { className: "tabs-content", children: react_1.default.Children.map(children, function (child, index) {
                    return index === activeTab ? (0, jsx_runtime_1.jsx)("div", { className: "tab-body", children: child }) : null;
                }) })] }));
};
exports.default = Tab;
