import { QualityRequirement, WorkloadLine } from "./schema";
import { MODEL_CATALOG, ModelSpec } from "./models";

export interface LineCostBreakdown {
  lineId: string;
  name: string;
  currentModel: ModelSpec;
  recommendedModel: ModelSpec;
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  meterlineMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  levers: {
    downgrade: number;
    caching: number;
    batch: number;
    routing: number;
    committedCapacity: number;
  };
  reason: string;
  topThreeOptions: Array<{
    model: ModelSpec;
    monthlyCost: number;
    qualityScore: 1 | 2 | 3;
    tradeOff: string;
  }>;
}

export interface PortfolioSummary {
  lines: LineCostBreakdown[];
  currentMonthlyTotal: number;
  optimizedMonthlyTotal: number;
  meterlineMonthlyTotal: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
  leverTotals: {
    downgrade: number;
    caching: number;
    batch: number;
    routing: number;
    committedCapacity: number;
  };
}

const REQUIRED_SCORE: Record<QualityRequirement, 1 | 2 | 3> = {
  must_stay_frontier: 3,
  good_enough: 2,
  cheapest_that_works: 1,
};

export const ROUTING_EASY_SHARE = 0.7;
export const METERLINE_COMMITTED_DISCOUNT = 0.2;

export function monthlyListCost(line: WorkloadLine, model: ModelSpec): number {
  const inputM = (line.requestsPerMonth * line.avgInputTokens) / 1_000_000;
  const outputM = (line.requestsPerMonth * line.avgOutputTokens) / 1_000_000;
  return inputM * model.inputPer1M + outputM * model.outputPer1M;
}

/**
 * Deterministic cost optimization engine.
 * Strict non-double-counting order:
 * 1. Model downgrade (select cheapest model meeting task quality bar)
 * 2. Prompt caching (on the RECOMMENDED model's repeated input prefix)
 * 3. Batch pricing (on remaining post-cache cost for batchable share)
 * 4. Routing (70% easy sync traffic routed to cheapest eligible model)
 * 5. Meterline committed capacity (flat 20% off optimized list price)
 */
export function calculateLineCost(
  line: WorkloadLine,
  catalog: ModelSpec[] = MODEL_CATALOG
): LineCostBreakdown {
  const currentModel = catalog.find((m) => m.id === line.modelId) ?? catalog[0];
  const minQuality = REQUIRED_SCORE[line.qualityRequirement];

  const eligible = catalog
    .filter((m) => m.taskQuality[line.taskType] >= minQuality)
    .sort((a, b) => monthlyListCost(line, a) - monthlyListCost(line, b));

  const recommendedModel = eligible[0] ?? currentModel;
  const currentMonthlyCost = monthlyListCost(line, currentModel);

  // 1. Model downgrade
  const afterDowngrade = monthlyListCost(line, recommendedModel);
  const downgrade = Math.max(0, currentMonthlyCost - afterDowngrade);

  // 2. Prompt caching (only on recommended model's input tokens)
  const totalInputM = (line.requestsPerMonth * line.avgInputTokens) / 1_000_000;
  const cachedInputM = totalInputM * line.repeatedPrefixShare;
  const caching =
    cachedInputM *
    Math.max(0, recommendedModel.inputPer1M - recommendedModel.cacheReadPer1M);
  const afterCaching = Math.max(0, afterDowngrade - caching);

  // 3. Batch pricing (applied to remaining post-cache cost)
  const batch =
    afterCaching * line.batchableShare * recommendedModel.batchDiscount;
  const afterBatch = Math.max(0, afterCaching - batch);

  // 4. Routing (if a cheaper eligible model exists for 70% easy sync traffic)
  const syncShare = 1 - line.batchableShare;
  const smallestEligible = eligible[0] ?? recommendedModel;
  let routing = 0;
  if (smallestEligible.id !== recommendedModel.id && syncShare > 0) {
    const syncRemaining = afterBatch * syncShare;
    const altRatio =
      monthlyListCost(line, smallestEligible) /
      Math.max(0.0001, monthlyListCost(line, recommendedModel));
    routing = Math.max(0, syncRemaining * ROUTING_EASY_SHARE * (1 - altRatio));
  }

  const optimizedMonthlyCost = Math.max(0, afterBatch - routing);

  // 5. Committed capacity (flat 20% off optimized list price)
  const committedCapacity = optimizedMonthlyCost * METERLINE_COMMITTED_DISCOUNT;
  const meterlineMonthlyCost = Math.max(
    0,
    optimizedMonthlyCost - committedCapacity
  );

  const monthlySavings = Math.max(0, currentMonthlyCost - optimizedMonthlyCost);
  const annualSavings = monthlySavings * 12;

  const reason =
    downgrade > 0.01
      ? `Switching from ${currentModel.name} to ${recommendedModel.name} meets your ${line.qualityRequirement.replaceAll("_", " ")} bar for ${line.taskType.replaceAll("_", " ")} at a lower per-token cost.`
      : `Keeping ${currentModel.name} and applying caching/batching avoids quality loss on ${line.taskType.replaceAll("_", " ")}.`;

  const topThreeOptions = eligible.slice(0, 3).map((model, idx) => ({
    model,
    monthlyCost: monthlyListCost(line, model),
    qualityScore: model.taskQuality[line.taskType],
    tradeOff:
      idx === 0
        ? "Lowest cost meeting quality bar"
        : idx === 1
        ? "Balanced latency and accuracy"
        : "Higher quality headroom",
  }));

  return {
    lineId: line.id,
    name: line.name,
    currentModel,
    recommendedModel,
    currentMonthlyCost,
    optimizedMonthlyCost,
    meterlineMonthlyCost,
    monthlySavings,
    annualSavings,
    levers: { downgrade, caching, batch, routing, committedCapacity },
    reason,
    topThreeOptions,
  };
}

export function calculatePortfolio(
  lines: WorkloadLine[],
  catalog: ModelSpec[] = MODEL_CATALOG
): PortfolioSummary {
  const breakdowns = lines.map((line) => calculateLineCost(line, catalog));
  const currentMonthlyTotal = breakdowns.reduce(
    (sum, b) => sum + b.currentMonthlyCost,
    0
  );
  const optimizedMonthlyTotal = breakdowns.reduce(
    (sum, b) => sum + b.optimizedMonthlyCost,
    0
  );
  const meterlineMonthlyTotal = breakdowns.reduce(
    (sum, b) => sum + b.meterlineMonthlyCost,
    0
  );
  const totalMonthlySavings = Math.max(
    0,
    currentMonthlyTotal - optimizedMonthlyTotal
  );
  const leverTotals = breakdowns.reduce(
    (acc, b) => ({
      downgrade: acc.downgrade + b.levers.downgrade,
      caching: acc.caching + b.levers.caching,
      batch: acc.batch + b.levers.batch,
      routing: acc.routing + b.levers.routing,
      committedCapacity: acc.committedCapacity + b.levers.committedCapacity,
    }),
    { downgrade: 0, caching: 0, batch: 0, routing: 0, committedCapacity: 0 }
  );

  return {
    lines: breakdowns,
    currentMonthlyTotal,
    optimizedMonthlyTotal,
    meterlineMonthlyTotal,
    totalMonthlySavings,
    totalAnnualSavings: totalMonthlySavings * 12,
    leverTotals,
  };
}
