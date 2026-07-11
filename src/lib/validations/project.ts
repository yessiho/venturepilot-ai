import { z } from "zod";

export const projectSchema = z.object({
  name: z
    .string()
    .min(3, "Project name is required"),

  description: z
    .string()
    .min(10, "Please describe your startup idea."),

  industry: z
    .string()
    .min(2, "Industry is required"),

  stage: z.string(),

  target_market: z.string().optional(),

  problem: z.string().optional(),

  solution: z.string().optional(),
});

export type ProjectInput = z.infer<
  typeof projectSchema
>;