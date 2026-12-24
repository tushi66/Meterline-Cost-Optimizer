Meterline Cost Optimizer — Build Log

A six-day engineering development journal documenting the architecture, implementation, technical decisions, challenges, and progress behind Meterline Cost Optimizer.

Project: Meterline Cost Optimizer
Development Period: December 19–24, 2026
Development Duration: 6 Days
Total Engineering Hours: 26 Hours
Framework: Next.js 15
Language: TypeScript
AI Integration: Groq API
Testing: Vitest

Table of Contents
Development Overview
Day 1 — Foundation and Architecture
Day 2 — Deterministic Cost Engine
Day 3 — Frontend and Workload Management
Day 4 — Database and Email Integration
Day 5 — Documentation and Business Planning
Day 6 — AI Integration and Final Verification
Development Summary
Key Engineering Decisions
Challenges and Lessons Learned
Final Reflection
Final Submission Checklist
Development Overview

Meterline was developed over six days with a focus on building a reliable LLM cost optimization platform.

The development process prioritized:

Establishing a maintainable Next.js and TypeScript architecture.
Building a deterministic financial calculation engine.
Creating an interactive workload configuration interface.
Integrating AI-powered natural-language workload extraction.
Implementing report persistence and transactional email.
Completing engineering documentation and automated verification.

The most important architectural principle throughout development was:

AI interprets the workload. Deterministic TypeScript calculates the money.
Day 1 — Foundation and Architecture

Date: December 19, 2026
Hours Worked: 4

Shipped Today
Initialized the Next.js 15 project with TypeScript and Tailwind CSS.
Established the initial application architecture.
Defined Zod validation schemas in src/lib/schema.ts.
Added six LLM provider categories in src/lib/models.ts.
Organized models into flagship, mid-tier, and small-model quality categories.
Established the initial workload and model data structures.
Technical Decisions

Separated runtime validation schemas from financial business logic.

This created a clear boundary between:

User-provided workload data.
AI-extracted workload information.
Validated application inputs.
Deterministic financial calculations.
What I Learned

Separating Zod validation schemas from the cost engine makes testing and AI intake validation significantly cleaner.

It also prevents untrusted AI-generated data from entering the financial calculation pipeline without validation.

Challenges

Determining the correct optimization lever ordering was an important early design challenge.

Prompt caching and batch discounts needed to operate on eligible remaining spend to prevent overlapping savings.

Tomorrow
Build the deterministic cost engine.
Implement model selection logic.
Establish sequential optimization calculations.
Write Vitest unit tests.
Day 2 — Deterministic Cost Engine

Date: December 20, 2026
Hours Worked: 4

Shipped Today
Implemented src/lib/cost-engine.ts.
Established deterministic workload cost calculations.
Implemented sequential optimization ordering:
Model downgrade.
Prompt caching.
Batch pricing.
Smart routing.
Meterline 20% committed-capacity discount.
Added nine Vitest tests.
Tested financial invariants and schema validation.
Technical Decisions

The cost engine was designed as pure TypeScript business logic.

It does not require:

External API calls.
LLM-generated calculations.
Browser storage.
Server-side state.
Probabilistic recommendations.

Identical validated inputs and catalog versions should always produce identical financial outputs.

Financial Invariant

Established the central cost reconciliation rule:

text
Current Cost - Optimized Cost = Total Optimization Savings


Every optimization lever must contribute exactly once to the final savings calculation.

What I Learned

Establishing financial invariants early provides a strong safeguard against double-counting and makes the calculation engine easier to test.

Challenges

Handling edge cases where a model's cache-read price equals its standard input price.

These cases require careful handling to ensure the engine does not report savings where no actual discount exists.

Tomorrow

Build the frontend components:

IntakePanel
WorkloadForm
ResultsDashboard
LeverChart
Day 3 — Frontend and Workload Management

Date: December 21, 2026
Hours Worked: 4

Shipped Today
Built an interactive multi-line workload form.
Implemented browser localStorage persistence.
Added a plain-English AI workload intake panel.
Implemented automatic manual-entry fallback.
Created a Recharts savings breakdown dashboard.
Connected workload configuration to the cost calculation flow.
Technical Decisions

Kept the manual workload form available alongside the AI intake experience.

This ensures users can continue working even if the AI integration is unavailable.

Local persistence was introduced to retain workload configurations across browser refreshes without requiring account registration.

What I Learned

Keeping the manual workload form visible below the AI intake makes fallback seamless and improves user trust.

It also makes the calculator useful without external AI credentials.

Challenges
Resolving ESLint interactive setup issues.
Fixing unused-variable warnings in src/lib/db.ts.
Maintaining clean component boundaries while connecting workload state to the dashboard.
Tomorrow
Add Supabase persistence.
Implement the Resend email helper.
Add the dynamic Open Graph image route.
Day 4 — Database and Email Integration

Date: December 22, 2026
Hours Worked: 5

Shipped Today
Fixed ESLint issues.
Added the Supabase database adapter in src/lib/db.ts.
Implemented Resend transactional email functionality in src/lib/email.ts.
Added the dynamic Open Graph image route:

src/app/r/[id]/opengraph-image.tsx

Connected the report persistence flow.
Improved server-side report retrieval.
Technical Decisions

Introduced Supabase PostgreSQL for persistent report storage.

Implemented transactional email separately from report persistence so that email delivery failures would not invalidate successfully stored reports.

Added a dynamic Open Graph image route to support social sharing previews.

What I Learned

Converting getPublicReport into an asynchronous function required updating all server component callers, including:

src/app/r/[id]/page.tsx

This reinforced the importance of maintaining consistent asynchronous data access throughout Next.js server components.

Challenges

Missing await statements were identified during TypeScript verification using:

bash
npx tsc --noEmit


These issues were resolved before moving forward.

Tomorrow
Run complete project verification.
Complete entrepreneurial and technical Markdown documentation.
Verify CI configuration.
Prepare the project for final integration testing.
Day 5 — Documentation and Business Planning

Date: December 23, 2026
Hours Worked: 4

Shipped Today

Completed the following project documentation:

GTM.md
UNIT_ECONOMICS.md
METRICS.md
RETRO.md

Also:

Verified that .github/workflows/ci.yml passes locally.
Reviewed the project documentation structure.
Continued preparing the final submission materials.
Technical and Business Decisions

Focused on documenting the business assumptions behind Meterline.

The unit economics documentation uses conservative net ARR assumptions to make the path toward $1M ARR more defensible.

The metrics documentation establishes a framework for measuring product adoption, workload optimization, and business performance.

What I Learned

Engineering projects benefit from documenting both technical implementation and commercial assumptions.

A cost optimization platform needs more than a working calculator. It also needs a clear understanding of its target customers, measurable product outcomes, and sustainable business model.

Challenges

Scheduling the final real-user interviews required additional coordination.

Customer research notes must reflect actual conversations rather than hypothetical feedback.

Tomorrow
Conduct and document three real customer interviews.
Verify official provider pricing URLs.
Deploy to Vercel.
Prepare the final project submission.
Day 6 — AI Integration and Final Verification

Date: December 24, 2026
Hours Worked: 5

Shipped Today
1. Switched AI Provider to Groq

Updated:

src/app/api/intake/route.ts

Replaced the initial OpenAI gpt-4o-mini integration with:

text
Provider: Groq
Model: openai/gpt-oss-120b
API: Groq OpenAI-compatible endpoint
Authentication: GROQ_API_KEY


This change addressed OpenAI insufficient-quota errors encountered during testing.

2. Improved Structured Extraction

Implemented:

Dynamic MODEL_CATALOG ID injection into the system prompt.
Structured workload extraction.
Lightweight response normalization.
Float rounding.
Share-value clamping.
Default array handling.
Zod validation using IntakeResponseSchema.safeParse.

This ensures extracted workload information is normalized and validated before entering the application.

3. Improved Error Logging

Added structured error logging to improve debugging of upstream API failures.

Testing exposed several integration issues:

HTTP Status	Issue	Resolution
401	Invalid or missing API key	Check and configure credentials
429	OpenAI billing quota exceeded	Switch to configured Groq integration
422	Empty lines: [] response for non-workload input	Improve response normalization and validation
4. Environment Configuration
Cleaned duplicate environment variables in .env.local.
Identified the need to rotate an exposed test API key.
Prepared Groq environment configuration for Vercel.
5. End-to-End Verification

Verified the plain-English intake workflow using a multi-line workload prompt.

Updated:

ARCHITECTURE.md
PROMPTS.md
BUILD_LOG.md
Automated Quality Checks

<details>
<summary><strong>Verification results</strong></summary>

Command	Result
npm run lint	Passed
npm run typecheck	Passed
npm test	Passed
Total automated tests	9
Successful tests	9/9

</details>

What I Learned

Logging upstream HTTP status codes and Zod's error.flatten() output immediately exposed the underlying integration problems.

The experience reinforced the importance of separating:

Authentication errors.
Provider billing errors.
Invalid model responses.
Schema validation failures.

It also demonstrated why AI extraction must remain independent of the deterministic calculation engine.

Remaining Challenges
Rotate the exposed test API key.
Add GROQ_API_KEY to Vercel environment variables.
Finalize genuine customer interview notes.
Complete deployment verification.
Final Submission Tasks
Update README.md with verified project links.
Push the final commit to the main branch.
Verify the deployed application.
Submit the assignment form.
Development Summary
Metric	Total
Development days	6
Total engineering hours	26
Automated tests	9
Successful tests	9/9
AI provider integration	Groq
AI model	openai/gpt-oss-120b
Database	Supabase PostgreSQL
Transactional email	Resend
Frontend framework	Next.js 15
Primary language	TypeScript
Validation	Zod
Testing framework	Vitest
Deployment target	Vercel
CI/CD	GitHub Actions
Daily Engineering Hours
Day	Date	Hours
Day 1	December 19	4
Day 2	December 20	4
Day 3	December 21	4
Day 4	December 22	5
Day 5	December 23	4
Day 6	December 24	5
Total		26
Key Engineering Decisions
1. Deterministic Financial Computation

The most important decision was keeping financial calculations entirely inside pure TypeScript functions.

This provides:

Reproducibility.
Predictable financial outputs.
Easier automated testing.
Transparent optimization calculations.
Protection against LLM-generated financial errors.
2. Sequential Optimization

The optimization pipeline applies discounts to remaining eligible spend rather than repeatedly calculating savings against the original cost.

This prevents double-counting.

3. AI as an Optional Input Layer

Groq improves the workload intake experience, but the core calculator remains functional without an AI API key.

4. Privacy-Conscious Reporting

Public reports use explicit data projections to prevent accidental exposure of private lead information.

5. Automated Verification

ESLint, TypeScript type checking, and Vitest provide a repeatable quality gate before deployment.

Challenges and Lessons Learned
Challenge	Lesson
Optimization overlap	Apply savings sequentially
Cache pricing edge cases	Test zero-savings scenarios
AI response inconsistencies	Normalize and validate structured outputs
Provider authentication	Verify API credentials server-side
API quota failures	Keep AI providers replaceable
Async server components	Maintain consistent await usage
Local persistence failures	Provide safe defaults
Public report privacy	Use explicit database projections
Financial accuracy	Enforce reconciliation invariants
Final Reflection

The six-day development process focused on building a reliable AI cost optimization platform with a strict separation between AI-assisted workload interpretation and deterministic financial computation.

The most important technical decision was keeping all pricing calculations and optimization recommendations inside a pure TypeScript cost engine.

This ensured that AI failures would never compromise the core calculator.

The development process progressed from the initial application architecture to the financial engine, interactive frontend, external service integrations, documentation, and final AI intake verification.

The final development day focused on replacing the initial LLM integration with Groq, improving structured extraction reliability, validating the complete intake flow, and preparing the application for deployment.

What This Project Demonstrates
Full-stack application development.
TypeScript-based financial business logic.
AI integration with structured output validation.
Multi-provider LLM pricing analysis.
Database and transactional email integration.
Privacy-conscious API design.
Automated testing and CI/CD.
Engineering documentation and product planning.
Final Principle
Build reliable financial logic first, use AI only where it adds value, and ensure every optimization is measurable, reproducible, and testable.
Final Submission Checklist
Next.js and TypeScript foundation.
Zod workload validation.
Multi-provider model catalog.
Deterministic cost engine.
Sequential optimization pipeline.
Interactive workload editor.
LocalStorage persistence.
AI workload extraction.
Groq integration.
Supabase adapter.
Resend integration.
Public report architecture.
Open Graph image generation.
Engineering documentation.
ESLint verification.
TypeScript verification.
Vitest verification (9/9 passed).
Rotate exposed test credentials.
Configure production environment variables.
Complete three genuine customer interviews.
Verify official provider pricing sources.
Complete Vercel deployment verification.
Add genuine production screenshots.
Update GitHub repository and demo links.
Push final commit to main.
Submit the assignment.

<p align="center">
<strong>Meterline Cost Optimizer</strong>
<br />
Built with TypeScript. Powered by deterministic financial logic.
</p>
