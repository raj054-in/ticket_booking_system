import { Types } from "mongoose";
import { z } from "zod";

const objectIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Must be a valid MongoDB ObjectId")
  .transform((id) => new Types.ObjectId(id));

export const createShowSchema = z.object({
  movie: objectIdSchema,
  theater: objectIdSchema,
  location: z.string().min(1, "Location is required"),
  format: z.enum(["2D", "3D", "IMAX", "PVR PXL"]),
  audioType: z.string().optional(),
  startTime: z.string().min(1, "Start time is required"),
  date: z.string().min(1, "Date is required"),
  priceMap: z.record(z.string(), z.number().nonnegative()),
});

export const updateSeatStatusSchema = z.object({
  status: z.enum(["AVAILABLE", "BOOKED", "BLOCKED"]),
});

export type CreateShowInput = z.infer<typeof createShowSchema>;
export type UpdateSeatStatusInput = z.infer<typeof updateSeatStatusSchema>;
