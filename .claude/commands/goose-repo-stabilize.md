# Goose Repo Stabilize Command

Use this when the working tree is dirty before assigning more agents.

## Scope

Project only: The Goose Solutions.

## Mission

Classify dirty/untracked files and recommend safe commit groups. Do not modify files unless explicitly asked.

## Steps

1. Run:
   - `pwd`
   - `git branch --show-current`
   - `git status --short`
   - `git diff --stat`
2. Inspect only enough file content to classify changes.
3. Classify every dirty/untracked item as:
   - keep / ready for commit
   - keep / needs review
   - archive/quarantine candidate
   - external/generated asset
   - unknown / ask Enzo-Max
4. Recommend commit groups:
   - guardrails/agent workflow
   - site/app changes
   - docs/sales
   - assets/public
   - cleanup/archive
5. Run verification if no edits are made:
   - `npm run lint`
   - `npm run build`

## Output

- Repo health summary
- File classification
- Suggested commit groups
- Risks/collisions
- Whether another agent can safely start work

## Forbidden

No permanent deletion, no push, no deploy, no reset, no checkout that discards work.
