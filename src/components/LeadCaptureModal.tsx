"use client";

import React, { useState } from "react";
import { WorkloadLine } from "@/lib/schema";
import { X, CheckCircle2 } from "lucide-react";

interface Props {
  lines: WorkloadLine[];
  onClose: () => void;
}

export default function LeadCaptureModal({ lines, onClose }: Props) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, role, lines }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Could not save report.");
      } else {
        setShareUrl(data.shareUrl);
      }
    } catch {
      setError("Network error while saving report.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl relative">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>

        {shareUrl ? (
          <div className="space-y-4 text-center py-4">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="text-lg font-semibold text-slate-900">Report Saved</h3>
            <p className="text-xs text-slate-600">
              Your email and company name are stripped from this public share link:
            </p>
            <input
              readOnly
              value={shareUrl}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-800"
            />
            <button
              onClick={onClose}
              className="w-full py-2 rounded-lg bg-slate-900 text-white text-sm font-medium"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">Save & Share Report</h3>
            <p className="text-xs text-slate-600">
              We&apos;ll generate a public link with your email and company stripped out.
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Work Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Company (optional)</label>
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Role (optional)</label>
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            {error && <p className="text-xs text-rose-600">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Generate Shareable Link"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
