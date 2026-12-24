Meterline Cost Optimizer

Stop overpaying for frontier LLM API calls.

Meterline Cost Optimizer is a free, open-source LLM cost optimization calculator built for engineering leaders, Heads of AI, and technical founders.

It helps teams understand their LLM spending and identify opportunities to reduce API costs without unnecessarily sacrificing model quality.

Analyze workloads across six major LLM providers using deterministic pricing calculations, sequential optimization strategies, and optional AI-powered workload extraction.

The core financial engine is written entirely in TypeScript. AI is used exclusively to translate natural-language workload descriptions into structured inputs.

Project Links
Resource	Link
Live Application	Meterline Cost Optimizer
Source Code	GitHub Repository
Demo Video	Watch Product Demo
Replace the placeholder URLs with actual deployment, repository, and demo links before submission.
Screenshots

Add at least three genuine screenshots from your deployed application.

Workload Intake	Cost Optimization Dashboard	Public Shareable Report
!Workload Intake	!Cost Dashboard	!Public Report

Suggested screenshots:

Workload intake and multi-line workload editor.
Cost breakdown, savings KPIs, and optimization lever chart.
Public report page with shareable savings results.
Key Features
1. Natural-Language Workload Intake

Describe your application in plain English.

For example:

We run a customer support chatbot using GPT-4o with 50,000 requests per month, 1,200 input tokens, and 300 output tokens per request.

The optional AI intake extracts structured workload information using Groq's OpenAI-compatible API.

Every estimated field is identified for user review.

2. Six LLM Provider Catalogs

Compare models across:

OpenAI
Anthropic
Google Gemini
Mistral
DeepSeek
Groq / Llama
3. Deterministic Cost Optimization

The TypeScript cost engine applies five optimization levers sequentially:

Order	Optimization	Purpose
1	Model Downgrade	Find cheaper models meeting the required quality tier
2	Prompt Caching	Reduce costs on repeated input tokens
3	Batch Pricing	Apply eligible batch discounts
4	Smart Routing	Route simpler requests to cheaper eligible models
5	Meterline Capacity	Apply an assumed 20% committed-capacity discount

Each lever operates on the remaining spend, preventing double-counting.

4. Interactive Savings Dashboard

View:

Current monthly API spending.
Optimized monthly spending.
Estimated monthly savings.
Annualized savings.
Savings by optimization lever.
Recommended model alternatives.
5. Free Workload Calculator

No login is required to calculate costs.

Workload configurations are persisted locally using browser localStorage.

6. Public Shareable Reports

Users can optionally save their results and receive a public report URL.

Public reports exclude email addresses and company names through explicit database column projection.

7. Transactional Email

Saved reports can be delivered using Resend, allowing users to share their findings with engineering teams and finance stakeholders.

Technology Stack
Layer	Technology
Frontend	Next.js 15
Framework	React
Language	TypeScript
Styling	Tailwind CSS
Validation	Zod
Charts	Recharts
AI Intake	Groq API
AI Model	openai/gpt-oss-120b
Database	Supabase PostgreSQL
Transactional Email	Resend
Testing	Vitest
Deployment	Vercel
CI/CD	GitHub Actions
System Architecture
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


Important: The LLM never calculates financial costs or generates final optimization recommendations. All calculations are performed by deterministic TypeScript functions.

For the detailed architecture, see ARCHITECTURE.md.

Optimization Methodology

Meterline calculates the current workload cost using:

𝐶
current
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
1
,
000
,
000
)

Where:

𝑅
 = Monthly requests.
𝐼
 = Average input tokens per request.
𝑂
 = Average output tokens per request.
𝑃
𝑖
 = Input price per million tokens.
𝑃
𝑜
 = Output price per million tokens.

The optimized cost is calculated after applying eligible optimization levers in sequence.

The final committed-capacity assumption is:

𝐶
meterline
=
𝐶
optimized list
×
0.80

The application displays list-price optimization savings separately from the assumed Meterline capacity discount.

Actual savings depend on workload characteristics, provider pricing, cache eligibility, and enterprise agreements.

Getting Started
Prerequisites

Install the following:

Node.js 20 or later.
npm.
Git.
1. Clone the Repository
bash
git clone https://github.com/your-username/meterline-optimizer.git

cd meterline-optimizer

2. Install Dependencies
bash
npm install

3. Configure Environment Variables

Create your local environment file:

bash
cp .env.example .env.local


Configure the following variables:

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


All external service integrations are optional for local development.

Without API keys:

Manual workload calculations remain functional.
AI intake gracefully falls back to manual entry.
Report persistence uses the development fallback.
Email delivery is unavailable until Resend is configured.
4. Start the Development Server
bash
npm run dev


Open:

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
NEXT_PUBLIC_APP_URL	No	Base URL for report links

Security: Never commit .env.local or expose service-role keys and API credentials in client-side code.

Project Structure
text
meterline-optimizer/
│
├── .github/
│   └── workflows/
│       └── ci.yml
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
│   └── lib/
│       ├── schema.ts
│       ├── models.ts
│       ├── cost-engine.ts
│       ├── db.ts
│       ├── email.ts
│       └── rate-limit.ts
│
├── screenshots/
│   ├── intake.png
│   ├── dashboard.png
│   └── report.png
│
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── CUSTOMER_CONVERSATIONS.md
├── GTM.md
├── LANDING_COPY.md
├── METRICS.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── RETRO.md
├── TESTS.md
├── UNIT_ECONOMICS.md
├── README.md
└── package.json

This is the intended project structure. Adjust filenames to match the actual repository.
Engineering Decisions & Trade-offs
1. Deterministic Math Instead of LLM-Generated Estimates

LLMs are useful for interpreting unstructured workload descriptions but are not suitable as the source of truth for financial calculations.

All calculations live in pure TypeScript functions.

Benefits:

Reproducible results.
No LLM involvement in financial calculations.
Fast recalculation.
Unit-testable business logic.
Easier auditing.
2. Sequential Optimization Levers

Optimization levers operate on remaining spend rather than repeatedly applying discounts to the original cost.

This prevents overlapping savings and double-counting.

3. Graceful AI Fallback

The manual workload form is always available.

Missing API keys, upstream failures, timeouts, and budget exhaustion do not prevent users from calculating costs.

4. Zero-Login Experience

Users can explore the calculator without registering.

Local persistence keeps their workload configurations available across browser refreshes.

5. Privacy-First Public Reports

Public report queries explicitly select approved columns:

sql
SELECT
  id,
  created_at,
  role,
  monthly_spend_band,
  lines
FROM public.reports;


Email and company information are excluded from public report responses.

Security and Reliability

The application incorporates the following safeguards:

Server-side API key management.
Zod request validation.
Input length restrictions.
IP-based intake rate limiting.
Configurable daily AI spend budget.
Outbound request timeout.
Explicit model catalog validation.
PII-stripped public report queries.
Automated linting and type checking.
Unit tests for deterministic calculations.

For production deployments, distributed rate limiting and budget accounting should be used across serverless instances.

Required Assignment Documentation

The repository includes the following supporting documents:

Document	Description
ARCHITECTURE.md	System architecture, data flow, security, and scaling
BUILD_LOG.md	Six-day development log
RETRO.md	Engineering retrospective and lessons learned
TESTS.md	Automated testing documentation
PRICING_SOURCES.md	Official provider pricing references
MODEL_TIERS.md	Model quality-tier definitions
PROMPTS.md	AI intake prompt and validation schema
GTM.md	Go-to-market strategy
UNIT_ECONOMICS.md	Revenue model, CAC, LTV, and ARR analysis
CUSTOMER_CONVERSATIONS.md	Notes from three real customer interviews
LANDING_COPY.md	Landing page messaging and FAQ
METRICS.md	North Star metric and product instrumentation
Testing

Automated tests use Vitest.

Run:

bash
npm test


The test suite covers:

Cost-engine calculations.
Sequential optimization behavior.
Savings invariants.
Workload schema validation.
Invalid input handling.

The key financial invariant is:

𝐶
current
−
𝐶
meterline
=
∑
Optimization Savings

The sum includes each optimization lever exactly once.

Deployment

The application is designed for deployment on Vercel.

Push the repository to GitHub.
Import the repository into Vercel.
Configure production environment variables.
Deploy the application.
Set NEXT_PUBLIC_APP_URL to the production domain.
Verify AI intake, report creation, public reports, and email delivery.
Add the production URL and real screenshots to this README.

Deployment platform: Vercel

Limitations
Model prices are based on a documented pricing snapshot and require periodic verification.
Quality tiers are engineering estimates informed by public benchmarks, not guarantees of equivalent output quality.
Actual token usage can differ from estimated workload inputs.
Enterprise contracts and negotiated provider rates may differ from public list prices.
Cache and batch savings depend on provider-specific eligibility.
The 20% Meterline committed-capacity discount is an assumption, not a guaranteed commercial offer.
AI-extracted workload values require user review before calculation.
Future Improvements

Potential next steps include:

CSV and usage-export imports.
Provider billing integrations.
Automated model pricing updates.
Customer-specific evaluation benchmarks.
Historical spend tracking.
Price-drop notifications.
Distributed rate limiting and budget accounting.
Automated savings reports.
Contributing

Contributions, bug reports, and suggestions are welcome.

Suggested contribution workflow:

Fork the repository.
Create a feature branch.
Make your changes.
Run lint, type checks, and tests.
Submit a pull request.

Please avoid committing API keys, private customer data, or production credentials.

License

Add the project's actual open-source license here.

If you intend to distribute this as open-source software, include an appropriate LICENSE file in the repository.

Final Note

Meterline is built around one simple principle:

AI should understand the workload. Deterministic code should own the money.

The goal is to make LLM cost optimization transparent, reproducible, and accessible to every engineering team.#   M e t e r l i n e - C o s t - O p t i m i z e r  
 