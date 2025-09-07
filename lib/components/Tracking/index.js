"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = __importDefault(require("react"));
require("./tracking.css");
var Beenhere_1 = __importDefault(require("@mui/icons-material/Beenhere"));
var Construction_1 = __importDefault(require("@mui/icons-material/Construction"));
var AirplaneTicket_1 = __importDefault(require("@mui/icons-material/AirplaneTicket"));
var DoneOutline_1 = __importDefault(require("@mui/icons-material/DoneOutline"));
var DoneAll_1 = __importDefault(require("@mui/icons-material/DoneAll"));
var Cancel_1 = __importDefault(require("@mui/icons-material/Cancel"));
var Tracking = function (_a) {
    var status = _a.status;
    var steps = [
        { id: 1, label: "booked", icon: (0, jsx_runtime_1.jsx)(Beenhere_1.default, {}) },
        { id: 2, label: "UnderPreparation", icon: (0, jsx_runtime_1.jsx)(Construction_1.default, {}) },
        { id: 3, label: "readyForDelivery", icon: (0, jsx_runtime_1.jsx)(AirplaneTicket_1.default, {}) },
        { id: 4, label: "Delivered", icon: (0, jsx_runtime_1.jsx)(DoneOutline_1.default, {}) },
        { id: 5, label: "completed", icon: (0, jsx_runtime_1.jsx)(DoneAll_1.default, {}) },
        { id: 6, label: "cancelled", icon: (0, jsx_runtime_1.jsx)(Cancel_1.default, {}) },
    ];
    var normalizedStatus = status;
    var currentStep = steps.findIndex(function (step) { return step.label === normalizedStatus; });
    var MainSteps = normalizedStatus === "cancelled"
        ? steps.filter(function (step) { return step.label === "booked" || step.label === "cancelled"; })
        : steps.filter(function (step) { return step.label !== "cancelled"; });
    return ((0, jsx_runtime_1.jsx)("div", { className: "workflow-container", children: (0, jsx_runtime_1.jsx)("div", { className: "workflow-steps-container", children: (0, jsx_runtime_1.jsx)("div", { className: "workflow-steps", children: MainSteps.map(function (step, index) { return ((0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "workflow-step-container ".concat(index < currentStep ? "completed" : "", " ").concat(index === currentStep ? "active" : "", " ").concat(step.label === "cancelled" ? "cancelled" : ""), children: [(0, jsx_runtime_1.jsx)("button", { className: "workflow-step ".concat(index <= currentStep ? "completed" : ""), disabled: index > currentStep, children: (0, jsx_runtime_1.jsx)("div", { className: "icon-container", children: step.icon }) }), (0, jsx_runtime_1.jsx)("div", { className: "workflow-label", children: step.label })] }), index < MainSteps.length - 1 && ((0, jsx_runtime_1.jsx)("div", { className: "workflow-line" }))] }, step.id)); }) }) }) }));
};
exports.default = Tracking;
