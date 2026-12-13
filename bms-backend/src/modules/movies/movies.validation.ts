import { z } from "zod";

export const createMovieZodSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  description: z.string().min(1, { message: "Description is required" }),
  duration: z.string().min(1, { message: "Duration is required" }),
  releaseDate: z
    .string()
    .refine((date) => !isNaN(Date.parse(date)), {
      message: "Release date must be valid",
    })
    .transform((date) => new Date(date)),
  languages: z.array(z.string()).min(1, {
    message: "At least one language is required",
  }),
  certification: z.string().min(1, { message: "Certification is required" }),
  posterUrl: z.string().url({ message: "Poster URL must be a valid URL" }),
  rating: z
    .number()
    .min(0, { message: "Rating must be at least 0" })
    .max(10, { message: "Rating cannot exceed 10" }),
  votes: z.number().min(0, { message: "Votes must be at least 0" }),
  formats: z.array(z.string()).optional(),
});

export type CreateMovieInput = z.infer<typeof createMovieZodSchema>;