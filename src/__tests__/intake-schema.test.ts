import { describe, it, expect } from "vitest";
import { IntakeResponseSchema } from "@/lib/schema";

describe("intake-schema", () => {
  it("accepts valid structured LLM intake output", () => {
    const parsed = IntakeResponseSchema.safeParse({
      lines: [
        {
          id: "l1",
          name: "Support bot",
          provider: "openai",
          modelId: "gpt-4o",
          requestsPerMonth: 40_000,
          avgInputTokens: 1_500,
          avgOutputTokens: 300,
          taskType: "chat",
          qualityRequirement: "good_enough",
          repeatedPrefixShare: 0.4,
          batchableShare: 0,
          inferredFields: ["avgInputTokens"],
        },
      ],
      assumptions: ["Assumed 40% repeated system prompt"],
    });

    expect(parsed.success).toBe(true);
  });

  it("rejects empty lines array", () => {
    const parsed = IntakeResponseSchema.safeParse({ lines: [] });
    expect(parsed.success).toBe(false);
  });

  it("rejects out-of-range share values", () => {
    const parsed = IntakeResponseSchema.safeParse({
      lines: [
        {
          id: "l2",
          name: "Bad share",
          provider: "openai",
          modelId: "gpt-4o",
          requestsPerMonth: 1_000,
          avgInputTokens: 500,
          avgOutputTokens: 100,
          taskType: "chat",
          qualityRequirement: "good_enough",
          repeatedPrefixShare: 1.5,
          batchableShare: 0,
          inferredFields: [],
        },
      ],
    });
    expect(parsed.success).toBe(false);
  });
});
