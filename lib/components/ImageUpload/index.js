"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
require("./imageupload.css");
var index_1 = __importDefault(require("../Button/index"));
var cloud_upload_button_png_1 = __importDefault(require("./cloud-upload-button.png"));
var ImageUpload = function (_a) {
    var onUpload = _a.onUpload, onImagesUploaded = _a.onImagesUploaded, images = _a.images, setImages = _a.setImages, setImageFiles = _a.setImageFiles, imageFiles = _a.imageFiles;
    var handleImageChange = function (event) {
        var _a;
        var files = Array.from((_a = event.target.files) !== null && _a !== void 0 ? _a : []);
        var newImages = files.map(function (file) { return URL.createObjectURL(file); });
        setImages(function (prev) { return __spreadArray(__spreadArray([], prev, true), newImages, true); });
        setImageFiles(function (prev) { return __spreadArray(__spreadArray([], prev, true), files, true); });
        onImagesUploaded(__spreadArray(__spreadArray([], images, true), newImages, true), __spreadArray(__spreadArray([], imageFiles, true), files, true));
    };
    var handleUpload = function (event) {
        event.preventDefault();
        if (imageFiles.length === 0) {
            console.error("No images to upload.");
            return;
        }
        onUpload(imageFiles);
        setImages([]);
        setImageFiles([]);
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "image-upload-container", children: [(0, jsx_runtime_1.jsx)("div", { className: "image-Input", children: (0, jsx_runtime_1.jsxs)("label", { className: "file-upload-label", children: [(0, jsx_runtime_1.jsx)("input", { type: "file", accept: "image/*", multiple: true, onChange: handleImageChange, className: "file-upload-input" }), (0, jsx_runtime_1.jsx)("img", { className: "image-upload-icon", src: cloud_upload_button_png_1.default, alt: "Image-upload" })] }) }), (0, jsx_runtime_1.jsx)(index_1.default, { type: "primary", label: "Upload Image", onClick: handleUpload })] }));
};
exports.default = ImageUpload;
