# The Goose Solutions — Agent Coordination Protocol

Last updated by Enzo/Hermes: 2026-05-23

## Purpose

Prevent Codex, Claude, and Enzo from stepping on each other while moving The Goose Solutions forward through GitHub and Linear.

The core system is simple:

```text
Linear = task ownership
Git branch = work isolation
GitHub PR = integration gate
AGENT_WORKLOG.md = local cross-agent notes
Enzo = coordination / merge safety
```

## Current Repository

```text
Windows: C:\Users\MAX\Documents\The Goose Solutions
WSL:     /mnt/c/Users/MAX/Documents/The Goose Solutions
Remote:  https://github.com/The1GoldenBoy/TheGooseSolutions.git
Default branch: main
Current local branch at setup time: codex/goose-mvp-complete
```

## Agent Lanes

### Codex lane

Best for:

- implementation;
- build/test fixes;
- frontend components;
- route/page creation;
- integrations;
- CI fixes;
- direct coding tasks from Linear.

Branch prefix:

```text
codex/
```

### Claude lane

Best for:

- architecture review;
- UX and copy polish;
- refactor plans;
- docs/specs;
- code review;
- bug/root-cause analysis before implementation.

Branch prefix:

```text
claude/
```

### Enzo/Hermes lane

Best for:

- GitHub/Linear orchestration;
- safety backups;
- branch/PR hygiene;
- conflict resolution;
- final merge/deploy coordination;
- protecting Max's project momentum.

Branch prefix:

```text
enzo/
```

## Linear Operating System

Linear should be the source of truth for active work.

### Required issue fields / conventions

Each issue should clearly include:

- **Owner/agent**: Codex, Claude, Enzo, or Max
- **Scope**: exact expected output
- **Files/areas likely touched**
- **Acceptance criteria**
- **Test plan**
- **GitHub branch/PR link** once created

### Status flow

Use whatever states exist in Max's Linear workspace, but conceptually:

```text
Backlog / Todo → Claimed / In Progress → PR Open → Review → Done
```

### Claiming an issue

Before work starts, the agent should add a comment like:

```text
Claimed by Codex
Branch: codex/TGS-123-booking-flow
Scope: Implement booking CTA and service flow.
Files likely touched: app/services/*, components/*
Risk: Medium
```

or:

```text
Claimed by Claude
Branch: claude/TGS-124-copy-polish
Scope: Polish homepage positioning and service page copy without structural rewrites.
Files likely touched: app/page.tsx, app/services/page.tsx
Risk: Low
```

## GitHub Operating System

### Branch rules

Never work directly on `main`.

Use this naming:

```text
<agent>/<LinearID>-<short-slug>
```

Examples:

```text
codex/TGS-101-services-page
claude/TGS-102-homepage-copy-polish
enzo/TGS-103-github-linear-setup
```

If no Linear ID exists:

```text
codex/no-linear-services-page
```

### PR rules

Every meaningful task should become a PR into `main`.

PR title format:

```text
[TGS-123] feat: add services page conversion flow
```

PR body template is in:

```text
.github/PULL_REQUEST_TEMPLATE.md
```

### Commit rules

Use conventional commits:

```text
feat: add service cards
fix: resolve mobile layout overflow
docs: add agent coordination rules
refactor: simplify pricing section
test: add homepage smoke test
chore: update config
```

## File Ownership Rules

To avoid collisions:

1. One issue = one agent = one branch.
2. Declare likely files before editing.
3. Avoid broad formatting changes.
4. Avoid touching config/build files unless the issue is specifically about config/build.
5. If another agent has changed the same file, stop and compare before overwriting.
6. If uncertain, preserve both versions and ask for coordination.

## Conflict Protocol

If Codex and Claude both modify the same area:

1. Do not force-push.
2. Do not delete one solution.
3. Create a note in `AGENT_WORKLOG.md` with both branches/approaches.
4. Enzo compares:
   - user value;
   - maintainability;
   - build health;
   - brand quality;
   - speed to revenue.
5. Keep the better implementation or merge the best pieces intentionally.

## Backup / Quarantine Rule

Max prefers no permanent deletion.

If a file/folder seems obsolete, duplicate, broken, or confusing:

1. Move it to a managed backup/quarantine folder.
2. Keep a short README explaining why it was moved.
3. Only delete permanently if Max explicitly asks.

Managed backup root:

```text
C:\Users\MAX\ManagedBackups\Enzo
```

## Suggested Initial GitHub/Linear Split

If no Linear issues exist yet, create issues in this order:

1. **TGS Foundation Audit** — Enzo/Claude
   - Audit repo structure, deploy status, dependencies, build health.
2. **TGS MVP Build Stabilization** — Codex
   - Make lint/typecheck/build pass reliably.
3. **TGS Offer + Homepage Conversion Polish** — Claude
   - Sharpen premium positioning and service clarity.
4. **TGS Lead Capture / Contact Flow** — Codex
   - Ensure CTA/contact path works and is deployable.
5. **TGS Deployment / Vercel Readiness** — Enzo/Codex
   - Confirm environment, build output, deployment path.

## Local Completion Checklist

Before marking an issue complete:

- [ ] Work is on a dedicated branch.
- [ ] Linear/GitHub has ownership note.
- [ ] No unrelated files were reformatted.
- [ ] No permanent deletion happened.
- [ ] Relevant tests/checks were run.
- [ ] PR links Linear issue.
- [ ] PR clearly states risk and test plan.

## Short Prompt for Any Agent

Use this if an agent gets dropped into the repo cold:

```text
You are working on The Goose Solutions for Max. Before coding, read AGENTS.md, CLAUDE.md if you are Claude, docs/AGENT_COORDINATION.md, and AGENT_WORKLOG.md. Linear is the source of truth. Claim one issue, create your own branch using <agent>/<LinearID>-<slug>, do not work on main, do not overwrite other agents, do not permanently delete files, and open a PR to main with tests and a Linear link.
```
