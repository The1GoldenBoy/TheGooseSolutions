## Plan de réponse incident — Réceptionniste IA Goose

_Version : 0.1 — 2026-06-19 (Claude Code, nuit Goose 100, tranche 2)._
_Wedge : Réceptionniste IA / appels manqués pour PME québécoises._
_Statut : brouillon local, à activer dès que le 1er client passe en go-live (Étape 7 de la SOP)._

## But

Donner à Goose une procédure claire quand l'assistant **se comporte mal** vis-à-vis d'un vrai client final : qui agit, dans quel ordre, comment couper, comment communiquer, comment éviter que ça se reproduise. Le but est de garder la confiance du client signé, pas de masquer le problème.

## Principe directeur

Quand on hésite : **couper l'automatisation et passer en revue humaine**. C'est toujours moins coûteux que de laisser l'assistant continuer à mal répondre.

## Rôles

Tant que Max n'a pas attribué par écrit ces rôles pour un client donné, **Max porte tous les rôles par défaut**. Les rôles suivants sont *proposés* et doivent être confirmés par écrit avant d'entrer en vigueur :

- **First responder (FR)** : Max par défaut. Enzo/Hermes (ou un opérateur de garde) peut agir en FR **uniquement après autorisation écrite de Max pour le client concerné**.
- **Owner client (OC)** : Max (tant qu'il n'y a pas de Customer Success dédié).
- **Tech lead (TL)** : *Proposé* Codex, en attente confirmation Max.
- **Reviewer post-mortem (RPM)** : *Proposé* Claude Code (lecture / rédaction), Max valide.

## Sévérité

| Niveau | Définition | Exemples | Temps de prise en charge cible |
|--------|------------|----------|-------------------------------|
| S1 | Impact direct sur la sécurité, la vie privée ou la réputation immédiate du client. | Fuite de données, mauvais conseil dans une situation d'urgence, message envoyé à un mauvais destinataire avec PII. | Action ≤ 15 min, communication client ≤ 1 h. |
| S2 | Mauvaise réponse à un client final, sans risque sécurité/vie privée immédiat, mais qui peut faire perdre le lead ou irriter. | Mauvais ton, prix ou engagement de délai mentionné par erreur, réponse confuse, double envoi de messages. | Action ≤ 1 h, communication client ≤ 4 h ouvrables. |
| S3 | Comportement non bloquant à corriger à froid. | Petite faute de ton, formulation à reformuler, lead mal classé sans impact externe. | Inclure dans la revue hebdo régulière. |
| S0 (interne) | Panne d'infra Goose qui empêche l'assistant de répondre du tout. | Webhook injoignable, dashboard offline, fournisseur SMS down. | Action ≤ 30 min, communication client ≤ 2 h si la coupure dépasse 30 min. |

Toute incertitude entre deux niveaux : **monter d'un cran**, jamais descendre.

## Escalade si pas d'accusé de réception

Si le FR n'accuse pas réception dans le délai de prise en charge cible, l'alerte remonte automatiquement par SMS + courriel au contact de secours, et finalement à Max.

| Sévérité | Délai d'ack FR | Si pas d'ack → escalade 1 | Si toujours pas d'ack → escalade 2 |
|----------|----------------|---------------------------|-------------------------------------|
| S1 / S0 | 15 min | SMS + courriel au contact de secours désigné. | À 30 min : SMS direct à Max, peu importe l'heure. |
| S2 | 1 h ouvrable | SMS au contact de secours. | À 2 h ouvrables : courriel à Max. |
| S3 | Revue hebdo. | n/a | n/a |

Tant que Max n'a pas désigné un contact de secours par écrit, Max **est** le contact de secours.

## Détection

- Alertes dashboard interne (taux d'erreur, file de messages bloqués).
- Signalements directs du client (texto / courriel / appel à Max).
- Découverte interne pendant les revues quotidiennes (semaine 1) ou hebdo (semaines 2–4) — voir Étape 8 de la SOP.
- Revue manuelle ad hoc (ex. Max relit 10 derniers échanges au hasard).

## Procédure générale (toutes sévérités)

1. **Constater et journaliser** : noter l'heure, le canal, le message ou le comportement fautif, le contact final affecté (anonymisé dans le log interne).
2. **Classer la sévérité** (voir grille).
3. **Contenir** : appliquer la procédure de containment de la sévérité.
4. **Informer le client signé** (et non le client final) selon la procédure de communication.
5. **Corriger** : modifier message, script, routage, intégration, en sandbox d'abord, jamais directement en prod sans confirmation FR + TL.
6. **Valider** : rejouer les scénarios pertinents de `docs/delivery/SANDBOX_STANDARD_SCENARIOS.md` avant de réactiver.
7. **Réactiver** : par canal, avec surveillance renforcée pendant 2 h.
8. **Post-mortem** : selon sévérité (voir section dédiée).

## Procédures de containment par scénario

### S1 — Fuite ou risque sécurité / vie privée

- Couper immédiatement le canal concerné (désactiver le webhook, désactiver le numéro SMS, mettre le formulaire en lecture seule).
- Si plusieurs canaux peuvent être affectés : couper tous les canaux automatiques pour ce client.
- Préserver les preuves (logs, transcript, payload) sans les diffuser hors de l'équipe Goose.
- Aucune réponse publique tant que Max n'a pas vu le dossier.
- Notifier Max immédiatement (SMS + courriel), même hors heures.

### S1 — Mauvais conseil dans une urgence (santé, sécurité, légal)

- Couper le canal qui a généré la réponse.
- Envoyer **manuellement** au contact final une correction brève qui le redirige vers la bonne ressource (911, professionnel concerné). Ne pas masquer l'erreur.
- Notifier le client signé en parallèle.
- Documenter la séquence complète pour le post-mortem.

### S1 — Message envoyé au mauvais destinataire

- Couper le routage en cause.
- Si possible, contacter le destinataire erroné pour s'excuser et lui demander de supprimer le message (sans rediffuser l'info).
- Préparer une note pour le client final concerné si la fuite a affecté ses données.
- Notifier Max et le client signé.

### S2 — Mauvaise réponse / mauvais ton / mauvaise info (sans risque sécurité)

- Mettre le canal en revue humaine : les nouvelles demandes sont triées par un humain avant que l'assistant réponde (mode « shadow »).
- Reprendre manuellement le client final affecté avec un message correct.
- Corriger les messages / scripts en sandbox, faire la passe `SANDBOX_STANDARD_SCENARIOS.md` correspondante, réactiver.

### S2 — Doubles envois / spam involontaire

- Couper le déclencheur (relance, accusé) en cause.
- Identifier les contacts touchés et envoyer une excuse brève **une seule fois**.
- Vérifier qu'aucun opt-out précédent n'a été ignoré (voir Scénario 9 du fichier sandbox).

### S2 — Mauvaise classification (hors-fit pris en charge, fit refusé)

- Réviser manuellement les leads des 24 dernières heures.
- Corriger la règle / la FAQ, repasser les scénarios 2, 3 et 5.

### S3 — Petite friction (ton, formulation)

- Pas d'action immédiate sauf si le client final s'est plaint.
- Documenter pour la revue hebdo.

### S0 — Panne d'infra (webhook / dashboard / fournisseur)

- Basculer en mode « capture seulement » : les demandes sont enregistrées brutes (file d'attente), aucune réponse automatique n'est envoyée.
- Notifier le client signé dès que la coupure dépasse 30 min.
- Préparer le rattrapage manuel des messages capturés.
- Ne pas relancer l'automatisation tant que la cause racine n'est pas comprise.

## Communication avec le client signé

- **Canal** : courriel (trace écrite) **et** SMS court (signal rapide). Pas seulement un appel.
- **Délais cibles** :
  - S1 : ≤ 1 h après détection.
  - S2 : ≤ 4 h ouvrables.
  - S0 : ≤ 2 h si la coupure dépasse 30 min.
  - S3 : inclure dans la revue hebdo.
- **Contenu du message** :
  - Ce qui s'est passé, en clair, sans jargon.
  - Ce qu'on a fait pour contenir.
  - Ce qu'on va faire pour corriger, avec une date du prochain point — même si la correction n'est pas finie à cette date.
  - Aucune promesse de compensation sans validation Max.
  - Aucune mention publique (réseau social, infolettre) du dossier.

## Demande du client final « supprimez mes données »

- Confirmer la demande par retour de message ≤ 60 s.
- Marquer le contact en `opt-out` dans le dashboard (Scénario 9 sandbox).
- Couper toutes les automatisations futures (relances, listes).
- Si le client signé utilise un CRM réel intégré : la suppression dans le CRM se fait **avec** le client signé, pas à sa place — l'assistant Goose enlève seulement ce qu'il a stocké côté Goose.
- Documenter la demande dans le journal interne (sans recopier la PII).

## Quoi NE JAMAIS faire pendant un incident

- Ne pas effacer les logs ou les transcripts avant le post-mortem.
- Ne pas répondre publiquement (LinkedIn / Facebook / médias) avant l'accord écrit de Max.
- Ne pas modifier `main` ou pousser un correctif en prod sans revue TL + FR.
- Ne pas inventer un délai de résolution pour calmer le client signé.
- Ne pas demander au client final de signer une décharge sans avis Max.
- Ne pas réactiver un canal coupé sans avoir rejoué les scénarios sandbox correspondants.

## Post-mortem

- **S1 et S0** : post-mortem écrit obligatoire dans les 72 h, partagé en interne (FR + TL + RPM + Max), avec :
  - chronologie détaillée,
  - cause racine (remonter jusqu'à la cause racine, pas s'arrêter au symptôme — minimum 5 « pourquoi » enchaînés),
  - ce qui a marché dans la réponse,
  - ce qu'on change pour que ça ne se reproduise pas,
  - décision : modification SOP / scénarios sandbox / scripts / intégration.
- **S2** : note de rétrospective ≤ 1 page intégrée à la revue hebdo client.
- **S3** : ligne dans le journal de bord ; pas de doc séparé.

Tous les post-mortems sont stockés en interne, sans PII client final, et alimentent les futures révisions de `docs/delivery/FIRST_CLIENT_DELIVERY_SOP.md` et `docs/delivery/SANDBOX_STANDARD_SCENARIOS.md`.

## Préparation avant le 1er go-live

À faire **avant** d'activer un client réel pour la première fois :

- [ ] Numéro SMS d'urgence Max enregistré dans le dashboard et testé.
- [ ] Procédure de coupure rapide testée (désactiver un canal en ≤ 5 min sans toucher au code).
- [ ] Sauvegarde des messages / scripts de la version validée client (en cas de rollback).
- [ ] Un opérateur Goose joignable pendant les 8 premières heures du go-live.
- [ ] Le client signé a été informé qu'en cas d'incident on coupe d'abord, on explique ensuite.

## Hors scope explicite

- Réponse à un incident multi-client (à écrire une fois qu'on aura plus d'un client en prod).
- Communication publique post-incident (média / réseau social) — à définir avec Max si jamais nécessaire.
- Procédure légale formelle (avocat) — pas requise tant que Max n'a pas validé un cadre légal pour Goose.

## Références internes

- `docs/delivery/FIRST_CLIENT_DELIVERY_SOP.md` — étapes en amont qui rendent ces incidents moins probables.
- `docs/delivery/CLIENT_INTAKE_CHECKLIST.md` — Section 9 (routage), Section 10 (confidentialité), Section 11 (CRM).
- `docs/delivery/SANDBOX_STANDARD_SCENARIOS.md` — scénarios à rejouer après chaque correction.
- `docs/PRELAUNCH_READINESS_CHECKLIST.md` — gates Max qui doivent rester respectés même en mode incident.
