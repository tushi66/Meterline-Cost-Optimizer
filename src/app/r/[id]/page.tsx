import { notFound } from "next/navigation";
import { getPublicReport } from "@/lib/db";
import { calculatePortfolio } from "@/lib/cost-engine";
import Link from "next/link";

export default async function SharedReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = await getPublicReport(id);
  if (!report) {
    notFound();
  }
  const summary = calculatePortfolio(report.lines);

  return (
    <main className="max-w-4xl mx-auto px-4 py-12 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">
          Shared LLM Optimization Report
        </h1>
        <Link
          href="/"
          className="text-sm font-medium text-brand-600 hover:underline"
        >
          Run your own →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-xs uppercase text-slate-500 font-medium">Current Monthly</p>
          <p className="text-2xl font-bold mt-1">${summary.currentMonthlyTotal.toFixed(2)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-xs uppercase text-slate-500 font-medium">Optimized Monthly</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">${summary.optimizedMonthlyTotal.toFixed(2)}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-xs uppercase text-slate-500 font-medium">Annual Savings</p>
          <p className="text-2xl font-bold text-brand-600 mt-1">${summary.totalAnnualSavings.toFixed(0)}</p>
        </div>
      </div>
      <p className="text-xs text-slate-500">
        Email and company details are stripped from public report URLs.
      </p>
    </main>
  );
}
