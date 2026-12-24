import { describe, it, expect } from "vitest";
import { calculateLineCost, calculatePortfolio, monthlyListCost } from "@/lib/cost-engine";
import { MODEL_CATALOG } from "@/lib/models";

describe("cost-engine", () => {
  it("never double-counts levers (sum of all levers equals current minus meterline cost)", () => {
    const res = calculateLineCost({
      id: "1",
      name: "Ticket tagger",
      provider: "openai",
      modelId: "gpt-4o",
      requestsPerMonth: 100_000,
      avgInputTokens: 1_000,
      avgOutputTokens: 200,
      taskType: "classification",
      qualityRequirement: "good_enough",
      repeatedPrefixShare: 0.5,
      batchableShare: 0.5,
      inferredFields: [],
    });

    const totalLevers =
      res.levers.downgrade +
      res.levers.caching +
      res.levers.batch +
      res.levers.routing +
      res.levers.committedCapacity;

    expect(res.currentMonthlyCost - res.meterlineMonthlyCost).toBeCloseTo(totalLevers, 4);
  });

  it("keeps frontier-tier model when must_stay_frontier is required", () => {
    const res = calculateLineCost({
      id: "2",
      name: "Core agent",
      provider: "openai",
      modelId: "gpt-4o",
      requestsPerMonth: 10_000,
      avgInputTokens: 2_000,
      avgOutputTokens: 500,
      taskType: "agentic",
      qualityRequirement: "must_stay_frontier",
      repeatedPrefixShare: 0,
      batchableShare: 0,
      inferredFields: [],
    });

    expect(res.recommendedModel.taskQuality.agentic).toBe(3);
  });

  it("applies zero batch savings when batchableShare is 0", () => {
    const res = calculateLineCost({
      id: "3",
      name: "Realtime chat",
      provider: "anthropic",
      modelId: "claude-sonnet-4",
      requestsPerMonth: 25_000,
      avgInputTokens: 1_200,
      avgOutputTokens: 400,
      taskType: "chat",
      qualityRequirement: "good_enough",
      repeatedPrefixShare: 0.4,
      batchableShare: 0,
      inferredFields: [],
    });

    expect(res.levers.batch).toBe(0);
  });

  it("applies zero caching savings when repeatedPrefixShare is 0", () => {
    const res = calculateLineCost({
      id: "4",
      name: "One-shot summary",
      provider: "openai",
      modelId: "gpt-4o",
      requestsPerMonth: 5_000,
      avgInputTokens: 2_000,
      avgOutputTokens: 300,
      taskType: "summarisation",
      qualityRequirement: "cheapest_that_works",
      repeatedPrefixShare: 0,
      batchableShare: 0.5,
      inferredFields: [],
    });

    expect(res.levers.caching).toBe(0);
  });

  it("computes monthly list cost accurately from token counts", () => {
    const gpt4o = MODEL_CATALOG.find((m) => m.id === "gpt-4o")!;
    const cost = monthlyListCost(
      {
        id: "5",
        name: "Test",
        provider: "openai",
        modelId: "gpt-4o",
        requestsPerMonth: 1_000,
        avgInputTokens: 1_000,
        avgOutputTokens: 1_000,
        taskType: "chat",
        qualityRequirement: "good_enough",
        repeatedPrefixShare: 0,
        batchableShare: 0,
        inferredFields: [],
      },
      gpt4o
    );
    // 1M input ($2.50) + 1M output ($10.00) = $12.50
    expect(cost).toBeCloseTo(12.5, 4);
  });

  it("aggregates multiple workload lines cleanly in calculatePortfolio", () => {
    const summary = calculatePortfolio([
      {
        id: "a",
        name: "A",
        provider: "openai",
        modelId: "gpt-4o",
        requestsPerMonth: 10_000,
        avgInputTokens: 500,
        avgOutputTokens: 200,
        taskType: "chat",
        qualityRequirement: "good_enough",
        repeatedPrefixShare: 0.2,
        batchableShare: 0,
        inferredFields: [],
      },
      {
        id: "b",
        name: "B",
        provider: "anthropic",
        modelId: "claude-sonnet-4",
        requestsPerMonth: 20_000,
        avgInputTokens: 800,
        avgOutputTokens: 100,
        taskType: "classification",
        qualityRequirement: "cheapest_that_works",
        repeatedPrefixShare: 0.5,
        batchableShare: 1.0,
        inferredFields: [],
      },
    ]);

    expect(summary.lines).toHaveLength(2);
    expect(summary.totalAnnualSavings).toBeCloseTo(summary.totalMonthlySavings * 12, 4);
  });
});
