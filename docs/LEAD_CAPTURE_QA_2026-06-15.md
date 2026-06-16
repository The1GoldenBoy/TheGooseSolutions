# Lead Capture QA — Sprint 01 TGS-006

_Date: 2026-06-15_  
_Agents: Claude Code + Enzo/Hermes verification_  
_Branch: `goose-ai-receptionist-realign`_

## Scope

Lead capture flow for the public demo page:

- UI: `src/components/demo-form.tsx`
- API: `src/app/api/lead/route.ts`
- Endpoint: `POST /api/lead`

Active Goose wedge: **Réceptionniste IA / appels manqués for Québec SMBs**.

## Findings

### Payload alignment

The form and API now use the same French payload keys:

- `prenom`
- `nom`
- `courriel`
- `telephone`
- `entreprise`
- `siteweb`
- `secteur`
- `objectif`
- `message`
- `consent`
- `hp_company` honeypot

### Validation and anti-spam added

`src/app/api/lead/route.ts` now includes:

- allowlisted fields only;
- server-side required checks for `prenom`, `nom`, valid `courriel`, and `consent === true`;
- simple email format validation;
- max length limits per field;
- control-character stripping and trimming;
- simple honeypot (`hp_company`) that returns `ok:true` without processing bot submissions;
- existing `LEAD_WEBHOOK_URL` behavior preserved without exposing secrets.

`src/components/demo-form.tsx` now includes a hidden honeypot field bound to the submitted JSON payload.

## Test matrix

| Case | Payload / action | Expected | Verified |
|---|---|---|---|
| Valid lead | `prenom`, `nom`, valid `courriel`, `consent:true` | `200 {"ok":true}` | Yes — Enzo/Hermes |
| Missing consent | valid email/name but `consent:false` | `400 {"ok":false,"error":"missing_consent"}` | Yes — Enzo/Hermes |
| Invalid email | `courriel:"not-an-email"` | `400 {"ok":false,"error":"invalid_email"}` | Yes — Enzo/Hermes |
| Honeypot filled | valid fields + `hp_company:"bot"` | silent `200 {"ok":true}` | Yes — Enzo/Hermes |
| Build/typecheck | `npm run lint`, `npm run build` | exit 0 | Yes — Enzo/Hermes |

## Verification commands used

```bash
npm run lint
npm run build
```

Local endpoint tests were run against a dev server on `127.0.0.1:3210` using Node HTTP requests.

## Acceptance status

- `/api/lead` behavior tested locally: ✅
- Form failures handled gracefully: ✅ generic form error path remains; API returns clear machine errors.
- No secrets exposed: ✅ no `.env` read; webhook remains env-only through `LEAD_WEBHOOK_URL`.
- Basic anti-spam/validation assessed: ✅ and improved with allowlist, length limits, email validation, consent enforcement, and honeypot.

**TGS-006 recommendation: Done after final Enzo lint/build/API verification remains green.**

## Remaining risks / future improvements

- MVP rate limiting is now present (5 requests / IP / 60 seconds) using an in-memory map. Replace with KV/Redis before multi-instance public traffic.
- Webhook response is not treated as a user-facing failure; this is intentional for MVP so a CRM outage does not block the visitor.
- `LEAD_WEBHOOK_URL` remains unset/unverified until Max approves/provides the destination.
- Honeypot is simple; if spam volume appears, add Turnstile or a server-side challenge later.

## 2026-06-16 addendum — THE-39 Enzo/Hermes

Changes:
- Added an MVP in-memory rate limiter before payload processing.
- Replaced default full lead logging with a non-PII summary: source, timestamp, email domain, booleans for phone/company, selected sector/objective, and message length.
- Full payload logging now requires `LEAD_DEBUG_LOG=1`.

Endpoint tests:
- Valid lead -> `200 {"ok":true}` with rate-limit headers.
- Missing consent -> `400 missing_consent`.
- Invalid email -> `400 invalid_email`.
- Honeypot filled -> silent `200 {"ok":true}`.
- Sixth valid POST from the same test IP within 60 seconds -> `429 {"ok":false,"error":"rate_limited"}` with `retry-after`.
