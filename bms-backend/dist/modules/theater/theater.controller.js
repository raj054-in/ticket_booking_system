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
exports.getTheaterByState = exports.getTheaterById = exports.getAllTheater = exports.createTheater = void 0;
const mongoose_1 = require("mongoose");
const theaterService = __importStar(require("./theater.service"));
const badRequest = (message) => Object.assign(new Error(message), { status: 400 });
const createTheater = async (req, res, next) => {
    try {
        const theater = await theaterService.createTheater(req.body);
        res.status(201).json(theater);
    }
    catch (error) {
        next(error);
    }
};
exports.createTheater = createTheater;
const getAllTheater = async (_req, res, next) => {
    try {
        const theaters = await theaterService.getAllTheater();
        res.status(200).json(theaters);
    }
    catch (error) {
        next(error);
    }
};
exports.getAllTheater = getAllTheater;
const getTheaterById = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose_1.Types.ObjectId.isValid(id)) {
            next(badRequest("id must be a valid MongoDB ObjectId"));
            return;
        }
        const theater = await theaterService.getTheaterById(id);
        if (!theater) {
            res.status(404).json({ message: "Theater not found" });
            return;
        }
        res.status(200).json(theater);
    }
    catch (error) {
        next(error);
    }
};
exports.getTheaterById = getTheaterById;
const getTheaterByState = async (req, res, next) => {
    try {
        const theaters = await theaterService.getTheaterByState(req.params.state);
        res.status(200).json(theaters);
    }
    catch (error) {
        next(error);
    }
};
exports.getTheaterByState = getTheaterByState;
