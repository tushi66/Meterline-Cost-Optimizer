import { createClient } from "@supabase/supabase-js";
import { WorkloadLine } from "./schema";

export interface SavedReport {
  id: string;
  createdAt: string;
  email: string;
  company?: string;
  role?: string;
  monthlySpendBand?: string;
  lines: WorkloadLine[];
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey)
    : null;

// Fallback in-memory map for local dev when Supabase env vars are unset
const memoryStore = new Map<string, SavedReport>();

export async function saveReport(report: SavedReport): Promise<SavedReport> {
  if (!supabase) {
    memoryStore.set(report.id, report);
    return report;
  }

  const { error } = await supabase.from("reports").insert({
    id: report.id,
    created_at: report.createdAt,
    email: report.email,
    company: report.company ?? null,
    role: report.role ?? null,
    monthly_spend_band: report.monthlySpendBand ?? null,
    lines: report.lines,
  });

  if (error) {
    throw new Error(`Database insert failed: ${error.message}`);
  }

  return report;
}

export async function getPublicReport(
  id: string
): Promise<Omit<SavedReport, "email" | "company"> | null> {
  if (!supabase) {
    const report = memoryStore.get(id);
    if (!report) return null;
    return {
      id: report.id,
      createdAt: report.createdAt,
      role: report.role,
      monthlySpendBand: report.monthlySpendBand,
      lines: report.lines,
    };
  }

  const { data, error } = await supabase
    .from("reports")
    .select("id, created_at, role, monthly_spend_band, lines")
    .eq("id", id)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    createdAt: data.created_at,
    role: data.role ?? undefined,
    monthlySpendBand: data.monthly_spend_band ?? undefined,
    lines: data.lines as WorkloadLine[],
  };
}