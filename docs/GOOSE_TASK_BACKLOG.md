# The Goose Solutions — Task Backlog

_Source: local repo until Goose-specific Linear team/project exists._

## Active completion target

Current official completion: **40% local app-readiness**
Next target: **50%**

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
Status: Waiting on Max

Acceptance:
- Max approves or edits the FR one-pager, demo script, objections, follow-up, and cheatsheet before any outreach sequence.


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

Planned after Sprint 02 is verified.

## Sprint 04 — 60% → 80%: Launch readiness

Planned after Sprint 03 is verified.

## Sprint 05 — 80% → 100%: Max-approved deploy/outreach/client readiness

Requires Max approval for public/external actions.
