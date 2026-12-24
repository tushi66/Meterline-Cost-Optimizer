Meterline Cost Optimizer
System Architecture & Technical Design Document
Document Information	Details
Project	Meterline Cost Optimizer
Document Version	1.0
Status	Technical Design — MVP
Framework	Next.js 15
Language	TypeScript
Architecture Style	Serverless, API-driven, deterministic computation
Database	Supabase PostgreSQL
Deployment	Vercel
Primary Principle	AI-assisted input parsing with deterministic financial computation
1. Executive Summary

Meterline Cost Optimizer is a web-based platform designed to help businesses analyze, optimize, and reduce their AI infrastructure and Large Language Model (LLM) API spending.

The system combines natural-language workload intake with a deterministic TypeScript cost engine.

An LLM is used exclusively to translate unstructured user descriptions into structured workload data. All pricing calculations, model selection, optimization strategies, savings calculations, and recommendations are handled through predictable, testable, and auditable TypeScript functions.

The architecture prioritizes:

Accuracy: Financial calculations are entirely deterministic.
Transparency: Every optimization lever is independently measurable.
Privacy: Personal information is excluded from public report responses.
Accessibility: Users can access the calculator without authentication.
Reliability: AI failures never prevent manual workload configuration.
Scalability: The MVP can evolve into a distributed serverless architecture.
Maintainability: Business logic is separated from presentation and infrastructure.
Testability: Financial calculations are covered by automated tests.
1.1 Architectural Principles
Principle	Implementation
AI isolation	LLM only performs natural-language parsing
Deterministic computation	Pure TypeScript cost engine
Type safety	TypeScript and Zod validation
Stateless APIs	Next.js serverless API routes
Persistence	Supabase PostgreSQL
Privacy by design	Explicit database column projection
Graceful degradation	Manual calculator fallback
Cost control	Rate limits and daily LLM budget
Testability	Vitest unit and integration tests
Maintainability	Modular application architecture
Versioning	Versioned pricing catalog
2. Technology Stack
Layer	Technology	Responsibility
Frontend	Next.js 15	Application UI and rendering
Language	TypeScript	Type safety and business logic
Validation	Zod	Runtime input validation
AI Provider	Groq API	Workload extraction
AI Model	openai/gpt-oss-120b	Structured intake generation
Database	Supabase PostgreSQL	Report persistence
Email	Resend	Transactional report delivery
Cost Engine	Pure TypeScript	Pricing and optimization
Charts	Recharts	Financial visualization
Styling	Tailwind CSS	Responsive UI
Testing	Vitest	Automated verification
Deployment	Vercel	Serverless hosting
CI/CD	GitHub Actions	Automated quality checks
3. High-Level System Architecture

The system follows a three-layer architecture.

Presentation Layer

Collects workload information, manages user interactions, and presents optimization results.

Application Layer

Validates requests, coordinates external services, handles API operations, and manages reports.

Business Logic Layer

Executes deterministic cost calculations, model selection, and optimization decisions.

3.1 Architecture Diagram
mermaid
flowchart TB
    subgraph CLIENT["Presentation Layer - Browser"]
        IP["IntakePanel"]
        WF["WorkloadForm"]
        RD["ResultsDashboard"]
        LM["LeadCaptureModal"]
        LS["LocalStorage"]
    end

    subgraph APP["Application Layer - Next.js 15"]
        IA["POST /api/intake"]
        RA["POST /api/reports"]
        GA["GET /api/reports/[id]"]
        RP["Public Report Page"]
        OG["Open Graph Image"]
    end

    subgraph BUSINESS["Business Logic Layer"]
        SC["Zod Schemas"]
        CE["Deterministic Cost Engine"]
        MC["Model Catalog"]
        RL["Rate Limiter"]
        PR["Privacy Projection"]
    end

    subgraph EXTERNAL["External Services"]
        GROQ["Groq API"]
        DB[("Supabase PostgreSQL")]
        EMAIL["Resend API"]
    end

    IP --> IA
    IA --> RL
    IA --> GROQ
    IA --> SC
    IA --> WF

    WF <--> LS
    WF --> CE
    MC --> CE
    CE --> RD

    RD --> LM
    LM --> RA
    RA --> SC
    RA --> DB
    RA --> EMAIL

    GA --> PR
    PR --> DB

    RP --> PR
    OG --> PR

3.2 Component Responsibilities
Frontend
Component	Responsibility
IntakePanel	Accept natural-language workload descriptions
WorkloadForm	Edit and configure workload lines
ResultsDashboard	Display costs, savings, and recommendations
LeadCaptureModal	Collect email and optional business metadata
LocalStorage	Persist workload configuration locally
LeverChart	Visualize optimization savings
Backend
Module	Responsibility
/api/intake	AI workload extraction
/api/reports	Report validation and persistence
/api/reports/[id]	Public-safe report retrieval
/r/[id]	Server-rendered public report
opengraph-image.tsx	Generate social sharing images
Business Logic
Module	Responsibility
schema.ts	Shared runtime validation
cost-engine.ts	Financial calculations
model-catalog.ts	Provider pricing and model metadata
rate-limit.ts	Request throttling and budget controls
report-service.ts	Report persistence and retrieval
pricing.ts	Pricing normalization and version management
4. End-to-End Data Flow
4.1 Natural Language Intake

Users describe their AI workload using plain English.

Example:

"We process 10 million tokens per month using GPT models. Around 40% of requests contain repeated prompts, and 20% can run asynchronously."

The application sends this description to the intake API.

Processing Sequence
Validate request size.
Apply IP-based rate limiting.
Check the daily LLM spending budget.
Inject permitted model IDs into the system prompt.
Call Groq using structured JSON output.
Normalize the returned data.
Validate the result using Zod.
Return structured workload lines or a manual-entry fallback.
Sequence Diagram
mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant API as Intake API
    participant RL as Rate Limiter
    participant AI as Groq API
    participant Z as Zod Schema

    U->>F: Enter workload description
    F->>API: POST /api/intake
    API->>RL: Check request limits
    RL-->>API: Allow / Reject

    API->>AI: Guarded structured extraction
    AI-->>API: JSON response

    API->>Z: Validate normalized output
    Z-->>API: Valid workload lines

    API-->>F: Lines + assumptions

    Note over API,AI: On timeout, budget limit, or validation failure:
    API-->>F: fallback = true

Intake Constraints
Constraint	Configuration
Maximum input	1,500 characters
Rate limit	10 requests/minute/IP
Daily LLM budget	$5.00
API timeout	12 seconds
Model temperature	0
Output format	Structured JSON
Failure behavior	Manual-entry fallback

These are intended MVP configuration values and should be enforced by the actual implementation.

4.2 Workload Validation

All AI-generated workload data must pass runtime validation before entering the calculation engine.

The Zod schema validates:

Provider identifiers.
Model identifiers.
Task type.
Token volumes.
Required quality tiers.
Repeated-prefix share.
Batchable traffic share.
Inferred fields.

AI-estimated values are marked using inferredFields so users can review and correct assumptions.

Important: AI output is treated as untrusted input. It never directly controls financial calculations.

4.3 State Management

The workload form maintains editable application state.

Local persistence key:

text
meterline_workload_v1

Behavior
Save workload changes locally.
Restore workload configuration after reload.
Ignore malformed or incompatible stored data.
Initialize with DEFAULT_WORKLOAD_LINES when storage is unavailable.
Validate restored data before using it.

No authentication is required for basic calculator functionality.

5. Deterministic Cost Engine
5.1 Design Objective

The cost engine is the core business logic of Meterline.

It must produce identical results for identical inputs and identical pricing catalog versions.

The engine must not:

Call external APIs.
Invoke an LLM.
Access browser storage.
Depend on server state.
Make probabilistic recommendations.
Perform hidden pricing adjustments.
Mutate shared model catalog data.

Its input is a validated workload and a versioned model catalog.

Its output is a complete cost and optimization summary.

Computation Pipeline
text
WorkloadLine[]
       +
MODEL_CATALOG
       |
       v
calculatePortfolioCost()
       |
       v
PortfolioSummary
       |
       +-- Current Cost
       +-- Optimized Cost
       +-- Model Savings
       +-- Caching Savings
       +-- Batch Savings
       +-- Routing Savings
       +-- Meterline Savings
       +-- Recommended Models

5.2 Optimization Sequence

The engine applies optimization strategies in a fixed order.

Step 1: Model Downgrade

Identify the lowest-cost model that satisfies the required task quality.

Quality tiers:

Requirement	Tier
Cheapest that works	1
Good enough	2
Must stay frontier	3

The recommended model must meet or exceed the required quality threshold.

Model eligibility must be determined using the versioned model catalog.

Step 2: Prompt Caching

Calculate cache savings using:

Recommended model input token volume.
Repeated prefix share.
Model-specific cache-read pricing.
Provider-specific cache eligibility.
Cache-write charges, where applicable.

The engine must not assume every repeated input token is eligible for caching.

Step 3: Batch Pricing

Apply batch pricing to eligible traffic.

Only traffic that can tolerate the configured asynchronous execution window is considered batchable.

The calculation must account for:

Batch eligibility.
Batch input pricing.
Batch output pricing.
Provider-specific limitations.
Step 4: Smart Routing

Route synchronous traffic using a deterministic traffic allocation:

70% easy requests to the cheapest eligible model.
30% requests remain on the recommended model.

The routing calculation must preserve total request and token volume.

The selected routing model must meet the configured minimum quality requirement for the relevant request category.

Step 5: Meterline Committed Capacity

Apply a flat 20% discount to the remaining optimized list price.

This is presented separately from provider-level optimization savings.

It represents a modeling assumption rather than a guaranteed provider or commercial agreement.

5.3 Cost Calculation Pipeline
mermaid
flowchart TD
    A["Validated Workload"] --> B["Calculate Current Cost"]
    B --> C["Select Eligible Model"]
    C --> D["Apply Prompt Caching"]
    D --> E["Apply Batch Pricing"]
    E --> F["Apply Smart Routing"]
    F --> G["Apply 20% Capacity Discount"]
    G --> H["Calculate Total Savings"]
    H --> I["Portfolio Summary"]

5.4 Financial Invariants

The cost engine must enforce the following invariants:

Total savings must equal the difference between current cost and final optimized cost.
Optimization levers must not double-count savings.
Every selected model must satisfy the required quality tier.
Traffic allocation must sum to 100%.
All intermediate costs must remain non-negative.
The same input and catalog version must always produce the same output.
Every optimization must operate on the remaining eligible spend.
Currency precision must be handled consistently.
Core Formula
text
Total Savings = Current Cost - Optimized Cost


The sum of individual savings levers must reconcile with total savings.

Pricing Precision
Preserve sufficient precision during intermediate calculations.
Avoid floating-point rounding at each optimization stage.
Round displayed currency values only at the presentation boundary.
Use consistent currency formatting.
Record the pricing catalog version used for each report.
6. API Architecture
6.1 POST /api/intake

Purpose: Convert natural-language descriptions into structured workload lines.

Request
json
{
  "description": "We process 10 million tokens monthly..."
}

Success Response
json
{
  "lines": [],
  "assumptions": [],
  "fallback": false
}

Fallback Response
json
{
  "lines": [],
  "assumptions": [],
  "fallback": true
}

Responsibilities
Request validation.
Rate limiting.
Daily spend enforcement.
LLM invocation.
Output normalization.
Zod validation.
Graceful fallback.
Error Handling

Expected errors include:

Invalid input.
Rate limit exceeded.
Daily budget exhausted.
AI provider unavailable.
Request timeout.
Invalid structured response.

The API must return controlled errors without exposing internal credentials or provider stack traces.

6.2 POST /api/reports

Purpose: Save a completed optimization report and send its share link.

Request
json
{
  "email": "user@example.com",
  "company": "Example Company",
  "role": "Engineering",
  "lines": []
}

Response
json
{
  "id": "report_id",
  "shareUrl": "/r/report_id",
  "emailSent": true
}

Responsibilities
Validate report payload.
Persist report to Supabase.
Generate public report URL.
Dispatch transactional email.
Return report metadata.

Email delivery failure should not invalidate a successfully persisted report.

The API should distinguish between report persistence success and email delivery status.

6.3 GET /api/reports/[id]

Purpose: Retrieve a public-safe report.

The endpoint must use an explicit database projection.

Allowed Fields
sql
SELECT
  id,
  created_at,
  role,
  monthly_spend_band,
  lines
FROM public.reports
WHERE id = $1;


The endpoint must never return:

Email address.
Company name.
Internal metadata.
Service credentials.
Private operational information.

Report IDs must be validated before database queries.

6.4 Public Report Page

Route:

text
/r/[id]

Responsibilities
Server-side report retrieval.
Public report rendering.
Cost and savings visualization.
Social sharing metadata.
Privacy-safe data serialization.
6.5 Open Graph Image

Route:

text
/r/[id]/opengraph-image.tsx

Responsibilities
Generate a 1200 × 630 PNG.
Display key report metrics.
Support social sharing previews.
Avoid exposing personal information.
7. Database Architecture
7.1 Database Technology

Supabase PostgreSQL is used for persistent report storage.

The MVP uses a simple report-centric schema.

7.2 Reports Table

Suggested logical structure:

Column	Type	Purpose
id	UUID	Unique report identifier
created_at	TIMESTAMPTZ	Creation timestamp
email	TEXT	Lead contact
company	TEXT	Optional company metadata
role	TEXT	Optional professional role
monthly_spend_band	TEXT	Spend classification
lines	JSONB	Workload configuration
Example SQL
sql
CREATE TABLE public.reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    email TEXT NOT NULL,
    company TEXT,
    role TEXT,
    monthly_spend_band TEXT,
    lines JSONB NOT NULL
);

7.3 Database Security
Never expose the Supabase service role key to the browser.
Restrict database access through server-side code.
Configure appropriate RLS policies.
Use explicit public report projections.
Validate report IDs before querying.
Define retention and deletion policies for personal information.
Restrict public database access to approved report fields.
7.4 Report Reproducibility

Reports should preserve the pricing catalog version and relevant calculation assumptions.

This allows the system to distinguish between:

Original calculation results.
Current provider pricing.
Updated optimization assumptions.

Historical reports should not silently change when model prices are updated.

8. External Service Integration
8.1 Groq API

Groq is used only for natural-language workload extraction.

Configuration
Parameter	Value
Provider	Groq
Model	openai/gpt-oss-120b
Temperature	0
Output	JSON
Timeout	12 seconds

The model catalog is injected into the extraction prompt to constrain generated provider and model identifiers.

The resulting output must pass normalization and Zod validation.

8.2 Supabase

Used for:

Report persistence.
Public report retrieval.
Structured workload storage.
8.3 Resend

Used for:

Transactional report emails.
Public report link delivery.
Delivery status tracking.

Email failures must be handled independently from report persistence.

9. Security Architecture

Security is applied at the API, database, and data serialization layers.

9.1 Secret Management

The following credentials are server-side only:

env
GROQ_API_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=


Never expose these credentials in:

Client components.
Public environment variables.
Browser bundles.
Public API responses.
Logs or analytics events.

Only non-sensitive configuration should use the NEXT_PUBLIC_ prefix.

9.2 Abuse Prevention
Threat	Mitigation
Excessive AI requests	IP-based rate limiting
Unexpected LLM spending	Daily budget cap
Oversized prompts	1,500-character limit
Hanging AI requests	12-second timeout
Invalid model identifiers	Catalog allowlist
Malformed AI responses	Zod validation
PII exposure	Explicit SQL projection
Database abuse	Server-side validation and access policies
Duplicate report creation	Idempotency controls where required
9.3 Reliability and Graceful Degradation

The calculator must remain functional when external services are unavailable.

Failure	Expected Behavior
Missing Groq API key	Manual input
Groq timeout	Manual input
LLM schema failure	Manual input
Daily budget exhausted	Manual input
Supabase unavailable	Controlled persistence error
Resend unavailable	Preserve report and handle email failure
Corrupt localStorage	Load default workload
10. Frontend Architecture
10.1 User Journey
mermaid
flowchart TD
    A["Landing Page"] --> B["Describe AI Workload"]
    B --> C["AI Intake Parsing"]
    C --> D["Review Workload"]
    D --> E["Edit Workload Lines"]
    E --> F["Calculate Optimization"]
    F --> G["Results Dashboard"]
    G --> H["Capture Email"]
    H --> I["Save Report"]
    I --> J["Share Public Report"]

10.2 Results Dashboard

The dashboard should present the following.

Key Performance Indicators
Current monthly spend.
Optimized monthly spend.
Total monthly savings.
Percentage reduction.
Optimization Breakdown
Model downgrade savings.
Prompt caching savings.
Batch processing savings.
Smart routing savings.
Meterline committed capacity savings.
Recommendation Section

Display the top three eligible optimization options with:

Recommended model.
Estimated monthly cost.
Expected savings.
Quality tier.
Optimization explanation.

All displayed values must come from the deterministic cost engine.

The frontend must not independently generate financial recommendations.

11. Performance and Scalability

The MVP is designed for a six-day implementation cycle.

The architecture minimizes unnecessary complexity while keeping clear upgrade paths.

11.1 Current MVP
Next.js serverless APIs.
In-memory rate limiter.
Static TypeScript model catalog.
Supabase PostgreSQL.
Synchronous report email.
Deterministic client-side calculations.
11.2 Scaling Target: 10,000 Reports per Day

At approximately 300,000 reports per month, the following improvements are recommended.

1. Distributed Rate Limiting

Replace in-memory request tracking with Upstash Redis.

Benefits:

Shared state across serverless instances.
Consistent IP rate limits.
Distributed daily spending ledger.
Better protection against concurrent requests.
2. CDN Caching

Introduce caching for immutable public reports and social images.

Suggested cache policy:

http
Cache-Control: public, max-age=3600, s-maxage=86400


Use cache invalidation or versioned report URLs if reports become editable.

3. Asynchronous Email Processing

Move email delivery outside the report creation request using:

Inngest.
Trigger.dev.
AWS SQS.

Add retries, delivery tracking, and idempotency.

4. Dynamic Model Catalog

Move model pricing from static TypeScript configuration into a versioned database table.

Suggested improvements:

Scheduled provider price ingestion.
Pricing history.
Catalog versioning.
Recalculation using historical catalog snapshots.
Price-drop alerts.
5. Observability

Integrate OpenTelemetry and Sentry.

Track:

Metric	Purpose
Intake latency p50/p95	Performance monitoring
LLM fallback rate	AI reliability
Zod failure rate	Extraction quality
Daily LLM spend	Cost governance
Report creation latency	API performance
Email delivery rate	Delivery reliability
Cost engine execution time	Calculation performance
12. Testing and Quality Assurance

The system must have automated tests for all financially significant logic.

12.1 Unit Testing

Use Vitest to test:

Model eligibility.
Model downgrade selection.
Prompt caching.
Batch pricing.
Smart routing.
Capacity discounts.
Total savings reconciliation.
Input validation.
Pricing precision.
12.2 Integration Testing

Test:

Intake API validation.
AI fallback responses.
Report creation.
Database persistence.
Public report privacy.
Email delivery failure handling.
12.3 Critical Financial Tests

The following properties must always hold:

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


These are illustrative assertions; field names should match the actual implementation.

12.4 CI/CD Pipeline

GitHub Actions executes the quality gate on every push and pull request to main.

mermaid
flowchart TD
    A["Git Push / Pull Request"] --> B["Install Dependencies"]
    B --> C["ESLint"]
    C --> D["TypeScript Typecheck"]
    D --> E["Vitest"]
    E --> F{"All Checks Passed?"}
    F -->|Yes| G["Allow Merge / Deployment"]
    F -->|No| H["Fail CI Pipeline"]


Required commands:

bash
npm run lint
npm run typecheck
npm test

13. Project Directory Structure

Recommended repository organization:

text
meterline-cost-optimizer/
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
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── IntakePanel.tsx
│   │   ├── WorkloadForm.tsx
│   │   ├── ResultsDashboard.tsx
│   │   ├── LeadCaptureModal.tsx
│   │   └── LeverChart.tsx
│   │
│   ├── lib/
│   │   ├── cost-engine.ts
│   │   ├── model-catalog.ts
│   │   ├── schema.ts
│   │   ├── rate-limit.ts
│   │   ├── report-service.ts
│   │   ├── groq.ts
│   │   ├── supabase.ts
│   │   └── resend.ts
│   │
│   └── types/
│       └── index.ts
│
├── tests/
│   ├── cost-engine.test.ts
│   ├── schema.test.ts
│   ├── intake.test.ts
│   └── reports.test.ts
│
├── supabase/
│   └── migrations/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── .env.example
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md

14. Environment Configuration

Example .env.example:

env
# Groq
GROQ_API_KEY=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# LLM Budget
LLM_DAILY_SPEND_CAP_USD=5.00


Only public, non-sensitive configuration should use the NEXT_PUBLIC_ prefix.

Never commit .env.local or production credentials.

15. Architectural Trade-offs
Decision	Selected Approach	Alternative	Reason
Frontend framework	Next.js 15	Vite + Express	Unified application and API
AI provider	Groq	OpenAI	Cost-conscious structured extraction
AI responsibility	Parsing only	AI recommendations	Deterministic financial logic
Database	Supabase	SQLite	Serverless-friendly persistence
Computation	TypeScript	LLM-generated calculations	Reproducibility and auditability
Persistence	PostgreSQL	JSON files	Reliable report storage
Email	Resend	Custom SMTP	Managed transactional delivery
Deployment	Vercel	Self-hosted infrastructure	Simplified serverless deployment
Validation	Zod	Manual validation	Consistent runtime validation
16. Future Architectural Improvements

Beyond the initial scaling roadmap, the following features can improve the platform.

Historical Cost Tracking

Compare actual AI expenditure against previous optimization reports.

Provider Price Monitoring

Automatically detect changes in model pricing.

Multi-Provider Optimization

Expand the catalog to cover additional inference providers.

Scenario Simulation

Compare different traffic distributions and quality requirements.

Team Workspaces

Introduce authentication and collaborative workload management.

Cost Anomaly Detection

Identify unexpected increases in AI infrastructure spending.

Audit History

Preserve model catalog versions and calculation inputs for reproducibility.

Usage Import Integrations

Allow users to upload provider billing exports and usage CSV files.

17. Operational Maintenance

To keep Meterline reliable after the initial MVP release, the following maintenance practices are recommended.

Area	Maintenance Activity
Model pricing	Verify provider prices periodically
Model catalog	Update supported models and metadata
Dependencies	Apply security and compatibility updates
Testing	Run automated tests before merging
Database	Monitor performance and maintain backups
API security	Review rate limits and abuse controls
AI spending	Monitor daily budget consumption
Reports	Review privacy and retention policies
Deployment	Monitor production errors and availability
Documentation	Update technical documentation with implementation changes
17.1 Release Process
Create a feature branch.
Implement the change.
Add or update automated tests.
Run linting and TypeScript checks.
Open a pull request.
Verify GitHub Actions.
Review the implementation.
Merge into main.
Deploy to Vercel.
Verify production functionality.
18. Final Architecture Summary

Meterline Cost Optimizer separates probabilistic AI interpretation from deterministic financial decision-making.

The LLM transforms user descriptions into structured workload inputs. Zod validates those inputs. The TypeScript cost engine independently calculates the financial impact of every optimization strategy. Supabase stores reports, and Resend delivers shareable results.

The resulting architecture provides:

Predictable financial calculations.
Transparent optimization recommendations.
Controlled AI operating costs.
Privacy-conscious public reporting.
Graceful operation during AI outages.
Reproducible historical calculations.
A straightforward path from MVP to production scale.
Core Architectural Rule

The LLM may interpret the workload, but it must never decide the financial outcome.

That separation is the foundation of Meterline's reliability, auditability, and long-term scalability.

<p align="center">
<strong>Meterline Cost Optimizer</strong>
<br />
Transparent. Deterministic. Built for better AI economics.
</p>
