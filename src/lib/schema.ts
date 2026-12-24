import { z } from "zod";

export const TaskTypeSchema = z.enum([
  "chat",
  "classification",
  "summarisation",
  "code_generation",
  "rag_qa",
  "agentic",
]);

export const QualityRequirementSchema = z.enum([
  "must_stay_frontier",
  "good_enough",
  "cheapest_that_works",
]);

export const ProviderIdSchema = z.enum([
  "openai",
  "anthropic",
  "google",
  "mistral",
  "deepseek",
  "groq_llama",
]);

export const WorkloadLineSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(120),
  provider: ProviderIdSchema,
  modelId: z.string().min(1),
  requestsPerMonth: z.number().int().positive().max(1_000_000_000),
  avgInputTokens: z.number().int().positive().max(2_000_000),
  avgOutputTokens: z.number().int().positive().max(200_000),
  taskType: TaskTypeSchema,
  qualityRequirement: QualityRequirementSchema,
  repeatedPrefixShare: z.number().min(0).max(1),
  batchableShare: z.number().min(0).max(1),
  inferredFields: z.array(z.string()).default([]),
});

export const IntakeResponseSchema = z.object({
  lines: z.array(WorkloadLineSchema).min(1).max(10),
  assumptions: z.array(z.string()).default([]),
});

export const LeadCaptureSchema = z.object({
  email: z.string().email(),
  company: z.string().max(120).optional(),
  role: z.string().max(120).optional(),
  monthlySpendBand: z.string().max(60).optional(),
  lines: z.array(WorkloadLineSchema).min(1).max(20),
});

export type TaskType = z.infer<typeof TaskTypeSchema>;
export type QualityRequirement = z.infer<typeof QualityRequirementSchema>;
export type ProviderId = z.infer<typeof ProviderIdSchema>;
export type WorkloadLine = z.infer<typeof WorkloadLineSchema>;
export type IntakeResponse = z.infer<typeof IntakeResponseSchema>;
export type LeadCaptureInput = z.infer<typeof LeadCaptureSchema>;
