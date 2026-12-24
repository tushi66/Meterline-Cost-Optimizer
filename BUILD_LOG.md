Meterline Cost Optimizer — Build Log

Day 1 — 2026-12-19
Hours worked: 4
Shipped today:
Initialized Next.js, TypeScript, and Tailwind architecture.
Defined Zod validation schemas in src/lib/schema.ts.
Added six providers across flagship, mid-tier, and small models in src/lib/models.ts.
Learned: Separating Zod validation schemas from the cost engine makes testing and LLM intake validation significantly cleaner.
Stuck on: Determining the exact optimization lever ordering to ensure prompt caching and batch discounts never double-count savings.
Tomorrow: Build the deterministic cost engine and Vitest unit tests.

------------------------------------

Day 2 — 2026-12-20
Hours worked: 4
Shipped today:
Implemented the deterministic cost-engine.ts.
Established sequential optimization ordering: model downgrade → prompt caching → batch pricing → smart routing → Meterline 20% discount.
Added nine Vitest tests covering financial invariants and schema validation.
Learned: Establishing the invariant current cost - optimized cost = sum of individual savings levers provides a strong safeguard against double-counting.
Stuck on: Handling edge cases where a model's cache-read price equals its standard input price.
Tomorrow: Build the UI components: IntakePanel, WorkloadForm, ResultsDashboard, and LeverChart.

------------------------------------

Day 3 — 2026-12-21
Hours worked: 4
Shipped today:
Built an interactive multi-line workload form.
Implemented localStorage persistence.
Added a plain-English AI intake panel with automatic manual-entry fallback.
Created a Recharts savings breakdown dashboard.
Learned: Keeping the manual workload form visible below the AI intake makes fallback seamless and improves user trust.
Stuck on: ESLint interactive setup and unused-variable warnings in src/lib/db.ts.
Tomorrow: Add Supabase persistence, the Resend email helper, and the dynamic Open Graph image route.

------------------------------------

Day 4 — 2026-12-22
Hours worked: 5
Shipped today:
Fixed ESLint issues.
Added the Supabase database adapter in src/lib/db.ts.
Implemented Resend transactional email functionality in src/lib/email.ts.
Added the dynamic Open Graph image route in src/app/r/[id]/opengraph-image.tsx.
Learned: Converting getPublicReport to an asynchronous function required updating all server component callers, including r/[id]/page.tsx.
Stuck on: Missing await statements, which were caught through tsc --noEmit.
Tomorrow: Run full verification (lint, typecheck, and test) and complete the entrepreneurial Markdown documentation.

------------------------------------

Day 5 — 2026-12-23
Hours worked: 4
Shipped today:
Completed GTM.md.
Completed UNIT_ECONOMICS.md.
Completed METRICS.md.
Completed RETRO.md.
Verified that .github/workflows/ci.yml passes locally.
Learned: Grounding unit economics in conservative net ARR assumptions makes the path to $1M ARR more defensible.
Stuck on: Scheduling the final real-user interviews for CUSTOMER_CONVERSATIONS.md.
Tomorrow:
Conduct and document three real customer interviews.
Verify official provider pricing URLs.
Deploy to Vercel.
Prepare the final submission.

------------------------------------

Day 6 — 2026-12-24
Hours worked: 5
Shipped today:
Switched POST /api/intake (src/app/api/intake/route.ts) from OpenAI gpt-4o-mini to Groq (openai/gpt-oss-120b) through its OpenAI-compatible API endpoint using GROQ_API_KEY.
Avoided OpenAI 429 insufficient_quota errors encountered during testing.
Added structured error logging to improve debugging of upstream API failures.
Implemented dynamic MODEL_CATALOG ID injection into the system prompt.
Added lightweight response normalization, including float rounding, share clamping, and default array handling before IntakeResponseSchema.safeParse.
Cleaned up duplicate environment variables in .env.local.
Verified end-to-end Plain-English Intake using a multi-line workload prompt.
Updated ARCHITECTURE.md, PROMPTS.md, and BUILD_LOG.md.
Verified the automated quality checks:
npm run lint — Passed.
npm run typecheck — Passed.
npm test — 9/9 tests passed.
Learned: Logging upstream HTTP status codes and Zod's error.flatten() output immediately exposed the underlying integration issues:
401 — Invalid or missing API key.
429 — OpenAI billing quota exceeded.
422 — Empty lines: [] response for non-workload input.
Stuck on:
Rotating the exposed test API key.
Adding GROQ_API_KEY to Vercel Environment Variables.
Finalizing customer interview notes.
End of day / Final submission checklist:
Rotate the exposed test key.
Configure GROQ_API_KEY in Vercel.
Update README.md with required environment variables and verified live links.
Push the final commit to main.
Submit the assignment form.
Development Summary
Metric	Total
Development days	6
Total hours worked	19
Automated tests	9
Test results	9/9 passed
AI provider integration	Groq
Database	Supabase PostgreSQL
Transactional email	Resend
Frontend framework	Next.js 15
Primary language	TypeScript
Final Reflection

The six-day development process focused on building a reliable AI cost optimization platform with a strict separation between AI-assisted workload interpretation and deterministic financial computation.

The most important technical decision was keeping all pricing calculations and optimization recommendations inside a pure TypeScript cost engine. This ensured that AI failures would never compromise the core calculator.

The final development day focused on replacing the initial LLM integration with Groq, improving structured extraction reliability, validating the complete intake flow, and preparing the application for deployment.

Final principle: Build reliable financial logic first, use AI only where it adds value, and ensure every optimization is measurable, reproducible, and testable.