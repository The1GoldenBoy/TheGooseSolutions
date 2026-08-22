# THE-49 - Competitive pass: AI receptionist offer

Research date: 2026-08-07

Audience: Goose offer review

Scope: Quebec SMB missed-call reception; no campaign, CRM write, telephony action, or site change

## Decision in one minute

The clearest defensible wedge is a controlled **missed-call and after-hours pilot** for Quebec service SMBs. Goose should lead with the handoff outcome (capture the caller, preserve the context, tell the team what to do next), then prove it with test calls before broadening the offer.

The strongest competitors reduce perceived risk in three visible ways: transparent usage and pricing, a test-before-live path, and explicit onboarding or escalation. Goose can adopt that offer structure without copying unsupported ROI, compliance, language-quality, or performance claims.

## Evidence rules

- **Verified fact** below means only that the cited primary product or pricing page displayed the information on the research date. It does not independently validate vendor performance.
- **Vendor claim** identifies statements that need diligence before Goose relies on them as market facts.
- **Interpretation** is a Goose recommendation derived from the observed offer, not a statement about competitor results.
- Prices exclude taxes and currency conversion. Currency is shown only when the source made it explicit.

## Competitive matrix

| Vendor | Facts visible on the primary source | Goose interpretation |
| --- | --- | --- |
| [Callara](https://callara.ca/) | The page presents a Quebec-built, French/English, 24/7 receptionist; Canadian numbers and hosting; call forwarding; a callable demo; integrations; month-to-month plans at USD 59, 129, and 249; and a 30-day money-back statement. These are vendor claims, not independently verified. Accessed 2026-08-07. | This is the closest positioning comparison. Goose needs a concrete test path and clear offer boundaries, but must not repeat Canadian-hosting, Loi 25, accent-quality, uptime, or ROI claims without its own evidence. |
| [Goodcall](https://www.goodcall.com/pricing) | Pricing is USD 79/129/249 per agent monthly. Tiers explain unique-customer limits, overages, logic flows, call-history duration, conditional forwarding, and Zapier-based CRM connections. Accessed 2026-08-07. | Make the billing unit, included usage, overage behavior, forwarding path, and scale path understandable before purchase. |
| [Smith.ai](https://smith.ai/pricing/ai-receptionist) | A USD 0 tier includes 25 calls/month and a test-before-live Quality Studio. Pro starts at USD 150/month and adds onboarding/support; Enterprise starts at USD 500/month and adds full-service setup, custom integrations, and multi-location support. The page also presents optional transfer to North America-based human receptionists. Accessed 2026-08-07. | A controlled proof experience and an explicit support ladder are stronger risk reducers than a broad feature list. State exactly when Goose hands off to a human. |
| [Frontdesk](https://www.myaifrontdesk.com/tutorials/how-does-billing-pricing-work-for-my-ai-front-desk) | The published pricing guide presents a free test tier; a USD 99/month or USD 79/month annual plan; included voice, SMS, chat, form, email, and outbound allowances; unit overages; and an option to disable automatic credit reload. Accessed 2026-08-07. | Show an example usage envelope and cost-control behavior. Do not bundle every channel until each Goose workflow is demonstrated. |
| [Autopilot](https://www.autopilotapp.io/ai-receptionist/) | The home-services page focuses on missed and after-hours calls. It shows configurable numbers, hours, questions, and promises; capture of caller/job details; and recording, summary, and transcript in the customer conversation for team follow-up. No usable numeric price was rendered in the accessed page. Accessed 2026-08-07. | This validates a narrow handoff story: protect the moment before staff can respond, retain the full context, and let the team finish the job. Avoid an unverifiable price comparison. |

## Offer improvements, prioritized

### P0 - Package a controlled pilot

Present one entry offer: **Missed-call pilot for one line and one approved call flow**.

The offer card should state, after the underlying behavior is demonstrated:

- coverage window: missed calls, after-hours, or both;
- what the assistant may ask, record, summarize, and never promise;
- the exact human handoff or fallback path;
- five pre-live test scenarios approved by the customer;
- what the customer receives after each call;
- pilot duration, included usage, billing unit, overage behavior, and cancellation rule;
- explicit exclusions for unsupported channels and integrations.

Success should be an operational acceptance checklist, not a revenue guarantee: the five approved scenarios route correctly, required fields are captured, prohibited promises are not made, and the human fallback receives the expected context.

### P1 - Make proof and onboarding visible

Prepare a repeatable test session before publishing broader claims:

1. Customer supplies business hours, service area, three common requests, two escalation cases, and prohibited commitments.
2. Goose configures one numbered test flow without customer-data import.
3. Customer runs five scripted calls and reviews recording/transcript handling where applicable.
4. Goose records pass/fail evidence and unresolved limitations.
5. Human approval is required before any live forwarding or public performance statement.

The demo should show the full handoff, not just the assistant speaking. This is the useful proof pattern seen in Smith.ai and Autopilot without importing their claims.

### P1 - Publish pricing only when the unit is real

Goodcall and Frontdesk make capacity and overages inspectable. Goose should choose and document one billing unit only after delivery capacity and supplier costs are known. A publishable price card needs currency, included usage, overage or hard-stop behavior, setup/support scope, cancellation, and taxes. Until then, use **price confirmed after scoped pilot review**, not an invented starting price.

### P2 - Expand channels only after evidence

SMS, calendar, CRM, outbound, multi-location, and compliance positioning can strengthen the offer, but only after each workflow has a fixture or test account, a failure path, an owner, and approved data handling. Do not use a competitor's feature breadth as evidence that Goose supports the same capability.

## Tomorrow-ready presentation

Use these five slides as the speaking order; the matrix above is the appendix.

### Slide 1 - The market is selling risk reduction

- Transparent usage: Goodcall and Frontdesk.
- Test before live: Smith.ai.
- Local-language and local-market story: Callara, stated by the vendor.
- Complete context for team follow-up: Autopilot.

Speaker line: "The opportunity is not to claim more automation. It is to make the first safe outcome easier to inspect."

### Slide 2 - Goose's defensible wedge

- One Quebec service SMB.
- One phone line.
- Missed calls and/or after-hours.
- One approved qualification flow.
- One explicit human fallback.

Speaker line: "We prove the handoff on five scenarios before asking the customer to trust a broader system."

### Slide 3 - Recommended first offer

- Missed-call pilot.
- Test script and acceptance checklist included.
- Usage and exclusions written before activation.
- No revenue, compliance, uptime, or language-quality guarantee.

### Slide 4 - What changes next

- P0: finalize the pilot card and test evidence.
- P1: document onboarding, escalation, and pricing mechanics.
- P2: add channels only after integration evidence.

### Slide 5 - Release gates

- Enzo reviews the offer and evidence.
- Five local/test calls pass with recorded results.
- Pricing inputs and data handling are approved.
- Unsupported comparison copy is removed or sourced.
- Lint, build, and local funnel smoke pass.
- Only then consider commit, push, deployment, outreach, or telephony changes under separate authorization.

## Current implementation review

Commit `d316771` adds comparison, risk-reversal, and transparency sections. The direction is useful, but several generic-competitor statements are not supported by the primary-source review, including claims about automatic translation, privacy policies, repeated automatic responses, and unmethodical ROI promises. The Goose-specific statements about Quebec French, data handling, integrations, response time, 24/7 operation, demo behavior, and pay-for-results campaigns also require product or operational evidence before publication.

No site copy is changed in this pass. Safe next step: Enzo should mark each public statement **proved**, **qualified**, or **remove**, then approve the P0 pilot card and five-call test protocol. This is the remaining human release gate.
