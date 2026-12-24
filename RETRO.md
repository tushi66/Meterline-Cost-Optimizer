Meterline Cost Optimizer — Engineering Retrospective

Project: Meterline Cost Optimizer
Development Period: December 19–24, 2026
Stack: Next.js 15, TypeScript, Tailwind CSS, Groq, Supabase, Resend, Vitest

1. The Hardest Bug I Hit and How I Found It

The most challenging bug was preventing optimization savings from being double-counted when multiple levers were applied to the same workload.

The issue appeared when a workload had all three of the following:

A model downgrade from a more expensive frontier model.
A non-zero repeatedPrefixShare for prompt caching.
A non-zero batchableShare for batch pricing.

My initial implementation calculated caching savings using the original frontier model's input price. This overstated savings because the calculator had already recommended a cheaper model.

I identified the issue by writing a strict financial invariant test:

𝐶
current
−
𝐶
meterline
=
∑
𝑖
=
1
5
𝐿
𝑖

Where 
𝐿
𝑖
 represents the savings attributed to each optimization lever.

The invariant exposed discrepancies between the reported savings and the actual difference in monthly costs.

How I Fixed It

I redesigned calculateLineCost as a strictly sequential pipeline:

Model Downgrade: Select the cheapest eligible model meeting the required quality tier.
Prompt Caching: Apply cache-read pricing to eligible repeated input tokens using the recommended model's pricing.
Batch Pricing: Apply batch discounts to the remaining eligible spend.
Smart Routing: Route eligible synchronous traffic to cheaper models.
Meterline Committed Capacity: Apply the assumed 20% discount to the final optimized list price.

Each lever operates on the remaining spend rather than independently calculating savings against the original bill.

Key lesson: Financial optimization engines need explicit accounting invariants. A plausible-looking savings dashboard is not enough; every dollar of reported savings must reconcile with the actual cost reduction.

2. A Decision I Reversed During the Week

Two important decisions changed after testing exposed real-world failure scenarios.

Decision A: Keeping the Manual Form Visible

Initially, I considered making the AI-powered plain-English intake the primary entry point and hiding the manual workload editor until AI extraction completed.

However, testing revealed several failure scenarios:

Missing Groq API keys.
Upstream API timeouts.
Invalid JSON responses.
Zod validation failures.
Daily LLM budget exhaustion.

Hiding the manual editor meant that an optional AI feature could prevent users from accessing the core calculator.

I reversed the decision and kept the manual multi-line workload form visible and interactive beneath the intake panel.

This provides three benefits:

Users can calculate costs without AI.
AI-generated estimates can be reviewed and edited immediately.
The application remains functional when external services are unavailable.
Decision B: Switching from OpenAI to Groq

My original implementation used OpenAI gpt-4o-mini for workload extraction.

During testing, requests failed with:

429 insufficient_quota

The API account did not have sufficient prepaid billing configured.

Rather than allowing an external billing requirement to block the product demo, I switched the intake endpoint to Groq's OpenAI-compatible API using:

openai/gpt-oss-120b

I retained the existing structured JSON response approach, Zod validation, rate limiting, and fallback behavior.

This allowed me to preserve the application's AI integration architecture while changing the upstream provider.

Key lesson: Optional infrastructure should never become a hard dependency for a product's primary value proposition.

3. How My Intake Prompt Evolved

My first system prompt simply instructed the model to:

Extract workloads as JSON.

This was insufficient.

When given a description such as:

We run a support bot on GPT-4o with approximately 40,000 chats per month and a nightly job tagging 200,000 tickets.

The model frequently omitted important fields, including:

avgInputTokens
avgOutputTokens
repeatedPrefixShare
batchableShare

These omissions caused Zod validation failures.

Iteration 1: Explicit Structured Output

I rewrote the prompt to specify:

Exact JSON field names.
Valid provider identifiers.
Supported task types.
Quality requirement enums.
Required numeric fields.
Share values between zero and one.
Explicit inferredFields tracking.

This improved consistency and made missing information easier to identify.

Iteration 2: Dynamic Model Catalog Injection

I then integrated the prompt directly with MODEL_CATALOG from:

src/lib/models.ts

Instead of relying on the LLM's knowledge of available models, the system prompt receives the currently supported provider/model ID combinations dynamically.

I also added response normalization before:

IntakeResponseSchema.safeParse

Normalization handles:

Missing IDs.
Floating-point values.
Share values outside the supported range.
Missing optional arrays.

I added structured error logging for upstream status codes and parsed.error.flatten().

This helped distinguish API authentication failures, quota errors, malformed responses, and descriptions that did not contain identifiable workloads.

Key lesson: Reliable AI integrations require more than a good prompt. They need explicit schemas, controlled vocabularies, validation, observability, and graceful failure handling.

4. How I Used AI Coding Tools

I used AI coding assistance throughout development, primarily to accelerate implementation and reduce repetitive setup work.

Where AI Helped

AI assistance was used for:

Initial Next.js and TypeScript project scaffolding.
Tailwind dashboard component development.
Initial Vitest test structure.
Groq API integration changes.
Documentation organization and refinement.
Debugging suggestions during implementation.
What I Verified Manually

I did not treat generated code as automatically correct.

I independently checked important implementation details.

Area	Verification
Cost Engine	Reviewed sequential optimization logic and financial invariants
Unit Tests	Ran Vitest tests covering cost calculations and schema validation
Code Quality	Used ESLint to identify unused variables in src/lib/db.ts
Type Safety	Used tsc --noEmit to identify a missing await
Supabase	Updated server component callers after making getPublicReport asynchronous
AI Integration	Tested the Groq intake pipeline with a real multi-line workload description
CI	Verified lint, typecheck, and test commands locally

One particularly useful example was the transition from synchronous to asynchronous report retrieval.

Changing getPublicReport to use the Supabase adapter required updating its server component callers. TypeScript caught a missing await in:

src/app/r/[id]/page.tsx

This reinforced the importance of treating type checking as part of the development workflow rather than something performed only before submission.

Key lesson: AI coding tools are most valuable as implementation accelerators, not substitutes for engineering judgment, testing, or code ownership.

5. Self-Rating

I evaluated the project across five dimensions.

Dimension	Rating	Assessment
Discipline	7/10	Core application, tests, CI, and documentation completed; daily commit consistency can improve
Code Quality	8/10	Clear separation between schemas, cost engine, API routes, and UI
Design Sense	8/10	Clear dashboard KPIs, savings visualization, and useful optimization breakdown
Problem-Solving	8/10	Resolved double-counting, API quota issues, and asynchronous data-access errors
Product Thinking	8/10	Privacy-conscious sharing, bounded AI usage, and lead-generation workflow
Overall Self-Rating

<text>7.8/10</text>

The strongest aspect of the project is the deterministic financial engine and its separation from the LLM integration.

The main areas for improvement are customer discovery, production deployment verification, and operational reliability at higher traffic volumes.

6. What I Would Improve With Another Week

If I had another week, I would prioritize the following improvements:

1. Real Customer Validation

Conduct three to five interviews with engineering leads, founders, or developers who actively pay LLM API bills.

Focus on understanding:

How they currently monitor LLM spending.
Which optimization strategies they already use.
Whether they trust estimated savings.
What evidence they need before changing production models.
Whether they would pay for automated optimization.
2. Actual Usage Imports

Add CSV imports for provider billing and usage exports.

This would reduce dependence on manually estimated token counts and make savings reports more credible.

3. Automated Pricing Updates

Move the model pricing catalog toward a versioned data source with scheduled verification.

This would reduce the risk of stale pricing producing misleading recommendations.

4. Production Observability

Introduce structured monitoring for:

AI intake latency.
Intake fallback rate.
Schema validation failures.
Daily LLM spend.
Report creation failures.
Public report traffic.
5. Stronger Model Quality Validation

Build customer-representative evaluation datasets for classification, summarization, coding, RAG, and agentic workloads.

This would make quality-tier assignments more defensible than relying exclusively on public benchmarks and engineering judgment.

7. Final Reflection

Building Meterline reinforced an important engineering principle: AI does not need to power every part of an AI product.

The most valuable use of the LLM in this application is understanding an unstructured description of a customer's workload.

Once the workload is structured, conventional software engineering should take over.

The pricing catalog, quality matching, optimization pipeline, financial calculations, and savings reconciliation should all remain deterministic, testable, and auditable.

The project also reinforced the importance of graceful degradation. A product that calculates costs should not stop working simply because an optional AI API is unavailable.

My biggest takeaway: Use AI where interpretation is difficult, and deterministic engineering wherever correctness matters.