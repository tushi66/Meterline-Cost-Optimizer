"use client";

import React from "react";
import { PortfolioSummary } from "@/lib/cost-engine";
import LeverChart from "./LeverChart";
import { TrendingDown, ArrowRight, Sparkles } from "lucide-react";

interface Props {
  summary: PortfolioSummary;
  onSaveClick: () => void;
}

export default function ResultsDashboard({ summary, onSaveClick }: Props) {
  const isHighSavings = summary.totalMonthlySavings >= 1000;
  const isAlreadyEfficient = summary.totalMonthlySavings < 50;

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase text-slate-500">Current Monthly Spend</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">
            ${summary.currentMonthlyTotal.toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <p className="text-xs font-medium uppercase text-slate-500">Optimized Monthly Spend</p>
          <p className="text-3xl font-bold text-emerald-600 mt-1">
            ${summary.optimizedMonthlyTotal.toFixed(2)}
          </p>
        </div>
        <div className="bg-brand-900 rounded-xl p-5 shadow-sm text-white">
          <p className="text-xs font-medium uppercase text-indigo-200 flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" /> Potential Annual Savings
          </p>
          <p className="text-3xl font-bold mt-1">
            ${summary.totalAnnualSavings.toFixed(0)}
          </p>
        </div>
      </div>

      {isHighSavings && (
        <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-indigo-950">
                You qualify for Meterline Committed Capacity (extra 20% off)
              </h3>
              <p className="text-xs text-indigo-800 mt-0.5">
                With ${summary.totalMonthlySavings.toFixed(0)}+/month in savings, Meterline can save an extra ${summary.leverTotals.committedCapacity.toFixed(2)}/month via routed committed capacity.
              </p>
            </div>
          </div>
          <button
            onClick={onSaveClick}
            className="shrink-0 px-4 py-2 rounded-lg bg-brand-600 text-white text-xs font-medium hover:bg-brand-700"
          >
            Book a Savings Review
          </button>
        </div>
      )}

      {isAlreadyEfficient && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-900">
          Your stack is already well-optimized (under $50/month in potential savings). Save your report to get alerted when provider prices drop.
        </div>
      )}

      <LeverChart leverTotals={summary.leverTotals} />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">Per-Workload Breakdown</h3>
        {summary.lines.map((line) => (
          <div
            key={line.lineId}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h4 className="font-semibold text-slate-900">{line.name}</h4>
                <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                  <span>{line.currentModel.name}</span>
                  <ArrowRight className="w-3 h-3" />
                  <span className="font-medium text-emerald-700">
                    {line.recommendedModel.name}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">
                  ${line.currentMonthlyCost.toFixed(2)} → ${line.optimizedMonthlyCost.toFixed(2)}/mo
                </p>
                <p className="text-sm font-bold text-emerald-600">
                  Save ${line.monthlySavings.toFixed(2)}/mo
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-700">{line.reason}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100">
              {line.topThreeOptions.map((opt) => (
                <div key={opt.model.id} className="rounded-lg bg-slate-50 p-2.5 text-xs">
                  <p className="font-medium text-slate-900">{opt.model.name}</p>
                  <p className="text-slate-600">${opt.monthlyCost.toFixed(2)}/mo</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{opt.tradeOff}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
