"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSeatStatusSchema = exports.createShowSchema = void 0;
const mongoose_1 = require("mongoose");
const zod_1 = require("zod");
const objectIdSchema = zod_1.z
    .string()
    .regex(/^[a-f\d]{24}$/i, "Must be a valid MongoDB ObjectId")
    .transform((id) => new mongoose_1.Types.ObjectId(id));
exports.createShowSchema = zod_1.z.object({
    movie: objectIdSchema,
    theater: objectIdSchema,
    location: zod_1.z.string().min(1, "Location is required"),
    format: zod_1.z.enum(["2D", "3D", "IMAX", "PVR PXL"]),
    audioType: zod_1.z.string().optional(),
    startTime: zod_1.z.string().min(1, "Start time is required"),
    date: zod_1.z.string().min(1, "Date is required"),
    priceMap: zod_1.z.record(zod_1.z.string(), zod_1.z.number().nonnegative()),
});
exports.updateSeatStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(["AVAILABLE", "BOOKED", "BLOCKED"]),
});
