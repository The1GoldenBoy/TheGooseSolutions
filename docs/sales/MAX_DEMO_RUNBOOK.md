# Demo Runbook — Max sur la démo Réceptionniste IA Goose

_Version : 0.1 — 2026-06-19 (Claude Code, nuit Goose 100)_
_Pour : Max, en direct, avec un prospect PME québécoise au téléphone ou en visio._
_Durée cible : 5 à 10 minutes site + 15 à 20 minutes conversation. Total ≤ 30 minutes._

## À lire en 2 minutes avant l'appel

- Le but de la démo **n'est pas** de tout montrer. C'est de faire dire au prospect, dans ses mots, le coût des demandes qu'il manque, et de fixer une prochaine étape datée.
- Le site sert d'**ancre visuelle**. Pas de slide deck. On parle, on clique 3-4 fois, on revient à la conversation.
- Aucun prix public. Aucune garantie de revenus. Aucun angle Loi 25.
- Si le prospect veut « tout voir », ramener doucement : « on va d'abord regarder ce qui rentre chez vous, après je vous montre ce qui colle ».

## Prépa technique (5 min avant)

- Ouvrir 3 onglets dans l'ordre, prêts à montrer :
  1. `https://goose.local/` (ou ton URL locale dev — `http://localhost:3000/` si site lancé en local).
  2. `https://goose.local/receptionniste-ia`.
  3. `https://goose.local/demo`.
- Sortir le **cheatsheet démo** à côté : `docs/sales/demo-script-ai-receptionist-cheatsheet.fr.md`.
- Vérifier que le hero de `/receptionniste-ia` charge bien (dashboard + mascotte visibles à droite — c'est l'effet visuel).
- Couper Slack/notifications. Mettre le téléphone en silencieux mais accessible (si la démo téléphone arrive, on doit pouvoir l'utiliser).
- Avoir un brouillon ouvert pour noter les phrases du prospect mot-à-mot pendant la découverte.

## Plan de la démo (10 min site + conversation)

### Minute 0–1 — Ouverture (pas de site)

- « Merci de prendre le temps. »
- « On regarde ensemble comment les demandes rentrent chez vous, pis je vous montre en direct comment l'assistant répondrait quand vous ne pouvez pas répondre. »
- Cadrer la durée : « 25–30 minutes, pas plus. »
- **Stop point :** si le prospect dit « envoie-moi juste un prix », ramener : « ça va être plus juste si je vois votre situation 2 minutes avant — je vous reviens avec un chiffre clair, pas un chiffre en l'air. »

### Minute 1–6 — Découverte (pas de site)

Pose, écoute, note :

- Quand un client appelle et que vous êtes occupé, qu'est-ce qui arrive à l'appel ?
- Dans une semaine occupée, combien de demandes vous pensez manquer ?
- Vos demandes rentrent par où ? (téléphone, formulaire, textos, réseaux)
- Qui rappelle les gens, et comment ?
- Le soir et la fin de semaine, les demandes attendent jusqu'à quand ?

**Objectif :** que le prospect te nomme lui-même le coût des demandes manquées. Ne pas l'interrompre.

**Stop point :** si à la 6e minute le prospect parle encore librement, le laisser finir. La découverte vaut plus que la démo du site.

### Minute 6–8 — Ouvrir le site (page d'accueil)

- Ouvrir l'onglet 1 (`/`).
- Phrase d'entrée : « Tiens, je vais juste te montrer rapidement où on en est. »
- Ce qu'on montre **en 60 secondes max** :
  - Le hero (positionnement clair PME / services).
  - Scroll jusqu'à la section « comment ça marche » s'il y en a une visible — sinon, rester sur le hero.
- Ce qu'on **ne montre pas** :
  - `/tarifs` (sauf si le prospect insiste explicitement — voir section objections).
  - `/services` et `/a-propos` (pas la priorité, on dilue le message).
  - `/app` et `/admin` : interdits — c'est interne. Ne jamais y aller en direct.

### Minute 8–11 — Page Réceptionniste IA

- Ouvrir l'onglet 2 (`/receptionniste-ia`).
- Phrase d'entrée : « C'est exactement le morceau dont on parle. »
- Ce qu'on montre :
  - Hero : la mascotte + le **dashboard de démo** à droite (taux de réponse, RDV confirmés). Laisser 2 secondes de silence pour que le prospect le voie.
  - Pointer le titre / la promesse principale : « répondre, qualifier, organiser ».
  - **Ne pas lire** la page mot-à-mot. C'est un visuel, pas un script.
- Stop point :
  - Si le prospect dit « OK je comprends » → ne pas insister, passer à la suivante.
  - Si le prospect demande « ça marche comment exactement ? » → expliquer à l'oral, pas en scrollant : « on se branche sur votre numéro et votre formulaire, on écrit les messages dans votre ton, vous validez, ça part. »

### Minute 11–15 — Démo « live » (téléphone OU page démo)

Deux variantes selon le canal qui parle le plus au prospect :

**Variante A — appel téléphone (préférée si le prospect a confirmé en découverte qu'il manque des appels)**
- « Je vais vous demander de composer un numéro, et de raccrocher tout de suite. »
- Donner le numéro de démo Goose seulement s'il est confirmé pour cette session (voir « Numéros et accès »).
- Laisser le prospect composer, raccrocher, et **rester silencieux** pendant que le scénario de démo déclenche la réponse prévue (SMS / rappel / notification selon le setup confirmé).
- Quand la réponse de démo arrive, laisser le silence. Le prospect réagit en premier.

**Variante B — formulaire web (si le prospect est plus axé site/lead web)**
- Ouvrir l'onglet 3 (`/demo`).
- « Je vais soumettre un faux formulaire à votre place, comme si c'était un client. »
- Remplir : prénom test, courriel test (ex. ton propre alias), une phrase « besoin d'un service rapidement ».
- Cocher le consentement.
- Soumettre. Le prospect voit la confirmation à l'écran.
- Expliquer : « Côté assistant, ça part dans le routing de démo. En production, la première réponse part seulement quand le canal et les messages sont approuvés. »
- **Ne pas** montrer où ça arrive en interne (pas d'onglet `/app` ou de dashboard CRM).

### Minute 15–18 — Transition (pas de site)

- Refermer les onglets, ou couper l'écran partagé. La conversation revient au cœur.
- « La mise en place est simple : on se branche sur ce que vous avez déjà, on écrit les messages dans votre ton, vous validez, et ça roule. »
- « On adapte à votre volume, sans contrat compliqué. »
- Si on insiste sur le prix : « Ça dépend de vos canaux et de votre volume — je préfère vous donner un chiffre juste plutôt qu'un chiffre en l'air. C'est ce qu'on regarde juste après. »

### Minute 18–22 — Closing

- Récapituler avec les mots du prospect : « Si je vous suis bien, le vrai irritant c'est [phrase du prospect]. »
- Prochaine étape : « Je vous prépare une proposition simple pour commencer avec le point le plus utile : répondre aux demandes quand vous êtes occupés. »
- Fixer la date : « Je vous reviens [jour précis, pas "bientôt"]. Ça marche ? »
- Si oui : envoyer le one-pager FR par courriel immédiatement après l'appel.

## Cartographie des routes (où aller, où ne pas aller)

| Route | Statut démo | Pourquoi |
|-------|-------------|----------|
| `/` | Montrer (60 sec max) | Ancre de marque, premier visuel. |
| `/receptionniste-ia` | Montrer (cœur de la démo) | Visuel hero + promesse claire. |
| `/demo` | Montrer si Variante B | Formulaire fonctionnel, sortie propre. |
| `/services` | Ne pas montrer en démo | Trop large, dilue le wedge. |
| `/a-propos` | Ne pas montrer sauf demande explicite | Hors sujet pour décider. |
| `/tarifs` | Ne pas montrer | Aucun prix public ne doit ancrer la discussion. |
| `/politique-de-confidentialite` | Mentionner si demandé | « Oui, il y a une page expliquant comment on utilise les coordonnées. » |
| `/app`, `/admin` | **Interdit** | Interne. Données mock. Jamais en démo. |

## Objections fréquentes (mini-rappel)

Référence complète : `docs/sales/objections-ai-receptionist.fr.md`. À avoir sous la main :

- **« Ça coûte combien ? »** → « Ça dépend de vos canaux et de votre volume. La vraie question : combien vous coûtent les demandes qui passent dans le vide ? »
- **« J'ai déjà quelqu'un qui répond. »** → « Parfait, on remplace personne. C'est un filet pour quand votre équipe est occupée. »
- **« Ça va parler comme un robot. »** → « On écrit dans votre ton, vous approuvez avant que ça parte. »
- **« Pas bon avec la techno. »** → « Vous gérez rien. On installe, on se branche sur ce qui existe. »
- **« On répond déjà assez bien. »** → « Tant mieux. Qu'est-ce qui arrive aux appels que vous prenez pas ? »

## Stop points (signaux pour arrêter)

Arrêter la démo (et reprogrammer ou décliner poliment) si :

- Le prospect insiste pour un appel sortant automatisé seul → pas notre offre.
- Le prospect veut un outil de conformité Loi 25 → pas notre offre.
- Le prospect demande des garanties de revenus → ramener une fois ; si insistance, dire honnêtement non.
- Le prospect veut voir le code interne, l'admin, le backend → refuser poliment, c'est interne.

## Numéros et accès (à confirmer avant chaque démo)

- Numéro de démo Goose : **à confirmer avec Enzo avant chaque session** (peut changer selon le fournisseur SMS/téléphonie). Ne pas hardcoder ici.
- Formulaire `/demo` : doit être lancé localement en `npm run dev` ou pointé vers un déploiement validé par Max. **Aucun déploiement public sans gate Max.**
- Si rien n'est lancé en local et qu'aucun deploy n'existe : faire la démo en parlant du visuel à partir des captures internes, sans inventer.

## Après l'appel (≤ 30 min)

- Envoyer le one-pager FR (`docs/sales/one-pager-ai-receptionist.fr.md`) en pièce jointe.
- Noter dans le dossier client interne : verdict, prochaine étape, date.
- Mettre la prochaine étape en agenda **immédiatement**, sinon elle tombe.
- Si verdict « go », démarrer Étape 2 de la SOP (`docs/delivery/FIRST_CLIENT_DELIVERY_SOP.md`).

## Critères d'acceptation de ce runbook

- Max peut tourner une démo de bout en bout en suivant ce document sans improviser.
- Aucun prix public n'est annoncé pendant la démo.
- Aucun angle juridique n'est utilisé.
- Aucune route interne (`/app`, `/admin`) n'est ouverte.
- La démo finit avec une prochaine étape datée par écrit.
