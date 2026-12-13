"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMovieZodSchema = void 0;
const zod_1 = require("zod");
exports.createMovieZodSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, { message: "Title is required" }),
    description: zod_1.z.string().min(1, { message: "Description is required" }),
    duration: zod_1.z.string().min(1, { message: "Duration is required" }),
    releaseDate: zod_1.z
        .string()
        .refine((date) => !isNaN(Date.parse(date)), {
        message: "Release date must be valid",
    })
        .transform((date) => new Date(date)),
    languages: zod_1.z.array(zod_1.z.string()).min(1, {
        message: "At least one language is required",
    }),
    certification: zod_1.z.string().min(1, { message: "Certification is required" }),
    posterUrl: zod_1.z.string().url({ message: "Poster URL must be a valid URL" }),
    rating: zod_1.z
        .number()
        .min(0, { message: "Rating must be at least 0" })
        .max(10, { message: "Rating cannot exceed 10" }),
    votes: zod_1.z.number().min(0, { message: "Votes must be at least 0" }),
    formats: zod_1.z.array(zod_1.z.string()).optional(),
});
