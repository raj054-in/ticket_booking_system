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
exports.updateSeatStatus = exports.getShowById = exports.getShowsByMovieDate = exports.createShow = void 0;
const mongoose_1 = require("mongoose");
const showService = __importStar(require("./show.service"));
const badRequest = (message) => Object.assign(new Error(message), { status: 400 });
const createShow = async (req, res, next) => {
    try {
        const show = await showService.createShow(req.body);
        res.status(201).json(show);
    }
    catch (error) {
        next(error);
    }
};
exports.createShow = createShow;
const getShowsByMovieDate = async (req, res, next) => {
    try {
        const { movieId, date } = req.params;
        if (!mongoose_1.Types.ObjectId.isValid(movieId)) {
            next(badRequest("movieId must be a valid MongoDB ObjectId"));
            return;
        }
        const shows = await showService.getShowsByMovieDate(movieId, date);
        res.status(200).json(shows);
    }
    catch (error) {
        next(error);
    }
};
exports.getShowsByMovieDate = getShowsByMovieDate;
const getShowById = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose_1.Types.ObjectId.isValid(id)) {
            next(badRequest("id must be a valid MongoDB ObjectId"));
            return;
        }
        const show = await showService.getShowById(id);
        if (!show) {
            res.status(404).json({ message: "Show not found" });
            return;
        }
        res.status(200).json(show);
    }
    catch (error) {
        next(error);
    }
};
exports.getShowById = getShowById;
const updateSeatStatus = async (req, res, next) => {
    try {
        const { showId, row, seatNumber: seatNumberParam } = req.query;
        const seatNumber = Number(seatNumberParam);
        if (!mongoose_1.Types.ObjectId.isValid(showId)) {
            next(badRequest("showId must be a valid MongoDB ObjectId"));
            return;
        }
        if (!Number.isInteger(seatNumber) || seatNumber < 1) {
            next(badRequest("seatNumber must be a positive integer"));
            return;
        }
        const show = await showService.updateSeatStatus(showId, row, seatNumber, req.body.status);
        if (!show) {
            res.status(404).json({ message: "Show or seat not found" });
            return;
        }
        res.status(200).json(show);
    }
    catch (error) {
        next(error);
    }
};
exports.updateSeatStatus = updateSeatStatus;
