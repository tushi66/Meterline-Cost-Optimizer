"use client";

import React, { useState } from "react";
import { WorkloadLine } from "@/lib/schema";
import { Sparkles, AlertCircle } from "lucide-react";

interface Props {
  onExtracted: (lines: WorkloadLine[]) => void;
}

export default function IntakePanel({ onExtracted }: Props) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: text }),
      });
      const data = await res.json();
      if (!res.ok || data.fallback) {
        setError(data.error ?? "AI intake unavailable. Please use the manual form below.");
      } else if (Array.isArray(data.lines)) {
        onExtracted(data.lines);
      }
    } catch {
      setError("Network error calling AI intake. Please use the manual form below.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-4 h-4 text-brand-600" />
        <h2 className="text-sm font-semibold text-slate-900">
          Plain-English Workload Intake (Optional AI)
        </h2>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          rows={2}
          maxLength={1500}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='e.g., "We run a support bot on GPT-4o (~40k chats/month, long system prompt) and a nightly job tagging 200k tickets."'
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500">{text.length}/1500 chars</span>
          <button
            type="submit"
            disabled={loading || !text.trim()}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:opacity-50"
          >
            {loading ? "Extracting..." : "Parse Workload"}
          </button>
        </div>
      </form>
      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}
    </section>
  );
}
