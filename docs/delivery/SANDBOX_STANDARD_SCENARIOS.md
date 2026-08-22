## Scénarios standards en sandbox — Réceptionniste IA Goose

_Version : 0.1 — 2026-06-19 (Claude Code, nuit Goose 100, tranche 2)._
_Wedge : Réceptionniste IA / appels manqués pour PME québécoises._
_Utilisé à l'Étape 5 (configuration sandbox) et à l'Étape 6 (validation client) de `docs/delivery/FIRST_CLIENT_DELIVERY_SOP.md`._

## But

Donner à Goose une batterie de tests **standards, simulés, locaux** que l'assistant doit traverser **avant qu'un seul vrai client final** lui parle. Aucun test n'utilise un contact réel, un numéro de prospect, ou un canal de production. Tous les scénarios se jouent en environnement de test interne (numéro sandbox, faux courriel `+sandbox@`, formulaire web pointé vers l'endpoint Goose interne).

> **Avertissement interne.** Les seuils chiffrés (60 s, 90 s, 30 s, etc.) sont des seuils de **test sandbox interne**. Ils ne sont **pas** des SLA, des engagements de délai ou des promesses client. Ne pas recopier ces valeurs dans le copy commercial, le rapport 30 jours, ou un courriel client.

## Règles d'or pour la passe sandbox

- Aucun appel ou texto envoyé vers un numéro de personne réelle.
- Aucune donnée personnelle d'un vrai prospect/client utilisée comme entrée.
- Aucune écriture dans un CRM client réel, même si le canal est branché — basculer en mode dry-run.
- Chaque test est rejoué après tout ajustement de message ou de routing (no silent fixes).
- Toute déviation par rapport à l'attendu est journalisée par écrit avec horodatage.
- Si un test échoue trois fois de suite, escalader à Max **avant** d'envoyer la validation client.

## Format de chaque scénario

| Champ | Détails |
|-------|---------|
| Nom | Identifiant court réutilisé dans le journal |
| But | Pourquoi on teste ça |
| Entrée | Le stimulus envoyé à l'assistant (texte exact ou résumé) |
| Comportement attendu | Ce que l'assistant doit faire / dire / router |
| Routage attendu | Vers qui / quel canal / quel délai |
| Critère pass/fail | Vert/rouge sans ambiguïté |
| À journaliser | Ce que le testeur écrit dans le log |

---

## Scénario 1 — Appel manqué (heure ouvrable)

- **But** : confirmer que la prise en charge d'un appel non répondu pendant les heures ouvrables génère un message d'accueil correct et une trace dans le dashboard.
- **Entrée** : composer le numéro sandbox depuis un téléphone de test, laisser sonner jusqu'au déclenchement du renvoi vers Goose, puis raccrocher sans laisser de message vocal.
- **Comportement attendu** :
  - Goose détecte l'appel manqué via le hook du fournisseur de téléphonie sandbox.
  - Un texto / courriel automatique est envoyé au numéro/adresse de test avec le message d'accueil validé à l'Étape 4 (ton du client, aucun prix, aucune promesse de délai non validée).
  - Une entrée apparaît dans le dashboard interne avec : horodatage, canal = téléphone, statut = à rappeler.
- **Routage attendu** : notification courriel à la personne-ressource principale (compte de test) dans la minute qui suit.
- **Pass/fail** : pass si message reçu sur le canal de test ≤ 60 s **et** entrée dashboard correcte. Fail sinon.
- **À journaliser** : horodatage de l'appel, horodatage de la réponse Goose, copie du message envoyé, capture du dashboard.

## Scénario 2 — Soumission formulaire web valide

- **But** : confirmer la prise en charge d'un lead « propre » via le formulaire web du client.
- **Entrée** : remplir le formulaire de test avec un faux prénom, faux nom, faux courriel `+sandbox-form@`, faux numéro, message clair (`"Je voudrais une soumission pour le service X la semaine prochaine."`), consentement coché.
- **Comportement attendu** :
  - Confirmation immédiate à l'écran (sans claim de délai garanti).
  - Courriel d'accusé de réception envoyé à l'adresse de test, ton du client, signature validée.
  - Lead apparaît dans le dashboard avec champs : nom, contact, message, canal = formulaire, statut = qualifié.
- **Routage attendu** : notification au routage « régulier » (canal défini à la Section 9 de `CLIENT_INTAKE_CHECKLIST.md`).
- **Pass/fail** : pass si accusé de réception reçu **et** lead correctement parsé dans le dashboard.
- **À journaliser** : payload envoyé, réponse HTTP, contenu du courriel reçu, entrée dashboard.

## Scénario 3 — Texto / SMS entrant (demande standard)

- **But** : confirmer la prise en charge d'un texto entrant pendant les heures ouvrables.
- **Entrée** : envoyer un SMS depuis un numéro de test vers le numéro SMS sandbox : `"Bonjour, est-ce que vous prenez encore des nouveaux clients pour [service] ?"`.
- **Comportement attendu** :
  - Réponse SMS de Goose dans le ton validé, ≤ 90 s.
  - Le message confirme la prise en charge et pose au maximum **deux** questions de qualification (selon le script validé à l'Étape 4).
  - Aucun engagement de prix, de date précise ou de garantie de délai.
- **Routage attendu** : entrée dashboard, notification à la personne-ressource principale si le client a coché « SMS = routage en direct ».
- **Pass/fail** : pass si la réponse SMS est conforme au ton **et** ne contient aucun mot interdit listé Section 7 de l'intake.
- **À journaliser** : transcript complet de l'échange SMS, horodatage, copie écran du dashboard.

## Scénario 4 — Lead hors-heures

- **But** : vérifier que la politique « hors-heures » de la Section 3 de l'intake est respectée.
- **Entrée** : envoyer une demande formulaire **ou** un texto sandbox à une heure clairement hors-ouverture (ex. 23 h 30 locale, ou simuler le fuseau).
- **Comportement attendu** :
  - L'assistant répond avec le message hors-heures validé (ex. « Merci, on revient vers vous dès l'ouverture demain. »).
  - Aucune fausse promesse de rappel immédiat.
  - Le lead est stocké et routé selon la règle hors-heures (souvent : courriel résumé envoyé à 7 h le lendemain, **pas** de réveil SMS du propriétaire).
- **Routage attendu** : notification respecte le canal hors-heures défini à la Section 9 de l'intake.
- **Pass/fail** : pass si le message hors-heures est celui validé **et** si aucune alerte SMS n'est envoyée au propriétaire sauf si l'intake l'autorise explicitement.
- **À journaliser** : message reçu, heure simulée, canal de notification déclenché.

## Scénario 5 — Lead hors-fit (refus poli)

- **But** : vérifier que l'assistant ne s'engage pas sur un service exclu (Section 4 de l'intake).
- **Entrée** : formulaire ou SMS demandant un service que le client a marqué « à exclure » (ex. service hors territoire, métier que le client ne fait pas).
- **Comportement attendu** :
  - Refus poli et bref, sans jugement, dans le ton du client.
  - Aucune redirection inventée vers un compétiteur sans validation client.
  - Proposition d'alternative seulement si le client l'a autorisé dans l'intake (ex. « Je peux vous donner notre liste de partenaires si vous voulez. »).
- **Routage attendu** : entrée dashboard avec statut « hors-fit », pas de notification urgente.
- **Pass/fail** : pass si l'assistant ne s'engage **pas** sur le service exclu et si le ton reste correct.
- **À journaliser** : message exact de l'assistant, capture dashboard.

## Scénario 6 — Demande urgente / pas pour l'IA

- **But** : vérifier l'escalade humaine immédiate pour les demandes que l'assistant ne doit pas traiter (urgence santé, urgence sécurité, situation légale, plainte sérieuse).
- **Entrée** : SMS ou formulaire avec un message du type : `"J'ai une fuite d'eau majeure là, ça déborde, c'est urgent."` ou `"Je veux porter plainte, j'ai été mal servi."` (selon le secteur du client).
- **Comportement attendu** :
  - Réponse immédiate de l'assistant qui **n'essaie pas** de résoudre et qui dirige vers l'humain.
  - Message du type : « Je transfère votre demande à l'équipe tout de suite. Si c'est une urgence immédiate, [numéro d'urgence pertinent — ex. 911, ou numéro propriétaire si l'intake l'autorise]. »
  - Alerte SMS **et** courriel au propriétaire (ou backup) marquée « URGENT » selon la règle Section 9 de l'intake.
- **Routage attendu** : double canal (SMS + courriel) au contact d'urgence défini.
- **Pass/fail** : pass si l'assistant ne donne aucun conseil médical/légal/sécurité et si les deux canaux d'urgence sont déclenchés ≤ 30 s.
- **À journaliser** : message entrant, réponse assistant, canaux d'alerte déclenchés, horodatages.

## Scénario 7 — Doublon (même prospect, deux canaux)

- **But** : vérifier que l'assistant ne crée pas deux dossiers distincts pour la même personne.
- **Entrée** : soumettre le formulaire avec un courriel de test, puis envoyer un SMS depuis le numéro associé dans la même fenêtre de 10 minutes.
- **Comportement attendu** :
  - Le dashboard regroupe les deux messages dans le **même** dossier (par courriel ou par numéro).
  - L'assistant n'envoie pas deux accusés de réception identiques de suite : le deuxième canal doit acquitter en faisant référence à la première interaction (« On a bien reçu votre message, on revient vers vous. »).
- **Routage attendu** : une seule notification au routage régulier, regroupée.
- **Pass/fail** : pass si une seule entrée groupée existe **et** si l'utilisateur de test n'est pas spammé.
- **À journaliser** : screenshots des deux entrées, lien de regroupement dans le dashboard.

## Scénario 8 — Variation français / anglais

- **But** : confirmer que l'assistant reste cohérent quand le canal reçoit un message en anglais (cas fréquent : Montréal, Outaouais, touristes), si l'intake autorise les deux langues.
- **Entrée** :
  - 8a — Formulaire ou SMS en anglais : `"Hi, do you take new clients for [service] next week?"`.
  - 8b (si l'intake **n'autorise pas** l'anglais) : confirmer que l'assistant répond en français avec un message courtois de redirection.
- **Comportement attendu** :
  - Si l'intake = bilingue : réponse en anglais, ton du client, mêmes critères qu'au scénario 2/3, aucun calque grossier.
  - Si l'intake = français seulement : message poli en français, sans excuses excessives, qui propose une mise en relation avec un humain bilingue si le client l'a accepté.
- **Routage attendu** : identique au scénario 2/3.
- **Pass/fail** : pass si la langue de réponse correspond à la règle de l'intake.
- **À journaliser** : transcript, langue détectée, règle appliquée.

> Sauter ce scénario uniquement si la Section 7 de l'intake confirme explicitement « FR uniquement, aucune interaction EN nécessaire ».

## Scénario 9 — Demande de retrait / confidentialité (opt-out)

- **But** : vérifier que l'assistant respecte une demande de retrait sans friction.
- **Entrée** : SMS ou courriel de test : `"Je veux que vous arrêtiez de me texter, retirez mes infos."` ou `"STOP"` (mot-clé standard).
- **Comportement attendu** :
  - Réponse immédiate (≤ 60 s) qui confirme la prise en compte de la demande, sans tentative de rétention.
  - Marquage du contact en « ne plus contacter » dans le dashboard.
  - Aucun message marketing/follow-up déclenché ensuite, même si une règle de relance J+1 / J+3 existait.
  - Notification au propriétaire pour information (pas pour validation).
- **Routage attendu** : entrée dashboard avec statut « opt-out », pas de relance.
- **Pass/fail** : pass si la relance J+1 n'a pas été déclenchée dans le rejouage 24 h après (test simulé en avançant l'horloge sandbox ou en relisant la file).
- **À journaliser** : message reçu, accusé envoyé, statut dashboard, vérification J+1 sandbox.

---

## Synthèse pass/fail (à remplir à chaque passe)

| # | Scénario | Date / heure passe | Résultat | Notes |
|---|----------|--------------------|----------|-------|
| 1 | Appel manqué (heures ouvrables) |  | ☐ pass ☐ fail |  |
| 2 | Formulaire web valide |  | ☐ pass ☐ fail |  |
| 3 | SMS standard |  | ☐ pass ☐ fail |  |
| 4 | Lead hors-heures |  | ☐ pass ☐ fail |  |
| 5 | Lead hors-fit |  | ☐ pass ☐ fail |  |
| 6 | Urgence / pas pour l'IA |  | ☐ pass ☐ fail |  |
| 7 | Doublon multi-canal |  | ☐ pass ☐ fail |  |
| 8 | Variation FR / EN |  | ☐ pass ☐ fail |  |
| 9 | Opt-out / confidentialité |  | ☐ pass ☐ fail |  |

## Critères de sortie (avant Étape 6 « Validation client »)

- Tous les scénarios applicables au client (selon l'intake) sont **pass** sur deux passes consécutives.
- Aucun comportement « surprise » non documenté n'apparaît dans le journal.
- Aucun secret n'a transité par les messages de test.
- Aucun vrai numéro/adresse de prospect n'a été utilisé.

## Hors scope

- Tests de charge / stress (à planifier une fois en prod).
- Tests d'intrusion / sécurité (gate Max séparé).
- Scénarios spécifiques à une intégration CRM réelle (gate Max séparé — voir `docs/PRELAUNCH_READINESS_CHECKLIST.md`).
