Meterline Cost Optimizer — Pricing Sources

Document Version: 1.0
Currency: USD
Pricing Unit: Per 1 million tokens
Implementation Source: src/lib/models.ts
Cost Engine: src/lib/cost-engine.ts
Pricing Snapshot Date: 2026-12-24

1. Purpose and Pricing Methodology

This document records the model pricing assumptions used by Meterline's deterministic cost engine.

All model prices are represented in USD per 1 million tokens and separated into:

Standard input token price.
Standard output token price.
Cached input token price.
Batch processing discount.

The cost engine uses these values to calculate baseline spending and potential optimization opportunities.

Important: The rates below reproduce the supplied MVP catalog snapshot. They should not be interpreted as confirmation that every model remains available or that every rate is still current. See Section 9 for the pricing audit and model availability caveats.

2. OpenAI

Official pricing: https://openai.com/api/pricing

Model documentation: https://platform.openai.com/docs/pricing

Snapshot date: 2026-12-24

Model	API Model ID	Input	Output	Cached Input	Batch Discount
GPT-4o	gpt-4o	$2.50	$10.00	$1.25	50%
GPT-4.1	gpt-4.1	$2.00	$8.00	$0.50	50%
GPT-4o mini	gpt-4o-mini	$0.15	$0.60	$0.075	50%

Pricing notes:

Cached input prices represent discounted input token rates.
Batch API pricing is modeled at 50% below standard list prices.
GPT-4.1's cached input price represents a 75% discount from standard input pricing.
Verify model availability and current rates before production deployment.

Sources:

https://openai.com/api/pricing
https://platform.openai.com/docs/pricing
https://developers.openai.com/api/docs/models/gpt-4o
3. Anthropic

Official pricing: https://www.anthropic.com/pricing

Caching and batch documentation: https://docs.anthropic.com/en/docs/about-claude/pricing

Snapshot date: 2026-12-24

Model	API Model ID	Input	Output	Cached Input	Batch Discount
Claude Sonnet 4	claude-sonnet-4	$3.00	$15.00	$0.30	50%
Claude 3.5 Sonnet	claude-3.5-sonnet	$3.00	$15.00	$0.30	50%
Claude 3.5 Haiku	claude-3.5-haiku	$0.80	$4.00	$0.08	50%

Pricing notes:

Cache reads are modeled at 10% of standard input pricing.
Cache writes can have additional charges depending on cache duration.
Message Batches pricing is modeled at a 50% discount.
Cache creation charges and storage costs are not separately represented in the current simplified cost engine.
Verify model lifecycle and API identifiers before deployment.

Sources:

https://www.anthropic.com/pricing
https://docs.anthropic.com/en/docs/about-claude/pricing
https://platform.claude.com/docs/en/build-with-claude/prompt-caching
4. Google Gemini

Official pricing: https://ai.google.dev/pricing

Caching and batch documentation: https://ai.google.dev/gemini-api/docs/pricing

Snapshot date: 2026-12-24

Model	API Model ID	Input	Output	Cached Input	Batch Discount
Gemini 2.5 Pro	gemini-2.5-pro	$1.25	$10.00	$0.3125	50%
Gemini 2.5 Flash	gemini-2.5-flash	$0.15	$0.60	$0.0375	50%
Gemini 2.0 Flash-Lite	gemini-2.0-flash-lite	$0.075	$0.30	$0.01875	50%

Pricing notes:

Cached input rates are represented as simplified per-token assumptions.
Explicit context caching may involve additional cache storage charges.
Cache creation, storage duration, and minimum token requirements are not modeled separately.
Batch pricing must be verified against the applicable model and API pricing schedule before applying a discount.

Sources:

https://ai.google.dev/pricing
https://ai.google.dev/gemini-api/docs/pricing
5. Mistral

Official pricing: https://mistral.ai/technology/#pricing

API documentation: https://docs.mistral.ai/inference/pricing

Snapshot date: 2026-12-24

Model	API Model ID	Input	Output	Cached Input	Batch Discount
Mistral Large 2	mistral-large-2	$2.00	$6.00	$1.00	50%
Mistral Small 3	mistral-small-3	$0.20	$0.60	$0.10	50%
Ministral 8B	ministral-8b	$0.10	$0.10	$0.05	50%

Pricing notes:

Cached input prices are MVP assumptions based on a 50% discount.
Actual caching support and pricing must be checked for each model and serving endpoint.
Batch discounts should only be applied when supported by the applicable API offering.

Sources:

https://mistral.ai/technology/#pricing
https://docs.mistral.ai/inference/pricing
6. DeepSeek

Official pricing: https://api-docs.deepseek.com/quick_start/pricing

Snapshot date: 2026-12-24

Model	API Model ID	Input	Output	Cached Input	Batch / Off-Peak Assumption
DeepSeek R1	deepseek-r1	$0.55	$2.19	$0.14	50%
DeepSeek V3	deepseek-v3	$0.27	$1.10	$0.07	50%
DeepSeek V3 Lite	deepseek-v3-lite	$0.14	$0.28	$0.035	50%

Pricing notes:

Cache-hit pricing is represented separately from cache-miss pricing.
The 50% reduction is an off-peak/batch modeling assumption, not a universally guaranteed Batch API discount.
DeepSeek's actual off-peak pricing depends on the applicable model and time window.
Current API model identifiers must be verified before deployment.

Source:

https://api-docs.deepseek.com/quick_start/pricing
7. Groq — Open-Weight Llama Models

Official pricing: https://groq.com/pricing

Supported models: https://console.groq.com/docs/models

Snapshot date: 2026-12-24

Model	API Model ID	Input	Output	Cached Input	Batch Discount
Llama 3.3 70B	llama-3.3-70b-groq	$0.59	$0.79	$0.59	0%
Llama 3.1 8B	llama-3.1-8b-groq	$0.05	$0.08	$0.05	0%

Pricing notes:

No prompt caching discount is modeled.
No batch discount is modeled.
Cached input is intentionally set equal to standard input.
The cost engine therefore generates no caching savings for these models.
Model availability and exact provider API identifiers must be checked before use.

Source:

https://groq.com/pricing
https://console.groq.com/docs/models
8. Meterline Committed-Capacity Discount

Discount: 20%
Implementation Constant: METERLINE_COMMITTED_DISCOUNT = 0.2
Source: src/lib/cost-engine.ts

Unlike provider pricing, this discount is a Meterline business assumption specified in the assignment brief.

It is not a publicly published provider discount or a universally available customer entitlement.

Calculation

The discount is applied after all eligible list-price optimization levers.

typescript
const meterlineCost = optimizedListPrice * 0.80;

Presentation

Meterline separates two categories of savings:

List-price optimization savings:

Model downgrade.
Prompt caching.
Batch processing.
Smart routing.

Meterline commercial advantage:

Additional 20% committed-capacity discount.

This separation allows customers to understand the savings generated by workload optimization independently from the savings associated with Meterline's commercial offering.

9. Pricing Verification and Model Availability

Pricing and model availability can change independently.

The following items require particular attention before a production release.

Provider	Model / Issue	Verification Requirement
OpenAI	GPT-4o and GPT-4.1	Check deprecated status and current rates
Anthropic	Claude Sonnet 4	Verify availability on the intended API platform
Anthropic	Claude 3.5 Haiku	Verify retirement status and hosted-platform exceptions
Google	Gemini 2.0 Flash-Lite	Model was shut down on June 1, 2026; replace in the live catalog
Google	Gemini 2.5 Pro and Flash	Verify current availability and migration requirements
Mistral	Large 2 and Small 3	Verify current API availability and pricing
DeepSeek	R1, V3 and V3 Lite	Verify current model identifiers and peak/off-peak rates
Groq	Llama 3.3 70B and Llama 3.1 8B	Verify availability; developer-tier shutdown was scheduled for August 16, 2026

Official verification references:

OpenAI: https://developers.openai.com/api/docs/pricing
Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
Google: https://ai.google.dev/gemini-api/docs/pricing
Mistral: https://docs.mistral.ai/inference/pricing
DeepSeek: https://api-docs.deepseek.com/quick_start/pricing
Groq: https://console.groq.com/docs/deprecations

Release policy: A model should not be advertised as currently available merely because it exists in the historical MVP pricing catalog.

10. Cost Engine Assumptions and Limitations

The current implementation intentionally simplifies certain provider-specific pricing mechanisms.

Feature	Current Implementation	Limitation
Input pricing	Per-million-token rate	Assumes standard input pricing
Output pricing	Per-million-token rate	Does not distinguish every output token category
Prompt caching	Cached input rate	Does not fully model cache creation or storage
Batch pricing	Percentage discount	Provider-specific eligibility is simplified
DeepSeek off-peak	50% assumption	Not equivalent to a guaranteed batch discount
Groq caching	No discount	Cached rate equals standard input
Meterline capacity	20% discount	Commercial assumption, not guaranteed provider pricing
Important Calculation Considerations
Cache creation and cache reads are different billing events.
Some providers charge additional fees for cache storage duration.
Batch eligibility depends on the provider, endpoint, and workload.
Output reasoning tokens may be billed as output tokens.
Long-context requests can have different pricing.
Enterprise contracts can override published list prices.
Currency conversion, taxes, and infrastructure charges are excluded.

These limitations should be disclosed when presenting estimated savings.

11. Updating Pricing in the Model Catalog

When a provider changes its pricing, update the following files together:

src/lib/models.ts — update input, output, cache, and batch pricing fields.
PRICING_SOURCES.md — update rates, source links, and verification dates.
src/lib/cost-engine.ts — update calculation behavior if the provider introduces a different pricing mechanism.
Cost-engine tests — verify the revised calculations and savings invariants.
Recommended Pricing Update Checklist
Verify the official provider pricing page.
Confirm the exact API model identifier.
Confirm that the model is still available.
Verify standard input and output rates.
Verify cached input rates.
Verify cache creation and storage charges.
Verify batch pricing eligibility.
Update src/lib/models.ts.
Update this document.
Run npm run typecheck.
Run npm test.
Confirm the savings invariant still holds.
12. Final Pricing Policy

Meterline's cost engine must use explicit, version-controlled pricing data.

Every recommendation must be reproducible using:

The selected model catalog.
The workload's token volumes.
The configured caching and batch shares.
The model quality requirements.
The deterministic lever ordering.
The configured Meterline discount.

No LLM-generated pricing estimates are permitted inside the financial calculation engine.

Core principle: Every dollar of estimated savings must be traceable to a documented price, an explicit assumption, and a deterministic calculation.