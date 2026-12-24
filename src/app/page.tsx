"use client";

import React, { useEffect, useMemo, useState } from "react";
import { DEFAULT_WORKLOAD_LINES } from "@/lib/models";
import { WorkloadLine } from "@/lib/schema";
import { calculatePortfolio } from "@/lib/cost-engine";
import IntakePanel from "@/components/IntakePanel";
import WorkloadForm from "@/components/WorkloadForm";
import ResultsDashboard from "@/components/ResultsDashboard";
import LeadCaptureModal from "@/components/LeadCaptureModal";
import { Gauge } from "lucide-react";

const STORAGE_KEY = "meterline_workload_v1";

export default function HomePage() {
  const [lines, setLines] = useState<WorkloadLine[]>(() => {
    if (typeof window === "undefined") return DEFAULT_WORKLOAD_LINES;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore corrupt localStorage
    }
    return DEFAULT_WORKLOAD_LINES;
  });

  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Ignore storage quota errors
    }
  }, [lines]);

  const summary = useMemo(() => calculatePortfolio(lines), [lines]);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-600 text-white">
            <Gauge className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Meterline Cost Optimizer
            </h1>
            <p className="text-sm text-slate-600">
              Deterministic LLM spend breakdown across 6 providers with caching, batch, and routing math.
            </p>
          </div>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition-colors"
        >
          Save & Share Report
        </button>
      </header>

      <IntakePanel onExtracted={(newLines) => setLines(newLines)} />

      <WorkloadForm lines={lines} onChange={setLines} />

      <ResultsDashboard summary={summary} onSaveClick={() => setModalOpen(true)} />

      {modalOpen && (
        <LeadCaptureModal lines={lines} onClose={() => setModalOpen(false)} />
      )}
    </main>
  );
}