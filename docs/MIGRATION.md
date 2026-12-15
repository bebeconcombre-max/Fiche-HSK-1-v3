# MIGRATION.md — Suivi de la migration modulaire

> Source : brief `TACHE-MIGRATION.md` (étapes 2 et 3). Contrats : `docs/CONTRACT.md`.

## Carte legacy → cible

| Section legacy (`app.legacy.js`) | Lignes | Fichier cible |
|---|---|---|
| CONFIG + helpers (`el`, `DOM`, `svgEl`, `escAttr`, `escHtml`, `debounce`) | 1–32 | `core/registry.js` |
| `categories` (150 mots) | 33–508 | `data/words/l1.js` + `data/groups/l1.js` (via `scripts/migrate-l1.mjs`) |
| Persistance `hsk1_learned_v1` | 509–549 | `core/store.js` (migration → `hsk_progress_v2`) |
| Logique pure (`detectTone`, `splitPinyinSyllables`, `formatHanziWithTones`) | 550–650 | `lib/tones.js`, `lib/pinyin.js` (table de ~70 mots remplacée par `word.syl`) |
| Rendu vocabulaire (`renderVocabulary`, `buildExamplesBox`, `updateProgress`) | 651–789 | `features/vocab/index.js` + `features/vocab/render.js` |
| Interactions (onglets, cases, filtres, flou) | 790–910 | `features/vocab/index.js` (filtres) + `core/app.js` (reset) |
| Histoire (lexique, tokenisation, popover) | 911–1155 | `features/stories/index.js` + `lib/tokenizer.js` + `core/ui-popover.js` |
| Modale caractères (`openCharModal`, calligraphie, `bindEvents`) | 1156–fin | `features/chars/index.js` + `core/ui-modal.js` |

| Contenu `index.legacy.html` | Fichier cible |
|---|---|
| 4 paragraphes d'histoire + quiz | `data/stories/l1.js` (nœuds + quiz) |
| 3 schémas SVG | `features/reference/index.js` |
| Toolbar / header / template | `index.html` (coquille) + `core/app.js` |

| Contenu `styles.legacy.css` | Fichier cible | Préfixes |
|---|---|---|
| `:root` (variables) | `styles/tokens.css` | — |
| structure, boutons, toolbar, progression, tons, flou, responsive | `styles/base.css` | — |
| cartes, catégories, exemples, légende tons | `features/vocab/vocab.css` | `.category-*/.cat-*/.word-*` → `.vocab-*` |
| modale caractères, tracé, étymologie | `features/chars/chars.css` | `.char-modal*/.stroke-*/.tian-zige-box/.etymology-*` → `.chars-*` |
| histoire, quiz, popover de mot | `features/stories/stories.css` | `.story-*` inchangé ; `.quiz-ans` → `.story-quiz-ans` ; `.word-popover` → `.story-popover` ; `.hsk2-word` → `.story-above` |
| schémas SVG | `features/reference/reference.css` | `.schema-*` → `.ref-*` |

## État

| Sous-étape | Statut | Notes |
|---|---|---|
| 2.0 Préparation (legacy/, docs, migration données) | ✅ | `data/` générée par `scripts/migrate-l1.mjs` (absente du dépôt à l'origine) ; `scripts/validate-data.mjs` ajouté |
| 2.1 `lib/` + tests | ✅ | **Écart validé par l'humain : Node absent de sa machine.** Tests écrits en scripts classiques (`lib/*.test.js`) + `tests.html` (double-clic, aucun serveur, aucun Node). `scripts/run-tests.mjs` (`node scripts/run-tests.mjs`) reste disponible en option pour la CI |
| 2.2 `core/store.js` | ✅ | Clé `hsk_progress_v2`, migration unique `hsk1_learned_v1` conservée (jamais supprimée) |
| 2.3 `i18n/fr.js` + `styles/` | ✅ | `{level}`, `{count}` ; jetons `{wNNNNN}` / plages dans `tip` et `logic` |
| 2.4 `features/vocab/` | ✅ | Compteurs dérivés ; filtre catégorie généré depuis `ctx.groups(1)` ; bug `#searchInput` (guillemets) corrigé |
| 2.5 `features/chars/` + `core/ui-modal.js` | ✅ | hanzi-writer à la demande (`HSK.loadScript`), repli KaiTi + message « tracé indisponible hors ligne » ; plus de CDN dans `index.html` |
| 2.6 `features/stories/` | ✅ | Fiches d'aide HSK 2 supprimées → surlignage auto `.story-above` ; « plus de 115 mots distincts » calculé |
| 2.7 `features/reference/` | ✅ | Renvois « (51–55) », « N° 39–42 » dérivés des mots des schémas |
| 2.8 `index.html` coquille | ✅ | Ordre des scripts conforme au contrat |
| 3 Routeur + export/import | ✅ | `#/vocab`, `#/stories`, `#/reference` ; export/import JSON via `Blob`/`FileReader` |

## Points levés / ambiguïtés notées

- **Étape 1 absente** : le brief suppose `data/words/`, `data/groups/`, `core/registry.js` déjà créés ; ils ne l'étaient pas dans ce dépôt. L'étape 1 a été faite ici via `scripts/migrate-l1.mjs` (jamais à la main), comme l'exige l'esprit du brief.
- **Tests sans Node** (demande humaine) : les cas de test vivent dans `lib/*.test.js` partagés entre `tests.html` (navigateur, file://) et `scripts/run-tests.mjs` (Node, optionnel).
- Les 4 paragraphes d'histoire forment **une seule histoire** (`l1`) de 4 nœuds linéaires + 1 quiz, conformément au rendu legacy.
- `hsk1_learned_v1` reste en place après migration ; les nouvelles cases n'y sont plus écrites (uniquement `hsk_progress_v2`).
- **Non-régression vérifiée** (suite headless jsdom + double-clic `tests.html`) : 150 cartes rendues, 6 catégories/17 sous-groupes, migration `[1, 2, 98]` → `w00001/w00002/w00098` (ancienne clé conservée), recherche « dongxi »/« chose »/« 98 » (insensible aux accents), filtre catégorie, flou, couleurs de tons, modale caractère + étymologie, histoire + popover + quiz, 3 schémas avec plages dérivées, export/import JSON. Environnement headless uniquement : l'animation hanzi-writer (CDN) ne peut pas s'y charger — le repli « tracé indisponible hors ligne » est confirmé.

## Alignement des données sur le contrat (PR « data-contract-alignment »)

Constat : la migration initiale gardait un seul fichier `data/words/l1.js` chargé par balise `<script>`, des exemples en chaînes à parser, et perdait les corrections de contenu. Changements :

- **Données** : lots `data/words/l1/p01.js`, chargement paresseux (`HSK.loadLevel`, manifeste schéma 2), exemples structurés `ex[{zh,py,fr}]`, variante `alt` (这/这儿), `ord` à la place de `n`, `sub`/`cat` portés par le mot, groupes sans liste de mots, champs `pos` (vide), `note` (jamais affichée), `tags`.
- **Calculé au lieu d'écrit en dur** : numéros de titres, plages « N° a à b », « (a–b) » des sous-groupes, plages des notes, renvois `{w00107}` → « 不客气 (107) ».
- **Contenu corrigé** (script `migrate-l1.mjs`) : n° 6, 7, 11, 34, 55, 67, 132 ; notes internes « PDF » déplacées dans `note` (n° 16, 55, 120, 122, 147, 148) ; titres « Noms (par familles thématiques) » et « Adjectifs ».
- **Bug corrigé** : le pinyin de 这/那 s'affichait « zhèzhèr » / « nànàr » (maintenant « zhè (zhèr) »).
- **Bug corrigé (déjà présent sur `main`)** : au chargement, les mots appris comptaient dans la progression mais leurs cases n'étaient plus recochées (ni grisées). `features/vocab/index.js` restaure maintenant l'état depuis le store.
- **Niveau courant** : `HSK.currentLevel` / `ctx.level` remplacent les `1` et « HSK 1 » en dur ; plus aucun « 150 » dans `index.html`.
- **Outils** : `validate-data.mjs` charge le vrai `registry.js` ; `migrate-l1.mjs` refuse d'écraser les données.
- **Vérifié** : rendu comparé à `main` dans Chromium en `file://` (150 cartes, filtres, recherche, migration `[1,2,98]`, coche + rechargement, modale, histoires, popover, références) : 7 écarts de cartes, tous voulus. 36 tests unitaires et validateur OK.

### Restant avant HSK 2+
Sélecteur de niveau ; vue vocabulaire sans `groups` ; `pos` à produire (quiz) ; relecture humaine du lot 1 (`reviewed`) ; `data/characters.js` par niveau.
