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

- No rate limiting yet. Add IP/session rate limiting only when runtime/deployment target is finalized.
- Webhook response is not treated as a user-facing failure; this is intentional for MVP so a CRM outage does not block the visitor.
- Honeypot is simple; if spam volume appears, add Turnstile or a server-side rate limiter later.
