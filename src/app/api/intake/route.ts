import { NextRequest, NextResponse } from "next/server";
import { IntakeResponseSchema } from "@/lib/schema";
import { checkDailyBudget, checkRateLimit } from "@/lib/rate-limit";
import { MODEL_CATALOG } from "@/lib/models";

const MAX_INPUT_CHARS = 1500;

const ALLOWED_MODELS_LIST = MODEL_CATALOG.map(
  (m) => `${m.provider}:${m.id}`
).join(", ");

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  let body: { description?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const description = (body.description ?? "").trim();
  if (!description || description.length > MAX_INPUT_CHARS) {
    return NextResponse.json(
      { error: `Please enter between 1 and ${MAX_INPUT_CHARS} characters.` },
      { status: 400 }
    );
  }

  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        fallback: true,
        error: "AI intake is disabled (no API key configured). Please use the manual form below.",
      },
      { status: 503 }
    );
  }

  if (!checkDailyBudget(0.01)) {
    return NextResponse.json(
      {
        fallback: true,
        error: "Daily AI intake cap reached ($5/day). Please use the manual form below.",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        temperature: 0,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: [
              "You extract LLM workload lines into strict JSON with NO extra keys.",
              'Return shape: { "lines": [{ "id": "line-1", "name": "string", "provider": "openai|anthropic|google|mistral|deepseek|groq_llama", "modelId": "string", "requestsPerMonth": integer, "avgInputTokens": integer, "avgOutputTokens": integer, "taskType": "chat|classification|summarisation|code_generation|rag_qa|agentic", "qualityRequirement": "must_stay_frontier|good_enough|cheapest_that_works", "repeatedPrefixShare": number, "batchableShare": number, "inferredFields": string[] }], "assumptions": string[] }.',
              `Valid provider:modelId pairs ONLY: ${ALLOWED_MODELS_LIST}.`,
              "Rules:",
              "- requestsPerMonth, avgInputTokens, avgOutputTokens MUST be positive integers.",
              "- repeatedPrefixShare and batchableShare MUST be numbers between 0 and 1 (e.g., 0.3 for 30%).",
              "- Always include inferredFields (array of field names you estimated) and assumptions (array of strings).",
              "- If a user mentions a model not in the list, pick the closest matching provider:modelId from the list and note it in assumptions.",
            ].join("\n"),
          },
          { role: "user", content: description },
        ],
      }),
      signal: AbortSignal.timeout(12_000),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Groq API error:", response.status, errorText);
      return NextResponse.json(
        {
          fallback: true,
          error: `AI intake failed (${response.status}). Please edit your workload manually.`,
        },
        { status: 502 }
      );
    }

    const data = await response.json();
    const rawContent = data?.choices?.[0]?.message?.content ?? "{}";

    let json: Record<string, unknown>;
    try {
      json = JSON.parse(rawContent);
    } catch {
      console.error("Invalid JSON returned by Groq:", rawContent);
      return NextResponse.json(
        {
          fallback: true,
          error: "AI returned invalid JSON. Falling back to manual form.",
        },
        { status: 422 }
      );
    }

    // Light normalization so minor float/missing-array quirks don't fail Zod
    if (Array.isArray(json.lines)) {
      json.lines = json.lines.map((line: Record<string, unknown>, idx: number) => ({
        ...line,
        id: typeof line.id === "string" && line.id ? line.id : `line-${idx + 1}`,
        requestsPerMonth: Math.max(1, Math.round(Number(line.requestsPerMonth) || 10000)),
        avgInputTokens: Math.max(1, Math.round(Number(line.avgInputTokens) || 500)),
        avgOutputTokens: Math.max(1, Math.round(Number(line.avgOutputTokens) || 200)),
        repeatedPrefixShare: Math.min(1, Math.max(0, Number(line.repeatedPrefixShare) || 0)),
        batchableShare: Math.min(1, Math.max(0, Number(line.batchableShare) || 0)),
        inferredFields: Array.isArray(line.inferredFields) ? line.inferredFields : [],
      }));
    }
    if (!Array.isArray(json.assumptions)) {
      json.assumptions = [];
    }

    const parsed = IntakeResponseSchema.safeParse(json);
    if (!parsed.success) {
      console.error("Zod validation failed:", parsed.error.flatten(), "Raw:", rawContent);
      return NextResponse.json(
        {
          fallback: true,
          error: "AI output failed schema validation. Falling back to manual form.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json(parsed.data);
  } catch (err) {
    console.error("Intake route error:", err);
    return NextResponse.json(
      {
        fallback: true,
        error: "AI intake timed out or failed. Please edit your workload manually.",
      },
      { status: 502 }
    );
  }
}