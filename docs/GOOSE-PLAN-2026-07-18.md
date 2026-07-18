# The Goose Solutions — Plan à jour (18 juillet 2026)

Objectif unique : **le premier client payant de la Réceptionniste IA.** Tout ce qui ne mène pas
là est parqué. (Vision studio full-stack = long terme, pas maintenant.)

## Où on est (état réel, vérifié dans le repo)

| Pièce | État |
|---|---|
| Site marketing recentré Réceptionniste IA | ✅ Fait (branche `goose-ai-receptionist-realign`, poussée) |
| Calculateur d'appels manqués + formulaire démo + API lead | ✅ Codé (`components/calculator.tsx`, `demo-form.tsx`, `app/api/lead/route.ts`) |
| Pack de vente FR/EN (one-pager, script démo, objections, follow-up) | ✅ Fait (`docs/sales/`) |
| Courriel de premier contact (tournoi 8×5) | ✅ Fait + commité (`docs/sales/cold-email-ai-receptionist.fr.md`) |
| Runbook de démo | ✅ Existe (`docs/sales/MAX_DEMO_RUNBOOK.md`) — à RÔDER |
| Webhook GoHighLevel (`LEAD_WEBHOOK_URL`) | ❌ Pas configuré — les leads du site ne vont nulle part |
| Offre minimale « appels manqués seulement » dans GHL | ❌ Pas configurée |
| Workflow d'approbation des messages client | ❌ Pas documenté comme checklist d'onboarding |
| Liste de prospects + suivi | ❌ N'existe pas |
| App mobile PWA (preuve terrain) | 📋 Plan complet écrit (`docs/product/GOOSE-MOBILE-PLAN.md`, non commité) — PAS bâtie |
| Déploiement Vercel du site réaligné | ⚠️ À vérifier (quelle branche est en prod?) |

## Le plan — 3 vagues, dans l'ordre

### VAGUE 1 — Rendre la machine de vente opérante (cette semaine, ~2-3 h de Max + agents)

Le but : pouvoir envoyer le courriel champion à 10 PME et survivre au « oui ».

1. **[MAX, 20 min] Brancher GoHighLevel** : créer le webhook entrant dans GHL → coller l'URL
   dans `LEAD_WEBHOOK_URL` (env Vercel du site Goose). Sans ça, le formulaire démo tombe dans le vide.
2. **[MAX, 30 min] Configurer l'offre minimale dans GHL** : un sous-compte/snapshot « appels
   manqués seulement » (texte de rattrapage auto après appel manqué). C'est la promesse
   « commencer petit » du courriel — elle doit exister avant le premier envoi.
3. **[AGENTS, fait pour toi] Checklist d'approbation des messages** : document d'onboarding
   client où chaque message de l'assistant est validé par écrit par le client avant mise en ligne
   (la promesse « vous approuvez chaque message »).
4. **[AGENTS, fait pour toi] Tracker de prospection** : fichier simple (20 lignes cibles) —
   entreprise, métier, ville, contact, date d'envoi, relance, statut. Cible vague 1 : couvreurs
   + plombiers Rive-Sud/Montérégie (le courriel parle déjà leur langue).
5. **[MAX, 45 min] Rôder la démo** : suivre MAX_DEMO_RUNBOOK 5 fois de suite sans raté.
   La promesse « je vous le fais répondre en direct » ne pardonne pas un flop.
6. **[MAX, 30 min] Envoyer les 10 premiers courriels** — un par un, personnalisés (métier réel
   dans la 1re ligne), jamais de blast. Relance J+3 avec `follow-up-ai-receptionist.fr.md`.

**Critère de sortie vague 1 : 10 envois faits, 1 démo bookée.**

### VAGUE 2 — La preuve qui vend (pendant que la vague 1 tourne)

7. **[AGENTS] Bâtir la PWA mobile V1** selon `GOOSE-MOBILE-PLAN.md` (routes `/m`, scanner de
   vente terrain 4 champs → « tu perds X $/mois » → simulation de conversation par métier avec
   badge Simulation → CTA démo → `/api/lead`). C'est l'arme de vente en personne : tu la sors
   sur ton cell devant le prospect. Branche `goose-mobile-app`, port test 3210. PAS de vraie IA
   dans la simulation V1, pas de store natif, pas de paiement.
8. **[MAX + AGENTS] Premier témoignage** : dès le premier client installé, capturer le résultat
   concret (« X appels rattrapés la première semaine ») → il remplace « d'autres entrepreneurs
   d'ici » dans le courriel V2 du tournoi. La preuve nommée est LA faiblesse identifiée par le
   juge-concurrent — la combler tue son angle d'attaque.
9. **[MAX, verdict] Trancher la prod Vercel** : confirmer que le site en ligne = la branche
   réalignée (offre Réceptionniste, zéro prix affiché, design espresso).

**Critère de sortie vague 2 : 1 client payant + 1 témoignage capturé.**

### VAGUE 3 — Répéter et élargir (après le 1er client)

10. Monter la cadence d'outreach (20/semaine, même règle : personnalisé, revue humaine).
11. Décliner le courriel champion par métier (couvreur → plombier → CVC → paysagement) en
    changeant la 1re ligne seulement.
12. Ajouter les add-ons (avis Google, rappels) au client #1 → monter le MRR.
13. Seulement là : revisiter le Masterplan 3 niveaux (Starter/Growth/AI OS) avec de la preuve.

**Kill criteria (héritée du plan consolidé)** : ~40 contacts / 6 semaines / 0 vente → on pivote
l'angle, pas l'offre.

## Règles permanentes (inchangées)
- Aucun prix public, aucun langage légal/Loi 25, aucune promesse de revenus.
- Aucun outreach automatisé sans revue humaine de Max.
- Une verticale à la fois; la démo se vend, pas la grille de prix.
