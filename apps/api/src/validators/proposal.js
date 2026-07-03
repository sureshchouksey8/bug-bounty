import { z } from "zod";

export const createProposalSchema = z.object({
  jobId: z.string().optional(),
  freelancerId: z.string().optional(),
  coverLetter: z.string().optional(),
  bidAmount: z.number().positive().optional(),
  estimatedDuration: z.string({ required_error: "estimated duration is required" })
}).passthrough();
