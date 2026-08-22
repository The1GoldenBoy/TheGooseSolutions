# Intake client — Réceptionniste IA Goose

_Version : 0.1 — 2026-06-19 (Claude Code, nuit Goose 100)_
_À envoyer au client après l'entente signée (Étape 3 de la SOP de livraison)._
_Tous les champs marqués « Requis » doivent être complétés avant que Goose commence la rédaction des messages._

## Comment utiliser ce document

- Envoyer la checklist par courriel au client (PDF ou doc partagé).
- Bloquer une rencontre de 30–45 min pour combler les trous.
- Toute décision orale prise pendant la rencontre est confirmée par écrit après.
- Aucune donnée sensible (mot de passe, accès admin) n'est laissée dans ce fichier — utiliser le gestionnaire de secrets Goose.

---

## Section 1 — Informations entreprise (Requis)

- [ ] Nom légal de l'entreprise : __________
- [ ] Nom commercial (si différent) : __________
- [ ] NEQ (optionnel) : __________
- [ ] Adresse principale : __________
- [ ] Adresse de service si différente (ex. services à domicile sur grand territoire) : __________
- [ ] Année de fondation : __________
- [ ] Site web actuel : __________
- [ ] Fuseau horaire d'opération : (par défaut : America/Toronto)

## Section 2 — Personnes-ressources (Requis)

- [ ] Décideur signataire — Nom, courriel, téléphone : __________
- [ ] Personne-ressource principale (jour le jour) — Nom, courriel, téléphone : __________
- [ ] Backup en cas d'urgence — Nom, courriel, téléphone : __________
- [ ] Qui reçoit les demandes qualifiées par défaut ? : __________
- [ ] Qui est notifié pour les demandes urgentes ? : __________

## Section 3 — Heures d'ouverture et disponibilité (Requis)

- [ ] Heures d'ouverture officielles (par jour, fuseau confirmé) : __________
- [ ] Fériés observés : __________
- [ ] Politique « hors-heures » : que doit dire l'assistant si quelqu'un appelle / écrit hors heures ?
- [ ] Délai de rappel souhaité pendant les heures (ex. ≤ 2 h ouvrables) : __________
- [ ] Délai de rappel souhaité hors heures : __________

> Note : on n'annonce **aucune garantie de délai** à un client final sans validation explicite ici.

## Section 4 — Services offerts (Requis)

- [ ] Liste des services principaux à qualifier (3–10 services courts) : __________
- [ ] Services à **exclure** explicitement (l'assistant doit rediriger vers humain ou refuser poliment) : __________
- [ ] Territoire desservi (codes postaux, villes, rayon en km) : __________
- [ ] Types de clients servis (résidentiel / commercial / les deux) : __________
- [ ] Tarification publique ou non ?
  - [ ] Aucun prix donné par l'assistant — par défaut, recommandé.
  - [ ] Fourchette générique seulement, après validation écrite ici : __________
- [ ] Conditions spéciales à mentionner (ex. minimum d'achat, frais de déplacement) : __________

## Section 5 — Canaux entrants à couvrir (Requis)

Cocher tous les canaux à activer au lancement. Pour chaque canal coché, fournir l'information demandée.

- [ ] **Appels manqués (téléphone)**
  - Numéro principal : __________
  - Fournisseur de téléphonie : __________
  - Permission de configurer le renvoi d'appel manqué : ☐ oui ☐ non / à valider
  - Accès aux paramètres du numéro : qui détient l'accès ? : __________
- [ ] **Formulaire web sur votre site**
  - URL du formulaire : __________
  - Plateforme du site (WordPress, Wix, Webflow, custom) : __________
  - Permission de modifier le formulaire ou de remplacer l'endpoint : ☐ oui ☐ non / à valider
- [ ] **Textos / SMS**
  - Numéro qui reçoit les textos : __________
  - Fournisseur SMS (Twilio, OpenPhone, autre) : __________
  - Permission d'envoyer des textos automatiques au nom de l'entreprise : ☐ oui ☐ non
- [ ] **Messages Facebook / Instagram**
  - Pages concernées : __________
  - Permission d'accès Meta Business : ☐ oui ☐ non / à valider
- [ ] **Web chat sur site**
  - Plateforme actuelle (si existe) : __________
  - Si nouvelle : autoriser Goose à ajouter le widget : ☐ oui ☐ non
- [ ] **Courriels génériques (info@, contact@)**
  - Adresses concernées : __________
  - Méthode d'accès souhaitée : forward ou alias dédié : __________

> Pour chaque canal non coché : l'assistant ne le couvrira pas. Aucun canal n'est ajouté plus tard sans avenant écrit.

## Section 6 — Calendrier et prise de rendez-vous

- [ ] Outil calendrier actuel (Google Calendar, Outlook, Calendly, autre) : __________
- [ ] Doit-on proposer des rendez-vous, ou seulement organiser la prise de contact ?
  - [ ] Proposer un créneau précis
  - [ ] Demander une plage de disponibilité au client final
  - [ ] Aucun rendez-vous — l'humain rappelle
- [ ] Durée par défaut d'un rendez-vous : __________
- [ ] Qui doit voir le calendrier ? : __________
- [ ] Permission de créer un événement à la place du propriétaire : ☐ oui ☐ non

## Section 7 — Ton et voix (Requis)

- [ ] Niveau de langue : ☐ familier / joual ☐ courant ☐ soutenu
- [ ] Tutoyer ou vouvoyer par défaut ? : __________
- [ ] Mots à utiliser systématiquement (jargon métier accepté) : __________
- [ ] Mots à éviter absolument : __________
- [ ] Trois exemples de phrases que vous diriez vous-même à un client : __________
- [ ] Signature / formule de fin préférée (« Merci, on vous revient » vs « Au plaisir », etc.) : __________

## Section 8 — FAQ initiale (Requis avant rédaction des scripts)

Compléter au moins 10 questions/réponses fréquentes. L'assistant utilisera ces réponses comme source unique.

| # | Question fréquente | Réponse à donner |
|---|--------------------|------------------|
| 1 |                    |                  |
| 2 |                    |                  |
| 3 |                    |                  |
| 4 |                    |                  |
| 5 |                    |                  |
| 6 |                    |                  |
| 7 |                    |                  |
| 8 |                    |                  |
| 9 |                    |                  |
| 10 |                   |                  |

## Section 9 — Routage interne (Requis)

- [ ] Qui reçoit les demandes qualifiées « régulières » ? Canal (courriel / SMS / dashboard) : __________
- [ ] Qui est alerté pour les urgences ? Quel canal ? Quel délai ? : __________
- [ ] Qui est alerté hors heures ? : __________
- [ ] Souhaitez-vous une notification de résumé en fin de journée ? ☐ oui ☐ non
- [ ] Si oui, à quelle heure ? : __________

## Section 10 — Données et confidentialité (Requis)

- [ ] Confirmation que les coordonnées de vos clients finaux peuvent être utilisées par l'assistant pour répondre, qualifier et organiser : ☐ oui
- [ ] Aucune donnée sensible particulière (santé, financière personnelle) à éviter ? : __________
- [ ] Conservation des données : Goose conserve uniquement le strict nécessaire pour faire fonctionner le service. Acceptation : ☐ oui ☐ à discuter
- [ ] Le client a-t-il déjà une politique de confidentialité publiée ?
  - [ ] Oui — URL : __________
  - [ ] Non — accepte-t-il que Goose mentionne la politique générique Goose le temps d'en publier une ? : ☐ oui ☐ non

> Aucune mention de « conformité Loi 25 », « ordre professionnel », « certification » dans les messages de l'assistant sans validation écrite du client **et** approbation Max.

## Section 11 — CRM / intégrations (gate Max)

- [ ] Le client utilise un CRM ? Lequel ? : __________
- [ ] Souhaite-t-il que Goose écrive dans son CRM ? ☐ oui ☐ non
- [ ] Si oui : nom, type d'objet, champs ciblés : __________
- [ ] Webhook personnalisé souhaité ? URL : __________

> **Gate Max requis** avant d'activer une intégration CRM ou un webhook pointant vers un système réel client. Test sandbox obligatoire.

## Section 12 — Tableau de bord et accès

- [ ] Combien de personnes accèdent au tableau de bord interne client ? : __________
- [ ] Liste (nom + courriel) : __________
- [ ] Souhaite-t-on un export hebdomadaire / mensuel ? : __________

## Section 13 — Acceptation client

- [ ] Le client confirme par écrit que toutes les informations ci-dessus sont exactes : __________
- [ ] Signature / courriel / date : __________

---

## Côté Goose — vérifications internes avant de passer à l'étape suivante

- [ ] Toutes les sections « Requis » sont complétées sans champ vide critique.
- [ ] Aucun secret (mot de passe, clé API client) ne se trouve dans ce document. Tout secret est dans le gestionnaire de secrets Goose.
- [ ] Toute intégration CRM/webhook a été escaladée à Max et un gate écrit a été donné.
- [ ] Le ton et les mots interdits sont reportés dans le document de rédaction des messages.
- [ ] Le routage est testable en sandbox avec les scénarios standards définis dans `docs/delivery/SANDBOX_STANDARD_SCENARIOS.md` (appel manqué, formulaire valide, SMS standard, hors-heures, hors-fit, urgence/pas pour l'IA, doublon multi-canal, variation FR/EN si bilingue, opt-out).

## Critères d'acceptation de cette checklist

- Un livreur Goose peut, en lisant uniquement cette checklist remplie, rédiger les messages et configurer la sandbox sans poser de question additionnelle au client.
- Aucun champ ambigu critique n'est laissé à l'interprétation.
