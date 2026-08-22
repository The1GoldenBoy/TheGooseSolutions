# The Goose Solutions — Linear / GitHub / Obsidian Sync

_Date: 2026-06-16_
_Status: working sync ledger; Linear remains primary_

## Current control plane

- Linear team/key: `THE`.
- Linear project: `The Goose Solutions — Acquisition OS V1`.
- GitHub repo: `The1GoldenBoy/TheGooseSolutions` — https://github.com/The1GoldenBoy/TheGooseSolutions
- Git remote: `git@github.com:The1GoldenBoy/TheGooseSolutions.git`.
- Obsidian/OpenClawMemory Goose memory folder: `/mnt/c/Users/MAX/Documents/OpenClawMemory/Memory/Projects/The Goose Solutions/`.
- Active branch at this sync: `claude/THE-45-local-readiness-smoke`.

## Active / recent Goose Linear issues

### THE-45 — [APP] Local readiness smoke suite for Goose funnel

- Linear: https://linear.app/the-goose-solutions/issue/THE-45/app-local-readiness-smoke-suite-for-goose-funnel
- Owner: Claude Code implementation + Enzo/Hermes verification.
- Branch: `claude/THE-45-local-readiness-smoke`
- GitHub PR: none; no push without Max approval.
- Scope: add `scripts/goose-local-readiness-smoke.mjs`, `npm run smoke:local`, and `npm run verify:local` for repeatable local public-funnel/API verification.
- Proof: smoke suite checks public route 200s, `/app` + `/admin` gates, `robots.txt`, stale-copy scan, THE-43 hero proof points, and `/api/lead` happy/error/rate-limit behavior.
- Status: In Review after local commit/comment.

### THE-43 — [APP] Réceptionniste IA hero visual completion

- Linear: https://linear.app/the-goose-solutions/issue/THE-43/app-receptionniste-ia-hero-visual-completion
- Owner: Enzo/Hermes orchestrator + Claude Code implementation.
- Branch: `claude/THE-43-receptionniste-hero-visual`
- GitHub PR: none; no push without Max approval.
- Scope: fill `/receptionniste-ia` hero visual column with the existing dashboard mock; neutralize old clinic/medspa/hard-price mock copy across source so Goose stays on the PME/receptionist wedge.
- Proof: source changes, local render QA, screenshots in `/tmp/goose-the43-qa/`.
- Local commit: `feat: complete receptionist hero visual` (current local commit).
- Status: In Review after local commit + verification; Linear comment pending.

### THE-44 — duplicate sub-scope canceled

- Linear: https://linear.app/the-goose-solutions/issue/THE-44/goose-app-readiness-neutralize-sector-examples-for-receptionniste-ia
- Status: Canceled as duplicate/sub-scope of THE-43.
- Note: Claude created this during THE-43 work; Enzo canceled it and folded the needed neutralization into THE-43 to avoid parallel workstream confusion.


### THE-41 — [GOOSE OS] Linear GitHub Obsidian coordination hub

- Linear: https://linear.app/the-goose-solutions/issue/THE-41/goose-os-linear-github-obsidian-coordination-hub
- Owner: Enzo/Hermes
- Branch: `enzo/THE-41-goose-os-sync`
- GitHub PR: none; no push without Max approval.
- Repo proof: `docs/SOURCE_OF_TRUTH.md`, `docs/LINEAR_GITHUB_OBSIDIAN_SYNC.md`, `AGENTS.md`, `CLAUDE.md`, `.claude/agents/goose-linear-github-coordinator.md`, `.claude/commands/goose-linear-github-sync.md`.
- Obsidian proof: Goose project note + Goose workflow memory note updated.
- Status: In Review after local correction; no remote push without Max approval.

### THE-40 — Header nav public route QA

- Linear: https://linear.app/the-goose-solutions/issue/THE-40/goose-app-readiness-header-nav-public-route-qa
- Owner: Enzo/Hermes + visual QA
- Branch: `enzo/THE-40-header-nav-route-qa`
- Local commit: `de5451f docs: verify Goose header nav routes`
- GitHub PR: none; no push without Max approval.
- Local backlog mirror: `TGS-014`.
- Proof: `docs/PUBLIC_PAGE_QA_2026-06-15.md`, `docs/GOOSE_TASK_BACKLOG.md`, `docs/LAUNCH_RISK_AUDIT_2026-06-15.md`, `AGENT_WORKLOG.md`.
- Status: In Review; `/services`, `/solutions`, `/a-propos` QA complete. `/services` and `/a-propos` are current header links; `/solutions` is safe as an existing public route if reintroduced later.

### THE-39 — Lead persistence hardening

- Linear: https://linear.app/the-goose-solutions/issue/THE-39/goose-app-readiness-lead-persistence-hardening
- Owner: Enzo/Hermes
- Branch: `enzo/THE-39-lead-hardening`
- Local commit: `681cc05 feat: harden Goose lead capture`
- GitHub PR: none; no push without Max approval.
- Local backlog mirror: `TGS-011`.
- Status: In Review; local hardening done; webhook destination still waiting on Max.

### THE-38 — Demo trust copy + privacy page

- Linear: https://linear.app/the-goose-solutions/issue/THE-38/goose-app-readiness-demo-trust-copy-privacy-page
- Owner: Enzo/Hermes
- Branch: `enzo/THE-38-demo-trust-privacy`
- Local commit: `fdf5f29 feat: add Goose demo trust privacy page`
- GitHub PR: none; no push without Max approval.
- Local backlog mirror: `TGS-012`, `TGS-013`.
- Status: In Review; local page/copy work done.

### THE-35 — ICP, offer V1, approvable messages

- Linear: https://linear.app/the-goose-solutions/issue/THE-35/goose-acquisition-os-definir-icp-offre-v1-et-messages-approuvables
- Owner: Enzo/Hermes
- Branch: `enzo/THE-35-icp-offer-messages`
- Local commit: `f7015f6 docs: define Goose ICP offer and messages`
- GitHub PR: none; no push without Max approval.
- Status: In Review; waiting on Max approval/edits before outreach.

### THE-34 — HubSpot CRM and pipeline readiness

- Linear: https://linear.app/the-goose-solutions/issue/THE-34/goose-acquisition-os-connecter-hubspot-crm-et-pipeline-goose
- Owner: Enzo/Hermes
- Branch: `enzo/THE-34-hubspot-crm-pipeline`
- Local commit: `05b5679 docs: add HubSpot CRM readiness workflow`
- GitHub PR: none; no push without Max approval.
- Status: In Review; live read-only validation blocked until HubSpot Private App read-only token is available.

### THE-36 / THE-37 — deferred acquisition tooling

- THE-36 Apollo/Clay scoring/import: Backlog by Max decision.
- THE-37 Smartlead controlled campaign: Backlog by Max decision.
- Gate: do not work these until the Goose app/product is demonstrable and Max explicitly approves reopening acquisition tooling.

## GitHub read-only state — 2026-06-16

Read-only `gh` check:

- Repo: `The1GoldenBoy/TheGooseSolutions` — https://github.com/The1GoldenBoy/TheGooseSolutions
- Open PR: `#1 [codex] Build The Goose Solutions MVP` from `codex/goose-mvp-complete`.
- Open issues:
  - `#2 TGS-001 Verify AI/tooling capabilities`
  - `#3 TGS-002 Install Goose Claude project agents`
  - `#4 TGS-003 Align Claude memory to Réceptionniste IA wedge`
  - `#5 TGS-004 Repo stabilization inventory`
  - `#6 TGS-005 Public page QA for core Goose funnel`

Recommended future GitHub sync after Max approves remote write activity:

1. Link/close stale GitHub issues whose work is already represented by Linear and local commits.
2. Push reviewed Enzo branches or create one consolidated PR only when Max approves remote publishing.
3. Ensure each PR links the Linear issue and proof comment.
4. Keep GitHub Issues secondary to Linear unless Max asks to move execution back to GitHub Issues.

## Obsidian memory contract

Use Obsidian/OpenClawMemory for durable decisions only:

- current product wedge and source-of-truth map;
- approval gates;
- external blockers such as HubSpot token / webhook destination;
- high-level last verified state.

Do not store secrets, raw logs, temporary test output, or stale one-off task progress there.

## Sync checklist for each issue

- [ ] Linear issue claimed with owner, branch, scope, risks.
- [ ] Branch created or verified locally.
- [ ] Work done in the scoped files only.
- [ ] Proof added to repo docs/worklog.
- [ ] `npm run lint` passes if code/build surface changed.
- [ ] `npm run build` passes if app/runtime surface changed.
- [ ] `git diff --check` passes for all branches.
- [ ] Git diff reviewed.
- [ ] Local commit created.
- [ ] Linear final comment posted with commit hash, tests, blockers.
- [ ] Status moved to In Review / Done as appropriate.
- [ ] Obsidian updated only if the work changes durable project memory.
