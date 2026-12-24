Meterline Cost Optimizer — Landing Page Copy

Document: LANDING_COPY.md
Version: 1.0
Purpose: Homepage messaging and conversion copy
Target Audience: Technical founders, VPs of Engineering, and Heads of AI.

1. Hero Section
Headline
Stop overpaying for frontier LLM API calls.
Subheadline

Paste your workload and get an instant, deterministic breakdown of cheaper models, caching, batch pricing, and routing across six major LLM providers.

Primary CTA

Calculate My Savings

Secondary CTA

Try with Example Workload

Supporting Microcopy
No signup required.
Free workload analysis.
Transparent, deterministic calculations.
2. Social Proof
IMPORTANT: The following testimonials are fictional placeholders. They must not be published as genuine customer testimonials without verification and permission from the named individuals and companies.
Testimonial 1

"We switched our ticket-tagging pipeline off a frontier model and turned on prompt caching. Our monthly bill dropped from $8,400 to $1,950 with zero drop in eval scores."

— A. Patel, Head of AI at ParcelFlow

<text>Placeholder — mock testimonial</text>

Testimonial 2

"Finally an LLM calculator that doesn't hallucinate the math or ask for a credit card before showing the numbers."

— R. Mehta, Technical Co-founder at SupportLoop

<text>Placeholder — mock testimonial</text>

Testimonial 3

"Shared the public report link in Slack and got CFO sign-off in ten minutes."

— D. Chen, VP of Engineering at QueryDesk

<text>Placeholder — mock testimonial</text>

3. Frequently Asked Questions
1. Is my data stored?

No login is required. Your workload inputs stay in your browser using localStorage while you use the calculator.

We only store your workload and email address in our database if you explicitly choose to save and generate a shareable report link.

Even then, your email address and company name are excluded from public report responses. Only workload information, model selections, token volumes, and estimated savings are visible.

2. How accurate is this?

Every cost calculation is performed using deterministic TypeScript logic and published per-token list prices, prompt caching rates, and batch discounts from official provider documentation.

Pricing sources are documented in PRICING_SOURCES.md.

Optimization levers are applied in a strict sequence:

Model downgrade.
Prompt caching.
Batch pricing.
Smart routing.
Meterline committed-capacity discount.

This sequential approach prevents savings from being counted twice.

Your actual bill may vary depending on real-world prompt lengths, cache-hit rates, provider pricing changes, and custom enterprise contracts.

3. Why do you ask for my email only after showing the results?

Because you shouldn't have to trade your inbox just to find out whether you're overpaying.

You get the complete cost breakdown, model comparisons, optimization opportunities, and savings visualization immediately for free.

We only ask for your email if you want to save a permanent report link, share your results with your team, or request a savings review with Meterline.

4. What if I don't know my exact token counts?

You can paste a plain-English description of your application into our optional AI intake box.

For example:

"We process 40,000 support chats per month using GPT-4o with a long system prompt."

The AI intake converts your description into structured workload estimates, highlights inferred fields, and lets you review and edit every number before calculations begin.

If AI intake is unavailable or reaches its daily usage limit, the manual workload form remains fully functional.

5. Will downgrading to a cheaper model hurt my product's quality?

Not necessarily. The objective is to match the model to the complexity of each task.

Simple classification, extraction, and summarization tasks may not require an expensive frontier model.

Meterline uses task-specific model quality tiers documented in MODEL_TIERS.md.

You can also lock a workload to Must Stay Frontier. In that case, the optimizer preserves the required model quality and focuses on other eligible savings opportunities, including caching, batch pricing, and routing where permitted.

4. Recommended Landing Page Structure

The following structure is recommended for the homepage.

Order	Section	Purpose
1	Navigation	Brand identity and page navigation
2	Hero	Communicate value proposition
3	Workload Intake	Let visitors try the calculator
4	Trust Indicators	Explain deterministic calculations
5	Savings Dashboard Preview	Demonstrate product value
6	Optimization Levers	Explain how savings are generated
7	Social Proof	Display verified customer feedback
8	FAQ	Address objections
9	Final CTA	Encourage workload calculations
10	Footer	Documentation, privacy, and contact links
5. Conversion Strategy
Primary Conversion

A visitor completes a workload calculation.

Secondary Conversion

A visitor saves a report and provides an email address.

High-Intent Conversion

A user with at least $1,000/month in estimated savings requests a Meterline savings review.

Core Conversion Principle

Show the savings before asking for the email.

Meterline should establish value through transparent calculations rather than forcing visitors through registration or lead forms.

6. Final Brand Messaging

Product: Meterline Cost Optimizer

Primary tagline: Stop overpaying for frontier LLM API calls.

Supporting message: Deterministic LLM cost optimization across models, caching, batching, and intelligent routing.

Primary CTA: Calculate My Savings

Brand promise: Every optimization is measurable. Every calculation is reproducible. No AI-generated financial guesses.