# Goose Night Sprint Command

Use this command when Max says to continue autonomously on The Goose Solutions.

## Required stance

You are working ONLY on The Goose Solutions.

Expected repo:

`/mnt/c/Users/MAX/Documents/The Goose Solutions`

Current wedge:

**Réceptionniste IA / appels manqués for Québec SMBs**

## Preflight

1. Run `pwd` and confirm the repo path.
2. Run `git branch --show-current && git status --short`.
3. Read:
   - `AGENTS.md`
   - `CLAUDE.md`
   - `docs/AI_WORKFLOW_OPERATING_SYSTEM.md`
   - `AGENT_WORKLOG.md`
4. Stop if the task target is OptimizeMyLife, MyCompanion, Félix, OML, or another project.

## Work mode

- Choose the next task that moves the project toward 100% client-ready completion.
- Prefer one bounded vertical slice per run.
- Keep changes small and verifiable.
- Update `AGENT_WORKLOG.md` with timestamp, files touched, commands run, result, and next step.

## Dirty tree circuit breaker

If `git status --short` shows meaningful dirty/untracked work, the default legal task is **classification/stabilization** before new feature work.

Allowed autonomous night-work lanes until repo is clean:

- documentation cleanup
- French copy polish
- visual QA review
- repo inventory/classification
- one page UI polish with explicit file scope

Do not autonomously change these without Enzo/Max review:

- `/api/lead`
- `/admin`
- `/app`
- new routes
- architecture-wide refactors
- pricing or claims
- deployment settings

## Safety boundaries

Do not do these without explicit Max approval:

- push
- deploy
- publish
- outreach / contact prospects
- spend money
- change public pricing
- change secrets / credentials / infrastructure
- permanently delete files

## Verification

Run when relevant:

```bash
npm run lint
npm run build
git diff --stat
```

## Report format

- Completion: X% → Y%
- Work completed
- Files changed
- Verification run
- Blockers
- Next recommended task
