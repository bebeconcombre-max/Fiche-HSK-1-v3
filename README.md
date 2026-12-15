# Fiche de Révision Intelligente — HSK 1 (150 mots)

Application statique d'apprentissage du vocabulaire HSK 1 : cartes de vocabulaire,
progression persistée, histoire de synthèse cliquable, inspection calligraphique
des caractères (ordre des traits via [hanzi-writer](https://hanziwriter.org/)).

## Structure

```
index.html                        Coquille : header, toolbar, <template> des cartes, ordre des scripts
styles/
  tokens.css                      Variables :root (couleurs, tons, espacements)
  base.css                        Structure, toolbar, progression, boutons, responsive, print
core/
  registry.js                     Espace de noms HSK, registre des modules, helpers, i18n t()
  store.js                        Persistance (hsk_progress_v2, migration hsk1_learned_v1)
  router.js                       Routes #/vocab, #/stories, #/reference
  ui-modal.js / ui-popover.js     Composants d'interface réutilisables
  app.js                          Bootstrap : i18n, barre de progression, export/import
i18n/fr.js                        Toutes les chaînes d'interface (français)
lib/
  tones.js / pinyin.js / tokenizer.js   Logique pure (tons, pinyin, tokenisation)
  *.test.js + tests.html          Tests exécutables dans le navigateur (double-clic, sans Node)
features/
  vocab/                          Cartes, recherche, filtres, flou, progression
  stories/                        Histoire cliquable, popover, quiz
  reference/                      Schémas SVG (tons, espace, syntaxe)
  chars/                          Modale caractère : calligraphie, étymologie, mnémos
data/                             Données pures (générées — ne pas éditer à la main)
  words/ groups/ stories/ manifest.js
  characters.js storyLexiconOverrides.js
legacy/                           Copie figée de l'ancienne version monolithique
scripts/                          Migration/validatedes données, tests optionnels sous Node
docs/                             CONTRAT (formats, ordre de chargement) + suivi de migration
```

## Architecture

- **Source unique de vérité** : les données vivent dans `data/` (scripts classiques
  exposant `window.DATA`). Compteurs, lexique de l'histoire et plages « N° X–Y »
  des schémas en sont dérivés automatiquement — rien n'est codé en dur.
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

## Étendre (HSK 2…)

- Ajouter des lots `data/words/lN/pNN.js` (~150 mots, schéma dans `docs/CONTRACT.md`)
  et les déclarer dans `data/manifest.js` : aucune balise `<script>` à ajouter.
  Vérifier avec `node scripts/validate-data.mjs`.
- Compléter l'étymologie des nouveaux caractères dans `data/characters.js`.
- Les mots composés de l'histoire non dérivables vont dans
  `data/storyLexiconOverrides.js`.
