"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDb = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const connectDb = async function connectDb() {
    const mongoUri = process.env.MONGODB_URI ??
        process.env.MONGO_URI ??
        process.env.MONGO_CONNECTION_STRING;
    if (!mongoUri) {
        throw new Error("MongoDB URI is missing. Set MONGODB_URI in the backend .env file.");
    }
    try {
        await mongoose_1.default.connect(mongoUri);
        console.log("Connected to the MongoDB server");
    }
    catch (error) {
        console.error("Error while connecting the MongoDB server", error);
        throw error;
    }
};
exports.connectDb = connectDb;
