# Linear Issue Template — The Goose Solutions

Use this structure when creating Linear tasks for Codex, Claude, or Enzo.

## Title

```text
[TGS] <clear outcome>
```

Examples:

```text
[TGS] Stabilize production build
[TGS] Polish homepage conversion copy
[TGS] Implement lead capture/contact flow
```

## Description Template

```markdown
## Outcome
What should be true when this issue is done?

## Owner / Agent
Codex / Claude / Enzo / Max

## Scope
- 

## Files / Areas Likely Touched
- 

## Acceptance Criteria
- [ ] 
- [ ] 
- [ ] 

## Test Plan
- [ ] npm run lint
- [ ] npm run typecheck
- [ ] npm run build
- [ ] Manual QA: 

## GitHub
Branch: 
PR: 

## Risk / Notes
- Risk: Low / Medium / High
- Do not permanently delete files. Use managed backup/quarantine if cleanup is needed.
```

## Suggested First Issues

### 1. TGS Foundation Audit

Owner: Enzo or Claude  
Goal: understand current repo health, branch state, app structure, dependencies, deployment path.

Acceptance criteria:

- [ ] Repo structure summarized.
- [ ] Build/lint/typecheck availability documented.
- [ ] Current deployment readiness documented.
- [ ] Risks/blockers listed.

### 2. TGS MVP Build Stabilization

Owner: Codex  
Goal: make the app build reliably and remove obvious config/build blockers.

Acceptance criteria:

- [ ] `npm install` or equivalent works.
- [ ] Build command identified and run.
- [ ] Type/lint issues fixed or documented.
- [ ] PR opened with test plan.

### 3. TGS Offer + Homepage Conversion Polish

Owner: Claude  
Goal: sharpen the business positioning and conversion copy without broad structural rewrites.

Acceptance criteria:

- [ ] Hero section communicates clear outcome.
- [ ] Services/offer are premium and specific.
- [ ] CTA path is clear.
- [ ] No unrelated code formatting.

### 4. TGS Lead Capture / Contact Flow

Owner: Codex  
Goal: ensure visitors can take action and contact The Goose Solutions.

Acceptance criteria:

- [ ] CTA/contact path works.
- [ ] Form or contact method is clear.
- [ ] Mobile flow checked.
- [ ] Build passes or limitations documented.

### 5. TGS Deployment / Vercel Readiness

Owner: Enzo/Codex  
Goal: prepare reliable deployment path.

Acceptance criteria:

- [ ] Environment requirements documented.
- [ ] Vercel/build settings identified.
- [ ] Deployment blocker list created or resolved.
