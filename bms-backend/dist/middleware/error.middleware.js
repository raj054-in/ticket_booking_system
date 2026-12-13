"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorMiddleware = void 0;
const zod_1 = require("zod");
const isRecord = (value) => typeof value === "object" && value !== null;
const getStatusCode = (error) => {
    if (!isRecord(error)) {
        return 500;
    }
    const status = error.statusCode ?? error.status;
    return typeof status === "number" && Number.isInteger(status) && status >= 400 && status <= 599
        ? status
        : 500;
};
const errorMiddleware = (error, _req, res, next) => {
    if (res.headersSent) {
        next(error);
        return;
    }
    if (error instanceof zod_1.ZodError) {
        res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: error.issues.map((issue) => ({
                path: issue.path.join("."),
                message: issue.message,
            })),
        });
        return;
    }
    const statusCode = getStatusCode(error);
    const message = statusCode < 500 && error instanceof Error
        ? error.message
        : "Internal server error";
    if (statusCode >= 500) {
        console.error(error);
    }
    res.status(statusCode).json({
        success: false,
        message,
    });
};
exports.errorMiddleware = errorMiddleware;
