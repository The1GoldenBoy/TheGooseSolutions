# The Goose Solutions — Acquisition Workflow V1

Last updated by Enzo/Hermes: 2026-06-16

## Non-negotiable rule

All meaningful Goose work must pass through this workflow:

```text
Idea / request
→ Linear issue
→ owner claim
→ dedicated branch or documented non-code artifact
→ execution by Enzo / Claude / Codex
→ verification evidence
→ PR or reviewed artifact
→ Linear comment with proof
→ Max approval when strategic/risky
```

No agent should run large prompts, edit code, launch campaigns, or change business assets in an untracked way.

## Operating roles

- **Linear** = source of truth for work, ownership, priority, status, acceptance criteria, and proof.
- **GitHub** = proof of code execution: branches, commits, PRs, CI/review trail.
- **HubSpot** = source of truth for prospects, contacts, companies, deals, and sales follow-up.
- **Apollo** = lead sourcing.
- **Clay** = enrichment, segmentation, personalization signals.
- **Smartlead/Instantly** = outbound sending only after message/domain/volume gates are approved.
- **Pipedream/n8n** = deterministic API glue, not the system of record.
- **Enzo/Hermes** = orchestrator, verifier, Linear/GitHub hygiene, Max-facing brief.
- **Claude** = strategy, architecture, copy/UX polish, diagnosis, review, PRD/user stories.
- **Codex** = implementation, scripts, integrations, tests, build fixes.

## Current Linear placement

Target long-term team key: `TGS`.

Current reality: Linear team creation is blocked by the plan team limit. Until Max upgrades/changes the plan, Goose acquisition work lives in project:

```text
Linear project: The Goose Solutions — Acquisition OS V1
Team currently used: THE / Optimize My Life
Project URL: https://linear.app/the-goose-solutions/project/the-goose-solutions-acquisition-os-v1-3d1e694700cb
```

Because the team key is currently `THE`, issue IDs may look like `THE-33`. Treat issues in the Goose Acquisition OS project as Goose work despite the prefix.

## Required Linear issue packet

Every issue must contain:

- Owner/agent: Enzo, Claude, Codex, or Max.
- Objective: one clear outcome.
- Scope: allowed files/tools/data.
- Out of scope: what must not be touched.
- Acceptance criteria.
- Verification plan.
- Expected artifact: PR, doc, script, campaign draft, HubSpot config, report.
- Risk level: low / medium / high.
- Human approval triggers.
- Stop conditions.

## Required claim comment

Before work starts, the agent must comment in Linear or the worklog:

```text
Claimed by <Enzo|Claude|Codex>
Branch/artifact: <agent>/<ISSUE-ID>-<short-slug> or <doc/script path>
Scope: <1-2 sentences>
Files/tools likely touched: <paths/tools>
Risk: <low/medium/high>
Stop conditions: <approval/blocker/collision>
```

## Branch and PR rules

- Never work directly on `main` for meaningful code changes.
- One issue = one owner = one branch.
- Branch format:
  - `enzo/THE-33-workflow-rules`
  - `claude/THE-35-icp-offer-messages`
  - `codex/THE-36-apollo-clay-scoring`
- PR title format: `[THE-36] feat: add prospect scoring dry run`.
- PR body must include: summary, Linear link, files changed, tests run, risks, approval needs.

## Acquisition engine loop

### Daily/weekly loop

1. Pick one ICP/niche.
2. Apollo finds candidate accounts.
3. Clay enriches and produces personalization signals.
4. Enzo/agent scores prospects: `A`, `B`, `C`, `Reject`.
5. Approved prospects enter HubSpot.
6. Claude/Enzo drafts outreach messages.
7. Max/Enzo approves campaign copy before any send.
8. Smartlead/Instantly sends only approved sequences with safe volume limits.
9. Replies sync to HubSpot.
10. Hot replies create Linear follow-up tasks.
11. Enzo sends a concise report to Max.

### Scoring fields

- ICP fit.
- Pain signal.
- Ability to pay.
- Urgency.
- Website/contact quality.
- Personalization quality.
- Risk/compliance concern.
- Recommended offer angle.
- Next action.

## Approval gates

Human/Max approval is required before:

- external email/DM campaigns;
- bulk outreach;
- ad spend;
- changing pricing/offer promises;
- public publishing;
- production deploy with customer impact;
- legal/compliance/privacy claims;
- handling sensitive customer data;
- signing or representing Max publicly.

## Autonomous allowed actions

Agents may autonomously:

- research public companies and niches;
- draft ICP/offers/messages internally;
- create Linear issues;
- create local docs/scripts;
- run dry-runs with fake/local fixtures;
- score prospects without sending;
- summarize replies already received;
- prepare HubSpot/Apollo/Clay/Smartlead setup checklists;
- open PRs for review.

## Stop conditions

Stop and ask/notify Enzo or Max when:

- credentials are missing;
- another agent owns the issue/branch;
- the task requires external outreach/spend;
- data looks sensitive;
- the agent cannot verify output;
- tests/build fail and the fix would broaden scope;
- the campaign has high bounce/complaint/negative-response risk.

## Prompt template for Claude

```text
You are Claude working on The Goose Solutions for Max.

Before doing anything, read:
- AGENTS.md
- CLAUDE.md
- docs/AGENT_COORDINATION.md
- docs/GOOSE_ACQUISITION_WORKFLOW.md
- AGENT_WORKLOG.md

Linear is the source of truth. Work only on this issue:
<Linear issue URL/ID>

Owner: Claude
Scope: <exact scope>
Out of scope: <forbidden changes>
Expected artifact: <doc/review/PR/etc>
Acceptance criteria: <criteria>
Verification plan: <checks>
Approval gates: no outreach, spend, public publish, production deploy, or pricing/claim change without Max/Enzo approval.

Claim the issue first, use a dedicated branch/artifact, preserve Max's work, and finish by reporting proof back to Linear.
```

## Prompt template for Codex

```text
You are Codex working on The Goose Solutions for Max.

Before coding, read:
- AGENTS.md
- docs/AGENT_COORDINATION.md
- docs/GOOSE_ACQUISITION_WORKFLOW.md
- AGENT_WORKLOG.md

Linear is the source of truth. Work only on this issue:
<Linear issue URL/ID>

Owner: Codex
Branch: codex/<ISSUE-ID>-<short-slug>
Scope: <exact implementation scope>
Out of scope: <forbidden changes>
Files likely touched: <paths>
Acceptance criteria: <criteria>
Verification commands: <commands>

Use dry-run mode for any acquisition/CRM/outbound logic unless Max explicitly approved real writes/sends. Do not permanently delete files. Do not work on main. Finish with tests/build output and a Linear-ready summary.
```

## Enzo completion comment template

```text
Enzo verification
Issue: <ID>
Artifact/branch/PR: <link>
Summary:
- ...
Verification:
- command/result
Risks:
- ...
Next step:
- Max approval / Claude review / Codex fix / ready to merge
```
