import { z } from "zod";

export const createTheaterSchema = z.object({
  name: z.string().min(1, "Theater name is required"),
  location: z.string().min(1, "Location is required"),
  logo: z.string().url("Logo must be a valid URL"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
});

export type CreateTheaterInput = z.infer<typeof createTheaterSchema>;
