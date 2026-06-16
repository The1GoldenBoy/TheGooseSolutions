# Launch Risk Audit — Sprint 01 TGS-008

_Date: 2026-06-15_
_Agent: Claude (Claude Code), audit lane (`goose-launch-risk-auditor` scope)_
_Branch: `goose-ai-receptionist-realign`_
_Wedge: Réceptionniste IA / appels manqués pour PME québécoises_
_Completion target this sprint: 10% → 20% (not a launch)_

## Audit scope

Read-only review of:

- public routes (`/`, `/receptionniste-ia`, `/demo`, `/tarifs`)
- internal routes (`/app/*`, `/admin`)
- API route `src/app/api/lead/route.ts`
- demo form `src/components/demo-form.tsx`
- root layout, brand components, FR sales kit
- existing QA notes:
  - `docs/PUBLIC_PAGE_QA_2026-06-15.md`
  - `docs/LEAD_CAPTURE_QA_2026-06-15.md`
  - `docs/sales/README.md`
  - `docs/GOOSE_TASK_BACKLOG.md`

No `src/` changes in this task. Audit is meant to inform Sprint 02 (20% → 40%), not to ship.

## Severity legend

- **P0** — must be fixed before any public deploy or any outreach. Bypass would expose PII, leak internal mock data, or break trust.
- **P1** — must be fixed before paid traffic / cold outreach at scale. Acceptable for a small warm test under Max's supervision only.
- **P2** — quality/coherence gap. Won't block a controlled pilot but must be cleaned before broad launch.
- **P3** — cosmetic / polish. Track but don't gate.

## P0 — Deploy + outreach blockers

### P0-1. `/app/*` and `/admin` are publicly reachable without auth

Routes (`src/app/app/page.tsx`, `src/app/app/conversations`, `…/leads`, `…/automatisations`, `…/rendez-vous`, `…/avis`, `…/rapports`, `…/integrations`, `…/parametres`, `…/support`, `src/app/admin/page.tsx`) are part of Next.js' public route tree.

- No `middleware.ts` exists in the repo.
- No auth provider, no session check, no env-gated rewrite.
- The footer was cleaned (2026-06-14 worklog) so public navigation no longer links to them, but anyone typing `/app` or `/admin` reaches them.
- Content includes fake client data ("Clinique Luma", "MRR actuel 2 360 $", fake conversations / leads / appointments). On a production domain this would read as "real customers with real metrics" and is incompatible with the wedge messaging ("aucune garantie de revenus", no public pricing).

**Decision required:** these routes are **not client-ready**. Before any deploy:

- Recommended path: add `middleware.ts` that returns 404 for `^/app(/|$)` and `^/admin(/|$)` unless `INTERNAL_PREVIEW=1` env flag is set, or unless a basic-auth header matches an env secret. Cost: one file, < 30 lines. Keeps the routes useful for internal walkthroughs without exposing them.
- Acceptable alternative: move both subtrees under a Next.js route group `(internal)` that is only mounted in dev (gated by `process.env.NODE_ENV !== "production"` rewrite). Heavier change; defer to Sprint 02.
- Not acceptable: relying on "no public link" alone. Internal routes are still served, still crawlable, and a single accidental share leaks them.

### P0-2. No `robots.txt`, no `noindex`, no sitemap

- No `public/robots.txt`.
- No `app/sitemap.ts` or `app/robots.ts`.
- No `metadata.robots` in `src/app/layout.tsx`.

Until the deploy environment is decided, this is fine. The moment the site is reachable on a real domain (even staging), search engines and link previews will index everything — including `/app/*` and `/admin` (see P0-1). Add `robots.txt` disallowing those subtrees AND keep P0-1 fix.

### P0-3. Mobile rendered verification still not done on public routes

TGS-005 is `Review`, not `Done` (see `docs/PUBLIC_PAGE_QA_2026-06-15.md` §Overall). Mobile viewport rendered pass is the missing acceptance point. We are not in launch posture until this is signed off. No outreach should carry a `/demo` link that may render broken on a phone.

## P1 — Public deploy gating + lead flow gating

### P1-1. `/api/lead` has no rate limit

`src/app/api/lead/route.ts` accepts unlimited POSTs from any IP. Honeypot blocks naive bots silently, but a basic loop (`while true; curl …`) will:

- spam any configured `LEAD_WEBHOOK_URL` (cost to whoever is on the receiving CRM);
- pollute `console.log("[lead]", JSON.stringify(lead))` stdout (PII in logs at unbounded volume — see P1-3);
- burn serverless invocations.

Fix before any outreach: IP-based throttle (e.g., 5 req / IP / min) using an Edge-runtime KV (Vercel KV, Upstash) or, if simpler, an in-memory map for the MVP with a documented "single instance" assumption. Already noted as a remaining risk in `docs/LEAD_CAPTURE_QA_2026-06-15.md` — promote to actionable for Sprint 02.

### P1-2. `LEAD_WEBHOOK_URL` is unset → leads exist only in stdout

Without the env var, `console.log` is the only persistence. Server restarts and redeploys drop everything. If outreach sends people to `/demo` before a real CRM/webhook is configured, leads are silently lost.

Before outreach: configure `LEAD_WEBHOOK_URL` to GoHighLevel (per existing docs) or a Make/n8n intake, and verify with a synthetic POST end-to-end.

### P1-3. Lead PII logged to stdout

Line 97 of `src/app/api/lead/route.ts`:

```
console.log("[lead]", JSON.stringify(lead));
```

This writes `prenom`, `nom`, `courriel`, `telephone`, `entreprise`, `siteweb`, `message` to the server log. The user consented to the lead being used for follow-up; they did not necessarily consent to indefinite log retention by the hosting provider.

Fix options, in order of preference:

1. After the webhook succeeds, log only an opaque summary (`{ id, courrielDomain, hasPhone }`) — no PII.
2. If logging is needed for debugging, gate behind `process.env.LEAD_DEBUG_LOG === "1"`.
3. Strip the `console.log` entirely once `LEAD_WEBHOOK_URL` is reliable.

### P1-4. No data-handling note on `/demo`

The consent checkbox exists, but there is no visible "Vos données servent uniquement à vous recontacter pour la démo. Aucune revente, aucun envoi marketing automatisé." line next to it, and no `/politique-de-confidentialite` page linked anywhere on the site. The deliberate decision to drop Loi 25 angle stands, but a single neutral sentence near the consent box and a small footer link to a minimal data-handling page would close a basic trust gap without claiming compliance.

### P1-5. `/demo` calendar + time pills are decorative mockups

Source review (`docs/PUBLIC_PAGE_QA_2026-06-15.md` §`/demo`) confirmed they are not wired to the lead payload. A visitor clicking a date and a time pill may believe a slot is reserved. Before outreach, either:

- relabel the aside as "Exemple — la date sera confirmée par courriel après la demande", or
- delete the decorative widget and replace with a simple "30 minutes. Aucun engagement." block.

The current copy ("Une rencontre de 30 minutes, sans engagement") is neutral, so this is P1 not P0, but it must be resolved before paid traffic.

### P1-6. No CAPTCHA / Turnstile

Honeypot + length limits are the entire bot defense. Public outreach to PME owners on social will draw bot probes. Add Cloudflare Turnstile (free) gating the form submission before any cold outreach campaign.

## P2 — Quality coherence gaps

### P2-1. `/receptionniste-ia` hero right column

Without `DemoDashboard`, the mascot sits alone in a 560 px-min column on desktop (see `docs/PUBLIC_PAGE_QA_2026-06-15.md` §risks). Decide if that is intentional minimalism or if `DemoDashboard` / `BrandImageStack` should be mounted. Out of scope for TGS-008; flag for Sprint 02 design pass.

### P2-2. `.cta-band` lacks background tint

Reads more like a divider than a CTA on warm beige. Sprint 02 design pass.

### P2-3. Sales kit FR still in `Review`

TGS-007 closed by Claude polish + Enzo verification, but the doc explicitly notes "En attente lecture/validation Enzo + Max avant Done". Until Max reads it, the kit is not yet authoritative for cold outreach. Soft, hand-curated outreach by Max himself is fine. No automated sequence yet.

### P2-4. Mock data labels in `/app` are sector-coded "clinique"

`Clinique Luma` and similar labels in `src/lib/data.ts` survive the pivot away from clinical / Loi 25 angle. The audited public routes don't render this data (confirmed source pass), so it is safe today. The moment any future change mounts `clientStats` or `conversations` on a public page, the old clinical angle will leak. Sprint 02: rename mock data to neutral PME labels (salon, garage, plombier, agence) when the dashboard is needed for a sales asset.

### P2-5. `/services`, `/solutions`, `/a-propos` are not in the public QA scope

These three routes exist (`src/app/services/page.tsx`, `solutions/page.tsx`, `a-propos/page.tsx`) and are reachable from the header nav. They were **not** in the TGS-005 QA scope. Before outreach, either:

- add them to TGS-005's mobile-rendered pass, or
- remove them from the public header nav for now.

## P3 — Cosmetic / polish

- P3-1. FAQ accordion CLS on slow connections (low risk; native `<details>`).
- P3-2. Featured pricing card `translateY(-8px)` may create a small gap on tablet.
- P3-3. `MarketingHeader` no padding-bottom break with hero on iPhone-sized viewports.
- P3-4. Footer mascot legibility check on real device.

## Admin / app public exposure decision

**Status today:** publicly reachable, no link, no auth, no `robots.txt`. **Decision recorded:** treat `/app/*` and `/admin` as **internal-only** until a middleware gate is in place. They are **not** client-ready.

Concrete decision proposed for Sprint 02 (requires Max approval):

1. Add `middleware.ts` with the following behavior:
   - For paths matching `^/(app|admin)(/|$)`: if `process.env.INTERNAL_PREVIEW !== "1"` AND request lacks a valid `Authorization: Basic …` matching `process.env.INTERNAL_PREVIEW_BASIC`, return `404` (not 401 — we do not want to advertise that the area exists).
2. Add `app/robots.ts` disallowing `/app`, `/admin`, and `/api`.
3. Keep the routes in the repo for internal demo walkthroughs; gate them at the edge.

No deploy until both 1 and 2 are committed and verified.

## Deploy blockers (gated list)

Cannot deploy to a public domain until all of:

- [x] P0-1 middleware gate on `/app` + `/admin` shipped and tested.
- [x] P0-2 `robots.txt` (or `app/robots.ts`) excluding `/app`, `/admin`, `/api`.
- [x] P0-3 mobile rendered QA pass for `/`, `/receptionniste-ia`, `/demo`, `/tarifs` (closes TGS-005).
- [ ] P1-2 `LEAD_WEBHOOK_URL` configured and end-to-end smoke OK.
- [x] P1-3 `console.log(lead)` reduced to non-PII or env-gated.
- [x] P1-4 minimal data-handling line near consent + small `/politique-de-confidentialite` page.
- [ ] Max explicit approval per `CLAUDE.md` "Sprint 05" / `AGENTS.md` "no publish/spend/outreach".

## Outreach blockers

Cannot start outreach (even soft warm) until all of:

- [ ] All deploy blockers above are cleared on the live URL outreach links will point to.
- [x] P1-1 `/api/lead` rate limited (5 / IP / min minimum).
- [x] P1-5 `/demo` calendar mockup either labelled or removed.
- [ ] P1-6 Turnstile (or equivalent) wired before any non-trivial campaign.
- [x] P2-5 public route QA (`/services`, `/solutions`, `/a-propos`) complete. `/services` and `/a-propos` are current header links; `/solutions` is an existing public route safe if exposed later.
- [ ] P2-3 Max sign-off on FR sales kit.

For 1-to-1 warm outreach by Max himself (no automation, no list), only the deploy blockers and P1-5 are strict. Everything else is "Max accepts the risk personally".

## Security / privacy notes

- **Auth surface:** none. `/app` and `/admin` are public until P0-1. No login UI exists; this is acceptable for the current stage but must be resolved before deploy.
- **Secrets surface:** none currently committed (per Enzo's `.claude/settings.json` audit, 2026-06-15 worklog). `LEAD_WEBHOOK_URL` is read from env only. No `.env` files tracked.
- **PII surface:** consenting visitors submit `prenom`, `nom`, `courriel`, optional `telephone`, `entreprise`, `siteweb`, `secteur`, `objectif`, `message`. Currently persisted only via `console.log` (P1-3). Webhook forwarding is opt-in via env. Consent is enforced server-side (`missing_consent` 400).
- **Honeypot:** present and silent (returns 200 to bots). Good.
- **CSRF:** Next.js API route accepts JSON POST from any origin. For a public form on a public site this is acceptable; if `/api/lead` is ever invoked from authenticated contexts, revisit.
- **CSP / security headers:** not set. Acceptable today; consider `next.config` headers (frame-ancestors none, referrer-policy strict-origin) at deploy time, not now.
- **Logging retention:** depends on hosting target. Decision deferred until P1-2 / P1-3 fixes land.
- **Loi 25 stance:** project deliberately does not claim compliance. We do not say "conforme Loi 25" anywhere; we only commit to using data to operate the assistant. P1-4 adds a neutral data-handling note without making any compliance claim.

## Exact next actions to move 20% → 40%

### Enzo/Hermes addendum — P0-1/P0-2 implemented 2026-06-15

After this audit, Enzo implemented the recommended internal-route gate:

- `src/proxy.ts` gates `/app/*` and `/admin/*`.
- Default behavior: `/app` and `/admin` return `404 Not found` with `x-robots-tag: noindex, nofollow`.
- Internal preview remains possible only with `INTERNAL_PREVIEW=1` or a matching `Authorization: Basic …` header based on `INTERNAL_PREVIEW_BASIC`.
- `src/app/robots.ts` generates `/robots.txt` with `Disallow: /app`, `/app/`, `/admin`, `/admin/`, and `/api`.
- Verification: `/` -> 200, `/app` -> 404, `/admin` -> 404, `/robots.txt` -> 200 with expected disallow rules, `npm run lint` -> 0, `npm run build` -> 0.

P0-1 and P0-2 are therefore closed for the current branch. P0-3 (mobile rendered QA) remains open.

## Remaining next actions to move 20% → 40%

1. **TGS-009 — Gate `/app/*` and `/admin/*`** — ✅ implemented by Enzo/Hermes 2026-06-15.
   - `src/proxy.ts`: `/app` and `/admin` return 404 unless internal preview env/basic auth is configured.
   - `src/app/robots.ts`: `/robots.txt` disallows `/app`, `/admin`, and `/api`.
   - Tests: `/app` -> 404, `/admin` -> 404, `/robots.txt` -> 200, `npm run lint`/`build` -> pass.
   - Closes P0-1, P0-2.

2. **TGS-010 — Mobile rendered QA pass** — ✅ completed by Enzo/Hermes 2026-06-16.
   - Playwright Chromium rendered desktop + iPhone 14/iPhone SE screenshots for `/`, `/receptionniste-ia`, `/demo`, `/tarifs`.
   - No blocking horizontal overflow or broken public layout found.
   - Closes P0-3 and TGS-005.

3. **TGS-011 — Lead persistence hardening** — ✅ local code hardening implemented by Enzo/Hermes 2026-06-16 under THE-39.
   - `console.log(lead)` replaced with non-PII summary (`courrielDomain`, booleans, selected fields, message length only).
   - Full payload logging is gated behind `LEAD_DEBUG_LOG=1` for explicit debug sessions only.
   - MVP in-memory IP rate limit added: 5 requests / IP / 60 seconds, with `429 rate_limited` and `retry-after`.
   - `LEAD_WEBHOOK_URL` setup/smoke remains blocked until Max approves/provides the destination.
   - Closes P1-1 and P1-3; P1-2 remains open.

4. **TGS-012 — Minimal data-handling page + consent note** — ✅ implemented by Enzo/Hermes 2026-06-16 under THE-38.
   - `/demo` consent note: coordinates are only used to recontact for the demo; no resale or automated marketing sequence.
   - New `/politique-de-confidentialite` short page linked from footer.
   - No compliance claim.
   - Closes P1-4.

5. **TGS-013 — `/demo` calendar resolution** — ✅ implemented by Enzo/Hermes 2026-06-16 under THE-38.
   - Aside relabelled as an example of availability.
   - Copy states the date is confirmed by email after the request.
   - Closes P1-5.

6. **TGS-014 — Header-nav cleanup** — ✅ completed by Enzo/Hermes 2026-06-16 under THE-40.
   - `/services`, `/solutions`, `/a-propos` all return 200 in local rendered QA.
   - Desktop/mobile screenshot QA found no broken header/CTA/layout.
   - Forbidden-copy scan for old Loi 25/patient/professional-order/hard-price residue is clean.
   - `/services` and `/a-propos` are safe to remain in public header navigation; `/solutions` is safe as an existing public route if reintroduced later.

7. **TGS-015 — Max review of FR sales kit** (Max read-only; manual).
   - Flips TGS-007 to Done.
   - Closes P2-3.

8. **TGS-016 — Turnstile** (Codex; ~1 h). Pre-outreach. Closes P1-6. Can wait until after deploy.

When TGS-009 through TGS-015 land and are verified, completion moves from 20% to 40% (deploy-ready posture, not deployed). Deploy itself remains gated on Max's explicit approval per `AGENTS.md`.

## Verification this pass

- `npm run lint` → exit 0.
- `npm run build` → exit 0 (Next.js 16.2.6, 21/21 routes).
- No `src/` changes in this task.
- No push, no deploy, no outreach, no spend.

## Files touched in this task

- `docs/LAUNCH_RISK_AUDIT_2026-06-15.md` (new, this file)
- `docs/GOOSE_TASK_BACKLOG.md` (TGS-008 → Status: Review)
- `AGENT_WORKLOG.md` (entry appended)
