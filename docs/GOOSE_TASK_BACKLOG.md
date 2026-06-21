# The Goose Solutions — Task Backlog

_Source: local repo until Goose-specific Linear team/project exists._

## Active completion target

Current official completion: **60% local app-readiness** (Sprint 03 sales + delivery system approved locally; deploy/outreach/CRM still gated)
Next target: **80%** — requires security headers + `.env.example`, approved webhook/staging path, and pre-staging audit without crossing deploy gates.

## Sprint 01 — 10% → 20%: Workflow foundation and repo stabilization

### TGS-001 — Verify AI/tooling capabilities

Owner: Enzo
Priority: High
Status: Done

Acceptance:
- Claude local version checked. ✅ (`claude --version` -> 2.1.150)
- Effort modes checked. ✅ (low/medium/high/xhigh/max)
- `ultracode` claim verified, not guessed. ✅ (`ultracode` rejected locally; `max` works)
- GitHub, Vercel, Linear availability checked. ✅
- Limitations documented. ✅ (`docs/CLAUDE_CODE_OPTIMIZATION_PLAYBOOK.md`, worklog)

### TGS-002 — Install Claude project agents

Owner: Enzo
Priority: High
Status: Done

Acceptance:
- Visual QA agent exists. ✅ (`.claude/agents/goose-visual-qa.md`)
- Code quality reviewer exists. ✅ (`.claude/agents/goose-code-quality-reviewer.md`)
- Sales copy polisher exists. ✅ (`.claude/agents/goose-sales-copy-polisher.md`)
- Launch risk auditor exists. ✅ (`.claude/agents/goose-launch-risk-auditor.md`)
- Claude command for night sprint exists. ✅ (`.claude/commands/goose-night-sprint.md`)

### TGS-003 — Align Claude project memory to current wedge

Owner: Enzo
Priority: High
Status: Done

Acceptance:
- `CLAUDE.md` says Réceptionniste IA / appels manqués is the current wedge. ✅
- Old Québec Compliance context is not treated as active product direction unless explicitly revived. ✅ (archived under `docs/archive/`)

### TGS-004 — Repo stabilization inventory

Owner: Enzo → Claude review pass 2026-06-15
Priority: High
Status: Done

Acceptance:
- Dirty/untracked files classified into: keep, commit later, archive, review. ✅ (`docs/REPO_STABILIZATION_INVENTORY.md`, 2026-06-15)
- No permanent deletion. ✅
- Build/lint pass after classification. ✅ (`npm run lint` exit 0; `npm run build` exit 0, 21/21 routes — 2026-06-15)

Completion notes:
- `.claude/settings.json` + `.claude/launch.json` audited by Enzo/Hermes: no secrets.
- Old Québec Compliance wedge preserved as historical/inactive reference under `docs/archive/QUEBEC_COMPLIANCE_AUDIT_PLAN.md`.
- Active strategy docs realigned to Réceptionniste IA / appels manqués.
- Governance and Claude agent/command groups committed locally on `goose-ai-receptionist-realign`; no push/deploy/outreach.

### TGS-005 — Public page QA

Owner: Claude visual QA + Enzo verification
Priority: High
Status: Done

Scope:
- `/`
- `/receptionniste-ia`
- `/demo`
- `/tarifs`

Acceptance:
- Mobile/desktop reviewed.
- No obvious broken layout.
- CTA path is clear.
- Warm beige premium direction respected.

Notes (2026-06-15, Claude):
- Source QA complete + desktop rendered verification complete — voir `docs/PUBLIC_PAGE_QA_2026-06-15.md` (checklist route-par-route, risques P0–P2, commandes de vérif visuelle locale, jugement vs critères, addendum Enzo desktop/API).
- `npm run lint` exit 0 et `npm run build` exit 0 (21/21 routes) — ré-exécutés par Enzo/Hermes après les passes Claude.
- `/api/lead` smoke test Enzo: payload valide (`courriel` + `consent:true`) -> `200 {"ok":true}`; payload invalide -> `400 {"ok":false,"error":"missing_fields"}`.
- Rendered mobile verification completed by Enzo/Hermes on 2026-06-16 with Playwright Chromium screenshots at iPhone 14 (`390x844`) and iPhone SE (`375x667`) for `/`, `/receptionniste-ia`, `/demo`, `/tarifs`. Evidence paths and judgement appended to `docs/PUBLIC_PAGE_QA_2026-06-15.md`.
- Final status: **Done**. No blocking mobile/desktop layout issues found; only non-blocking polish notes remain (compact mobile nav, dense decorative demo calendar).

### TGS-006 — Lead capture QA

Owner: Claude code quality + Enzo verification
Priority: High
Status: Done

Acceptance:
- `/api/lead` behavior tested locally. ✅ (`docs/LEAD_CAPTURE_QA_2026-06-15.md`)
- Form failures handled gracefully. ✅
- No secrets exposed. ✅
- Basic anti-spam/validation assessed. ✅

Changes / evidence (2026-06-15):
- Added API-side allowlist, field length limits, control-character stripping, email validation, required `prenom`/`nom`/`courriel`/`consent`, and honeypot handling.
- Added hidden `hp_company` honeypot field to the demo form payload.
- Enzo/Hermes endpoint tests: valid -> `200 {"ok":true}`; missing consent -> `400 missing_consent`; invalid email -> `400 invalid_email`; honeypot -> silent `200 {"ok":true}`.
- `npm run lint` and `npm run build` passed after changes.

### TGS-007 — French sales kit polish

Owner: Claude sales copy polisher + Enzo final review
Priority: Medium
Status: Done

Scope:
- one-pager FR ✅
- demo script FR ✅
- objections FR ✅
- follow-up FR ✅
- cheat sheet FR ✅
- index README ✅ (`docs/sales/README.md`)

Acceptance:
- Clear Québec SMB tone. ✅ (entrepreneur-à-entrepreneur, joual conservé dans démo/cheatsheet/objections; one-pager et follow-up en registre écrit)
- No hype or risky claims. ✅ (aucun prix public, aucune garantie de revenus, aucun angle Loi 25/compliance — objection « Ça coûte combien ? » recadrée sans claim « il est déjà payé »)
- Ready for Max to read before demo. ✅ (ordre d'utilisation documenté dans `docs/sales/README.md`)

Notes (2026-06-15, Claude via `goose-sales-copy-polisher`):
- Polish pass surgical sur les 5 fichiers FR (alignement terminologique : « se branche », « jusqu'à quand », « ouvrage » au lieu de « travail », « mise en place » au lieu de « automatiser »).
- `npm run lint` -> exit 0; `npm run build` -> exit 0 (21/21 routes, Next.js 16.2.6).
- Aucune modification de `src/`, config ou package.
- Versions EN laissées intactes (miroir interne, FR reste la version de travail).
- Enzo/Hermes reviewed the FR sales kit after Claude polish and moved TGS-007 to Done; Max can still adjust voice before external outreach.

### TGS-008 — Launch risk audit

Owner: Claude launch risk auditor + Enzo
Priority: Medium
Status: Done

Acceptance:
- P0/P1/P2/P3 risk list produced. ✅ (`docs/LAUNCH_RISK_AUDIT_2026-06-15.md`)
- Admin/app public exposure decision documented. ✅ (P0-1 + decision section — `/app` and `/admin` treated as internal-only until middleware gate + robots disallow)
- Deploy/outreach blockers clear. ✅ (gated lists in §Deploy blockers and §Outreach blockers)

Notes (2026-06-15, Claude via `goose-launch-risk-auditor` scope):
- Claude produced the initial read-only audit; Enzo/Hermes then implemented the highest-risk P0 gate in `src/proxy.ts` + `src/app/robots.ts`.
- Remaining P0 risk: mobile rendered QA still pending (TGS-005).
- P1 risks: `/api/lead` has no rate limit; `LEAD_WEBHOOK_URL` unset → leads only in stdout; lead PII written to `console.log`; no data-handling note on `/demo`; `/demo` calendar mockup not labelled; no Turnstile.
- Eight next-action issues drafted (TGS-009 through TGS-016) to move 20% → 40%.
- `npm run lint` -> exit 0; `npm run build` -> exit 0 (Next.js 16.2.6, 21/21 routes).
- En attente vérification Enzo + arbitrage Max sur le gating `/app`+`/admin` avant de passer en Done.
- Enzo/Hermes a ensuite implémenté le gating interne via `src/proxy.ts` et `src/app/robots.ts`: `/app` et `/admin` retournent 404 par défaut, `/robots.txt` désautorise `/app`, `/admin`, `/api`; `npm run lint` et `npm run build` restent verts.

## Sprint 02 — 20% → 40%: Public experience and lead flow

### TGS-011 — Lead persistence hardening

Owner: Enzo/Hermes
Priority: High
Status: Done locally / webhook destination still waiting on Max
Linear: THE-39 — https://linear.app/the-goose-solutions/issue/THE-39/goose-app-readiness-lead-persistence-hardening

Acceptance:
- `/api/lead` rate-limited before public campaigns. ✅ MVP in-memory 5/IP/min limiter added; replace with KV/Redis before multi-instance traffic.
- Full PII logging removed or gated behind `LEAD_DEBUG_LOG=1`. ✅ default log is a non-PII summary only.
- `LEAD_WEBHOOK_URL` end-to-end smoke-tested once Max provides/approves the destination. ⏳ still blocked on approved destination/env value.
- `npm run lint` and `npm run build` pass. ✅

Notes:
- External webhook/env setup remains blocked until Max approves/provides the target. Local code hardening is complete.

### TGS-012 — Minimal data-handling page + consent note

Owner: Enzo/Hermes
Priority: High
Status: Done
Linear: THE-38 — https://linear.app/the-goose-solutions/issue/THE-38/goose-app-readiness-demo-trust-copy-privacy-page

Acceptance:
- `/demo` consent area explains that coordinates are only used to recontact for the demo. ✅
- New `/politique-de-confidentialite` page explains data use in plain language. ✅
- Footer links to the privacy page. ✅
- No Loi 25/compliance claim. ✅

### TGS-013 — `/demo` calendar resolution

Owner: Enzo/Hermes
Priority: High
Status: Done
Linear: THE-38 — https://linear.app/the-goose-solutions/issue/THE-38/goose-app-readiness-demo-trust-copy-privacy-page

Acceptance:
- Decorative calendar is labelled as an example, not a booking confirmation. ✅
- Page states that the exact meeting date is confirmed by email after the request. ✅
- No pricing, compliance, or outreach claim added. ✅

### TGS-014 — Header-nav route QA

Owner: Enzo/Hermes + visual QA
Priority: Medium
Status: Done locally / In Review via THE-40
Linear: THE-40 — https://linear.app/the-goose-solutions/issue/THE-40/goose-app-readiness-header-nav-public-route-qa

Acceptance:
- `/services`, `/solutions`, and `/a-propos` receive the same desktop/mobile rendered QA as the first four public routes, or are removed from public header navigation until ready. ✅ rendered QA complete; `/services` and `/a-propos` are safe to keep in header nav; `/solutions` is safe as an existing route if exposed later.
- Forbidden-copy scan stays clean. ✅ no hits for `Loi 25`, `patients`, `ordre professionnel`, or hard-price residue.
- `npm run lint` and `npm run build` pass. ✅ final branch checks passed 2026-06-16.

### TGS-015 — Max review of FR sales kit

Owner: Max + Enzo
Priority: Medium
Status: Approved locally by Max via Enzo (2026-06-19)

Acceptance:
- Max approves or edits the FR one-pager, demo script, objections, follow-up, and cheatsheet before any outreach sequence. ✅ Approved by Max message authorizing Enzo to approve if good; Enzo reviewed and made one conservative objection-copy hardening edit.


### TGS-017 — Local readiness smoke suite

Owner: Claude Code + Enzo/Hermes verification
Priority: High
Status: Done locally / In Review via THE-45
Linear: THE-45 — https://linear.app/the-goose-solutions/issue/THE-45/app-local-readiness-smoke-suite-for-goose-funnel

Acceptance:
- `npm run smoke:local` verifies public funnel routes, internal route gating, robots rules, stale-copy scans, THE-43 hero proof points, and `/api/lead` happy/error/rate-limit behavior. ✅
- `npm run verify:local` chains lint, build, and smoke locally. ✅
- No external services, deploy, outreach, CRM/webhook writes, spend, or secrets. ✅
- `git diff --check`, `npm run lint`, `npm run build`, and `npm run smoke:local` pass. ✅

Notes:
- First Claude pass hit max turns without edits; resumed smaller code-only pass.
- Enzo corrected process-group cleanup so the smoke script does not leave a `next-server` orphan on port 4321.
- This moves Goose to 40% local app-readiness; remaining progress depends on security headers, Max sales-kit approval, approved webhook destination, and later deploy/outreach gates.

### TGS-016 — Turnstile or equivalent form challenge

Owner: Enzo/Codex
Priority: Medium
Status: Deferred until deploy/outreach prep

Acceptance:
- Form challenge configured for public campaigns without blocking normal demo requests.
- Can wait until deploy destination is confirmed.

## Sprint 03 — 40% → 60%: Sales and delivery system

### TGS-018 — First-client delivery SOP

Owner: Claude Code
Priority: High
Status: Approved locally by Max via Enzo (2026-06-19)
Linear: to open by `goose-linear-github-coordinator` (suggested title `[GOOSE OS] Delivery SOP first client`)

Scope:
- End-to-end SOP from pre-demo → discovery → setup → testing → go-live → 30-day optimization for Réceptionniste IA wedge.
- Explicit Max gates flagged at every risky step.

Acceptance:
- `docs/delivery/FIRST_CLIENT_DELIVERY_SOP.md` exists with concrete checklists per stage. ✅
- No revenue guarantee, no Loi 25 angle, no public price. ✅
- Cross-links to intake checklist and demo runbook. ✅

Notes (2026-06-19, Claude Code night Goose 100):
- Draft is local-only. No outreach, no deploy, no Linear write yet.
- Max delegated approval to Enzo; Enzo reviewed the SOP as part of the 60% approval pass. Still no real client go-live without signed mandate + remaining launch gates.

### TGS-019 — Max demo runbook

Owner: Claude Code
Priority: High
Status: Approved locally by Max via Enzo (2026-06-19)
Linear: to open by `goose-linear-github-coordinator` (suggested title `[GOOSE OS] Max demo runbook`)

Scope:
- 30 min flow: 2 min prep → 5 min discovery → 10 min site demo on `/`, `/receptionniste-ia`, `/demo` → transition → closing.
- Stop points and forbidden routes (`/app`, `/admin`, `/tarifs` in demo) made explicit.

Acceptance:
- `docs/sales/MAX_DEMO_RUNBOOK.md` exists. ✅
- Cross-links with the existing FR cheatsheet. ✅
- Aligned with `docs/sales/objections-ai-receptionist.fr.md`. ✅

Notes:
- Demo phone number is intentionally not hardcoded — Enzo confirms per session. Enzo tightened wording so the runbook does not imply phone/SMS production behavior before provider approval.

### TGS-020 — Client intake checklist

Owner: Claude Code
Priority: High
Status: Verified and approved locally by Enzo (2026-06-19)
Linear: to open by `goose-linear-github-coordinator` (suggested title `[GOOSE OS] Client intake checklist`)

Scope:
- Business info, contacts, hours, services, channels, calendar, tone, FAQ, routing, privacy, CRM (gated), dashboard access.
- 13 sections; every required field marked.

Acceptance:
- `docs/delivery/CLIENT_INTAKE_CHECKLIST.md` exists. ✅
- Required fields can be completed by a non-technical client owner in one 30–45 min session. ✅
- No secret/PII field is encouraged to be written into the doc itself. ✅

### TGS-021 — Prelaunch readiness checklist

Owner: Claude Code
Priority: High
Status: Verified and approved locally by Enzo (2026-06-19)
Linear: to open by `goose-linear-github-coordinator` (suggested title `[GOOSE OS] Prelaunch readiness checklist`)

Scope:
- Single source of truth for all remaining blockers to staging, production, outreach, CRM, telephony.
- Max gates listed explicitly with names of decisions to make.

Acceptance:
- `docs/PRELAUNCH_READINESS_CHECKLIST.md` exists. ✅
- All 10 Max gates explicitly listed. ✅
- Aligned with current Sprint 02 outcomes. ✅

### TGS-022 — Sandbox standard scenarios

Owner: Claude Code tranche 2 → Enzo verification + Max read
Priority: Medium
Status: Verified and approved locally by Enzo (2026-06-19)
Linear: to open by `goose-linear-github-coordinator` (suggested title `[GOOSE OS] Sandbox standard scenarios`)

Scope:
- Document the standard scenarios that must pass in sandbox before any first client go-live: missed call (heures ouvrables), formulaire web valide, SMS standard, lead hors-heures, lead hors-fit, urgence/pas pour l'IA, doublon multi-canal, variation FR/EN, opt-out/confidentialité.
- Each scenario lists purpose, input, expected behavior, routing, pass/fail criteria, and what to log.
- Used during Étape 5 (sandbox config) and Étape 6 (validation client) of the delivery SOP.

Acceptance:
- `docs/delivery/SANDBOX_STANDARD_SCENARIOS.md` exists. ✅
- Scenarios are simulated/local only — no real customer contact. ✅
- Cross-links with the SOP and intake checklist. ✅

### TGS-023 — 30-day client report template

Owner: Claude Code tranche 2 → Enzo verification + Max read
Priority: Medium
Status: Verified and approved locally by Enzo (2026-06-19)
Linear: to open by `goose-linear-github-coordinator` (suggested title `[GOOSE OS] 30-day client report template`)

Scope:
- Template ≤ 3 pages used at Étape 9 of the SOP.
- Sections: contexte, ce qu'on a installé, volume mesuré par canal, délais médiane/p90, exemples anonymisés, problèmes et corrections, améliorations livrées, options pour les 30 prochains jours, décision recommandée, décision attendue côté client.

Acceptance:
- `docs/delivery/THIRTY_DAY_REPORT_TEMPLATE.md` exists. ✅
- Aucun chiffre fictif, aucun KPI promis publiquement par défaut. ✅
- Placeholder explicite pour "non mesuré" plutôt qu'estimation. ✅

### TGS-024 — Incident response plan (Goose-side)

Owner: Claude Code tranche 2 → Enzo verification + Max read
Priority: Medium
Status: Verified and approved locally by Enzo (2026-06-19)
Linear: to open by `goose-linear-github-coordinator` (suggested title `[GOOSE OS] Incident response plan`)

Scope:
- Plan opérationnel pour les incidents côté client : sévérités S0/S1/S2/S3, containment par canal, communication au client signé, gestion d'une demande de retrait de données, post-mortem.
- Couvre : mauvaise réponse, mauvais ton, fuite/PII, urgence santé/sécurité/légal, doubles envois, panne d'infra (webhook/SMS/dashboard), opt-out client final.

Acceptance:
- `docs/delivery/INCIDENT_RESPONSE_PLAN.md` exists. ✅
- Aucun engagement légal, aucune communication publique sans gate Max. ✅
- Référence claire à `SANDBOX_STANDARD_SCENARIOS.md` pour la validation post-correction. ✅

### TGS-025 — Sales kit approval by Max (carries TGS-015)

Owner: Max
Priority: High
Status: Approved locally by Max via Enzo (2026-06-19)
Linear: TGS-015 (existing) — keep open.

Scope:
- Max reads and signs off on the FR sales kit + demo runbook before any external outreach is sent.

Acceptance:
- Approval recorded in worklog or Linear. ✅ Recorded in `AGENT_WORKLOG.md` on 2026-06-19 after Max delegated approval to Enzo.

## Sprint 04 — 60% → 80%: Launch readiness

### TGS-030 — Security headers + `.env.example`

Owner: Claude Code + Enzo/Hermes verification
Priority: High
Status: Done locally / needs Max gate before staging deploy

Scope:
- Add minimal CSP, X-Frame-Options, Referrer-Policy.
- Document `.env.example` with all variables a deploy expects (no real values).

Acceptance:
- `next.config.ts` applies minimal security headers to all routes: CSP, X-Frame-Options, Referrer-Policy, X-Content-Type-Options, and Permissions-Policy. ✅
- `.env.example` documents placeholder-only lead capture and HubSpot read-only validation variables. ✅
- `git diff --check`, `npm run lint`, and `npm run build` pass after changes. ✅

Notes (2026-06-20, Claude Code + Enzo):
- Claude implemented the core code/env tranche but hit `error_max_turns` before documentation/check completion; Enzo completed bookkeeping and verification.
- Enzo additionally verified headers from `next start` via `curl -I` on localhost and ran the local smoke suite.
- No real secrets, deploy, CRM writes, outreach, or spend.

### TGS-031 — Staging Vercel preview (Max-gated)

Owner: Enzo
Priority: High
Status: Done — public Vercel production deployed and smoke-tested 2026-06-21

Scope:
- Once Max gates staging, push a preview to Vercel and run smoke against the preview URL.

Notes:
- Max wrote “Vas y selon tes recommendations… fini à 100%” on 2026-06-20. Treat as approval to attempt GitHub/Vercel deploy according to recommendations.
- PR: https://github.com/The1GoldenBoy/TheGooseSolutions/pull/7
- Preview URL passed remote smoke: `https://the-goose-solutions-ecdmmv6rz-optimizemylifeai.vercel.app`.
- Production URL passed remote smoke: `https://the-goose-solutions.vercel.app`.
- Vercel project initially had Framework Preset `Other`; Enzo corrected it to `Next.js` via Vercel API, then redeployed.
- Production lead form uses manual email fallback until `LEAD_WEBHOOK_URL` is configured; no CRM/webhook writes yet.

### TGS-034 — Pre-staging audit packet

Owner: Enzo/Hermes + Claude audit attempt
Priority: High
Status: Done locally

Scope:
- Create a concise pre-staging audit that separates local/staging readiness from true 100% business completion.
- Include Vercel preview smoke plan, external-action gates, security/env checklist, and honest completion scale.

Acceptance:
- `docs/PRESTAGING_AUDIT_2026-06-20.md` exists. ✅
- Audit says what must not be claimed without evidence: first client, outreach, webhook/CRM writes, telephony provider. ✅
- Verification and Vercel preview smoke plan are documented. ✅

### TGS-032 — Webhook destination decision (Max-gated)

Owner: Max → then Enzo
Priority: High
Status: Deferred — manual email fallback active in production

Scope:
- Decide `LEAD_WEBHOOK_URL` destination (HubSpot, Slack, custom service, or none for MVP).
- Sandbox test before any prod write.

Notes:
- Because no approved webhook destination/token was available, Enzo changed `/api/lead` default behavior so production does not falsely claim automatic delivery.
- Current public deploy returns a manual email fallback to `thegoosesolutions@gmail.com` when `LEAD_WEBHOOK_URL` is empty.
- A real webhook/CRM destination is still recommended before paid traffic or scaled outreach.

### TGS-033 — Telephony / SMS provider decision (Max-gated)

Owner: Max → then Enzo
Priority: Medium
Status: Blocked by Max

Scope:
- Decide between Twilio, OpenPhone, or other.
- Confirm monthly budget envelope.

## Sprint 05 — 80% → 100%: Max-approved deploy/outreach/client readiness

### TGS-040 — Production deploy

Owner: Enzo
Priority: High
Status: Done for Vercel starter domain / custom domain still future

Notes:
- Production deployed at `https://the-goose-solutions.vercel.app` on 2026-06-21.
- Remote smoke: 155/155 passed after manual fallback fix.
- Custom branded domain remains a future decision; current URL is Vercel starter domain.

### TGS-041 — Outreach batch 1 (Max-gated, ≤ 50 prospects)

Owner: Max → Enzo
Priority: High
Status: Blocked by Max

### TGS-042 — First client signed and delivered

Owner: Max → Goose team
Priority: High
Status: Pending Sprint 03/04 completion + Max sales activity.

Requires Max approval for public/external actions.
