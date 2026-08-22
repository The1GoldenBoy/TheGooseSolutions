# Québec Trust Scan — Stabilization Checklist

Last updated: 2026-05-25 by Enzo/Hermes  
Scope: planning stabilization and safest next steps for the Québec Trust Scan wedge.  
Status: ready for issue creation / implementation planning, not externally launched.

## Definition of stabilized

The repo planning state is stable when:

- [x] A concise source-of-truth file exists: `PROJECT_CONTROL.md`.
- [x] A product-specific stabilization checklist exists: this file.
- [ ] One Linear/GitHub issue is confirmed as the active owner task.
- [ ] One implementation branch is created from the intended base branch.
- [ ] Existing dirty files are reviewed before any app logic changes.
- [ ] First scanner MVP scope is agreed: library/CLI/internal-only route.
- [ ] Report language is reviewed for no-legal-advice positioning.
- [ ] Test fixtures are created before live-site QA.

## Must-not-break rules

- [ ] Do not delete or move files during stabilization.
- [ ] Do not overwrite another agent's uncommitted work.
- [ ] Do not launch public pages, outreach, or paid offers without Max/Enzo approval.
- [ ] Do not collect private/sensitive data.
- [ ] Do not say “compliant,” “non-compliant,” “violation,” or “legal risk confirmed” as a scanner conclusion.
- [ ] Do not automate prospect outreach from scan output.

## MVP scope checklist

### Input and guardrails

- [ ] Accept one approved public URL at a time.
- [ ] Normalize and validate URL scheme/host.
- [ ] Block localhost/private IP/internal network targets.
- [ ] Use conservative timeouts and fetch limits.
- [ ] Store only public page content/derived findings needed for reports.

### Public-data detectors

- [ ] HTTPS status.
- [ ] Homepage language signal.
- [ ] French/English switcher or alternate language links.
- [ ] Privacy policy link presence and visibility.
- [ ] Contact page/footer/contact detail presence.
- [ ] Forms and visible field labels.
- [ ] Consent/help text near forms.
- [ ] Cookie/banner presence.
- [ ] Third-party script hints: GA/GTM, Meta Pixel, Hotjar, etc.
- [ ] Basic broken internal link sample.
- [ ] Page title/meta description basics.

### Scoring/reporting

- [ ] Use a draft 100-point readiness score with clear uncertainty.
- [ ] Separate facts observed from recommendations.
- [ ] Include URL evidence and screenshot/manual-review slots if available.
- [ ] Use severity labels like `review`, `improve`, `priority`, not legal conclusions.
- [ ] Include disclaimer: public-data-only, informational, not legal advice.
- [ ] Export JSON first; markdown/PDF later.

### Tests and verification

- [ ] Add local HTML fixtures for language, privacy, forms, trackers, and missing-signal cases.
- [ ] Unit test each detector with fixtures.
- [ ] Unit test scoring/rubric edge cases.
- [ ] Run available repo checks: `npm run lint`, `npm run typecheck`, `npm run build` if scripts exist.
- [ ] Record unavailable scripts or failures in the PR/test plan.

## Human approval gates

Human approval is required before:

- scanning lists of real prospects;
- sending any outreach;
- publishing a landing page that implies legal/compliance authority;
- accepting payment for audits;
- adding third-party services or paid APIs;
- storing prospect/company datasets beyond approved public URLs;
- deploying customer-facing scanner UI.

## Suggested first issue

Title:

`Build public-data-only Québec Trust Scan MVP`

Acceptance criteria:

- one URL in → structured JSON findings out;
- public-data-only fetch guardrails;
- detectors for language, privacy, forms/consent, cookies/trackers, HTTPS, trust/contact basics;
- draft score with no legal conclusions;
- fixtures and tests for detector/scoring logic;
- no outreach automation or public launch.

## Current warnings

- Local repo was dirty before this checklist was created.
- Existing modified files observed: `docs/business-plan.md`, `docs/roadmap.md`, `tsconfig.json`.
- Existing untracked coordination/planning files were present before this checklist was created.
- This pass intentionally avoids app logic changes.
