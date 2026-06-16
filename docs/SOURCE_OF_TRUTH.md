# The Goose Solutions — Source of Truth

_Date: 2026-06-16_
_Status: current coordination map for Enzo / Claude / Codex / subagents_

## Current product reality

There are two active layers and agents must not confuse them:

1. **Current implemented public site / local app state:** Réceptionniste IA / appels manqués for Québec SMBs.
   - Most current rendered QA, lead-form hardening, privacy copy, and public-route work is on this surface.
   - Do not reintroduce old hard prices, patient-specific claims, or Loi 25 compliance promises into these pages.

2. **Strategic first product from `docs/PLAN_CONSOLIDE_2026-06-10.md`:** Québec Trust Scan / Trust Readiness Audit.
   - This is the next product direction to build toward once the current public/app readiness base is stable.
   - Required future artifacts: dedicated Trust Scan landing page, example report, mini-score/scanner MVP, disclaimer, and safe lead flow.
   - No public deploy/outreach/client claims until Max approves.

## Canonical operating map

- **Linear = execution ledger**
  - Team currently used: `THE`.
  - Current Goose issues use `THE-*` identifiers until a dedicated Goose-only Linear team/key exists.
  - Use `[TRILLION OS]` issue prefix for cross-tool coordination/operating-system work.
  - One issue = one owner/agent = one branch = one proof comment.

- **GitHub = code and evidence layer**
  - Repo: `The1GoldenBoy/TheGooseSolutions`.
  - Remote: `git@github.com:The1GoldenBoy/TheGooseSolutions.git`.
  - Branch convention: `enzo/THE-XX-short-slug`, `claude/THE-XX-short-slug`, `codex/THE-XX-short-slug`.
  - No push, PR, merge, public deploy, or production release without Max approval.

- **Obsidian / OpenClawMemory = durable business memory**
  - Trillion hub: `/mnt/c/Users/MAX/Documents/OpenClawMemory/Trillion/Autonomous Work System.md`.
  - Goose memory folder: `/mnt/c/Users/MAX/Documents/OpenClawMemory/Memory/Projects/The Goose Solutions/`.
  - Store decisions, active wedge/state, tool map, approval gates, and durable blockers.
  - Do not store secrets, raw test logs, or transient one-off progress.

- **Repo docs = operational runbooks and proof**
  - `AGENTS.md` and `CLAUDE.md`: mandatory agent startup rules.
  - `docs/SOURCE_OF_TRUTH.md`: this coordination map.
  - `docs/LINEAR_GITHUB_OBSIDIAN_SYNC.md`: cross-tool sync ledger.
  - `docs/GOOSE_TASK_BACKLOG.md`: local execution mirror; Linear remains primary.
  - `AGENT_WORKLOG.md`: chronological local execution log.

## Approval gates

Human approval is required before:

- pushing to GitHub remote;
- creating/merging PRs if they publish or materially change public direction;
- public deploy / Vercel production change;
- outreach, email/DM campaigns, importing prospects, CRM writes;
- spending credits or starting paid SaaS usage;
- legal/compliance/privacy guarantees;
- publishing prices, ROI guarantees, or hard claims.

Safe autonomous work:

- local docs/code changes;
- local branches/commits;
- Linear issue creation/comments/status updates for claimed work;
- Obsidian/OpenClawMemory project-memory updates;
- dry-run/read-only checks;
- screenshots/evidence outside the repo;
- lint/build/local HTTP verification.

## Agent startup order

Before work, every agent should check:

1. `pwd` is `/mnt/c/Users/MAX/Documents/The Goose Solutions`.
2. Current Linear issue and branch match.
3. `git status --short --branch` is understood before edits.
4. `docs/SOURCE_OF_TRUTH.md` for product state and gates.
5. `docs/LINEAR_GITHUB_OBSIDIAN_SYNC.md` for branch/issue/PR mapping.
6. Relevant acceptance criteria in Linear and `docs/GOOSE_TASK_BACKLOG.md`.

## Claude / subagent lanes

- **Claude Code implementer:** substantial scoped implementation on one Linear issue/branch.
- **goose-visual-qa:** rendered page QA, screenshots, overflow/copy checks.
- **goose-code-quality-reviewer:** API/form/security/code review.
- **goose-launch-risk-auditor:** P0/P1/P2/P3 launch blockers.
- **goose-sales-copy-polisher:** Québec French sales collateral.
- **Enzo/Hermes:** orchestrator, verifier, Linear/GitHub/Obsidian sync, final commit/report.

## Deprecated / blocked context

Do not treat these as active execution without explicit Max approval:

- Apollo/Clay/Smartlead/Pipedream/n8n campaign execution before the app/product is demonstrable and Max approves reopening acquisition tooling.
- Public Loi 25 compliance promises.
- Patient/clinic/professional-order claims on the current Réceptionniste IA public pages.
- Pushing/deploying/outreach while THE-34/THE-35/THE-38/THE-39/THE-40 remain in review.
