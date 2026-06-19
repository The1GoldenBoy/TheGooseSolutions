# Morning Handoff — 2026-06-19

_Auteur : Claude Code (nuit Goose 100)._
_Pour : Enzo/Hermes (vérification) et Max (décisions)._

## TL;DR

- Tranches 1 et 2 de la nuit terminées : 7 nouveaux docs Sprint 03 (SOP, intake, runbook démo, prelaunch checklist, scénarios sandbox, modèle rapport 30 jours, plan d'incident), backlog + worklog à jour.
- Aucun code touché, aucun push, aucun deploy/outreach/CRM/spend. Tranche 1 est en commit local Enzo (`20b1b20`) ; tranche 2 + hardening ops en commit local Enzo (`47abe76`).
- Goose passe de **40 %** à **60 %** local app-readiness après vérification/commit tranche 2 puis approbation locale du sales kit FR par Max via Enzo — Sprint 03 est clos localement.
- Blocage actuel pour avancer plus loin : **décisions Max** (gates listés dans `docs/PRELAUNCH_READINESS_CHECKLIST.md`).

## Ce qui a été créé cette nuit

Tranche 1 :

- `docs/delivery/FIRST_CLIENT_DELIVERY_SOP.md` — SOP de bout en bout pour livrer le premier client Réceptionniste IA (9 étapes, critères d'acceptation, gates Max).
- `docs/delivery/CLIENT_INTAKE_CHECKLIST.md` — 13 sections de questions/réponses à remplir avec le client.
- `docs/sales/MAX_DEMO_RUNBOOK.md` — Runbook démo 30 min (timing, stop points, routes interdites).
- `docs/PRELAUNCH_READINESS_CHECKLIST.md` — Source de vérité pour tous les blocages restants avant staging / prod / outreach.

Tranche 2 :

- `docs/delivery/SANDBOX_STANDARD_SCENARIOS.md` — 9 scénarios standards à rejouer avant chaque go-live et après chaque correction.
- `docs/delivery/THIRTY_DAY_REPORT_TEMPLATE.md` — Modèle ≤ 3 pages, placeholders honnêtes, aucun KPI inventé.
- `docs/delivery/INCIDENT_RESPONSE_PLAN.md` — Sévérités S0/S1/S2/S3, containment, communication, post-mortem.

Mises à jour :

- `docs/GOOSE_TASK_BACKLOG.md` — Sprint 03 (TGS-018..025) vérifié + approuvé localement ; Sprint 04 (TGS-030..033), Sprint 05 (TGS-040..042). Cible courante : 60 %, prochaine cible 80 % (sécurité/env/staging/webhook sans deploy réel avant gate Max).
- `docs/PRELAUNCH_READINESS_CHECKLIST.md` — Section 3 et Section 7 mises à jour ; statut global 60 % après approbation locale.
- `AGENT_WORKLOG.md` — Entrées tranches 1 et 2.

## Ce que Enzo a vérifié

- Lire les 7 nouveaux docs et faire une passe de cohérence (ton, redites, contradictions avec les docs existants). ✅
- Confirmer que la SOP, l'intake, les scénarios sandbox, le plan d'incident et le modèle 30 jours ne contredisent pas `docs/PLAN_CONSOLIDE_2026-06-10.md`. ✅
- Re-faire un `npm run lint`, `npm run build`, `npm run smoke:local` pour confirmer non-régression. ✅
- Ouvrir les issues Linear TGS-018 à TGS-025 dans le projet Goose Acquisition OS via `goose-linear-github-coordinator`. 🟡 Reste à synchroniser; non bloquant pour readiness locale.

## Ce que Max doit décider ensuite (ordre proposé)

1. **Lire la SOP + le runbook démo** (≤ 30 min de lecture) et valider que le ton et le scope reflètent ta vision.
2. **Décider du tarif public** (oui/non + niveaux). Tant que c'est non clarifié, aucun prix sur le site.
3. **Décider du domaine + Vercel staging** (est-ce qu'on peut préparer le preview ?).
4. **Décider du `LEAD_WEBHOOK_URL`** (destination + format).
5. **Décider du CRM** (HubSpot ou non).
6. **Décider du fournisseur téléphonie / SMS** (Twilio, OpenPhone, autre).
7. **Décider de l'outil outreach** et de la niche prioritaire.

Déjà levé : **sales kit FR / runbook démo approuvés localement** le 2026-06-19 par Max via Enzo.

Détails complets : `docs/PRELAUNCH_READINESS_CHECKLIST.md` Section « Gates Max résumés ».

## Ce qui reste hors scope cette nuit (et pourquoi)

- Pas de push, pas de PR, pas de déploiement : règle Hermes / nuit Goose 100.
- Pas d'écriture Linear par Claude : `goose-linear-github-coordinator` gère ça en lecture/écriture coordonnée, dans une autre fenêtre.
- Pas de code Codex (headers de sécurité, `.env.example`) : tranche distincte recommandée pour Codex.
- Pas de modifications à `docs/business-plan.md` au-delà de ce qui était déjà fait (la note future « système IA client » est préservée telle quelle).

## Prochaine tranche recommandée

Tranche 3 (Codex/Enzo lane, à lancer après Enzo verification des tranches 1+2) :

- Security headers (CSP minimale, X-Frame-Options, Referrer-Policy).
- `.env.example` documenté.
- Préparation de la fiche de déploiement Vercel (sans déployer).

Tranche Claude future (optionnelle) :

- `docs/delivery/DELIVERY_ACCEPTANCE_CHECKLIST.md` reliant SOP → go-live + section « pilot boundaries » dans la SOP.

## Risques résiduels notables

- Plan d'incident écrit mais **jamais répété** — la procédure de coupure rapide (≤ 5 min) doit être testée avant le 1er go-live (voir checklist Section « Préparation avant le 1er go-live » du plan).
- `LEAD_WEBHOOK_URL` toujours absent → leads vivent en mémoire dans le terminal Next.js (acceptable pour tests, pas pour prod).
- Aucun rate limit distribué (in-memory seulement) → suffisant pour test fermé, à remplacer avant trafic public.
- Aucun Turnstile / challenge sur `/demo` → suffisant pour test fermé, à activer avant outreach.
- Aucun client signé, donc rôles First Responder / Tech Lead / Reviewer du plan d'incident sont tous portés par Max par défaut.

## Verifications faites

- `git diff --check` exit 0.
- `npm run lint` exit 0.
- `npm run build` exit 0 — Next.js 16.2.6, 23/23 routes générées.
- `npm run smoke:local` exit 0 — 168/168 checks passed.
- Aucune fuite de secret. Aucune PII. Aucun nom de prospect réel.

## Quoi NE PAS faire avant gate Max

- Ne pas pointer un domaine sur Vercel.
- Ne pas créer/configurer un projet Vercel pour ce repo si ce n'est pas déjà fait.
- Ne pas écrire dans un CRM HubSpot/Notion/etc.
- Ne pas envoyer un courriel outreach.
- Ne pas activer un webhook vers un système tiers prod.
- Ne pas publier de prix sur le site.
- Ne pas écrire publiquement le nom d'un prospect ou client.
