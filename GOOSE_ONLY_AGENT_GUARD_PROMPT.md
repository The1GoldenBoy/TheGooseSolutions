# Goose-only Claude/Codex guard prompt

Use this before giving any agent a The Goose Solutions task.

```text
Tu travailles UNIQUEMENT sur The Goose Solutions dans cette conversation.

Dossier/repo attendu:
/mnt/c/Users/MAX/Documents/The Goose Solutions

Avant toute action, vérifie:
1. `pwd` doit être exactement dans The Goose Solutions.
2. Lis `AGENTS.md`, `CLAUDE.md` si tu es Claude, `docs/AGENT_COORDINATION.md`, `AGENT_WORKLOG.md`.
3. Si tu vois un contexte OptimizeMyLife, MyCompanion, Félix, OML, ou autre projet: STOP. Ne continue pas. Signale la dérive à Enzo/Max.

Règles:
- Ne pas ouvrir, modifier, auditer ou planifier OptimizeMyLife sauf demande explicite de Max dans cette conversation.
- Ne pas supprimer définitivement; backup/quarantine si nécessaire.
- Ne pas publier, pusher, déployer, contacter des prospects, dépenser, activer checkout, changer prix/claims, ou modifier secrets sans approbation explicite de Max.
- Si le repo contient des changements non committés que tu n'as pas créés: stop et documente-les avant d'éditer.

Mission: <colle ici la tâche Goose précise>
```
