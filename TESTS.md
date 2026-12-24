Meterline Cost Optimizer — Automated Tests
1. Testing Overview

All automated tests use Vitest and run through GitHub Actions on every push and pull request to the main branch.

The test suite focuses on two critical areas:

Deterministic Cost Engine: Ensures financial calculations, optimization ordering, and savings aggregation are accurate and never double-counted.
AI Intake Schema: Ensures structured output from the LLM is validated before entering application state.
Metric	Coverage
Test files	2
Total automated tests	9
Cost engine tests	6
Intake schema tests	3
Test framework	Vitest
Validation library	Zod
2. How to Run Tests

Install dependencies:

bash
npm install


Run all tests once:

bash
npm test


Run the complete quality gate:

bash
npm run lint
npm run typecheck
npm test


These commands verify code quality, TypeScript correctness, and automated test coverage.

3. Cost Engine Tests

File: src/__tests__/cost-engine.test.ts

Six tests verify the deterministic financial calculation pipeline.

Test	What It Verifies
never double-counts levers	Proves that the sum of all optimization levers equals the difference between current monthly cost and final Meterline cost.
keeps frontier-tier model when must_stay_frontier is required	Ensures the engine never recommends a model below quality score 3 when frontier quality is required.
applies zero batch savings when batchableShare is 0	Ensures real-time workloads receive no batch pricing savings when no traffic is batchable.
applies zero caching savings when repeatedPrefixShare is 0	Ensures workloads without repeated prefixes receive no prompt caching savings.
computes monthly list cost accurately from token counts	Verifies input and output token calculations against GPT-4o pricing: 1M input tokens × $2.50 + 1M output tokens × $10.00 = $12.50.
aggregates multiple workload lines cleanly in calculatePortfolio	Verifies portfolio-level aggregation and annual savings consistency with monthly savings multiplied by 12.
Critical Financial Invariant

The most important cost-engine test verifies:

Current Monthly Cost
−
Meterline Monthly Cost
=
∑
Optimization Lever Savings

This ensures that every dollar of savings is accounted for exactly once.

The optimization sequence is:

Model downgrade.
Prompt caching.
Batch pricing.
Smart routing.
Meterline committed-capacity discount.

This test protects against inflated savings caused by applying multiple optimization percentages independently to the original workload cost.

4. Intake Schema Tests

File: src/__tests__/intake-schema.test.ts

Three tests validate structured responses from the optional Groq-powered intake endpoint.

Test	What It Verifies
accepts valid structured LLM intake output	Confirms correctly structured workload JSON passes IntakeResponseSchema validation.
rejects empty lines array	Ensures an empty workload response is rejected rather than treated as a valid calculation.
rejects out-of-range share values	Ensures caching and batch shares remain within the valid range of 0 to 1.
Validation Example

A valid share:

ts
repeatedPrefixShare: 0.6


An invalid share:

ts
repeatedPrefixShare: 1.5


The invalid value must fail Zod validation.

This prevents malformed AI-generated values from entering the calculator.

5. Continuous Integration

GitHub Actions executes the quality checks through:

.github/workflows/ci.yml

The CI pipeline runs:

bash
npm run lint
npm run typecheck
npm test


The workflow is configured to run on pushes and pull requests targeting main.

This ensures that changes to the cost engine, schemas, API integration, or application components are checked before merging.

6. Testing Philosophy

The testing strategy prioritizes correctness over superficial test quantity.

The financial engine is the most important part of Meterline because incorrect savings calculations can undermine customer trust.

For that reason:

Financial calculations are tested independently of external APIs.
Optimization levers are checked using accounting invariants.
Quality-tier constraints are tested explicitly.
Zero-share edge cases are covered.
LLM responses must pass schema validation before reaching the UI.
External AI availability is not required to run the core unit tests.
7. Verification Results

Reported local verification:

Command	Expected result
npm run lint	No ESLint errors
npm run typecheck	No TypeScript errors
npm test	9 tests passing

The reported test suite contains 9 passing tests across 2 test files.

Conclusion: Meterline's automated testing strategy keeps financial calculations deterministic and independently verifiable while treating AI-generated workload extraction as untrusted input that must pass strict schema validation.