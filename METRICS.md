Meterline Cost Optimizer — Product Metrics

Document Version: 1.0
Stage: MVP / Early Customer Validation
Primary Objective: Measure qualified savings opportunities and commercial intent.

1. North Star Metric
Qualified High-Savings Reports Shared per Week

Definition:

The number of saved reports generated per week that:

Show at least $1,000/month in potential savings.
Have an associated captured email.
Have a public share link that is opened by another viewer or are successfully emailed.
Why This Is Our North Star Metric

Meterline is a lead-generation and cost optimization tool, not a daily habit application.

Engineering teams may only need to evaluate their LLM infrastructure costs a few times each year.

Daily Active Users (DAU) would therefore be a misleading measure of product health.

A successful customer journey looks like this:

An engineering leader discovers Meterline.
They enter their production workload.
The calculator identifies meaningful savings opportunities.
They save and share their report internally.
Their engineering team or CFO reviews the results.
They consider a Meterline savings review.

Tracking qualified shared reports measures three important outcomes simultaneously:

ICP Fit: The workload demonstrates at least $1,000/month in potential savings.
Product Value: The calculator produces a meaningful optimization opportunity.
Internal Buy-in: The user is willing to share the results with other decision-makers.
2. Three Input Metrics

These metrics directly influence the North Star Metric.

2.1 Workload Completion Rate

Definition:

Percentage of unique visitors who successfully complete a workload calculation through either AI intake or manual entry.

Formula:

text
Workload Completion Rate =
Completed Workload Calculations
-------------------------------- × 100
       Unique Visitors


What it measures:

Onboarding friction.
Quality of the workload form.
AI intake reliability.
Manual fallback effectiveness.

Improvement opportunities:

Simplify workload configuration.
Improve example workloads.
Make AI intake more intuitive.
Keep manual entry available when AI is unavailable.
2.2 High-Savings Share Rate

Definition:

Percentage of completed reports showing at least $1,000/month in potential savings that are subsequently saved with an email and share URL generated.

Formula:

text
High-Savings Share Rate =
Saved High-Savings Reports
--------------------------- × 100
Completed High-Savings Reports


What it measures:

Trust in the calculation engine.
Perceived value of the recommendations.
Willingness to share financial findings.
Effectiveness of report presentation.

Improvement opportunities:

Show detailed savings calculations.
Make optimization assumptions transparent.
Improve the report-sharing experience.
Explain why each model recommendation was selected.
2.3 Call-Booked Conversion Rate

Definition:

Percentage of saved high-savings reports that result in a Meterline savings review booking within 14 days.

Formula:

text
Call-Booked Conversion Rate =
High-Savings Reports With Booked Calls
--------------------------------------- × 100
       Saved High-Savings Reports


What it measures:

Commercial intent.
Quality of high-savings opportunities.
Effectiveness of the savings review CTA.
Fit between the calculator and Meterline's broader offering.

Improvement opportunities:

Improve savings review positioning.
Provide more specific recommendations.
Simplify appointment booking.
Demonstrate how estimated savings translate into actual infrastructure savings.
3. Metrics Funnel

The complete acquisition and conversion funnel:

mermaid
flowchart TD
    A["Unique Visitors"] --> B["Completed Workload Calculations"]
    B --> C["High-Savings Reports >= $1,000/month"]
    C --> D["Email Captured"]
    D --> E["Share Link Generated"]
    E --> F["Report Shared / Opened"]
    F --> G["Meterline Savings Review Booked"]


Each stage should be measured independently.

This helps identify whether the main problem is acquisition, onboarding, savings quality, report trust, or commercial conversion.

4. Initial Event Instrumentation

Before introducing complex analytics infrastructure, instrument five core events.

4.1 intake_submitted

Trigger: A user submits a workload through the AI or manual intake flow.

Suggested properties:

json
{
  "mode": "ai",
  "fallback_triggered": false
}


Purpose:

Understand AI versus manual intake usage.
Measure fallback frequency.
Identify onboarding reliability problems.
4.2 report_calculated

Trigger: The cost engine successfully produces a portfolio summary.

Suggested properties:

json
{
  "savings_band": "1000_5000",
  "workload_line_count": 3
}


Purpose:

Measure completed calculations.
Understand workload complexity.
Segment users by potential savings.

Use bucketed savings bands rather than transmitting detailed financial information unnecessarily.

4.3 lead_captured

Trigger: A user successfully saves a report with an email address.

Suggested properties:

json
{
  "savings_band": "1000_5000",
  "email_sent": true
}


Purpose:

Measure lead generation.
Track email delivery outcomes.
Calculate high-savings report conversion.

Never include the actual email address in analytics event properties.

4.4 public_report_viewed

Trigger: A public report is opened by someone other than its creator.

Suggested properties:

json
{
  "savings_band": "1000_5000",
  "viewer_type": "external"
}


Purpose:

Measure report sharing.
Understand internal distribution.
Track engagement with public reports.

Exclude creator sessions using a privacy-conscious, first-party mechanism rather than relying only on IP addresses.

4.5 meterline_cta_clicked

Trigger: A user clicks the Meterline savings review CTA.

Suggested properties:

json
{
  "savings_band": "1000_5000"
}


Purpose:

Measure commercial intent.
Compare high-savings and low-savings conversion.
Evaluate CTA effectiveness.

Actual call bookings should be tracked separately when appointment confirmation is available.

5. Savings Segmentation

Use savings bands to understand customer quality.

Savings Band	Segment	Interpretation
Below $50/month	Low opportunity	Limited immediate value
$50–$499/month	Small opportunity	Potential individual or small-team fit
$500–$999/month	Medium opportunity	Worth further evaluation
$1,000–$4,999/month	High opportunity	Strong potential ICP fit
$5,000+/month	Very high opportunity	Priority sales qualification

All figures represent estimated potential savings, not verified realized savings.

6. Initial Success Targets

The initial targets should align with the first 30-day go-to-market experiment.

Metric	Initial Target
Unique visitors	150–250/week
Completed calculations	40–60/week
Saved reports	10–15/week
High-savings opportunities	2–4/week
Savings review calls	2–4/week

These are validation targets, not established product benchmarks.

7. What Would Make Us Change Direction?
Product Validation Threshold

After 200 completed workload reports from target B2B engineering teams, evaluate two critical conversion metrics.

Signal 1: Low Report-Saving Conversion

If fewer than 10% of completed reports result in an email capture and saved shareable report, this suggests:

Insufficient trust in the calculated savings.
Weak perceived value.
Unnecessary friction in report saving.
A mismatch between the calculator and customer expectations.
Signal 2: Low Commercial Conversion

If fewer than 2% of saved reports showing at least $1,000/month in potential savings lead to a booked call within 14 days, this suggests:

Weak commercial intent.
Poor fit between the calculator and Meterline's infrastructure offering.
Insufficient confidence in the savings estimates.
An ineffective savings review CTA.
Proposed Pivot

If either threshold is consistently missed after sufficient qualified traffic and conversion follow-up, investigate a shift from a self-service estimator toward a verified usage-import workflow.

Potential product direction:

LLM Usage Importer

Import provider usage CSVs.
Analyze actual token consumption.
Compare actual model pricing.
Identify caching and routing opportunities.
Generate verified historical spending reports.
Estimate potential savings using real usage data.

The objective would be to reduce uncertainty between estimated workload costs and actual production expenditure.

8. Analytics Implementation Priorities

Implement instrumentation in stages.

Priority	Event / Capability	Reason
P0	report_calculated	Establish activation baseline
P0	lead_captured	Measure lead generation
P0	public_report_viewed	Measure sharing
P1	intake_submitted	Understand onboarding
P1	meterline_cta_clicked	Measure commercial intent
P2	Confirmed call booking	Measure actual conversion
Data Quality Requirements
Deduplicate repeated events.
Use consistent event names.
Track event timestamps.
Avoid transmitting PII.
Separate estimated savings from realized savings.
Define conversion windows consistently.
Exclude internal testing and development traffic.
9. Final Measurement Philosophy

Meterline should not optimize for vanity metrics such as page views, raw registrations, or daily active users.

The product succeeds when an engineering leader discovers meaningful savings, trusts the underlying calculations, shares the results with decision-makers, and takes action.

The North Star Metric therefore focuses on qualified high-savings reports that are actually shared.

Core principle: Measure customer value and buying intent, not just product activity.

