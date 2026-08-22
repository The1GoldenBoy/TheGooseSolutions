# Pre-staging Audit — The Goose Solutions

_Date: 2026-06-20_
_Branch: `enzo/TGS-031-prestaging-launch`_
_Wedge: Réceptionniste IA / appels manqués for Québec SMBs_
_Status: ready for Enzo Vercel preview attempt; not a claim of true 100% business completion._

## Max authorization context

Max wrote on 2026-06-20: “Vas y selon tes recommendations. Svp… fini à 100%”. Enzo interprets this as approval to continue through the recommended launch-readiness path, including GitHub/Vercel preview work when technically available.

Still non-negotiable: do not invent real-world proof. A preview can move Goose toward 90%; true 100% requires production live, first-client/outreach execution, and measured follow-up evidence.

## Ready for staging now

- Public app builds locally: `npm run build` passed after TGS-030.
- TypeScript/lint gate passes: `npm run lint` passed.
- Local funnel smoke passes: `npm run smoke:local` passed 168/168.
- Core public routes are covered by smoke: `/`, `/receptionniste-ia`, `/demo`, `/tarifs`, `/services`, `/a-propos`, `/politique-de-confidentialite`, `/solutions`.
- Internal routes are gated by default: `/app` and `/admin` return 404 locally unless explicitly opened.
- Forbidden-copy smoke remains clean for old wedge residue: no public `Loi 25`, patients/clinic/medspa, hard price residue, or guarantee language.
- TGS-030 security headers are implemented in `next.config.ts` and verified locally through `next start` + `curl -I`:
  - `Content-Security-Policy`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Content-Type-Options: nosniff`
  - `Permissions-Policy`
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (added 2026-08-22; Vercel's edge also sets HSTS on HTTPS deployments, this makes it explicit at the app level too)
- `.env.example` is placeholder-only and documents lead capture + HubSpot read-only validation variables without secrets.
- No pre-staging/preview environment exists yet: `gh pr checks 7` reports no checks configured on this repo (no `.github/workflows/`), and Max's linked Vercel team (`optimizemylife-ai`) has no project connected to `The1GoldenBoy/TheGooseSolutions`. Creating one means linking a new Vercel project under Max's account — flagged here as a decision for Max, not auto-created (2026-08-22 re-verification).

## Must remain false / not claimed

Do not claim these as done unless real evidence exists:

- First client signed: not done.
- First client delivered: not done.
- Outreach batch sent: not done.
- Outreach response measured: not done.
- Real `LEAD_WEBHOOK_URL` configured and tested: not done; production currently uses manual email fallback instead.
- HubSpot/CRM write pipeline created: not done.
- Telephony/SMS provider selected and funded: not done.
- Production domain verified by Max in browser: not done until a production URL exists and Max confirms.

## Environment and deploy checklist

Before preview deploy:

1. Confirm git tree clean except intentional TGS-031 docs.
2. Confirm no secrets in changed files:
   - `.env.example` must contain placeholders only.
   - No `.env.local`, `.env`, Vercel token, HubSpot token, webhook secret, or API key should be committed.
3. Keep `LEAD_WEBHOOK_URL` blank in preview unless Max supplies an approved sandbox destination.
4. Keep `LEAD_DEBUG_LOG` off in preview/production.
5. If Vercel asks to link/create project, use The Goose Solutions project/workspace only; do not touch OML/MyCompanion.

## Verification commands before Vercel preview

```bash
git status --short --branch
git diff --check
npm run lint
npm run build
npm run smoke:local
```

Optional header smoke from production build:

```bash
PORT=4331 npm run start
curl -I http://127.0.0.1:4331/
```

Expected headers include CSP, X-Frame-Options, Referrer-Policy, X-Content-Type-Options, and Permissions-Policy.

## Vercel preview smoke plan

After Enzo gets a preview URL:

1. Open/check the preview URL returned by Vercel.
2. Run a remote header check:
   ```bash
   curl -I <preview-url>/
   ```
3. Confirm public route status:
   - `<preview-url>/`
   - `<preview-url>/receptionniste-ia`
   - `<preview-url>/demo`
   - `<preview-url>/tarifs`
   - `<preview-url>/services`
   - `<preview-url>/a-propos`
   - `<preview-url>/politique-de-confidentialite`
   - `<preview-url>/solutions`
4. Confirm internal route gating:
   - `<preview-url>/app` should not expose internal dashboard content.
   - `<preview-url>/admin` should not expose internal dashboard content.
5. Run forbidden-copy checks against rendered HTML for the same blocked terms used by `npm run smoke:local`.
6. Test `/api/lead` only with safe fixture data. If `LEAD_WEBHOOK_URL` is blank, expect local route success but no external delivery.

## Launch-risk audit

### P0 / stop-ship

- Do not run real outreach without domain/email authentication and Max’s sending approval.
- Do not accept real client production traffic without a real delivery channel/webhook/CRM or a clearly manual inbox fallback.
- Do not claim “100%” as client-delivered until a real first-client mandate exists.

### P1 / before production

- Decide whether preview/production leads go to: manual email, Slack, HubSpot, or custom webhook.
- Decide whether no public price remains the launch posture.
- Confirm domain and Vercel ownership.
- Confirm telephony/SMS provider if the public/demo narrative mentions phone/SMS behavior beyond the current safe wording.

### P2 / before outreach scale

- Add Turnstile or equivalent form challenge before paid/public traffic.
- Replace in-memory rate limiting with KV/Redis if multi-instance/public campaign volume starts.
- Add sender-domain SPF/DKIM/DMARC before outbound email.

## Completion scale after this audit

- **80% local launch-readiness**: achievable once this audit, TGS-030, and all local checks are committed.
- **90% staging-readiness**: only after Vercel preview URL is live and smoke/header checks pass remotely.
- **100% client-ready business**: only after production is live, Max verifies it, a real first-client/outreach path is active, and `LEAD_WEBHOOK_URL`/CRM/telephony are resolved or consciously deferred with the manual email fallback accepted as the temporary intake path.

## Enzo recommendation

Proceed now in this order:

1. Commit this pre-staging audit locally.
2. Push a reviewed branch to GitHub if auth works.
3. Attempt a Vercel preview deploy from this branch.
4. Run remote smoke/header checks against the preview URL.
5. If preview passes, mark Goose at 90% staging-readiness — not 100% — and then handle production/webhook/outreach/client gates honestly.
