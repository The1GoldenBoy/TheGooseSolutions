# AGENTS.md — The Goose Solutions Multi-Agent Rules

This repository is part of Max's multi-agent build system: Codex, Claude, and Enzo/Hermes.

## Prime Directive

Do not permanently delete Max's work. If cleanup is needed, move questionable files to the managed backup/quarantine system first:

```text
C:\Users\MAX\ManagedBackups\Enzo
```

## Project Priority

This workspace is for **The Goose Solutions only**. Do not switch to OptimizeMyLife, MyCompanion, Goose-unrelated projects, or any other Max project unless Max explicitly asks for that switch in the current conversation. Work here must be organized, traceable, and non-destructive.

## Current Strategic Wedge

The active Goose wedge for this workspace is **Réceptionniste IA / appels manqués for Québec SMBs**.

Before planning new Goose work, read:

```text
docs/SOURCE_OF_TRUTH.md
docs/LINEAR_GITHUB_OBSIDIAN_SYNC.md
docs/AI_WORKFLOW_OPERATING_SYSTEM.md
docs/GOOSE_ACQUISITION_WORKFLOW.md
docs/GOOSE_TASK_BACKLOG.md
AGENT_WORKLOG.md
```

## Mandatory Acquisition / Agent Workflow

For all meaningful Goose work — especially client acquisition, CRM/outbound automation, Claude/Codex prompts, website changes, or integrations — Linear is mandatory. Do not run large untracked prompts. The required path is:

```text
Linear issue → owner claim → dedicated branch/artifact → execution → verification proof → PR or reviewed artifact → Linear comment → Max approval when risky
```

Current Goose acquisition project:

```text
Linear: The Goose Solutions — Acquisition OS V1
URL: https://linear.app/the-goose-solutions/project/the-goose-solutions-acquisition-os-v1-3d1e694700cb
Note: issue IDs may currently use THE-* because Linear team creation is blocked by the plan limit.
```

Follow the full protocol in `docs/GOOSE_ACQUISITION_WORKFLOW.md`.

Older Québec Compliance / Trust Scan docs remain historical reference only unless Max/Enzo explicitly revives that direction in the current conversation.

## Roles

- **Enzo/Hermes**: coordination, safeguards, GitHub/Linear operating system, merge/release gatekeeping.
- **Codex**: implementation-heavy coding, tests, build fixes, UI/product execution.
- **Claude**: architecture review, UX/copy polish, refactors, specs, bug analysis, second-opinion code review.

These are defaults, not hard limits. The key rule is: **one agent owns one issue/branch at a time.**

## Mandatory Workflow Before Coding

1. Read `docs/AGENT_COORDINATION.md`.
2. Check Linear/GitHub for existing ownership before starting.
3. Claim exactly one task by commenting/marking ownership in Linear or GitHub.
4. Create a dedicated branch. Never work directly on `main`.
5. Use branch format:
   - `codex/TGS-123-short-slug`
   - `claude/TGS-123-short-slug`
   - `enzo/TGS-123-short-slug`
   - If no Linear ID exists yet: `codex/no-linear-short-slug` etc.
6. Keep commits focused and conventional:
   - `feat: ...`
   - `fix: ...`
   - `docs: ...`
   - `refactor: ...`
   - `test: ...`
   - `chore: ...`
7. Open a PR to `main` and link the Linear issue if available.
8. Update `AGENT_WORKLOG.md` with a short note only when useful for cross-agent coordination.

## Collision Rules

- Do not push to another agent's branch unless explicitly asked.
- Do not force-push shared branches.
- Do not rename/move large folder structures without a coordination note first.
- Do not reformat the whole codebase while solving a narrow issue.
- If you see uncommitted changes you did not create, stop and document them instead of overwriting.
- If two solutions conflict, preserve both and ask Enzo/Max to choose or merge intentionally.

## GitHub Rules

- `main` should remain stable.
- Use PRs for all meaningful work.
- PR title should include the Linear ID when available: `[TGS-123] feat: short title`.
- PR body must include:
  - Summary
  - Files changed / ownership area
  - Test plan
  - Linear link or issue ID
  - Risk notes

## Linear Rules

- Linear is the source of truth for what is being worked on.
- Each active issue should have one owner.
- If you start work, leave a comment: `Claimed by <Agent> on branch <branch>`.
- If blocked, comment the blocker and stop rather than randomly changing scope.
- When a PR is opened, comment the PR link on the Linear issue.

## Local Verification

Before opening/marking a task complete, run the relevant available checks, for example:

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

If a command does not exist, note that clearly in the PR/test plan.

## When Unsure

Default to preserving work, creating a backup, and leaving a clear note. Momentum matters, but lost work is expensive.

---

## Enzo/Codex Restart Context — The Goose Solutions / Tender Radar (2026-05-27)

When Codex starts a new conversation in this workspace, first read:

```text
CODEX_RESTART_PROMPT.md
```

Use that file as the project restart prompt. Keep the conversation dedicated to **The Goose Solutions** unless Max explicitly asks otherwise. Preserve Max's non-destructive rule: no permanent deletion; use managed backup/quarantine for uncertain cleanup. Do not publish, spend, outreach, activate checkout, make sensitive claims, or change credentials/infrastructure without Max's explicit approval.

