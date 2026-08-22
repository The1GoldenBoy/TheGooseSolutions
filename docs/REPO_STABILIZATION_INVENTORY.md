# Repo Stabilization Inventory — TGS-004

Date: 2026-06-15
Owner: Claude (review pass for Enzo)
Branch: `goose-ai-receptionist-realign`
Wedge actif: Réceptionniste IA / appels manqués pour PME du Québec.

## Objet

Classifier les fichiers modifiés/non suivis du working tree avant d'empiler du travail produit, sans aucune suppression permanente. Tout fichier marqué « archive / local-only / ignored » reste sur disque ou dans `ManagedBackups/Enzo` — jamais `rm`. Décisions de commit/ignore restent sous l'autorité d'Enzo/Max.

## Snapshot

Sortie de `git status --short` au moment du tri (4 modifiés, 14 non suivis dont `.claude/` complet) :

```
 M AGENT_WORKLOG.md
 M docs/business-plan.md
 M docs/roadmap.md
 M tsconfig.json
?? .claude/
?? AGENTS.md
?? CLAUDE.md
?? EMPIRE_OS_POINTER.md
?? ENZO_COORDINATION_README.md
?? GOOSE_ONLY_AGENT_GUARD_PROMPT.md
?? docs/AGENT_COORDINATION.md
?? docs/AI_WORKFLOW_OPERATING_SYSTEM.md
?? docs/CLAUDE_CODE_OPTIMIZATION_PLAYBOOK.md
?? docs/GOOSE_TASK_BACKLOG.md
?? docs/LINEAR_ISSUE_TEMPLATE.md
?? docs/OPERATIONS_IMPROVEMENT_BRIEF.md
?? docs/PLAN_CONSOLIDE_2026-06-10.md
?? docs/QUEBEC_COMPLIANCE_AUDIT_PLAN.md
```

## Classification

### A. Keep / commit now (sûr, aligné avec le wedge actif)

Fichiers de gouvernance multi-agents et workflow OS déjà référencés par `CLAUDE.md` / `AGENTS.md`. Aucun risque produit, aucun secret. Doivent être versionnés pour que Codex/Claude/Enzo travaillent contre la même source.

| Fichier | Type | Rationale |
| --- | --- | --- |
| `AGENTS.md` | nouveau | Règles multi-agents. Référencé par `CLAUDE.md`. Doit être tracké. |
| `CLAUDE.md` | nouveau | Instructions projet (wedge Réceptionniste IA actif). Référencé par chaque session Claude. |
| `ENZO_COORDINATION_README.md` | nouveau | Lecture pour les agents qui rejoignent le repo. |
| `GOOSE_ONLY_AGENT_GUARD_PROMPT.md` | nouveau | Garde-fou « Goose only » utilisé en pré-prompt. |
| `docs/AGENT_COORDINATION.md` | nouveau | Procédure de claim/branche/PR. Référencé par `AGENTS.md`. |
| `docs/AI_WORKFLOW_OPERATING_SYSTEM.md` | nouveau | Plan 10%→100% officiel, lanes des agents. Référencé par `CLAUDE.md`. |
| `docs/CLAUDE_CODE_OPTIMIZATION_PLAYBOOK.md` | nouveau | Playbook Claude vérifié. Référencé par `CLAUDE.md`. |
| `docs/GOOSE_TASK_BACKLOG.md` | nouveau | Backlog Sprint 01. Source de vérité tant qu'aucune team Linear Goose n'existe. |
| `docs/LINEAR_ISSUE_TEMPLATE.md` | nouveau | Template canonique pour issues Linear. |
| `.claude/agents/*.md` (6 fichiers) | nouveau | Sous-agents Goose (visual-qa, code-quality, sales-copy, launch-risk, architect, integration-steward). |
| `.claude/commands/*.md` (4 fichiers) | nouveau | Commandes réutilisables (night-sprint, prelaunch-audit, repo-stabilize, sales-pack). |
| `.claude/settings.json` | nouveau | Enveloppe de permissions Claude pour ce repo (lecture/edit/build OK, push/deploy interdits). À auditer une dernière fois pour confirmer qu'il n'y a aucun secret. |
| `.claude/launch.json` | nouveau | Petit fichier de config local Claude (181 octets). À ouvrir pour confirmer absence de secret avant commit. |
| `AGENT_WORKLOG.md` (modifs traquées) | modifié | Ledger de coordination — les entrées 2026-06-10 → 2026-06-14 doivent être versionnées avec le reste du workflow OS, pas conservées en local. |

**Groupes de commit suggérés** (à exécuter par Enzo après audit final de `.claude/settings.json` et `.claude/launch.json`) :

1. `chore(agents): add multi-agent governance rules`
   - `AGENTS.md`, `CLAUDE.md`, `ENZO_COORDINATION_README.md`, `GOOSE_ONLY_AGENT_GUARD_PROMPT.md`, `docs/AGENT_COORDINATION.md`, `docs/LINEAR_ISSUE_TEMPLATE.md`
2. `chore(claude): add Goose subagents, commands and project settings`
   - `.claude/agents/*`, `.claude/commands/*`, `.claude/settings.json`, `.claude/launch.json`
3. `docs(workflow): add Goose AI workflow OS, backlog and Claude playbook`
   - `docs/AI_WORKFLOW_OPERATING_SYSTEM.md`, `docs/CLAUDE_CODE_OPTIMIZATION_PLAYBOOK.md`, `docs/GOOSE_TASK_BACKLOG.md`
4. `chore(worklog): coordination log updates`
   - `AGENT_WORKLOG.md`

### B. Keep but commit later (alignement / décision Enzo requise avant tracking)

Contenu utile mais qui contredit ou peut désaligner le wedge actif s'il est committé tel quel. Garder sur disque, ne pas committer tant que la décision n'est pas prise.

| Fichier | État | Décision à prendre |
| --- | --- | --- |
| `docs/business-plan.md` (modifié) | Ajoute une section « Wedge prioritaire : Québec Compliance Readiness Audit » et un offre ladder CAD. **Contredit** le wedge actif Réceptionniste IA. | Soit retirer cette section avant commit, soit la déplacer dans une annexe historique (`docs/archive/`) en clarifiant que le wedge actif est désormais Réceptionniste IA. À trancher avec Enzo/Max. |
| `docs/roadmap.md` (modifié) | Ajoute le focus 30 jours Québec Compliance + pointe vers `docs/QUEBEC_COMPLIANCE_AUDIT_PLAN.md`. Même problème de désalignement. | Réécrire la section 30j autour de Réceptionniste IA avant commit, OU déplacer en annexe historique. |
| `docs/QUEBEC_COMPLIANCE_AUDIT_PLAN.md` (nouveau, 254 lignes) | Plan détaillé d'un wedge **historique** (cf. `AGENTS.md` : « Older Québec Compliance / Trust Scan docs remain historical reference only »). | Garder, mais committer sous `docs/archive/QUEBEC_COMPLIANCE_AUDIT_PLAN.md` avec note de tête « Historique — wedge inactif depuis 2026-06-13 ». Ne pas supprimer. |
| `docs/PLAN_CONSOLIDE_2026-06-10.md` (nouveau, 298 lignes) | Plan stratégique validé par Max le 2026-06-10. Couvre l'ancien wedge (Trust Scan) **et** la pivot Réceptionniste IA. | Garder. Committer après que `business-plan.md` / `roadmap.md` aient été réalignés, pour cohérence narrative. |
| `docs/OPERATIONS_IMPROVEMENT_BRIEF.md` (nouveau, 212 lignes) | Brief opérationnel Enzo. À vérifier : si centré sur l'audit Québec, l'archiver ; sinon, commit normal. | Lecture par Enzo avant choix du groupe de commit. |

### C. Archive / local-only / ignored

Tout reste sur disque ou dans `ManagedBackups/Enzo` — aucune suppression permanente. Ces fichiers ne devraient pas être tracker dans `main`.

| Fichier | Action |
| --- | --- |
| `EMPIRE_OS_POINTER.md` (14 lignes) | Pointe vers un autre système (Command Center hors repo). Personnel à Max. **Ajouter à `.gitignore`** sous la section « Local imports / scratch prompts ». Le fichier lui-même reste sur disque. |
| `tsconfig.json` (modifié) | Diff = uniquement la suppression de la newline finale, déjà signalée par Enzo le 2026-05-23 comme non intentionnelle. **À restaurer** (`git checkout -- tsconfig.json`) — c'est une réversion, pas une suppression de travail. Vérifié avant action. |

### D. Needs review (claire ambiguïté, demander à Enzo/Max)

| Fichier | Question ouverte |
| --- | --- |
| `.claude/settings.json` | Confirmer qu'aucune valeur secrète (token, webhook réel) n'est embarquée avant commit. Si oui, déplacer le secret vers env et ne committer que la structure. |
| `.claude/launch.json` | Idem — 181 octets, à inspecter avant tracking. |
| `docs/OPERATIONS_IMPROVEMENT_BRIEF.md` | Vérifier s'il référence le wedge historique (Québec Compliance) ou le wedge actif (Réceptionniste IA). Choix de groupe de commit dépend de la réponse. |
| `AGENT_WORKLOG.md` ajouts | Inclut des entrées Claude (2026-06-13 / 14) qui mentionnent « working tree non commité » — ces entrées sont valides et doivent être versionnées telles quelles ; juste confirmer qu'aucune trace de prix/secret/PII n'est restée dans le texte. |

## Règle anti-suppression

Aucun fichier n'est supprimé par cette passe. Pour tout fichier classé « archive / local-only / ignored » :

- Soit on l'ajoute à `.gitignore` (le fichier reste sur disque).
- Soit on le déplace vers `docs/archive/` (préservation via Git).
- Soit on copie vers `C:\Users\MAX\ManagedBackups\Enzo\` avant toute action douteuse.

Le seul cas où `git checkout` est suggéré est `tsconfig.json`, où la « modification » est une dégradation involontaire (newline manquante), pas du travail à préserver.

## Vérification

Commandes exécutées :

- `npm run lint` — résultat consigné dans `AGENT_WORKLOG.md` 2026-06-15.
- `npm run build` — résultat consigné dans `AGENT_WORKLOG.md` 2026-06-15.

Si lint/build échouent, le détail exact (erreurs, fichiers, codes de sortie) est dans le worklog ; cette inventaire ne masque aucun échec.

## Prochaine étape recommandée

1. Enzo audite `.claude/settings.json` et `.claude/launch.json` pour vérifier l'absence de secret.
2. Max/Enzo tranche `business-plan.md` / `roadmap.md` / `QUEBEC_COMPLIANCE_AUDIT_PLAN.md` (réaligner ou archiver).
3. Commits par groupes A → puis B après décision.
4. Mettre TGS-004 en Done seulement quand groupe A est commité **et** que le statut du groupe B est documenté.
