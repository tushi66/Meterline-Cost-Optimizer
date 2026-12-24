Meterline Cost Optimizer — Model Quality Tiers

Document Version: 1.0
Status: Static Model Quality Snapshot
Source of Truth: src/lib/models.ts
Consumed By: src/lib/cost-engine.ts

1. Purpose

This document defines how every model in src/lib/models.ts is assigned a quality tier for each supported task type.

The deterministic cost engine uses these quality tiers to ensure that a recommended model downgrade never violates the user's stated quality requirements.

The objective is to identify the lowest-cost eligible model without sacrificing the minimum capability required for a production workload.

Core principle: Optimize cost without violating the user's quality constraints.

2. Quality Tier Definitions

Every model receives a numerical score between 1 and 3 for each supported task type.

Score	Quality Label	Meaning
3	must_stay_frontier	Frontier-class capability required. Minimal tolerance for reasoning, tool-use, or nuance regressions.
2	good_enough	Strong production quality for standard workflows. Balances accuracy, latency, and cost.
1	cheapest_that_works	Lightweight, high-throughput model suitable for simple, structured, or easily verifiable tasks.

Higher scores represent stricter quality requirements.

A model is eligible for recommendation only when:

typescript
model.taskQuality[taskType] >= requiredQualityTier


This rule is enforced by the TypeScript cost engine rather than by an LLM.

3. Supported Task Types

The quality matrix evaluates models across six workload categories.

Task Type	Description
Chat	General conversational and instruction-following workloads
Classification	Structured tagging, categorization, and extraction
Summarisation	Condensing long-form content while preserving relevant information
Code Generation	Writing, modifying, and debugging code
RAG / Q&A	Retrieval-augmented generation and grounded question answering
Agentic	Multi-step reasoning, tool calling, and autonomous task execution

These categories provide a practical abstraction for workload optimization. Actual production performance depends on prompt design, evaluation criteria, and application architecture.

4. Model Quality Tier Matrix

The following matrix represents the static quality snapshot used by the current implementation.

Provider	Model	Tier	Chat	Classification	Summarisation	Code Gen	RAG / Q&A	Agentic
OpenAI	GPT-4o	Flagship	3	3	3	3	3	3
OpenAI	GPT-4.1	Mid	3	3	3	3	3	2
OpenAI	GPT-4o mini	Small	2	2	2	1	2	1
Anthropic	Claude Sonnet 4	Flagship	3	3	3	3	3	3
Anthropic	Claude 3.5 Sonnet	Mid	3	3	3	3	3	2
Anthropic	Claude 3.5 Haiku	Small	2	2	2	2	2	1
Google	Gemini 2.5 Pro	Flagship	3	3	3	3	3	3
Google	Gemini 2.5 Flash	Mid	2	2	2	2	2	2
Google	Gemini 2.0 Flash-Lite	Small	1	2	2	1	1	1
Mistral	Mistral Large 2	Flagship	3	3	3	2	3	2
Mistral	Mistral Small 3	Mid	2	2	2	1	2	1
Mistral	Ministral 8B	Small	1	1	1	1	1	1
DeepSeek	DeepSeek R1	Flagship	3	3	3	3	3	3
DeepSeek	DeepSeek V3	Mid	2	2	2	2	2	2
DeepSeek	DeepSeek V3 Lite	Small	1	2	1	1	1	1
Groq (Llama)	Llama 3.3 70B	Flagship	2	3	2	2	2	2
Groq (Llama)	Llama 3.1 8B	Small	1	1	1	1	1	1

Implementation requirement: These values must match the taskQuality properties in src/lib/models.ts. Any changes to this matrix should be reflected in the source code and regression tests.

5. Benchmark and Documentation Sources

Tier placements are informed by publicly available benchmark results, model leaderboards, and official provider documentation.

5.1 Independent Benchmarks
Benchmark	Evaluation Area	Reference
LMSYS Chatbot Arena	Chat quality and instruction following	https://lmarena.ai/
SWE-bench	Real-world software engineering tasks	https://www.swebench.com/
LiveCodeBench	Competitive and contamination-aware coding evaluation	https://livecodebench.github.io/
Artificial Analysis	Cross-model quality, speed, and price comparisons	https://artificialanalysis.ai/
5.2 Official Provider Documentation
Provider	Documentation
OpenAI	https://platform.openai.com/docs/models
Anthropic	https://docs.anthropic.com/en/docs/about-claude/models
Google	https://ai.google.dev/gemini-api/docs/models
Mistral	https://docs.mistral.ai/getting-started/models/
DeepSeek	https://api-docs.deepseek.com/
Groq	https://console.groq.com/docs/models
5.3 How Sources Are Used

The tier matrix does not assume that one benchmark represents all production workloads.

Instead:

Chat leaderboards inform general instruction-following quality.
Coding benchmarks inform code-generation capability.
Provider documentation establishes model capabilities and supported features.
Cross-model leaderboards help compare quality, speed, and price.
Engineering judgment fills gaps where direct task-specific evaluations are unavailable.

Benchmark results should be checked against the exact model version and evaluation date before updating production tiers.

6. Where Engineering Judgment Was Used

Public benchmarks rarely map directly to every production workload category.

The following decisions reflect conservative engineering judgment rather than universally established benchmark rankings.

6.1 Agentic and Multi-Step Workflows

Agentic workflows involve repeated model calls, tool selection, context management, and multi-step reasoning.

A small quality regression can compound across multiple steps.

Therefore:

Frontier models receive tier 3 where appropriate.
Selected mid-tier models are capped at tier 2.
Smaller open-weight models generally remain at tier 1.

Examples include GPT-4.1 and Claude 3.5 Sonnet being capped at tier 2 for agentic workflows relative to newer flagship releases.

This prevents aggressive model downgrades in workflows where reliability is particularly important.

6.2 Classification and Extraction

Classification and structured extraction are generally more constrained than open-ended reasoning tasks.

When outputs follow a narrow schema, smaller models may deliver acceptable production results.

Examples:

Gemini 2.0 Flash-Lite receives tier 2 for classification.
DeepSeek V3 Lite receives tier 2 for classification.
Llama 3.3 70B receives tier 3 for classification.

These assignments represent workload assumptions, not universal performance guarantees.

6.3 Code Generation on Smaller Models

Code generation requires maintaining correctness across dependencies, syntax, context, and existing application architecture.

Small models are conservatively assigned tier 1 for code generation.

Examples:

GPT-4o mini.
Gemini 2.0 Flash-Lite.
Mistral Small 3.
Ministral 8B.
Llama 3.1 8B.

The optimizer should not recommend these models for workloads requiring higher code-generation quality.

6.4 RAG and Question Answering

RAG performance depends on both the retrieval pipeline and the generation model.

Relevant factors include:

Context-window utilization.
Evidence grounding.
Instruction following.
Hallucination resistance.
Citation accuracy.

A model's general chat score should not automatically be treated as proof of strong RAG performance.

Future tier updates should include retrieval-specific evaluation datasets.

7. How the Cost Engine Uses Quality Tiers

The quality matrix directly constrains model selection.

Example:

typescript
const requiredQualityTier = 2;

const eligibleModels = MODEL_CATALOG.filter(
  (model) =>
    model.taskQuality[taskType] >= requiredQualityTier
);


The engine then selects the lowest-cost eligible model according to the applicable pricing and workload assumptions.

Example Scenario

A workload performs support-ticket classification.

The user selects:

typescript
{
  taskType: "classification",
  qualityRequirement: "good_enough"
}


The engine:

Reads the classification quality score for each available model.
Excludes models scoring below tier 2.
Compares the pricing of eligible models.
Selects the lowest-cost eligible model.
Calculates additional eligible optimization opportunities.

A model scoring tier 1 cannot be recommended, even if it is substantially cheaper.

Quality Requirement Mapping
typescript
const QUALITY_REQUIREMENTS = {
  must_stay_frontier: 3,
  good_enough: 2,
  cheapest_that_works: 1,
} as const;

8. Important Limitations
8.1 Static Snapshot

Tier scores represent a point-in-time engineering assessment.

They are not continuously updated benchmark measurements.

Provider model releases, API changes, and benchmark improvements can make existing assignments outdated.

8.2 Benchmark Differences

Benchmarks use different datasets, prompts, scoring methods, and evaluation environments.

Results should not be interpreted as directly interchangeable across providers.

8.3 Workload Dependence

The same model can perform differently depending on:

Prompt structure.
Context length.
Output format.
Domain complexity.
Tool availability.
Evaluation methodology.

A tier score is a starting point for optimization, not a guarantee of equivalent production performance.

8.4 Customer-Specific Requirements

Some workloads have stricter requirements than their task category suggests.

For example, financial document extraction may require higher accuracy than ordinary support-ticket classification.

Teams should be able to override model eligibility for individual workloads.

9. Future Improvements

The long-term objective is to replace static engineering estimates with measurable, customer-specific quality evaluations.

Planned improvements:

Continuous Evaluation: Run automated evaluations against representative workload datasets.
Customer-Specific Benchmarks: Allow teams to test eligible models using their own prompts and expected outputs.
Versioned Quality Matrix: Track model versions, tier changes, and evaluation dates.
Task-Specific Accuracy Metrics: Evaluate classification accuracy, coding success, grounded answer quality, and tool-use reliability separately.
Manual Overrides: Let customers exclude models or lock workloads to specific providers.
Quality Regression Detection: Alert customers when a cheaper model fails to meet their acceptance thresholds.
10. Final Quality Policy

Meterline's recommendation engine must always prioritize the user's declared minimum quality requirement.

The system must never recommend a model below the selected task-specific quality tier.

All model eligibility decisions must be deterministic and traceable to the versioned model catalog.

Final principle: The cheapest model is only the right model when it meets the workload's quality requirements.