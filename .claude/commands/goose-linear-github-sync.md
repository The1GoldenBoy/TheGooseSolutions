# Goose Linear/GitHub Sync

Run a read-only coordination pass before starting or closing Goose work.

## Preflight

- Confirm cwd is `/mnt/c/Users/MAX/Documents/The Goose Solutions`.
- Read `docs/SOURCE_OF_TRUTH.md`.
- Read `docs/LINEAR_GITHUB_OBSIDIAN_SYNC.md`.
- Read `AGENTS.md` and `CLAUDE.md`.

## Read-only checks

Run only safe checks:

```bash
git status --short --branch
git branch --list 'enzo/THE-*' 'claude/THE-*' 'codex/*'
git log --oneline -10
gh repo view --json nameWithOwner,defaultBranchRef,url,isPrivate
gh issue list --limit 30
gh pr list --limit 20
```

## Report

Return:

1. Active branch and matching Linear issue.
2. Branches without PR.
3. GitHub issues that look stale vs Linear/local backlog.
4. PRs without Linear proof comments.
5. Obsidian memory updates needed.
6. Exact next action.

## Forbidden

Do not push, deploy, create PRs, comment externally, read secrets, spend credits, contact prospects, or modify CRM data.
