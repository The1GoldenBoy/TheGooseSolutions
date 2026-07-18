# GOOSE MOBILE — Plan de build complet (pour Opus)

> Statut : plan approuvé à faire valider par Max avant build. Aucun commit sans son OK.
> Date : 2026-07-07. Auteur : Claude (Fable), session stratégie Goose.

---

## 0. Le verdict en une phrase

On ne build pas une app « pour vendre des services ». On build **le cockpit Goose** : une app mobile qui (1) ferme des ventes dans la poche du vendeur, (2) montre au client payant l'argent que sa réceptionniste IA lui récupère, et (3) transforme le Masterplan en arbre d'upsell.

**L'app n'est pas la brochure. L'app est la preuve.**

---

## 1. Le concept — trois faces, une app

### Face A — LE SCANNER (acquisition / vente terrain)
L'outil de close. Max ou Enzo est devant un proprio de PME (garage, salon, plomberie, resto). Il sort son téléphone :

1. Il entre 4 infos : industrie, nb d'employés, volume d'appels estimé, valeur moyenne d'un client.
2. L'app calcule en direct, avec une animation qui fait mal : **« Tu perds environ X $/mois en appels manqués. »** (réutilise `calculatorDefaults` de `src/lib/data.ts` — la logique existe déjà sur le site).
3. Puis le kill shot : une **simulation de conversation** — le prospect voit la réceptionniste IA répondre à UN DE SES clients, dans SON industrie, avec le nom de SA business injecté dans le script. Étiquetée « Simulation » (honnêteté, pas de vaporware).
4. CTA unique : **« Réserve ta démo »** → POST `/api/lead` existant (GoHighLevel via `LEAD_WEBHOOK_URL`, repli mailto déjà en place).

Le prospect peut aussi recevoir le lien par SMS et faire le scan lui-même après le pitch — c'est le follow-up qui se vend tout seul.

### Face B — LE COCKPIT (rétention / MRR)
Le client payant se connecte et voit **en direct** ce que sa réceptionniste fait :

- **Compteur héro : « Récupéré ce mois-ci : X $ »** — LA raison de ne jamais annuler l'abonnement.
- Appels captés / rendez-vous bookés / fil d'activité (heure, résumé de l'appel, résultat).
- Comparatif avant/après (« avant Goose tu manquais ~N appels/mois »).

V1 : mode démo avec données exemple **clairement étiquetées « Données de démonstration »**. V1.5 : branchement réel GoHighLevel (webhook sortant GHL → endpoint app). On ne montre JAMAIS des fausses données comme vraies à un client payant.

### Face C — LES MODULES (upsell / Masterplan)
Les 3 niveaux du Masterplan présentés comme des modules à activer, la réceptionniste IA toujours en héros :

1. **Réceptionniste IA** — actif (le module de fer)
2. **Starter Presence** — site, SEO de base, formulaires
3. **Growth System** — CRM, séquences courriel, suivi client
4. **AI Operating System** — automatisations, assistant IA, dashboard

Chaque module : ce que ça règle, ce que ça inclut, **aucun prix**, CTA « Parles-en à Goose ». Verrouillé visuellement (🔒 → aspiration), débloqué = badge actif.

---

## 2. Positionnement

- **One-liner (interne)** : le cockpit qui montre aux PME l'argent qu'elles perdent — pis celui qu'on leur récupère.
- **Catégorie** : outil de vente + portail client, pas une app grand public.
- **Contre quoi** : la soumission PDF que personne lit, le rapport mensuel que personne ouvre.
- **Pour qui** : d'abord Max/Enzo en pitch terrain, ensuite chaque client payant de la réceptionniste IA.

---

## 3. L'assomption faible (assumée et corrigée)

L'idée de départ — « une app mobile pour vendre des services » — repose sur l'assomption qu'une PME télécharge une app pour magasiner une agence. **Faux dans 95 % des cas.** Correction intégrée au concept : l'app n'est pas un canal d'acquisition autonome, c'est une **arme dans les mains du vendeur** et un **coffre-fort de rétention** pour le client déjà signé. L'acquisition reste : terrain, référence, site web.

---

## 4. Stack et architecture (décision tranchée, renversable)

**PWA mobile-first installable, dans le repo Next.js existant.** Pas React Native pour V1.

Pourquoi :
- Vitesse vers le revenu : livrable en jours, pas de review Apple, pas de compte développeur, pas de build store.
- Distribution parfaite pour le cas d'usage : un lien envoyé par SMS s'ouvre instantanément — exactement le follow-up de vente.
- Le repo, les tokens design, `/api/lead`, le calculateur existent déjà.
- Si traction réelle → port Expo/React Native en V2 (l'architecture ci-dessous garde la logique dans `lib/`, portable).

Détails :
- **Emplacement** : `src/app/m/` (routes `/m`, `/m/scan`, `/m/cockpit`, `/m/modules`). Pas `/app` ni `/admin` (réservés, jamais dans le footer public — règle existante maintenue).
- **PWA** : `manifest.webmanifest`, icônes, thème espresso, installable sur l'écran d'accueil.
- **Design** : tokens existants de `globals.css` (`--espresso #2b2017`, `--ink`, `--text #33291d`, `--muted #6b5d4c`, beige/taupe/sand). Le cockpit passe en **mode espresso profond** (fond sombre chaud, chiffres dorés/sand) — spectaculaire mais 100 % dans la marque. PAS de bleu corporate, pas de dégradé violet.
- **Auth cockpit V1** : lien magique simple ou code client (pas de système d'auth lourd — un middleware + cookie signé suffit pour V1).
- **Data** : V1 tout en mocks typés dans `src/lib/mobile/` (scénarios de simulation par industrie, données démo cockpit). V1.5 : endpoint `POST /api/ghl-events` qui reçoit les webhooks GoHighLevel et alimente le cockpit.

---

## 5. Écrans V1 (le scope exact)

| # | Écran | Contenu | États obligatoires |
|---|-------|---------|--------------------|
| 1 | `/m` Accueil | Hook : « Chaque appel manqué peut devenir une occasion perdue. » + 2 portes : Scanner / Cockpit | — |
| 2 | `/m/scan` Scanner | 4 champs (industrie en picker, employés, appels/sem., valeur client) | vide, en cours, erreur |
| 3 | `/m/scan/resultat` | Compteur animé $ perdu/mois + jauge + verdict en mots simples | loading (animation calcul), résultat |
| 4 | `/m/scan/simulation` | Conversation scriptée réceptionniste ↔ client fictif de SON industrie, nom de la business injecté, typing indicator, badge « Simulation » | lecture auto + replay |
| 5 | `/m/scan/demo` | CTA « Réserve ta démo » → formulaire court → `/api/lead` | envoi, succès, erreur, honeypot conservé |
| 6 | `/m/cockpit` | Compteur « Récupéré ce mois-ci », appels captés, RDV bookés, fil d'activité | mode démo étiqueté, vide, chargé |
| 7 | `/m/modules` | 4 modules Masterplan, réceptionniste = actif, autres verrouillés, CTA contact | — |

Copy : FR québécois d'abord (le marché), structure prête pour EN. **Aucun prix. Aucun langage légal/conformité/médical.** Aucune hype (pas de « revolutionize »).

Micro-interactions (niveau emil-design-eng) : compteur qui monte en easing, haptique simulée (scale sur tap), transitions de pages fluides, TOUS les états (hover/focus/disabled/loading/empty/error).

---

## 6. Ce qu'on ne build PAS en V1 (tentant, mais non)

- ❌ App store native (Expo) — après preuve de traction seulement.
- ❌ Vraie IA dans la simulation (appel LLM live) — scripts par industrie suffisent pour vendre, zéro coût, zéro latence, zéro hallucination devant un prospect.
- ❌ Paiement in-app — la vente se ferme en personne/démo, pas dans l'app.
- ❌ Notifications push — rien à notifier tant que le cockpit n'est pas branché sur du vrai.
- ❌ Multi-langue complet — FR d'abord.
- ❌ Dashboard admin Goose — GoHighLevel fait déjà ça.

---

## 7. Les 3 façons dont ça échoue (+ signaux d'alarme)

1. **L'app devient un projet au lieu d'un outil.** On polit 6 semaines pendant que zéro pitch se fait. → *Signal : plus de commits que d'appels de vente dans une semaine.* Parade : V1 timeboxée, le Scanner seul suffit pour pitcher dès le jour 3.
2. **Le cockpit reste en mode démo chez des clients payants.** La promesse « vois ton argent récupéré » devient un mensonge. → *Signal : un client payant voit encore « Données de démonstration » 2 semaines après signature.* Parade : ne vendre le cockpit qu'une fois le webhook GHL branché ; d'ici là, le Scanner est le seul pitch.
3. **Personne n'ouvre le lien après le pitch.** Le SMS de follow-up meurt dans les non-lus. → *Signal : < 3 scans autonomes après 20 pitchs terrain.* Parade : le scan se fait PENDANT le pitch, dans les mains du vendeur — le lien n'est qu'un bonus.

---

## 8. PROMPT DE BUILD POUR OPUS (prêt à coller)

```
Tu travailles dans C:\Users\MAX\Documents\The Goose Solutions (Next.js + Tailwind).
Lis d'abord : docs/product/GOOSE-MOBILE-PLAN.md (ce fichier), src/lib/data.ts,
src/app/globals.css, src/app/receptionniste-ia/page.tsx, src/app/api/lead/route.ts.

MISSION : builder la PWA mobile « Goose Mobile » V1 selon la section 5 du plan.

RÈGLES DURES :
- Nouvelle branche `goose-mobile-app` à partir de la branche courante.
  NE PAS toucher aux commits de goose-ai-receptionist-realign.
- JAMAIS `git add -A` — stager fichier par fichier, seulement ceux de la feature.
- NE PAS committer/pusher sans OK explicite de Max.
- Aucun prix, aucun langage légal/Loi 25/conformité/médical, aucune hype.
- Design : tokens existants de globals.css uniquement (espresso/ink/beige/sand).
  Cockpit en mode sombre espresso. Pas de bleu corporate, pas d'Inter par défaut.
- Copy FR québécois, direct, honnête. La simulation porte un badge « Simulation ».
- Le footer public ne référence jamais /m/cockpit.

BUILD :
1. Routes src/app/m/{page,scan,scan/resultat,scan/simulation,scan/demo,cockpit,modules}
2. src/lib/mobile/ : types, scénarios de simulation par industrie (min. 6 :
   garage, salon/esthétique, plomberie/électricité, resto, dentiste-générique→
   « clinique de services » SANS langage médical, services pro), calcul du scan
   (réutiliser calculatorDefaults), données démo cockpit étiquetées.
3. PWA : manifest.webmanifest + icônes + meta theme-color espresso.
4. Formulaire démo → POST /api/lead existant (garder honeypot + rate-limit).
5. Tous les états : loading/empty/error/succès. Compteur animé (Motion ou CSS).
6. Vérifier les APIs externes via context7 avant usage (Tailwind, Motion, Next).

DONE = `next build` passe sans erreur + `next start` sur port 3210 (PAS le
preview MCP — il détourne vers oml-app port 3199) + screenshots mobile 375px
lumière ET sombre de chaque écran + rapport court verdict-style à Max.
```

---

## 9. Décisions en attente de Max

1. **GO/NO-GO sur ce concept** (Scanner + Cockpit + Modules) vs autre vision de l'app.
2. PWA d'abord (recommandé) vs React Native tout de suite.
3. Le webhook GoHighLevel entrant (`LEAD_WEBHOOK_URL`) — toujours manquant, requis pour que les leads du Scanner arrivent dans GHL.
4. Plus tard : URL/QR code publics du Scanner (mini-canal d'acquisition) — pas V1.
