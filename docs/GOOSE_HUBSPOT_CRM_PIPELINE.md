# The Goose Solutions — HubSpot CRM & Pipeline V1

Last updated by Enzo/Hermes: 2026-06-16  
Linear issue: THE-34 — Connecter HubSpot CRM et pipeline Goose

## Status

- HubSpot token in current Hermes/WSL environment: **missing** at verification time.
- Real HubSpot writes performed: **none**.
- Real outreach performed: **none**.
- Real client/prospect data used: **none**.
- This document defines the CRM structure and provides a safe setup/check path so THE-34 can move forward without risking live data.

## Source-of-truth rule

HubSpot is the commercial source of truth for Goose:

- companies;
- contacts;
- deals;
- lifecycle stage;
- follow-up ownership;
- sales notes and next actions.

Linear remains the execution ledger for agent work and internal follow-up tasks. HubSpot should not replace Linear; it should hold CRM/customer reality.

## Required environment variable

Use a HubSpot private app token with the minimum scopes needed for the phase.

Recommended variable name:

```bash
HUBSPOT_PRIVATE_APP_TOKEN=pat-...
```

Alternative supported by the local check script:

```bash
HUBSPOT_ACCESS_TOKEN=pat-...
```

Do **not** commit tokens to the repo.

## Recommended private app scopes

Minimum for read-only setup validation:

- `crm.objects.contacts.read`
- `crm.objects.companies.read`
- `crm.objects.deals.read`
- `crm.schemas.contacts.read`
- `crm.schemas.companies.read`
- `crm.schemas.deals.read`
- `crm.pipelines.deals.read`

Only add write scopes after Max approves live CRM writes:

- `crm.objects.contacts.write`
- `crm.objects.companies.write`
- `crm.objects.deals.write`
- `crm.pipelines.deals.write` if Enzo is allowed to create/update pipeline config directly.

## Deal pipeline definition

Pipeline label:

```text
Goose Acquisition Pipeline
```

Stages:

1. `New prospect`
   - A company/contact was identified but not yet qualified.
2. `Qualified`
   - ICP fit and pain signal are strong enough for personalized review.
3. `Contacted`
   - Approved outreach or direct contact happened.
4. `Positive reply`
   - Prospect replied positively or showed clear interest.
5. `Call booked`
   - Discovery/audit call scheduled.
6. `Proposal sent`
   - Pilot/retainer proposal sent.
7. `Won`
   - Deal accepted.
8. `Lost`
   - Deal closed lost or disqualified.

Suggested default probabilities:

- New prospect: 0.05
- Qualified: 0.10
- Contacted: 0.20
- Positive reply: 0.40
- Call booked: 0.60
- Proposal sent: 0.80
- Won: 1.00
- Lost: 0.00

## HubSpot object model

### Company properties to use first

Required/common HubSpot fields:

- `name`
- `domain`
- `city`
- `state`
- `country`
- `industry`
- `numberofemployees`

Goose custom properties recommended:

- `goose_icp_segment`
- `goose_pain_signal`
- `goose_automation_opportunity`
- `goose_fit_score`
- `goose_risk_level`
- `goose_recommended_offer`
- `goose_source_system`
- `goose_last_agent_reviewed_at`

### Contact properties to use first

Required/common HubSpot fields:

- `email`
- `firstname`
- `lastname`
- `jobtitle`
- `phone`
- `lifecyclestage`

Goose custom properties recommended:

- `goose_personalization_angle`
- `goose_contact_priority`
- `goose_outreach_status`
- `goose_linear_followup_issue`

### Deal properties to use first

Required/common HubSpot fields:

- `dealname`
- `pipeline`
- `dealstage`
- `amount`
- `closedate`

Goose custom properties recommended:

- `goose_offer_type`
- `goose_pilot_scope`
- `goose_success_metric`
- `goose_linear_issue`
- `goose_approval_status`

## Linear ↔ HubSpot mapping

Use HubSpot for CRM reality and Linear for internal execution.

### HubSpot → Linear

Create a Linear follow-up issue only when:

- a prospect has a positive reply;
- a call is booked;
- Max/Enzo needs to prepare a proposal;
- a client onboarding task is needed;
- a delivery issue must be tracked.

Linear issue should include:

- HubSpot company/contact/deal URL;
- owner;
- next action;
- due date;
- risk/approval gate;
- expected artifact.

### Linear → HubSpot

Linear completion comments should be copied/summarized to HubSpot notes only when they affect sales/customer follow-up:

- audit summary;
- proposal status;
- call notes;
- next step;
- blocked by Max approval.

Do not sync low-level coding logs into HubSpot.

## Approval gates

Max approval is required before:

- importing real prospect lists;
- creating/updating live contacts/companies/deals in bulk;
- sending or scheduling outbound messages;
- changing pipeline stages after live use begins;
- storing sensitive/non-public client data;
- connecting Smartlead/Instantly sending.

Autonomous actions allowed before approval:

- read-only token validation;
- local dry-runs with fake fixtures;
- docs and mapping updates;
- HubSpot setup checklist generation;
- drafting import templates.

## Setup checklist for Max

1. In HubSpot, create a Private App for Goose.
2. Add the read-only scopes listed above.
3. Copy the token.
4. Add it to the Hermes environment as `HUBSPOT_PRIVATE_APP_TOKEN`.
5. Tell Enzo to run:

```bash
npm run crm:check -- --live-readonly
```

6. Only after read-only validation succeeds, decide whether Enzo is allowed to create:
   - pipeline config;
   - custom properties;
   - one internal test contact/company/deal.

## Verification commands

Safe local dry-run, no network writes:

```bash
npm run crm:check -- --dry-run
```

Read-only live HubSpot check, no writes:

```bash
npm run crm:check -- --live-readonly
```

Dangerous write path is intentionally not implemented in the script yet. The next step after Max approval should be a separate issue/branch that adds narrowly scoped write operations with explicit `--write-*` flags.
