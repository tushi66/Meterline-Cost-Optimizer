"use client";

import React from "react";
import { MODEL_CATALOG } from "@/lib/models";
import { QualityRequirement, TaskType, WorkloadLine } from "@/lib/schema";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  lines: WorkloadLine[];
  onChange: (lines: WorkloadLine[]) => void;
}

export default function WorkloadForm({ lines, onChange }: Props) {
  function updateLine(index: number, patch: Partial<WorkloadLine>) {
    const next = [...lines];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  }

  function addLine() {
    onChange([
      ...lines,
      {
        id: `line-${Date.now()}`,
        name: "New Workload",
        provider: "openai",
        modelId: "gpt-4o",
        requestsPerMonth: 10_000,
        avgInputTokens: 1_000,
        avgOutputTokens: 300,
        taskType: "chat",
        qualityRequirement: "good_enough",
        repeatedPrefixShare: 0.2,
        batchableShare: 0,
        inferredFields: [],
      },
    ]);
  }

  function removeLine(index: number) {
    if (lines.length <= 1) return;
    onChange(lines.filter((_, i) => i !== index));
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Your LLM Workloads</h2>
        <button
          onClick={addLine}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          <Plus className="w-3.5 h-3.5" /> Add workload
        </button>
      </div>

      <div className="space-y-3">
        {lines.map((line, idx) => (
          <div
            key={line.id}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm grid grid-cols-1 md:grid-cols-6 gap-3"
          >
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1">Name</label>
              <input
                value={line.name}
                onChange={(e) => updateLine(idx, { name: e.target.value })}
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1">Current Model</label>
              <select
                value={line.modelId}
                onChange={(e) => {
                  const found = MODEL_CATALOG.find((m) => m.id === e.target.value);
                  if (found) {
                    updateLine(idx, { modelId: found.id, provider: found.provider });
                  }
                }}
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm bg-white"
              >
                {MODEL_CATALOG.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.providerLabel} — {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Task Type</label>
              <select
                value={line.taskType}
                onChange={(e) => updateLine(idx, { taskType: e.target.value as TaskType })}
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm bg-white"
              >
                <option value="chat">Chat</option>
                <option value="classification">Classification</option>
                <option value="summarisation">Summarisation</option>
                <option value="code_generation">Code Gen</option>
                <option value="rag_qa">RAG / Q&A</option>
                <option value="agentic">Agentic</option>
              </select>
            </div>

            <div className="flex items-end justify-end">
              <button
                onClick={() => removeLine(idx)}
                disabled={lines.length <= 1}
                aria-label="Remove workload"
                className="p-2 text-slate-400 hover:text-rose-600 disabled:opacity-30"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Requests / mo</label>
              <input
                type="number"
                min={1}
                value={line.requestsPerMonth}
                onChange={(e) =>
                  updateLine(idx, { requestsPerMonth: Math.max(1, Number(e.target.value)) })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Avg Input Tokens</label>
              <input
                type="number"
                min={1}
                value={line.avgInputTokens}
                onChange={(e) =>
                  updateLine(idx, { avgInputTokens: Math.max(1, Number(e.target.value)) })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Avg Output Tokens</label>
              <input
                type="number"
                min={1}
                value={line.avgOutputTokens}
                onChange={(e) =>
                  updateLine(idx, { avgOutputTokens: Math.max(1, Number(e.target.value)) })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Quality Bar</label>
              <select
                value={line.qualityRequirement}
                onChange={(e) =>
                  updateLine(idx, { qualityRequirement: e.target.value as QualityRequirement })
                }
                className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm bg-white"
              >
                <option value="must_stay_frontier">Must stay frontier</option>
                <option value="good_enough">Good enough is fine</option>
                <option value="cheapest_that_works">Cheapest that works</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Repeated Prefix ({Math.round(line.repeatedPrefixShare * 100)}%)
              </label>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={line.repeatedPrefixShare}
                onChange={(e) =>
                  updateLine(idx, { repeatedPrefixShare: Number(e.target.value) })
                }
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                24h Batchable ({Math.round(line.batchableShare * 100)}%)
              </label>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={line.batchableShare}
                onChange={(e) =>
                  updateLine(idx, { batchableShare: Number(e.target.value) })
                }
                className="w-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
