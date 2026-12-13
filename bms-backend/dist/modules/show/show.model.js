"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShowModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const seatSchema = new mongoose_1.default.Schema({
    number: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["AVAILABLE", "BOOKED", "BLOCKED"],
        default: "AVAILABLE",
        required: true,
    },
}, { _id: false });
const seatRowSchema = new mongoose_1.default.Schema({
    row: {
        type: String,
        required: true,
    },
    seats: {
        type: [seatSchema],
        required: true,
    },
}, { _id: false });
const showSchema = new mongoose_1.default.Schema({
    movie: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Movie",
        required: true,
    },
    theater: {
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "Theater",
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    format: {
        type: String,
        enum: ["2D", "3D", "IMAX", "PVR PXL"],
        required: true,
    },
    audioType: {
        type: String,
    },
    startTime: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
    },
    priceMap: {
        type: Map,
        of: Number,
        required: true,
    },
    seatLayout: {
        type: [seatRowSchema],
        required: true,
    },
}, { timestamps: true });
exports.ShowModel = mongoose_1.default.model("Show", showSchema);
