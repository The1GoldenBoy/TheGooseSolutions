# The Goose Solutions — AI Workflow Operating System

_Last updated: 2026-06-14_

## Mission

Drive The Goose Solutions from **10% real completion** to **100% client-ready business** without mixing with OptimizeMyLife, MyCompanion, Félix, or any other Max project.

Primary commercial wedge for this sprint: **Réceptionniste IA / appels manqués for Québec SMBs**.

## Definition of 100%

The project reaches 100% when all of these are true:

1. **Offer** — one clear, simple, low-risk offer for Québec SMBs.
2. **Public site** — landing, receptionist page, demo page, and pricing path are polished, responsive, and coherent.
3. **Lead capture** — forms/API are tested, anti-spam basic guardrails exist, and leads can be followed up.
4. **Sales kit** — French-first one-pager, demo script, objections, follow-up, and founder cheat sheet are ready.
5. **Demo flow** — Max can show a 5–10 minute demo without improvising from scratch.
6. **Delivery system** — first-client onboarding checklist and fulfillment SOP exist.
7. **Repo hygiene** — clean branch, clear commits, passing typecheck/build, no mystery untracked work.
8. **Risk guardrails** — no legal/medical claims, no overpromised pricing, no secret leaks, no public admin/app exposure unless intended.
9. **Deployment readiness** — Vercel/GitHub path is known and safe; actual deploy only with Max approval.
10. **Operating system** — Linear/GitHub/Obsidian/worklog create a reliable memory and task ledger.

## Official completion scale

- **10%** — repo exists, direction exists, but business not yet operational.
- **20%** — repo stabilized, agent workflow installed, core QA checklist created.
- **30%** — core public pages audited and corrected locally.
- **40%** — lead capture and demo route verified end-to-end locally.
- **50%** — French sales kit ready and consistent with the offer.
- **60%** — delivery/onboarding SOP ready for first client.
- **70%** — visual QA/mobile QA done, brand feels premium and local.
- **80%** — GitHub branch/PR/deploy checklist ready; risks documented.
- **90%** — staging/preview approved and reviewed by Max.
- **100%** — live/published/outreach-ready with Max approval and no critical blockers.

## Agent lanes

### Enzo / Hermes — Orchestrator and verifier

Owns:
- Scope discipline: Goose only.
- Work breakdown and sequencing.
- Local repo checks, diffs, tests, build verification.
- Final QA before anything is called done.
- Morning reports and completion percentage.
- Deciding which agent gets which task.

Does not do without Max approval:
- Push, deploy, publish, outreach, spend, destructive delete, secrets/infra changes.

### Claude Code — Architect, reviewer, premium UX/code finisher

Best for:
- Architecture critique.
- UX/copy refinement.
- High-effort review with `--effort max`.
- Refactor plans.
- Multi-agent review via `claude ultrareview` when appropriate.
- Specialized subagents for visual QA, code quality, launch risk, and sales copy.

Default mode:
- Print mode for bounded tasks.
- `--effort high` for normal implementation/review.
- `--effort max` only for architecture/security/launch-readiness reviews.
- `ultracode` is **not accepted** in local Claude Code 2.1.150. Supported effort levels verified locally: `low`, `medium`, `high`, `xhigh`, `max`.
- `claude ultrareview` exists locally as a cloud-hosted multi-agent code review command. Use it for serious branch review, not routine edits.

### Codex / GPT agents — Implementation horsepower

Best for:
- Narrow code changes.
- Tests.
- Mechanical refactors.
- Repetitive docs/sales kit cleanups.

Guardrail:
- One issue = one agent = one branch.
- No agent works without a scope block and acceptance criteria.

### Linear / GitHub / Obsidian usage

- **Linear** = execution ledger when a Goose team/project exists. Current API access works, but available teams are not Goose-specific, so do not create Goose issues in an unrelated team without Max approval.
- **GitHub Issues/PRs** = fallback execution ledger for Goose repo. GitHub auth and repo access are available.
- **Obsidian** = long-term memory / strategy notes once the correct vault path is confirmed. Do not write to an uncertain vault.
- **Repo docs/worklog** = current local source of truth until Linear/Obsidian source-of-truth is confirmed.

## Standard work loop

1. Pick one milestone from the 10% → 100% scale.
2. Create or update local issue/task list.
3. Assign task to the best lane: Enzo, Claude, Codex/GPT.
4. Give the agent a bounded prompt with:
   - Goose-only scope.
   - exact files/areas.
   - out-of-scope actions.
   - acceptance criteria.
   - tests to run.
5. Enzo verifies independently:
   - `git diff --stat`
   - focused file review
   - `npm run lint`
   - `npm run build`
   - browser/screenshot QA when UI changed
6. Record result in `AGENT_WORKLOG.md` and update completion percentage.
7. Stop for Max only on business decisions or risky side effects.

## Current sprint: 10% → 20%

Goal: install the workflow foundation and stabilize the repo.

Tasks:

- TGS-001 — Confirm Claude/GitHub/Vercel/Linear capabilities and limitations.
- TGS-002 — Install Claude project agents and Goose command prompts.
- TGS-003 — Update `CLAUDE.md` so the active wedge is Réceptionniste IA, not old compliance-audit context.
- TGS-004 — Inventory dirty/untracked repo state and classify files.
- TGS-005 — Create no-push/no-deploy launch checklist.
- TGS-006 — Run typecheck/build after workflow changes.

Acceptance for 20%:

- This workflow OS exists.
- Claude local effort modes verified.
- Goose-specific Claude agents exist.
- Repo tests still pass.
- Next sprint tasks are explicit.

## Claude prompt template

```text
You are working ONLY on The Goose Solutions.
Expected repo: /mnt/c/Users/MAX/Documents/The Goose Solutions
Current product wedge: Réceptionniste IA / appels manqués for Québec SMBs.

Before work:
- Run pwd and git status.
- Read AGENTS.md, CLAUDE.md, docs/AI_WORKFLOW_OPERATING_SYSTEM.md, AGENT_WORKLOG.md.
- Stop if the context mentions OptimizeMyLife, MyCompanion, Félix, OML, or any other project as the target.

Task:
<single bounded task>

Out of scope:
- No push, deploy, outreach, pricing changes, secret changes, destructive delete.
- Do not touch files outside the listed scope unless required and explained.

Acceptance criteria:
- <bullets>

Verification:
- npm run lint
- npm run build
- git diff --stat

Return:
- files changed
- tests run
- blockers
- suggested next task
```
