# PROJECT_CONTROL / SOURCE_OF_TRUTH — The Goose Solutions

Last updated: 2026-05-25 by Enzo/Hermes  
Repo: `git@github.com:The1GoldenBoy/TheGooseSolutions.git`  
Local branch observed: `codex/goose-mvp-complete`  
Vercel target account: `thegoosesolutions-8810`

## Current source of truth

1. This file is the concise planning control file for what to prioritize next.
2. `AGENTS.md` controls multi-agent safety, ownership, and non-destructive workflow.
3. `docs/QUEBEC_COMPLIANCE_AUDIT_PLAN.md` is the main product plan for the Québec wedge.
4. `docs/OPERATIONS_IMPROVEMENT_BRIEF.md` is the business operating brief.
5. `docs/QUEBEC_TRUST_SCAN_STABILIZATION_CHECKLIST.md` is the immediate execution checklist.
6. `AGENT_WORKLOG.md` is a lightweight local handoff log, not a replacement for Linear/GitHub.

## Priority decision

The fastest safe path is to validate **Québec Compliance Readiness Audit** as the primary The Goose Solutions offer.

**Québec Trust Scan** can remain the customer-facing micro-brand/name, but the internal strategic wedge and agent priority should stay aligned with `docs/QUEBEC_COMPLIANCE_AUDIT_PLAN.md`.

Positioning:

> A public-data-only readiness scan for Québec SME websites that flags visible trust, French-language, privacy-readiness, form/consent, cookie/tracker, and operational hygiene signals.

Allowed framing:

- readiness scan;
- trust scan;
- operational checklist;
- public website review;
- concierge/semi-automated validation.

Forbidden framing:

- legal advice;
- legal compliance certification;
- automated legal determination;
- fear-based compliance threats;
- sensitive/private-data collection;
- unsupervised outreach automation.

## Product guardrails

- Use only public website data and approved test/target URLs.
- Human review is required before any prospect contact or paid delivery.
- Do not scrape private portals, personal accounts, forms requiring login, or sensitive datasets.
- Do not claim a company is compliant or non-compliant with Loi 25, Loi 96, or any law.
- Output should say “visible readiness signals” and “items to review,” not “violations.”
- Keep first delivery concierge-first: scan → human QA → report → optional remediation.

## Near-term execution order

1. Stabilize docs and ownership state.
2. Create/confirm one Linear/GitHub issue for Québec Trust Scan MVP.
3. Build scanner as a local library/CLI or internal-only route first; avoid public launch until copy/risk review.
4. Add fixtures and tests for detector/scoring logic before scanning real businesses.
5. Produce 5–20 human-reviewed sample reports from approved public URLs.
6. Decide whether to proceed to a small, manually approved validation batch.

## Immediate implementation boundaries for Codex/Claude

Codex should build only the technical MVP unless assigned otherwise:

- URL input guardrails;
- public fetch + HTML parsing;
- language/readiness detectors;
- privacy link/signals detector;
- form/consent detector;
- cookie/tracker hints;
- HTTPS and basic trust/contact signals;
- score draft and JSON/markdown report output;
- tests with local fixtures.

Claude should review or draft only positioning/risk/report language unless assigned otherwise:

- no-legal-advice disclaimer;
- report labels;
- outreach copy for human-approved use only;
- ICP and offer refinement;
- objection handling.

## Stabilization warnings

- Repo was already dirty before this control file was added; preserve existing work.
- Do not modify app logic until the planning/docs state is committed or explicitly claimed.
- Do not delete, move, or rename existing files during stabilization.
- If implementation starts, use a dedicated branch and link the issue/owner in the worklog.
