import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { LeadCaptureSchema } from "@/lib/schema";
import { saveReport } from "@/lib/db";
import { checkRateLimit } from "@/lib/rate-limit";
import { calculatePortfolio } from "@/lib/cost-engine";
import { sendReportEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a moment." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = LeadCaptureSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please provide a valid email and workload lines." },
      { status: 400 }
    );
  }

  const id = crypto.randomBytes(6).toString("hex");
  await saveReport({
    id,
    createdAt: new Date().toISOString(),
    ...parsed.data,
  });

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const shareUrl = `${baseUrl}/r/${id}`;
  const summary = calculatePortfolio(parsed.data.lines);

  const { sent } = await sendReportEmail({
    to: parsed.data.email,
    shareUrl,
    annualSavings: summary.totalAnnualSavings,
  });

  return NextResponse.json({ id, shareUrl, emailSent: sent }, { status: 201 });
}