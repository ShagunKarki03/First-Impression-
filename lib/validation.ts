import { z } from "zod";

const insightIdSchema = z.enum([
  "vibe",
  "movieCharacter",
  "guessedCareer",
  "aesthetic",
  "mainCharacterEnergy",
  "celebrityLookalike",
  "firstDate",
  "wildcard",
]);

export const insightCardSchema = z.object({
  id: insightIdSchema,
  title: z.string().min(1),
  answer: z.string().min(1),
  explanation: z.string().min(1),
  icon: z.string().min(1),
});

export const analysisResultSchema = z.object({
  summary: z.string().min(1),
  insights: z.array(insightCardSchema).length(8),
});

export const analyzeRequestSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("photo"),
    image: z
      .string()
      .min(1, "Image is required")
      .refine(
        (value) => value.startsWith("data:image/"),
        "Image must be a valid data URI",
      ),
  }),
  z.object({
    type: z.literal("text"),
    description: z
      .string()
      .trim()
      .min(50, "Description must be at least 50 characters")
      .max(500, "Description must be at most 500 characters"),
  }),
]);

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
