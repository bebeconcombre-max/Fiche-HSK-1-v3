# AGENTS.md — Guide pour agents de code

> **Contexte** : ce fichier s'adresse aux IA/agents qui modifient ce dépôt.
> Il décrit l'architecture, les dépendances entre fichiers et les pièges à éviter,
> afin de ne lire que les fichiers nécessaires à la tâche demandée.

## Application

Fiche de révision HSK 1 (150 mots), application **100 % statique** : HTML + CSS + JS,
**zéro build, zéro dépendance à installer, zéro framework**. Ouvrir `index.html` dans
un navigateur pour tester (ou `npx serve .`). Progression persistée en `localStorage`
(clé `hsk1_learned_v1`). Le tracé calligraphique utilise hanzi-writer depuis un CDN,
avec fallback typographique KaiTi hors ligne.

## Carte des fichiers

| Fichier | Lignes | Poids | Rôle |
|---|---|---|---|
| `index.html` | 335 | 26 Ko | Structure sémantique uniquement : `<nav>`, `<main>`, `<template>` des cartes, modale, popover. **Aucune logique, aucune donnée** |
| `styles.css` | 908 | 22 Ko | Styles organisés en sections numérotées commentées + variables `:root`. **Aucune donnée** |
| `app.js` | 1 253 | 68 Ko | Tout le JS (voir plan interne ci-dessous), encapsulé dans une IIFE |
| `data/characters.js` | 1 223 | 54 Ko | **Données pures** : `window.DATA.characters` — 174 caractères, objets `{ pinyin, tone, definition, etymology, mnemonic }` |
| `data/storyLexiconOverrides.js` | 305 | 7 Ko | **Données pures** : `window.DATA.storyLexiconOverrides` — 60 entrées de lexique non dérivables (mots composés, HSK 2, tags spécifiques) |
| `README.md` | 51 | 2 Ko | Documentation humaine (installation, extension HSK 2) |

### Plan interne d'`app.js` (par sections)

| Lignes | Contenu |
|---|---|
| 1–32 | `SEARCH_DEBOUNCE_MS`, `CONFIG`, helpers (`el`, `DOM`, `svgEl`, `escAttr`, `escHtml`, `debounce`) |
| 33–508 | `categories` : **les 150 mots** (zh, py, fr, en, tip) organisés en 6 catégories / sous-groupes / exemples — source de vérité de l'app |
| 509–549 | Compteurs dérivés + persistance `localStorage` protégée (`loadLearnedIds`, `saveLearnedIds`, `clearLearnedIds`) + titre de page dérivé |
| 550–650 | **Logique pure** (testable hors DOM) : `detectTone`, `splitPinyinSyllables`, `formatHanziWithTones` |
| 651–789 | Rendu : `renderVocabulary` (template cloné + `textContent`), `buildExamplesBox`, `updateProgress` |
| 790–910 | Interactions : `setStatusTab`, `toggleLearned`, `resetProgress`, `BLUR_LABELS`/`BLUR_KINDS`, `filterWords` |
| 911–1155 | Histoire : `buildStoryLexicon` (dérivation + overrides), `tokenizeElements`, `tokenizeStory`, popover |
| 1156–fin | Modale caractères : `openCharModal`, calligraphie (`HanziWriter`), `bindEvents` |

## Règles de dépendance — quels fichiers lire selon la tâche

| Tâche | Fichiers nécessaires | Fichiers inutiles |
|---|---|---|
| Ajouter / modifier un **mot** du vocabulaire | `app.js` (section `categories`, l. 33–508) | les autres |
| Modifier l'**étymologie / ton / mnémo d'un caractère** | `data/characters.js` | les autres |
| Modifier un **style, couleur, responsive** | `styles.css` | les autres |
| Modifier un **comportement** (recherche, filtre, modale, popover) | `app.js` + `index.html` (pour les IDs) | `data/` |
| Ajouter un **mot de l'histoire** non dérivable | `data/storyLexiconOverrides.js` | les autres |
| Modifier la **structure des cartes** | `index.html` (template) + `app.js` (`buildWordCard` dans `renderVocabulary`) | `data/` |

## Pièges à connaître

1. **Tout est dérivé** : le compteur de mots (`HSK_WORDS_COUNT`), le titre de page,
   le lexique de l'histoire (141 entrées) et les mots cliquables sont calculés depuis
   `categories`. **Ne jamais coder en dur « 150 »** ni dupliquer pinyin/traductions.
2. **IIFE** : `app.js` est enveloppé dans `(() => { ... })();` — rien n'est global.
   Les données externes passent par `window.DATA.characters` / `window.DATA.storyLexiconOverrides`.
3. **Pas d'`innerHTML` sur les données** : les cartes sont rendues par clonage de
   `<template id="word-card-template">` rempli en `textContent`. Exception assumée :
   `cat.logic` (notes pédagogiques) contient du HTML de confiance (`<strong>`, `<code>`).
4. **Couleurs des tons** : uniquement en variables CSS (`--tone-1-bg` … `--tone-4-text`
   dans `:root`). Le JS ne porte que le numéro de ton (1–5).
5. **localStorage protégé** : toujours passer par `loadLearnedIds` / `saveLearnedIds` /
   `clearLearnedIds` (try/catch intégrés). Clé versionnée : incrémenter `_v1` si le
   format change.
6. **Accessibilité** : la barre de progression porte `role="progressbar"` avec
   `aria-valuenow`/`aria-valuemax` mis à jour dans `updateProgress` — ne pas les retirer.
7. **IDs DOM** : référencés une seule fois via l'objet `DOM` (l. 14 d'`app.js`).
   Un nouvel élément interactif doit y être ajouté ; exception : éléments créés
   dynamiquement (`hanziWriterTarget`) restent accédés par `el('...')`.
8. **Chargement** : l'ordre des `<script>` dans `index.html` importe
   (`data/characters.js` → `data/storyLexiconOverrides.js` → `app.js`).

## Étendre vers HSK 2

1. Créer `data/hsk2.js` sur le modèle des données existantes.
2. Paramétrer `CONFIG.level` / `CONFIG.storageKey` (une clé de stockage par niveau).
3. Ajouter les données dans `categories` : cartes, exemples, lexique, progression et
   titre suivent automatiquement.
