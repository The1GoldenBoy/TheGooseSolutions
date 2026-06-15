# Claude Code Optimization Playbook — The Goose Solutions

_Last updated: 2026-06-14_

## Truth verified locally

- Claude Code version: `2.1.150`.
- Valid local `--effort` levels: `low`, `medium`, `high`, `xhigh`, `max`.
- `--effort ultracode` is **not valid** locally.
- `claude ultrareview` exists and is a cloud-hosted multi-agent code review command.
- `claude agents` exists for background/agent session management.
- Project agents can live in `.claude/agents/*.md`.
- Project commands can live in `.claude/commands/*.md`.
- MCP status seen locally:
  - Higgsfield connected.
  - Slack connected.
  - Linear needs Claude-side authentication.
- Claude plugins: none installed locally.

## Vocabulary

Max may say “Ultra Code / ultracode.” In this local environment, translate that into the best available Claude Code stack:

1. `--effort max` or `--effort xhigh` for deep reasoning.
2. Project agents in `.claude/agents/` for specialized work.
3. `claude ultrareview` for cloud-hosted multi-agent branch/PR review.
4. Worktrees/tmux for isolated parallel agent execution when needed.

Do **not** claim that local `ultracode` exists unless a future CLI version verifies it.

## When to use each Claude feature

### Print mode `claude -p`

Use for:
- bounded review
- one-shot implementation
- structured audits
- tasks Enzo can verify immediately

Recommended pattern:

```bash
claude -p "<bounded Goose task>" \
  --effort high \
  --allowedTools 'Read,Edit,Write,Bash(git status*),Bash(git diff*),Bash(npm run lint*),Bash(npm run build*)' \
  --max-turns 8
```

Use `--effort max` only for serious architecture, launch, risk, or final review.

### `--effort` levels

- `low` / `medium`: mechanical docs, simple copy, quick checks.
- `high`: normal Goose implementation/review.
- `xhigh`: high-stakes strategy, copy positioning, risk analysis.
- `max`: final launch readiness, architecture, security/risk, branch review.

### Project agents

Use the local Goose agents:

- `goose-architect` — decompose goals into tasks/acceptance criteria.
- `goose-integration-steward` — repo hygiene, dirty tree classification, commit group recommendations.
- `goose-code-quality-reviewer` — TypeScript/Next.js/route/secret/build risk review.
- `goose-visual-qa` — rendered visual QA, mobile/desktop, premium beige brand look.
- `goose-sales-copy-polisher` — French-first sales/copy polish.
- `goose-launch-risk-auditor` — P0/P1/P2/P3 launch readiness audit.

Rule: one agent = one narrow mission. Enzo verifies all outputs.

### `claude ultrareview`

Use for:
- branch review before PR/merge
- launch-readiness branch review
- risky changes touching `/api/lead`, `/admin`, `/app`, routing, pricing/copy claims

Do not use for tiny edits; it is heavier and cloud-hosted.

Example:

```bash
claude ultrareview --timeout 30
```

### Worktrees + tmux

Use when multiple agents need to work in parallel without collisions.

Best practice:
- one issue = one agent = one branch/worktree
- Enzo owns integration back into main branch
- no push/deploy without Max approval

### MCP

Use Claude MCP only when authenticated and project-safe.

Current status:
- Higgsfield connected — useful for visual/media workflows if Goose needs assets later.
- Slack connected — not needed for Goose unless Max requests comms.
- Linear needs Claude-side auth — do not rely on Claude writing Linear until authenticated and Goose team/project is clear.

### Plugins

No Claude plugins installed locally. Do not depend on plugin behavior until installed and verified.

### Project slash commands

Use `.claude/commands/` for repeatable Goose routines.

Current command:
- `/goose-night-sprint`

Recommended commands:
- `/goose-prelaunch-audit`
- `/goose-sales-pack`
- `/goose-repo-stabilize`

## Goose operating formula

For speed + quality:

1. Enzo picks next 10% milestone.
2. `goose-architect` decomposes task if ambiguous.
3. Claude/Codex executes one bounded task.
4. `goose-integration-steward` checks repo cleanliness.
5. `goose-code-quality-reviewer` checks code risk.
6. `goose-visual-qa` checks rendered UI if visuals changed.
7. Enzo runs real verification: `npm run lint`, `npm run build`, focused diffs, screenshots when relevant.
8. Enzo reports percent movement and blockers to Max.

## Safety boundaries

Never let Claude/agents do these without Max approval:

- push
- deploy
- publish
- outreach
- spend
- change pricing
- change credentials/secrets/infrastructure
- permanently delete files

## Immediate Goose recommendation

Because the repo is dirty, the next Claude task should be:

> Use `goose-integration-steward` to classify dirty/untracked files and recommend commit groups. Do not modify files.

Then Enzo can safely move from 12% toward 20%.
