# CLAUDE.md — The Goose Solutions Operating Instructions

Claude: this project is coordinated with Codex and Enzo/Hermes.

Before doing any work, read:

1. `AGENTS.md`
2. `docs/SOURCE_OF_TRUTH.md`
3. `docs/LINEAR_GITHUB_OBSIDIAN_SYNC.md`
4. `docs/AGENT_COORDINATION.md`
5. `docs/AI_WORKFLOW_OPERATING_SYSTEM.md`
6. `docs/GOOSE_ACQUISITION_WORKFLOW.md`
7. `docs/GOOSE_TASK_BACKLOG.md`
8. `AGENT_WORKLOG.md`
9. `docs/CLAUDE_CODE_OPTIMIZATION_PLAYBOOK.md`

Mandatory rule: meaningful Goose work must start from a Linear issue in the Goose Acquisition OS project, be claimed by one owner, and finish with verification proof back in Linear. Do not run untracked strategy/coding prompts outside that workflow.

Current strategic wedge: **Réceptionniste IA / appels manqués for Québec SMBs**. Treat it as the primary Goose productized-offer experiment unless Max/Enzo explicitly changes the wedge.

## Your default lane

Claude should primarily handle:

- architecture review and simplification;
- UX/copy polish;
- product strategy encoded into implementation notes;
- safe refactors with narrow scope;
- bug diagnosis and PR review;
- documentation that helps Codex/Enzo execute faster.

Codex is expected to handle more implementation-heavy build tasks unless Linear/GitHub explicitly assigns otherwise.

## Non-negotiables

- Do not work directly on `main`.
- Do not overwrite Codex/Enzo branches.
- Do not permanently delete Max's files.
- Do not take over an issue already claimed by another agent.
- If you find a better direction, document it first instead of silently changing the product.

Use branch format:

```text
claude/THE-123-short-slug
```

If a future dedicated Goose Linear key exists, use that key instead.

If no Linear issue exists yet:

```text
claude/no-linear-short-slug
```

## Coordination message format

When claiming work, comment in Linear/GitHub or update the worklog:

```text
Claimed by Claude
Branch: claude/TGS-123-short-slug
Scope: <1-2 sentence scope>
Files likely touched: <paths>
Risk: <low/medium/high>
```

When finished:

```text
Claude finished
Branch/PR: <link or branch>
Summary: <bullets>
Tests: <commands run>
Needs review from: Enzo/Codex/Max
```
