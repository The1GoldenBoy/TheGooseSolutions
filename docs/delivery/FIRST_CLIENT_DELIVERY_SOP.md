# SOP — Livraison du premier client Réceptionniste IA Goose

_Version : 0.1 — 2026-06-19 (Claude Code, nuit Goose 100)_
_Wedge : Réceptionniste IA / appels manqués pour PME de services au Québec._
_Statut : brouillon local. Aucun client n'est encore livré. Ce document devient la check-list de référence dès que Max approuve le premier mandat._

## But

Donner à Max (et à toute personne qui l'aide) une procédure claire pour livrer un premier mandat **Réceptionniste IA** à une PME québécoise, de la pré-démo jusqu'au rapport 30 jours, sans improviser et sans franchir les gates Max (publication, outreach, déploiement, écritures CRM réelles, dépenses).

## Promesse de livraison (ce qu'on fait, ce qu'on ne fait pas)

**On fait :**
- On installe un assistant qui répond, qualifie et organise les demandes rentrantes (appels manqués, messages web, formulaires, textos selon les canaux dispo).
- On écrit les messages dans le ton du client, en français, validés avant la mise en ligne.
- On branche l'assistant sur les outils existants du client (numéro, site, formulaire) — pas de migration.
- On livre un tableau de bord interne minimal pour visualiser ce qui rentre.
- On fait un rapport 30 jours.

**On ne fait pas :**
- Aucune garantie de revenus, de rendez-vous, de conversion.
- Aucun angle juridique (Loi 25, ordre professionnel, conformité).
- Aucune migration de CRM, ni remplacement d'outils.
- Aucune écriture dans un CRM/HubSpot client tant que Max n'a pas approuvé la destination et le format.
- Aucun appel sortant automatisé sans l'accord explicite écrit du client.

## Étapes de livraison (vue d'ensemble)

| # | Étape | Durée cible | Sortie clé | Gate Max requis ? |
|---|-------|-------------|------------|-------------------|
| 0 | Pré-démo (qualification) | 1–3 jours | Notes de qualification, demande de démo | Non |
| 1 | Démo 30 min | 30 min | Verdict go/no-go côté client, prochaine étape datée | Non |
| 2 | Découverte + entente | 1–2 jours | Entente écrite (scope, canaux, tarif) | **Oui — Max signe le tarif** |
| 3 | Intake client | 2–5 jours | `CLIENT_INTAKE_CHECKLIST.md` complétée | Non |
| 4 | Rédaction des messages + scripts | 2–3 jours | Messages dans le ton, scripts de qualification | Non |
| 5 | Configuration technique | 2–5 jours | Assistant branché en sandbox, dashboard interne | Non |
| 6 | Validation client | 1–2 jours | Approbation écrite des messages et du routing | Non |
| 7 | Go-live contrôlé | 1 jour | Assistant actif sur les canaux choisis | **Oui — Max confirme go-live** |
| 8 | Optimisation 30 jours | 30 jours | Ajustements hebdo + rapport final | Non |
| 9 | Bilan + reconduction | 1 séance | Rapport, décision reconduire/élargir | Non |

Total cible : **15 à 21 jours calendaires** entre la signature de l'entente et le go-live contrôlé.

---

## Étape 0 — Pré-démo (qualification)

**Objectif :** vérifier en moins de 10 minutes que le prospect est un bon match avant de bloquer 30 minutes.

**Inputs à recueillir avant l'appel de démo :**
- Secteur (services à domicile, clinique, garage, esthétique, etc.).
- Estimation de volume de demandes par semaine.
- Canaux actuels (téléphone, formulaire web, Facebook/Instagram DM, textos).
- Qui répond aujourd'hui, et dans quels délais.

**Critères de qualification (≥ 3 sur 4 pour avancer) :**
- Volume entrant régulier (≥ 5 demandes / semaine).
- Au moins un canal mesurable (téléphone fixe ou formulaire).
- Décideur disponible pour 30 min (propriétaire ou bras droit).
- Pas de contrainte légale lourde non discutée (ex. clinique très réglementée : escalader à Max avant d'avancer).

**Sorties :**
- Note de qualification (3 lignes max) ajoutée au dossier client.
- Lien envoyé pour la démo via `/demo` ou prise de RDV manuelle.

**Critères d'acceptation pour passer à l'étape 1 :**
- Date de démo confirmée.
- Aucun signal éliminatoire (ex. prospect veut un appel sortant automatisé seul, ou cherche un outil de conformité Loi 25).

---

## Étape 1 — Démo 30 minutes

**Objectif :** montrer l'assistant en direct, comprendre la situation, et fixer la prochaine étape datée.

**Référence :** `docs/sales/MAX_DEMO_RUNBOOK.md` (runbook complet) + `docs/sales/demo-script-ai-receptionist-cheatsheet.fr.md` (version coup d'œil).

**Sorties :**
- Note de découverte (≤ 1 page) : douleur principale, canaux, volume estimé, ton recherché, contraintes.
- Verdict client : « on avance », « on réfléchit », « non maintenant ».
- Si « on avance » : prochaine étape datée pour signature de l'entente.

**Critères d'acceptation :**
- Démo livrée sans improvisation (talk track suivi).
- Aucun prix public donné.
- Aucune promesse de revenus.
- Suivi planifié.

---

## Étape 2 — Découverte + entente

**Objectif :** transformer le verbal en écrit, et obtenir le go formel.

**Inputs client requis :**
- Nom légal de l'entreprise + nom commercial.
- Adresse + horaires d'ouverture officiels.
- Personne-ressource principale (nom, courriel, téléphone).
- Décideur signataire si différent.
- Canaux à couvrir au lancement (téléphone, formulaire, textos, web chat).
- Tarif proposé par Max et accepté par écrit.

**Gate Max :**
- Le tarif final, la durée de l'engagement et le scope inclus/exclus doivent être confirmés par Max avant que l'entente soit envoyée. Pas de tarif public publié sans approbation explicite.

**Sorties :**
- Entente signée (ou courriel d'engagement écrit si pas encore de contrat formel).
- Échéancier réaliste partagé avec le client (cible 15–21 jours).

**Critères d'acceptation :**
- Le client a confirmé par écrit le scope, le tarif et l'échéancier.
- Le scope écrit ne contient aucune promesse de revenus ni claim de conformité.

---

## Étape 3 — Intake client

**Objectif :** rassembler tout ce qu'il faut pour rédiger les messages et configurer l'assistant sans aller-retours.

**Référence :** `docs/delivery/CLIENT_INTAKE_CHECKLIST.md` (à compléter avec le client).

**Méthode :**
- Envoyer le checklist au client par courriel.
- Bloquer une rencontre de 30–45 min pour combler les trous.
- Confirmer par écrit toute décision orale prise pendant cette rencontre.

**Sorties :**
- Intake checklist 100 % complétée.
- FAQ initial (10–20 questions/réponses fréquentes).
- Confirmation des accès et permissions nécessaires (ex. accès au gestionnaire du numéro, accès au formulaire web).

**Critères d'acceptation :**
- Aucun champ « à confirmer » critique pour la rédaction des messages.
- Le client a confirmé par écrit le ton souhaité (ex. « sérieux mais chaleureux », exemples de phrases à utiliser/éviter).

---

## Étape 4 — Rédaction des messages et scripts

**Objectif :** produire le contenu que l'assistant utilisera, dans le ton du client.

**Livrables :**
- Message d'accueil sur appel manqué (audio + texte de transcription).
- Réponse initiale automatique sur formulaire web / texto.
- Script de qualification (questions ordonnées par canal).
- Réponses aux 10–20 questions de la FAQ initiale.
- Routage : règle « qui reçoit quoi, quand » (ex. urgence → SMS au propriétaire, lead régulier → courriel + tableau interne).
- Message de relance J+1 et J+3 si pas de réponse client (à valider avec le client avant activation).

**Garde-fous de rédaction :**
- Aucune mention de prix précis (Goose ou client) sans validation écrite du client.
- Aucune promesse de délai de rappel garanti.
- L'assistant ne s'engage jamais sur une date ou un montant à la place du client — il prend la demande et passe le relais.
- Mention claire : « Vos coordonnées servent à donner suite à votre demande. »

**Sorties :**
- Document de messages prêt pour validation client.
- Diff visible : version 1 envoyée → version validée.

**Critères d'acceptation :**
- Le client a marqué chaque message « OK » ou demandé une retouche par écrit.

---

## Étape 5 — Configuration technique (sandbox)

**Objectif :** brancher l'assistant aux canaux réels du client, mais en mode test, sans qu'aucun client final n'interagisse encore.

**Étapes typiques :**
1. Création de l'environnement client dans l'outil Goose interne (sandbox).
2. Connexion du numéro de démo dédié (ou simulation du numéro client si le transfert n'est pas encore activé).
3. Connexion du formulaire web : option A — endpoint Goose qui reçoit les soumissions ; option B — relais courriel ; option C — webhook (gate Max requis si destination = système client réel).
4. Connexion textos (selon le fournisseur du client : Twilio, OpenPhone, etc.).
5. Configuration du routing (courriel, SMS, tableau interne).
6. Configuration du dashboard interne client (lecture seule, accès par lien protégé).

**Gates Max requis pendant cette étape :**
- Toute écriture dans un CRM/HubSpot client réel = approbation Max écrite + test sandbox d'abord.
- Toute configuration de webhook pointant vers un système de production tiers = approbation Max écrite.
- Toute dépense récurrente (numéro Twilio dédié, fournisseur SMS, etc.) = approbation Max écrite avec montant mensuel estimé.

**Sorties :**
- Liste écrite des intégrations actives + leur statut (sandbox vs prod).
- Identifiants stockés dans le gestionnaire de secrets de Goose, jamais dans la doc ni un fichier de repo.

**Critères d'acceptation :**
- L'assistant répond correctement à 5 scénarios de test internes (appel manqué, formulaire valide, formulaire incomplet, texto urgence, message hors-heures).
- Le routing déclenche les bons canaux pour chaque scénario.
- Aucun secret dans le repo ou dans les notes partagées.

---

## Étape 6 — Validation client

**Objectif :** le client teste lui-même l'assistant en sandbox et valide par écrit.

**Méthode :**
- Inviter le client à composer le numéro de test et à envoyer un message via le formulaire.
- Faire un walkthrough du tableau de bord interne.
- Recueillir les retours par écrit (chat, courriel) — pas seulement verbalement.

**Sorties :**
- Document « 3 scénarios validés par le client » signé/confirmé par écrit.
- Liste des ajustements demandés et leur statut (fait / planifié / refusé).

**Critères d'acceptation :**
- Le client confirme par écrit qu'il est à l'aise avec les messages, le ton et le routing.
- Aucun ajustement bloquant restant.

---

## Étape 7 — Go-live contrôlé

**Objectif :** activer l'assistant sur les canaux réels du client, sans surprise.

**Gate Max :** le go-live se fait à une fenêtre choisie avec Max, jamais un vendredi PM ni la veille d'une absence du propriétaire.

**Étapes :**
1. Reconfirmer par écrit avec le client la date et l'heure de bascule.
2. Activer un canal à la fois (commencer par le moins risqué — souvent le formulaire web).
3. Surveiller les 4 premières heures en quasi-temps réel.
4. Ajouter les autres canaux selon le rythme convenu.
5. Envoyer un message au client à la fin de la première journée avec un résumé.

**Sorties :**
- Log écrit des activations par canal avec timestamp.
- Note interne « tout est vert » ou « ajustements à faire ».

**Critères d'acceptation :**
- Aucun message envoyé à un client final qui ne correspond pas au ton validé.
- Aucun bug bloquant en production.
- Le client a accès à son tableau de bord et sait où regarder.

---

## Étape 8 — Optimisation 30 jours

**Objectif :** monter la qualité semaine après semaine.

**Cadence :**
- **Semaine 1 :** revue quotidienne légère (15 min) des demandes traitées. Ajustements à chaud des messages si confusion détectée.
- **Semaines 2–4 :** revue hebdo (30 min) avec le client. Liste « à corriger / à ajouter / à supprimer ».

**Indicateurs internes suivis :**
- Volume de demandes traitées par canal.
- % de demandes qualifiées (avec les champs requis).
- % de demandes redirigées vers l'humain.
- Délais de première réponse moyens.

**Garde-fous :**
- Aucun KPI promis publiquement au client avant qu'on ait 4 semaines de données réelles.
- Aucune publication externe d'un chiffre client sans accord écrit (et sans dévoiler la marque).

**Sorties :**
- Journal de bord interne des changements par semaine.
- Liste « à présenter au client » pour le rapport 30 jours.

**Critères d'acceptation :**
- Aucun ticket client ouvert > 72 h sans réponse.
- L'assistant traite ≥ 80 % des demandes reçues sans intervention humaine (objectif interne, pas une promesse publique).

---

## Étape 9 — Bilan 30 jours et reconduction

**Objectif :** documenter ce que ça a livré, et décider la suite.

**Format du rapport (≤ 3 pages) :**
- Ce qu'on a installé.
- Volume traité par canal.
- Exemples concrets (anonymisés si besoin).
- Ce qui pourrait être ajouté (relances avancées, avis Google, intégration CRM client réel).
- Décision recommandée : continuer tel quel / élargir / pause.

**Sorties :**
- Rapport remis au client.
- Décision écrite côté client.
- Mise à jour de l'offre Goose interne si on a appris quelque chose de réutilisable.

**Critères d'acceptation :**
- Le client comprend ce qu'il a reçu sans nous demander de réexpliquer.
- Aucune affirmation non vérifiable dans le rapport.

---

## Handoff interne et journalisation

- Chaque étape ferme avec un commit dans le journal de livraison interne (Linear ou doc Goose) :
  - date, qui a fait quoi, ce qui reste, ce qui est risqué.
- Si Claude/Codex/Enzo touche à un livrable client, le `AGENT_WORKLOG.md` reflète la touche (sans PII client).
- Aucune donnée client (PII, secrets, captures avec noms) n'entre dans le repo public.

## Acceptation globale de la SOP

Cette SOP est jugée « assez bonne pour livrer un premier client » quand :
- Max l'a lue et approuvée pour usage opérationnel.
- Les fichiers liés existent : `CLIENT_INTAKE_CHECKLIST.md`, `MAX_DEMO_RUNBOOK.md`, `PRELAUNCH_READINESS_CHECKLIST.md`.
- Les gates Max sont respectés sans exception.

## Hors scope explicite de cette SOP

- Opérations multi-clients en parallèle (à documenter une fois le 1er client livré).
- Intégration CRM client réelle généralisée (gate Max).
- Outreach automatisé sortant (gate Max).
- Politique d'incident formelle (à écrire après le 1er incident vécu).
