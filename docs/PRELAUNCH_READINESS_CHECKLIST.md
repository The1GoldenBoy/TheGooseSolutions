# Prelaunch Readiness Checklist — The Goose Solutions

_Version : 0.2 — 2026-06-20 (Enzo/Claude pre-staging)_
_Wedge : Réceptionniste IA / appels manqués pour PME québécoises._
_Statut Goose : 80 % local launch-readiness après TGS-030 + pre-staging audit local; staging/production/outreach/client réel restent à prouver._

## Lecture en 30 secondes

- Max a donné le 2026-06-20 un go par message direct pour avancer « selon tes recommendations » vers 100 %. Enzo peut donc tenter GitHub/Vercel preview si les outils le permettent.
- Cela ne transforme pas les actions externes non prouvées en complétées : aucun outreach, webhook réel, écriture CRM, dépense SaaS, premier client signé/livré ou production vérifiée ne doit être inventé.
- Cette checklist liste **exactement** ce qui reste à faire et **qui** peut le débloquer.
- Tout ce qui est marqué « Gate Max » nécessite une décision explicite de Max — pas une supposition d'agent.

## Légende

- ✅ — Fait et vérifié localement (lint/build/smoke verts ou doc complète).
- 🟡 — En cours / partiel / à confirmer.
- ⛔ — Bloqué tant qu'un gate Max n'a pas été levé.
- 👤 — Gate Max requis avant d'avancer.

---

## Section 1 — Sortie code/site local (40 % → 60 %)

| Item | Statut | Notes |
|------|--------|-------|
| `npm run lint` vert sur la branche active | ✅ | Re-vérifier à chaque fin de session. |
| `npm run build` vert (toutes routes) | ✅ | Next.js 16.2.6, 23/23 routes au dernier check (TGS-017). |
| `npm run smoke:local` couvre funnel + `/api/lead` | ✅ | TGS-017. 168/168 au dernier run. |
| Aucune route interne (`/app`, `/admin`) indexable | ✅ | Proxy + robots.txt en place (TGS-008 + suivi). |
| Aucune mention « Loi 25 / patients / ordre professionnel » dans `src/**` | ✅ | Scan smoke ; à re-scanner avant deploy. |
| Aucune fuite de secret côté client (`/_next/static`, page source) | 🟡 | À re-vérifier avant deploy via grep dédié. |
| Headers de sécurité de base (CSP minimale, X-Frame-Options) | ✅ | TGS-030 : CSP, X-Frame-Options, Referrer-Policy, X-Content-Type-Options, Permissions-Policy vérifiés via `next start` + `curl -I`. |
| `/api/lead` rate-limit en place | ✅ | MVP en mémoire (THE-39). KV/Redis avant trafic multi-instance. |
| Page `/politique-de-confidentialite` cohérente avec le wedge | ✅ | TGS-012. |

## Section 2 — Sales kit et matériel commercial (40 % → 60 %)

| Item | Statut | Notes |
|------|--------|-------|
| One-pager FR final | ✅ | `docs/sales/one-pager-ai-receptionist.fr.md`. |
| Script de démo FR + cheatsheet | ✅ | `docs/sales/demo-script-ai-receptionist*.fr.md`. |
| Objections FR | ✅ | `docs/sales/objections-ai-receptionist.fr.md`. |
| Follow-up FR | ✅ | `docs/sales/follow-up-ai-receptionist.fr.md`. |
| Runbook démo Max | ✅ | `docs/sales/MAX_DEMO_RUNBOOK.md` (2026-06-19). |
| Approbation Max du sales kit FR | ✅ | Max a délégué l'approbation à Enzo le 2026-06-19 ; Enzo a revu et durci deux formulations avant approbation locale. |
| Tarif public à annoncer | 👤 / ⛔ | Décision Max requise. Par défaut : aucun prix public. |

## Section 3 — Livraison client (40 % → 60 %)

| Item | Statut | Notes |
|------|--------|-------|
| SOP livraison premier client | ✅ | `docs/delivery/FIRST_CLIENT_DELIVERY_SOP.md` (2026-06-19). |
| Intake client checklist | ✅ | `docs/delivery/CLIENT_INTAKE_CHECKLIST.md` (2026-06-19). |
| Document « scénarios sandbox standards » (9 cas) | ✅ | `docs/delivery/SANDBOX_STANDARD_SCENARIOS.md` (2026-06-19, tranche 2). À rejouer après chaque correction de message/routing. |
| Modèle de rapport 30 jours | ✅ | `docs/delivery/THIRTY_DAY_REPORT_TEMPLATE.md` (2026-06-19, tranche 2). À relire par Max avant le 1er envoi réel. |
| Plan de réponse incident | ✅ | `docs/delivery/INCIDENT_RESPONSE_PLAN.md` (2026-06-19, tranche 2). À activer dès le 1er go-live. |
| Politique de retours / remboursement | 👤 | Décision Max — pas urgent avant 1er client signé. |

## Section 4 — Déploiement (60 % → 90 %)

| Item | Statut | Bloqué par |
|------|--------|------------|
| Domaine `thegoosesolutions.com` (ou équivalent) confirmé pointable vers Vercel | 🟡 | Vérification DNS + ownership. |
| Projet Vercel créé/configuré pour ce repo | 🟡 | Lien à vérifier ; ne pas ajouter en automatique. |
| Variables d'environnement de prod listées | ✅ | `.env.example` placeholder-only commité localement; aucun secret réel. |
| `LEAD_WEBHOOK_URL` destination réelle | 👤 / ⛔ | Gate Max — destination + format approuvés. |
| `LEAD_DEBUG_LOG` désactivé en prod | ✅ | Par défaut off. À re-vérifier à la mise en ligne. |
| Premier déploiement staging (preview Vercel) | 🟡 | Gate Max levé par message 2026-06-20; tentative Enzo à exécuter/vérifier. |
| Vérification du staging par Max (clic réel) | 👤 | Étape humaine obligatoire. |
| Promotion staging → production | 👤 / ⛔ | Gate Max **final** — aucune promotion automatique. |
| Robots.txt en prod cohérent (production = autorise, staging = disallow) | 🟡 | À ajuster selon environnement déployé. |

## Section 5 — Outreach / acquisition (80 % → 100 %)

| Item | Statut | Bloqué par |
|------|--------|------------|
| Liste de prospects ciblés (Québec, services) | 🟡 | Décision Max sur niche prioritaire au lancement. |
| Outil d'envoi (Lemlist, Instantly, manuel) | 👤 / ⛔ | Gate Max — outil + cadence. |
| Approbation Max des templates de courriel | 👤 / ⛔ | TGS-015 + variantes outreach. |
| Anti-spam : SPF/DKIM/DMARC sur le domaine d'envoi | 🟡 | À configurer avant 1er envoi. |
| Form challenge Turnstile (ou équivalent) sur `/demo` | 🟡 | TGS-016 différé. À activer avant trafic public. |
| Premier batch d'envoi (≤ 50 prospects) | 👤 / ⛔ | Gate Max — Max appuie sur send, pas un agent. |
| Mesure de réponse + ajustement | 🟡 | Suit le batch 1. |

## Section 6 — CRM / outils internes (60 % → 90 %)

| Item | Statut | Bloqué par |
|------|--------|------------|
| HubSpot CRM — décision « on l'utilise ou non » | 👤 | Max. Doc existant : `docs/GOOSE_HUBSPOT_CRM_PIPELINE.md`. |
| Si HubSpot retenu : pipeline + propriétés créées | 👤 / ⛔ | Aucune écriture réelle avant gate Max. |
| Webhook de lead → CRM réel | 👤 / ⛔ | Test sandbox d'abord. |
| Linear : tickets Sprint 03/04 ouverts et assignés | 🟡 | À ouvrir par le coordinateur (voir Section 8). |

## Section 7 — Risques et garde-fous (transversal)

| Item | Statut | Notes |
|------|--------|-------|
| Aucune promesse de revenus, aucune garantie de délai dans le copy | ✅ | Re-scanner à chaque PR. |
| Aucun angle Loi 25 / patients / ordre professionnel | ✅ | Garde-fou scan smoke. |
| Pas de captures de conversations clients réelles publiées | ✅ | Données mock seulement. |
| PII : logs de lead non détaillés en prod | ✅ | `LEAD_DEBUG_LOG=0` par défaut. |
| Captures du `/admin` et `/app` jamais publiées | ✅ | Pages bloquées en prod par proxy. |
| Plan de réponse incident (qui notifier, comment couper l'assistant) | ✅ | `docs/delivery/INCIDENT_RESPONSE_PLAN.md` (2026-06-19, tranche 2). À activer dès le 1er go-live. |
| Sauvegarde des messages validés client (versionnés) | 🟡 | À structurer dans le repo interne / Linear. |

## Section 8 — Coordination et journalisation

| Item | Statut | Notes |
|------|--------|-------|
| `AGENT_WORKLOG.md` à jour pour chaque run d'agent | ✅ | À continuer. |
| `docs/GOOSE_TASK_BACKLOG.md` reflète Sprint 03 | ✅ | Sprint 03 vérifié + approuvé localement le 2026-06-19. |
| Linear : un agent = une issue = un branch | 🟡 | Respecté ; vérifier avant chaque PR. |
| Aucune PR ouverte sans verification trace dans le worklog | 🟡 | Règle Enzo. |

---

## Gates Max résumés (à approuver explicitement)

Pour passer à 100 %, Max doit donner un go écrit, dans Linear ou par message direct, sur chacun de ces points :

1. **Tarif** : prix public OU pas de prix public. Niveaux Starter/Growth/Scale à confirmer ou laisser hors site.
2. **Domaine + Vercel** : autorisation de créer/utiliser le projet Vercel preview donnée par Max le 2026-06-20; domaine custom à vérifier séparément si requis.
3. **Staging Vercel** : autorisation de premier déploiement preview donnée par Max le 2026-06-20; il reste à produire et vérifier l'URL.
4. **Production Vercel** : autorisation de promotion staging → production.
5. **Webhook `LEAD_WEBHOOK_URL`** : URL + format approuvés, test sandbox d'abord.
6. **CRM (HubSpot ou autre)** : on l'utilise ou pas ; si oui, schéma de pipeline.
7. **Outreach** : outil, cadence, niche, templates, batch initial.
8. **Numéro téléphonie Goose** : confirmation du fournisseur (Twilio, OpenPhone, autre) et budget mensuel.
9. **Premier client signé** : confirmation que le mandat respecte la SOP et que l'entente écrite est en place.
10. **Communication publique** (LinkedIn, articles, vidéos) : autorisation explicite pour chaque publication mentionnant Goose.

## Prochaines tranches recommandées

- **Tranche Claude 1 (nuit 2026-06-19)** — SOP livraison + intake + runbook + cette checklist. ✅
- **Tranche Claude 2 (nuit 2026-06-19)** — Scénarios sandbox standards + modèle de rapport 30 jours + plan de réponse incident. ✅
- **Tranche Claude/Enzo TGS-030 (2026-06-20)** — Headers de sécurité + `.env.example`. ✅
- **Tranche Enzo TGS-031 (2026-06-20)** — Audit final pre-staging et tentative preview Vercel. 🟡
- **Tranche Max/Enzo** — Sales kit FR approuvé localement le 2026-06-19 ; les autres gates ci-dessus restent requis avant deploy/outreach/CRM/spend.

## Critères pour passer à 60 %

- SOP livraison ✅, intake ✅, runbook ✅, prelaunch checklist ✅.
- Scénarios sandbox standards écrits ✅ (tranche 2).
- Modèle de rapport 30 jours écrit ✅ (tranche 2).
- Plan de réponse incident écrit ✅ (tranche 2, ajouté en avance sur le palier 80 %).
- Aucune régression smoke locale ✅.
- **Gate TGS-015 / TGS-025 levé le 2026-06-19** par message Max déléguant l'approbation à Enzo. Palier 60 % atteint localement ; les prochains gains dépendent de Sprint 04 (sécurité/env/staging/webhook) sans deploy réel avant gate Max.

## Critères pour passer à 80 %

- Headers de sécurité ajoutés. ✅
- Webhook destination décidée (même si pas activée).
- Plan de réponse incident écrit ✅ (déjà livré en tranche 2).
- Staging Vercel approuvé par Max (sans encore activer outreach). ✅ approuvé 2026-06-20; preview à exécuter/vérifier.

## Critères pour passer à 100 %

- Production Vercel live et vérifiée par Max.
- Premier client en livraison ou livré.
- Outreach batch 1 envoyé avec retour mesuré.
- Tous les gates Max résolus ou explicitement reportés.
