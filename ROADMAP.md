# ROADMAP.md — Idées et avancement

> Un seul endroit pour les idées en vrac. **On ne confie à l'agent qu'une ligne à la fois**
> (voir `AGENTS.md` §6). Une ligne terminée passe en ✅ et n'est plus relue.

| # | Idée / étape | Statut | Fichiers principaux | Remarque |
|---|---|---|---|---|
| 1 | Sélecteur de niveau + vue sans `groups` (repli par `cat`) | ✅ | `core/router.js`, `core/registry.js`, `features/vocab/` | Prérequis pour tout le reste |
| 2 | HSK 3.0 niveau 1 complet (298 mots (liste 3.0) : 144 anciens mots conservés, 6 à relocaliser, 154 à ajouter (ids w00151 à w00304)) | Fait, en relecture | `data/words/l1/`, `data/manifest.js` | Ids `w00151+`, lots de ~50, `reviewed:false` sur l1-p02 à p04 ; vérifier le `level` des anciens mots |
| 3 | Flashcards | À faire | nouveau `features/flashcards/` (recette `AGENTS.md` §5) | Nécessite une section « révision » dans `core/store.js` |
| 4 | Quiz | À faire | nouveau `features/quiz/` | Nécessite le champ `pos` renseigné |
| 5 | Caractères découpés par niveau (`data/chars/lN.js`) | À faire | `data/characters.js`, `features/chars/` | À demander explicitement (cf. `docs/CONTRACT.md`) |
| 6 | Histoires interactives (à choix) | Contrat rédigé | `docs/CONTRACT.md` §3, `features/stories/`, `scripts/validate-data.mjs` | Code à écrire d'après le contrat |
| 7 | Niveaux 2 à 6, un lot à la fois, avec relecture | À faire | `data/words/lN/` | Après les étapes 1 à 4 |
| 8 | Niveaux 7 à 9 | À voir | `data/words/lN/` | En dernier |
| 9 | Renseigner `pos` (148 mots sans pos) | À faire | `data/words/` | Requis avant le quiz |
