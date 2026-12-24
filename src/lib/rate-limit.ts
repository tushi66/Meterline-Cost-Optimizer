const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const ipHits = new Map<string, number[]>();

let dailyDate = new Date().toISOString().slice(0, 10);
let dailySpendUsd = 0;

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const hits = (ipHits.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (hits.length >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSec = Math.ceil((WINDOW_MS - (now - hits[0])) / 1000);
    return { allowed: false, retryAfterSec };
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return { allowed: true, retryAfterSec: 0 };
}

export function checkDailyBudget(estimatedCostUsd = 0.01): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== dailyDate) {
    dailyDate = today;
    dailySpendUsd = 0;
  }
  const cap = Number(process.env.LLM_DAILY_SPEND_CAP_USD ?? "5.00");
  if (dailySpendUsd + estimatedCostUsd > cap) {
    return false;
  }
  dailySpendUsd += estimatedCostUsd;
  return true;
}
