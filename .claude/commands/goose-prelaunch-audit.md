# Goose Prelaunch Audit Command

Run this before Max considers preview/deploy/outreach.

## Scope

Project only: The Goose Solutions.
Current wedge: Réceptionniste IA / appels manqués for Québec SMBs.

## Steps

1. Confirm path and branch:
   - `pwd`
   - `git branch --show-current`
   - `git status --short`
2. Read:
   - `AGENTS.md`
   - `CLAUDE.md`
   - `docs/AI_WORKFLOW_OPERATING_SYSTEM.md`
   - `docs/CLAUDE_CODE_OPTIMIZATION_PLAYBOOK.md`
   - `docs/GOOSE_TASK_BACKLOG.md`
3. Use/think like these agents:
   - `goose-launch-risk-auditor`
   - `goose-code-quality-reviewer`
   - `goose-visual-qa`
   - `goose-sales-copy-polisher`
4. Audit:
   - `/`
   - `/receptionniste-ia`
   - `/demo`
   - `/tarifs`
   - `/api/lead`
   - public exposure of `/admin` and `/app`
   - docs/sales FR assets
5. Run:
   - `npm run lint`
   - `npm run build`
6. Output:
   - completion % estimate
   - P0 launch blockers
   - P1 first-client blockers
   - P2 improvements
   - exact next 5 tasks

## Forbidden without Max approval

No push, deploy, outreach, public pricing changes, secret changes, destructive deletion, or production Vercel actions.
