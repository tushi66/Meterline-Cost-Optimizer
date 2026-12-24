import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const fromEmail =
  process.env.RESEND_FROM_EMAIL ?? "Meterline Reports <onboarding@resend.dev>";

const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function sendReportEmail(params: {
  to: string;
  shareUrl: string;
  annualSavings: number;
}): Promise<{ sent: boolean }> {
  if (!resend) return { sent: false };

  const savingsText = `$${Math.round(params.annualSavings).toLocaleString("en-US")}/year`;

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: params.to,
    subject: `Your Meterline LLM Cost Report (${savingsText} potential savings)`,
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #0f172a;">
        <h2>Your Meterline Optimization Report is ready</h2>
        <p>Estimated potential savings: <strong>${savingsText}</strong></p>
        <p>Share your public report (your email and company name are stripped automatically):</p>
        <p style="margin: 24px 0;">
          <a href="${params.shareUrl}" style="background:#4f46e5;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">
            View Public Report
          </a>
        </p>
        <p style="font-size: 12px; color: #64748b;">Link: ${params.shareUrl}</p>
      </div>
    `,
  });

  if (error) {
    console.error("Resend email error:", error);
    return { sent: false };
  }

  return { sent: true };
}