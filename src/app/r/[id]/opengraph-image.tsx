import { ImageResponse } from "next/og";
import { getPublicReport } from "@/lib/db";
import { calculatePortfolio } from "@/lib/cost-engine";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = await getPublicReport(id);
  const summary = report ? calculatePortfolio(report.lines) : null;

  const annualSavings = summary
    ? `$${Math.round(summary.totalAnnualSavings).toLocaleString("en-US")}`
    : "$—";

  const currentMonthly = summary
    ? `$${Math.round(summary.currentMonthlyTotal).toLocaleString("en-US")}/mo`
    : "—";

  const optimizedMonthly = summary
    ? `$${Math.round(summary.optimizedMonthlyTotal).toLocaleString("en-US")}/mo`
    : "—";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f172a",
          color: "#f8fafc",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#818cf8", fontWeight: 700 }}>
          Meterline LLM Cost Optimizer
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 32, color: "#94a3b8" }}>
            Estimated Annual Savings
          </div>
          <div style={{ fontSize: 112, fontWeight: 800, color: "#34d399" }}>
            {annualSavings}
          </div>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 28, color: "#cbd5e1" }}>
          <span>Current: {currentMonthly}</span>
          <span>Optimized: {optimizedMonthly}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}