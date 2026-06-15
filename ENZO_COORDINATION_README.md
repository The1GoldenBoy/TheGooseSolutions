# ENZO COORDINATION — READ FIRST

This project participates in Max's multi-agent workflow: Codex, Claude, and Enzo/Hermes.

Critical rule from Max: **do not permanently delete anything.**

Use managed backups/quarantine instead:

```text
C:\Users\MAX\ManagedBackups\Enzo
```

This workspace is for **The Goose Solutions only**. Do not route agents into OptimizeMyLife, MyCompanion, or any other Max project unless Max explicitly asks for that switch in the current conversation.

Current local repo discovered by Enzo:

```text
C:\Users\MAX\Documents\The Goose Solutions
```

Remote discovered:

```text
https://github.com/The1GoldenBoy/TheGooseSolutions.git
```

Default branch discovered:

```text
main
```

Current local branch discovered at setup time:

```text
codex/goose-mvp-complete
```

## New Coordination System

Read these files before working:

```text
AGENTS.md
docs/AGENT_COORDINATION.md
AGENT_WORKLOG.md
```

Claude should also read:

```text
CLAUDE.md
```

## Operating rule

Coordination goal: compare Codex and Claude work, preserve the best implementation from each, validate locally, then converge intentionally.

No destructive cleanup. If unsure, quarantine or snapshot first.

## GitHub / Linear rule

Linear should be the task ownership source of truth. GitHub PRs should be the integration gate.

Each agent should:

1. Claim one Linear/GitHub issue.
2. Create its own branch: `<agent>/<LinearID>-<slug>`.
3. Avoid `main` direct work.
4. Avoid force-pushing or overwriting another agent's branch.
5. Open a PR to `main` with a clear test plan.
6. Link PR ↔ Linear issue.

Short cold-start prompt:

```text
You are working on The Goose Solutions for Max. Before coding, read AGENTS.md, CLAUDE.md if you are Claude, docs/AGENT_COORDINATION.md, and AGENT_WORKLOG.md. Linear is the source of truth. Claim one issue, create your own branch using <agent>/<LinearID>-<slug>, do not work on main, do not overwrite other agents, do not permanently delete files, and open a PR to main with tests and a Linear link.
```
