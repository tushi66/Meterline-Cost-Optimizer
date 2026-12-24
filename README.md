Meterline Cost Optimizer

<p align="center">
<strong>Stop Overpaying for Frontier LLM API Calls.</strong>
</p>

<p align="center">
An open-source LLM cost optimization platform that helps engineering teams analyze AI spending, compare models, and discover opportunities to reduce API costs without unnecessarily sacrificing model quality.
</p>

<p align="center">
<a href="https://meterline-cost-optimizer-ofam-57ysslf1w-tushar-patel66.vercel.app/">Live Application</a> ·
<a href="ARCHITECTURE.md">Architecture</a> ·
</p>

<p align="center">
![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase)
![Vitest](https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest)
![License](https://img.shields.io/badge/License-MIT-green)
</p>

Table of Contents
Overview
Why Meterline?
Screenshots
Key Features
Supported LLM Providers
Optimization Methodology
Technology Stack
System Architecture
Getting Started
Environment Variables
Project Structure
Engineering Decisions
Security and Reliability
Testing
Deployment
Limitations
Roadmap
Documentation
Contributing
License
Overview

Meterline Cost Optimizer is a free, open-source LLM cost optimization calculator built for:

Engineering leaders.
Heads of AI.
AI infrastructure teams.
Technical founders.
Developers building LLM-powered applications.

It helps teams understand their current LLM API spending and identify opportunities to optimize workloads across multiple model providers.

Meterline combines natural-language workload intake with a deterministic TypeScript financial engine.

Users can describe their AI workload, configure token usage, compare model pricing, and evaluate potential savings through sequential optimization strategies.

The fundamental principle behind Meterline:

AI should understand the workload. Deterministic code should own the money.

The LLM never calculates financial costs or independently generates final optimization recommendations. All financial calculations are performed by predictable, testable TypeScript functions.

Why Meterline?

LLM infrastructure costs can become difficult to manage as applications scale.

Teams frequently use expensive frontier models for workloads that may not require their full capabilities.

Meterline helps answer important questions:

How much are we spending on LLM APIs every month?
Which model alternatives can reduce our costs?
How much can prompt caching save?
Which workloads are eligible for batch pricing?
Can simpler requests be routed to cheaper models?
What would our annual savings look like?

Instead of relying on generic cost estimates, Meterline provides a structured way to model workloads and evaluate optimization opportunities.

Screenshots

The following screenshots should be replaced with genuine images captured from the deployed application.

1. Workload Intake

Describe your AI application in natural language or configure workload parameters manually.

!Meterline Workload Intake

2. Cost Optimization Dashboard

Explore current monthly spending, optimized costs, savings KPIs, and optimization breakdowns.

!Meterline Cost Dashboard

3. Public Shareable Report

Share optimization results with engineering teams and finance stakeholders.

!Meterline Public Report

Key Features
1. Natural-Language Workload Intake

Describe your application in plain English.

Example:

text
We run a customer support chatbot using GPT-4o
with 50,000 requests per month, 1,200 input tokens,
and 300 output tokens per request.


Optional AI-powered extraction uses Groq's OpenAI-compatible API to translate workload descriptions into structured inputs.

Features include:

Natural-language workload descriptions.
Structured workload extraction.
Editable extracted values.
Estimated-field identification.
User review before calculation.
Manual workload entry when AI is unavailable.

AI extraction is an optional convenience feature. Manual calculations do not depend on an LLM API.

2. Six LLM Provider Catalogs

Compare model pricing across six provider categories:

Provider	Category
OpenAI	Frontier and general-purpose models
Anthropic	Claude models
Google Gemini	Gemini models
Mistral	Mistral models
DeepSeek	DeepSeek models
Groq / Llama	Open-weight and hosted models

Model availability and pricing depend on the maintained catalog.

3. Deterministic Cost Optimization

The TypeScript cost engine evaluates five optimization strategies sequentially:

Order	Optimization	Purpose
1	Model Downgrade	Find cheaper models meeting the required quality tier
2	Prompt Caching	Reduce eligible repeated input-token costs
3	Batch Pricing	Apply eligible batch processing discounts
4	Smart Routing	Route simpler requests to cheaper eligible models
5	Meterline Capacity	Model an assumed 20% committed-capacity discount

Each optimization operates on remaining eligible spend to prevent double-counting.

4. Interactive Savings Dashboard

Analyze important financial metrics:

Current monthly API spending.
Optimized monthly spending.
Estimated monthly savings.
Annualized savings.
Percentage cost reduction.
Savings by optimization lever.
Recommended model alternatives.
Workload-level cost breakdown.
5. Free Workload Calculator

The basic calculator requires no account registration.

Features:

Manual workload configuration.
Multiple workload lines.
Local browser persistence.
Instant recalculation.
No mandatory AI integration.

Workload configurations are stored locally using browser localStorage.

6. Public Shareable Reports

Users can optionally save their results and generate a public report URL.

Public reports are designed to exclude:

Email addresses.
Company names.
Private contact information.
Internal operational metadata.

The public report API uses explicit database column projection.

7. Transactional Email

Optional Resend integration allows users to deliver saved reports to their teams.

Email delivery is handled separately from report persistence so an email failure does not invalidate a successfully saved report.

Optimization Methodology

Meterline calculates current workload spending using input and output token pricing.

Current Monthly Cost
𝐶
𝑐
𝑢
𝑟
𝑟
𝑒
𝑛
𝑡
=
𝑅
×
(
𝐼
×
𝑃
𝑖
+
𝑂
×
𝑃
𝑜
)
1
,
000
,
000

Where:

Variable	Meaning

𝑅
	Monthly requests

𝐼
	Average input tokens per request

𝑂
	Average output tokens per request

𝑃
𝑖
	Input price per million tokens

𝑃
𝑜
	Output price per million tokens
Sequential Optimization

The engine applies eligible optimization strategies in this order:

Model downgrade.
Prompt caching.
Batch pricing.
Smart routing.
Meterline committed capacity.

Each strategy operates on the remaining spend.

Meterline Capacity Assumption
𝐶
𝑚
𝑒
𝑡
𝑒
𝑟
𝑙
𝑖
𝑛
𝑒
=
𝐶
𝑜
𝑝
𝑡
𝑖
𝑚
𝑖
𝑧
𝑒
𝑑
 
𝑙
𝑖
𝑠
𝑡
×
0.80

This represents an assumed 20% committed-capacity discount.

It is a modeling assumption, not a guaranteed commercial offer.

The dashboard distinguishes list-price optimization savings from the assumed capacity discount.

Actual savings depend on:

Workload characteristics.
Provider pricing.
Model eligibility.
Cache eligibility.
Batch processing eligibility.
Traffic distribution.
Enterprise agreements.
Technology Stack
Layer	Technology	Purpose
Frontend	Next.js 15	Application framework
UI	React	Component-based interface
Language	TypeScript	Type-safe application logic
Styling	Tailwind CSS	Responsive styling
Validation	Zod	Runtime schema validation
Charts	Recharts	Financial visualizations
AI Intake	Groq API	Natural-language extraction
AI Model	openai/gpt-oss-120b	Structured workload parsing
Database	Supabase PostgreSQL	Report persistence
Email	Resend	Transactional email
Testing	Vitest	Automated testing
Hosting	Vercel	Application deployment
CI/CD	GitHub Actions	Automated quality checks
System Architecture

Meterline uses a three-layer architecture:

Presentation Layer: Collects workload information and displays results.
Application Layer: Validates requests and coordinates external services.
Business Logic Layer: Performs deterministic financial calculations and optimization.
Architecture Diagram
mermaid
flowchart TB
    A["User"] --> B["Next.js Frontend"]

    B --> C["AI Intake API"]
    B --> D["Manual Workload Editor"]

    C --> E["Groq API"]
    E --> F["Zod Validation"]

    F --> D
    D --> G["Deterministic Cost Engine"]

    G --> H["Results Dashboard"]

    H --> I["Lead Capture"]

    I --> J["Reports API"]

    J --> K["Supabase"]
    J --> L["Resend"]

    K --> M["Public Shareable Report"]

Important Architectural Decision

The LLM is responsible exclusively for natural-language workload extraction.

It does not:

Calculate API costs.
Select final optimization strategies.
Generate authoritative savings figures.
Override model pricing.
Make financial decisions.

All financial calculations are performed through deterministic TypeScript functions.

For detailed technical information, see ARCHITECTURE.md.

Getting Started

Follow these instructions to run Meterline locally.

Prerequisites

Install:

Node.js 20 or later.
npm.
Git.
1. Clone the Repository
bash
git clone https://github.com/YOUR_USERNAME/meterline-optimizer.git

cd meterline-optimizer


Replace YOUR_USERNAME with your GitHub username.

2. Install Dependencies
bash
npm install

3. Configure Environment Variables

Create your local environment file:

bash
cp .env.example .env.local


Configure the required values:

env
# Groq AI Intake
GROQ_API_KEY=
LLM_DAILY_SPEND_CAP_USD=5.00

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000


External integrations are optional for local development if manual calculations and the corresponding development fallbacks are implemented.

4. Start the Development Server
bash
npm run dev


Open your browser:

text
http://localhost:3000

5. Run Verification
bash
npm run lint
npm run typecheck
npm test

Environment Variables
Variable	Required	Description
GROQ_API_KEY	No	Enables AI workload extraction
LLM_DAILY_SPEND_CAP_USD	No	Configurable daily LLM budget
NEXT_PUBLIC_SUPABASE_URL	No	Supabase project URL
SUPABASE_SERVICE_ROLE_KEY	No	Server-side database access
RESEND_API_KEY	No	Transactional email integration
RESEND_FROM_EMAIL	No	Verified Resend sender
NEXT_PUBLIC_APP_URL	No	Application base URL

Security warning: Never commit .env.local or expose service-role keys and API credentials in client-side code.

Only public, non-sensitive configuration should use the NEXT_PUBLIC_ prefix.

Project Structure

The recommended repository structure is:

text
meterline-optimizer/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── public/
│   └── images/
│
├── screenshots/
│   ├── intake.png
│   ├── dashboard.png
│   └── report.png
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── intake/
│   │   │   │   └── route.ts
│   │   │   └── reports/
│   │   │       ├── route.ts
│   │   │       └── [id]/
│   │   │           └── route.ts
│   │   │
│   │   ├── r/
│   │   │   └── [id]/
│   │   │       ├── page.tsx
│   │   │       └── opengraph-image.tsx
│   │   │
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── IntakePanel.tsx
│   │   ├── WorkloadForm.tsx
│   │   ├── ResultsDashboard.tsx
│   │   ├── LeverChart.tsx
│   │   └── LeadCaptureModal.tsx
│   │
│   ├── lib/
│   │   ├── schema.ts
│   │   ├── models.ts
│   │   ├── cost-engine.ts
│   │   ├── pricing.ts
│   │   ├── db.ts
│   │   ├── email.ts
│   │   └── rate-limit.ts
│   │
│   └── types/
│
├── tests/
│
├── supabase/
│   └── migrations/
│
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── package.json


The actual project structure may evolve during development. Documentation should always reflect the implemented repository.

Engineering Decisions
1. Deterministic Math Instead of LLM-Generated Estimates

LLMs are useful for interpreting unstructured workload descriptions but should not be the source of truth for financial calculations.

All calculations live in pure TypeScript functions.

Benefits:

Reproducible results.
No LLM involvement in financial calculations.
Fast recalculation.
Unit-testable business logic.
Easier auditing.
Predictable outputs.
2. Sequential Optimization Levers

Optimization levers operate on remaining eligible spend rather than repeatedly applying discounts to the original cost.

This prevents overlapping savings and double-counting.

3. Graceful AI Fallback

The manual workload form remains available.

Missing API keys, upstream failures, timeouts, and budget exhaustion should not prevent users from calculating costs.

4. Zero-Login Experience

Users can explore the calculator without registering.

Local persistence keeps workload configurations available across browser refreshes.

5. Privacy-First Public Reports

Public report queries explicitly select approved columns.

Example:

sql
SELECT
  id,
  created_at,
  role,
  monthly_spend_band,
  lines
FROM public.reports;


Email and company information must be excluded from public report responses.

6. Versioned Model Pricing

Pricing data should include source references and verification dates.

Catalog versioning allows historical reports to remain reproducible even when provider pricing changes.

Security and Reliability

The application incorporates the following safeguards:

Server-side API key management.
Zod request validation.
Input length restrictions.
IP-based intake rate limiting.
Configurable daily AI spending budget.
Outbound request timeout.
Explicit model catalog validation.
PII-stripped public report queries.
Database access restrictions.
Automated linting and type checking.
Unit tests for deterministic calculations.

For production deployments, distributed rate limiting and budget accounting should be used across serverless instances.

Reliability Strategy
Failure	Expected Behavior
Missing Groq API key	Manual workload entry
AI provider timeout	Manual workload entry
Invalid AI response	Manual workload entry
Daily budget exhausted	Manual workload entry
Supabase unavailable	Controlled persistence error
Resend unavailable	Report remains saved
Invalid localStorage	Load default workload
Testing

Automated tests use Vitest.

Run:

bash
npm test

Test Coverage

The test suite should cover:

Cost-engine calculations.
Sequential optimization behavior.
Savings invariants.
Workload schema validation.
Invalid input handling.
Model eligibility.
Pricing precision.
Report privacy.
AI fallback behavior.
Financial Invariant

The key financial invariant is:

𝐶
𝑐
𝑢
𝑟
𝑟
𝑒
𝑛
𝑡
−
𝐶
𝑚
𝑒
𝑡
𝑒
𝑟
𝑙
𝑖
𝑛
𝑒
=
∑
𝑂
𝑝
𝑡
𝑖
𝑚
𝑖
𝑧
𝑎
𝑡
𝑖
𝑜
𝑛
𝑆
𝑎
𝑣
𝑖
𝑛
𝑔
𝑠

The sum includes each optimization lever exactly once.

Example test:

typescript
expect(summary.optimizedCost).toBeGreaterThanOrEqual(0);

expect(summary.totalSavings).toBeCloseTo(
  summary.currentCost - summary.optimizedCost
);

expect(
  summary.leverSavings.reduce(
    (sum, lever) => sum + lever.savings,
    0
  )
).toBeCloseTo(summary.totalSavings);


Field names should match the actual implementation.

Continuous Integration

GitHub Actions should execute:

bash
npm run lint
npm run typecheck
npm test


These checks should run on every push and pull request to the main branch.

Deployment

Meterline is designed for deployment on Vercel.

Deployment Steps
Push the project to GitHub.
Import the repository into Vercel.
Configure production environment variables.
Deploy the application.
Set NEXT_PUBLIC_APP_URL to the production domain.
Verify AI intake.
Test report creation.
Verify public report privacy.
Test email delivery.
Capture genuine application screenshots.
Update the README with the live deployment URL.

Deployment platform: Vercel

Limitations

Meterline provides modeled cost estimates rather than guaranteed savings.

Current limitations include:

Model prices are based on documented pricing snapshots and require periodic verification.
Quality tiers are engineering estimates informed by public benchmarks, not guarantees of equivalent output quality.
Actual token usage can differ from estimated workload inputs.
Enterprise contracts and negotiated provider rates may differ from public list prices.
Cache and batch savings depend on provider-specific eligibility.
The 20% Meterline capacity discount is an assumption, not a guaranteed commercial offer.
AI-extracted workload values require user review.
Smart routing savings depend on workload distribution and model eligibility.

Users should validate optimization recommendations against their own workload evaluations before making production model changes.

Roadmap

Potential future improvements:

CSV and usage-export imports.
Provider billing integrations.
Automated model pricing updates.
Customer-specific evaluation benchmarks.
Historical spending analytics.
Price-drop notifications.
Distributed rate limiting and budget accounting.
Automated savings reports.
Team workspaces.
Model performance comparisons.
Cost anomaly detection.
Historical pricing catalog support.
Documentation

Additional project documentation:

Document	Description
ARCHITECTURE.md	System architecture, data flow, security, and scaling
BUILD_LOG.md	Development progress and engineering decisions
CONTRIBUTING.md	Contribution guidelines
RETRO.md	Engineering retrospective
TESTS.md	Automated testing documentation
PRICING_SOURCES.md	Official provider pricing references
MODEL_TIERS.md	Model quality-tier definitions
PROMPTS.md	AI intake prompt and validation schema
GTM.md	Go-to-market strategy
UNIT_ECONOMICS.md	Revenue model and unit economics
CUSTOMER_CONVERSATIONS.md	Customer research, where available
LANDING_COPY.md	Landing page messaging and FAQ
METRICS.md	Product metrics and instrumentation

Only add documentation links when the corresponding files exist in the repository.

Contributing

Contributions, bug reports, and suggestions are welcome.

Contribution Workflow
Fork the repository.
Create a feature branch.
Implement your changes.
Add or update tests.
Run linting and type checking.
Run the test suite.
Submit a pull request.

Example:

bash
git checkout -b feature/your-feature-name

npm install

npm run lint
npm run typecheck
npm test

git add .
git commit -m "feat: describe your changes"

git push origin feature/your-feature-name


Please avoid committing:

API keys.
Private customer information.
Production credentials.
.env.local files.
Sensitive database exports.

See CONTRIBUTING.md for additional guidelines.

License

This project is intended to use the MIT License.

The repository must include an actual LICENSE file containing the MIT license text before claiming MIT-licensed distribution.

See LICENSE.

Project Links
Resource	Link
Live Application	Meterline Cost Optimizer
GitHub Repository	Source Code
Product Demo	Watch Demo
Architecture	Technical Design
Issues	Report a Bug
Contributions	Contributing Guidelines

Replace the placeholder URLs before publishing.

Final Note

Meterline is built around one simple principle:

AI should understand the workload. Deterministic code should own the money.

Our goal is to make LLM cost optimization transparent, reproducible, and accessible to every engineering team.

<p align="center">
<strong>Meterline Cost Optimizer</strong>
<br />
Optimize AI spending. Preserve quality. Make every token count.
<br /><br />
Built with TypeScript and a commitment to deterministic financial computation.
</p>
