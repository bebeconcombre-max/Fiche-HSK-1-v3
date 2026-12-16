# Fiche de Révision Intelligente — HSK (chinois)

Application statique d'apprentissage du chinois : cartes de vocabulaire,
progression persistée, histoire de synthèse cliquable, inspection calligraphique
des caractères (ordre des traits via [hanzi-writer](https://hanziwriter.org/)).

**État actuel** : le niveau 1 suit la liste **HSK 3.0** (298 mots, lots l1-p02 à
l1-p04 en relecture) ; les niveaux 2, 5 et « Bonus » (niveau 10) sont créés avec
respectivement 3, 1 et 2 mots. L'objectif est d'étendre l'application aux niveaux
1 à 9 de la liste **HSK 3.0** et d'y ajouter de nouvelles fonctionnalités
(flashcards, quiz, histoires interactives…), une à la fois.

> **Vous êtes un agent de code ?** Lisez d'abord `AGENTS.md` (table « tâche →
> fichiers à lire ») puis, si vous touchez aux données, `docs/CONTRACT.md`.

## Structure

```
index.html                        Coquille : header, toolbar, <template> des cartes, ordre des scripts
styles/
  tokens.css                      Variables :root (couleurs, tons, espacements)
  base.css                        Structure, toolbar, progression, boutons, responsive, print
core/
  registry.js                     Espace de noms HSK, registre des modules, helpers, i18n t()
  store.js                        Persistance (hsk_progress_v2, migration hsk1_learned_v1)
  router.js                       Routes #/vocab, #/review, #/stories, #/reference (menu généré)
  ui-modal.js / ui-popover.js     Composants d'interface réutilisables
  app.js                          Bootstrap : i18n, barre de progression, export/import
i18n/fr.js                        Toutes les chaînes d'interface (français)
lib/
  tones.js / pinyin.js / tokenizer.js   Logique pure (tons, pinyin, tokenisation)
  *.test.js + tests.html          Tests exécutables dans le navigateur (double-clic, sans Node)
features/
  vocab/                          Cartes, recherche, flou, progression
  stories/                        Histoire cliquable, popover, quiz
  reference/                      Schémas SVG (tons, espace, syntaxe)
  chars/                          Modale caractère : calligraphie, étymologie, mnémos
data/                             Données pures — source de vérité, éditées directement, un lot à la fois
  words/ groups/ stories/ manifest.js
  characters.js storyLexiconOverrides.js
legacy/                           Copie figée de l'ancienne version monolithique (ne pas lire ni modifier)
scripts/                          Validation des données (Node), migration historique, tests optionnels sous Node
docs/                             CONTRAT (formats, ordre de chargement) + suivi de migration
AGENTS.md                         Guide pour les agents de code : carte des fichiers, routage des tâches, recettes
```

## Architecture

- **Source unique de vérité** : les données vivent dans `data/` (scripts classiques
  exposant `window.DATA`). Elles **s'éditent directement**, un lot à la fois, puis
  se vérifient avec `node scripts/validate-data.mjs` (voir `docs/CONTRACT.md` §3).
  Compteurs, lexique de l'histoire et plages « N° X–Y » des schémas en sont
  dérivés automatiquement — rien n'est codé en dur.
- **Modules** : chaque fichier JS est une IIFE qui s'enregistre dans le namespace
  global `HSK` (registre + contexte `HSK.createCtx`). Aucun import/export, aucun
  build, aucune dépendance : l'ordre des `<script>` dans `index.html` est un
  contrat (voir `docs/CONTRACT.md`).
- **Persistance** : `localStorage` clé `hsk_progress_v2` (lecture/écriture
  protégées). L'ancienne clé `hsk1_learned_v1` est lue une fois pour la migration
  puis conservée telle quelle.
- **Export / import** de la progression en JSON, sans serveur (Blob + FileReader).

## Utilisation

Ouvrir `index.html` dans un navigateur (double-clic suffit, `file://` fonctionne),
ou servir le dossier :

```bash
npx serve .
```

Aucune dépendance à installer. `hanzi-writer` est chargé à la demande depuis un
CDN, avec fallback typographique (KaiTi) hors ligne.

## Tests

Ouvrir `tests.html` dans un navigateur : les tests de `lib/` (tons, pinyin,
tokenisation) s'exécutent et affichent le rapport — **aucun Node requis**.
Sous Node (optionnel, pour la CI) : `node scripts/run-tests.mjs`.

## Étendre

- **Nouveau lot de mots / nouveau niveau** : ajouter `data/words/lN/pNN.js`
  (50 à 150 mots, schéma dans `docs/CONTRACT.md`) et le déclarer dans
  `data/manifest.js` (`reviewed:false`) : aucune balise `<script>` à ajouter.
  Vérifier avec `node scripts/validate-data.mjs`. Procédure complète :
  `AGENTS.md` §4.
- **Nouvelle fonctionnalité** : un dossier `features/<nom>/` + 4 points de contact
  (CSS, `index.html`, `i18n/fr.js`) — recette dans `AGENTS.md` §5.
- **Nouveau format de données** (ex. histoires à choix, voir `docs/CONTRACT.md`) :
  le contrat est mis à jour **avant** le code.
- Compléter l'étymologie des nouveaux caractères dans `data/characters.js`.
- Les mots composés de l'histoire non dérivables vont dans
  `data/storyLexiconOverrides.js`.
