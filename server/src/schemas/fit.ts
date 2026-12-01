import { z } from "zod";

// What the client sends: a CV and a job posting, both as plain text.
export const FitRequestSchema = z.object({
  cvText: z.string().min(1, "CV text is required").max(20000),
  postingText: z.string().min(1, "Posting text is required").max(20000),
});

// What the model returns, and what the endpoint returns on success.
export const FitResultSchema = z.object({
  score: z.number().int().min(1).max(5),
  strengths: z.array(z.string()).max(5),
  gaps: z.array(z.string()).max(5),
});

export type FitRequest = z.infer<typeof FitRequestSchema>;
export type FitResult = z.infer<typeof FitResultSchema>;
