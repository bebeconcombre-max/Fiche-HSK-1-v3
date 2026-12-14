# AGENTS.md — Plan d'architecture pour agents de code

> **Contexte** : ce fichier s'adresse aux IA/agents qui modifient ce dépôt.
> Il décrit l'architecture, les dépendances entre fichiers et les pièges à éviter,
> afin de ne lire que les fichiers nécessaires à la tâche demandée.

## 0. Principe absolu (à lire avant tout)

- **100 % statique, zéro build, zéro fetch, zéro module ES.** Tout est des scripts
  classiques (IIFE) qui s'enregistrent dans le namespace global `window.HSK`
  (données : `window.DATA`).
- **L'ordre des `<script>` dans `index.html` est un contrat** (voir
  `docs/CONTRACT.md`). Dépendance = position dans la liste, pas import.
- **Tout est dérivé des données.** Interdiction de coder en dur « 150 », un
  pinyin, une plage « N° X–Y » ou un compteur.
- **Ne jamais éditer `data/words/`, `data/groups/`, `data/stories/`,
  `data/manifest.js` à la main** : ils sont générés par `scripts/migrate-l1.mjs`.
- Ouvrir `index.html` dans un navigateur (double-clic, `file://` fonctionne).
  Progression en `localStorage` (clé `hsk_progress_v2`, migration unique depuis
  `hsk1_learned_v1` — ne jamais supprimer cette ancienne clé). hanzi-writer est
  chargé à la demande depuis un CDN, avec repli typographique KaiTi hors ligne.

## 1. Carte des fichiers — rôle et API exposée

### Coquille et orchestration

| Fichier | Contient | À lire seulement si… |
|---|---|---|
| `index.html` (~80 l.) | Header, toolbar (`#routeMenu`, onglets, `#searchInput`, `#catFilter`, export/import/reset), `<main id="view">`, `<template id="word-card-template">` (classes `.vocab-*`), **l'ordre des scripts** | On touche aux IDs DOM, au template de carte, ou on ajoute un script |
| `core/app.js` (108 l.) | Bootstrap : i18n de la coquille (`data-i18n*`), barre de progression, reset/export/import, montage des features sans route | On touche à la coquille, à la progression globale, à l'export/import |
| `core/router.js` (70 l.) | `HSK.router` : routes `#/vocab` `#/stories` `#/reference`, montage/démontage des features, `body[data-route]` | On ajoute/modifie une route |

### Socle technique

| Fichier | API exposée | À lire seulement si… |
|---|---|---|
| `core/registry.js` (87 l.) | `HSK.registry.register/list/get`, `HSK.t(clef, vars)`, helpers `el/escHtml/escAttr/debounce/loadScript`, fabrique `HSK.createCtx(nom)` → `{t, store, words, wordById, groups, stories, characters, openChar, ui}` | On crée un module, on cherche un helper |
| `core/store.js` (156 l.) | `HSK.store.get/set/exportJSON/importJSON/reset` ; clé `hsk_progress_v2`, migration one-shot `hsk1_learned_v1` | On touche à la persistance |
| `core/ui-modal.js` (73 l.) | `HSK.ui.createModal({className, ariaLabelledBy})` → `{open(buildContent), close()}` | On crée une modale |
| `core/ui-popover.js` (94 l.) | `HSK.ui.createWordPopover()` + `attachWordPopover(root, popover, getLexicon)` | On touche au popover de l'histoire |

### Logique pure + tests

| Fichier | Contenu | À lire seulement si… |
|---|---|---|
| `lib/tones.js` | `HSK.lib.tones.detectTone(syllabe)` → 1..5 | On touche aux tons |
| `lib/pinyin.js` | `colorizeSyllables`, `displayPinyin`, `hanziTones` (règle du 儿) | On touche à l'affichage pinyin |
| `lib/tokenizer.js` | `buildKeys(lexique)`, `tokenize(texte, lexique)` | On touche à la tokenisation de l'histoire |
| `lib/test-harness.js` + `lib/*.test.js` + `tests.html` | 36 cas, double-clic sans Node (`scripts/run-tests.mjs` = variante Node optionnelle) | On modifie `lib/` ou on ajoute un test |

### Features (une IIFE chacune, montée par le routeur)

| Fichier | Responsabilité | Ne gère PAS |
|---|---|---|
| `features/vocab/render.js` (153 l.) | `HSK.vocab.buildCard/buildSection/buildExamplesBox`, `resolveTokens` (jetons `{w00026-w00030}`), `deaccent` (recherche sans accents) | les événements |
| `features/vocab/index.js` (233 l.) | Montage vocabulaire : légende tons, sections, onglets, recherche (debounce 150 ms), filtre catégorie dérivé, flou, cases → `store.set('learned')` + évènement `hsk:progress`, clic caractère → `ctx.openChar` | le header/toolbar (coquille) |
| `features/stories/index.js` (182 l.) | Lexique dérivé des mots + `storyLexiconOverrides`, paragraphes tokenisés cliquables, surlignage auto HSK2 (`.story-above`), quiz ; expose `api.attachPopover` | le tokenizer (lib) |
| `features/reference/index.js` (76 l.) | 3 SVG statiques (extraits du legacy), titres et plages « N° X–Y » **dérivés** des données | rien d'autre |
| `features/chars/index.js` (287 l.) | Modale caractère : hanzi-writer chargé à la demande via `HSK.loadScript` (CDN, mémoïsé), repli KaiTi « hors ligne », tracé pas-à-pas, mots utilisant le caractère ; expose `api.openChar` | les autres modales |

### Données (pures, jamais de logique)

| Fichier | Contenu | À lire seulement si… |
|---|---|---|
| `data/manifest.js` | Liste des niveaux → `{code, words, groups, stories}` | On ajoute un niveau (HSK 2) |
| `data/words/l1.js` | 150 mots `{id:"w00001", n, level, cat, group, zh, syl[], py, fr, en, tip, example}` (jetons `{wNNNNN}` dans `tip`) | On modifie un mot (via le script !) |
| `data/groups/l1.js` | 6 groupes `{id, title, range, logic (HTML confiance), subgroups[{name, words[ids]}]}` | On modifie la structure des catégories |
| `data/stories/l1.js` | 1 histoire, 4 nœuds linéaires + quiz | On modifie l'histoire |
| `data/characters.js` | 174 caractères `{pinyin, tone, definition, etymology, mnemonic}` | Étymologie/mnémo d'un caractère |
| `data/storyLexiconOverrides.js` | 60 entrées de lexique non dérivables (composés, HSK2, tags) | Un mot de l'histoire s'affiche mal |

### Périphérie

| Fichier | Rôle |
|---|---|
| `i18n/fr.js` (85 l.) | **Toutes** les chaînes d'interface, clés `app.* nav.* toolbar.* vocab.* story.* chars.* ref.* legend.*`, variables `{level} {count} {done} {pct} {range} {n}` |
| `styles/tokens.css` | Variables `:root` (dont `--tone-1..5`) — seule source des couleurs |
| `styles/base.css` | Structure, toolbar, progression, boutons, flou (`.vocab-pinyin/.vocab-meaning*`), responsive/print, masquage `.vocab-only` hors route vocab |
| `features/*/[feature].css` | Styles de la feature, préfixés par son nom |
| `scripts/migrate-l1.mjs` | Régénère tout `data/` depuis `legacy/` |
| `scripts/validate-data.mjs` | Vérifie ids, références, jetons, couverture caractères |
| `legacy/`, `docs/` | Référence figée et contrats — ne jamais modifier le contenu applicatif à partir de `legacy/` |

## 2. Table de routage : tâche → fichiers à lire (et à ignorer)

| Tâche | Lire (dans l'ordre) | Ne PAS lire |
|---|---|---|
| Corriger/modifier une **chaîne affichée** | `i18n/fr.js` | tout le JS |
| Changer une **couleur / style d'une feature** | `styles/tokens.css` + le `*.css` de la feature | le JS |
| Changer le **style de la coquille** (header, toolbar, responsive) | `styles/base.css` + `index.html` (classes) | features |
| Modifier **un mot / les données** | `scripts/migrate-l1.mjs` (modifier la source dans le script ou le legacy), puis régénérer + `scripts/validate-data.mjs` | features, core |
| Étymologie / mnémo d'un **caractère** | `data/characters.js` | tout le reste |
| Mot d'**histoire** mal tokenisé/tagué | `data/storyLexiconOverrides.js` (+ `features/stories/index.js` si la règle de dérivation change) | features autres |
| Bug **recherche / filtres / cases / flou** | `features/vocab/index.js` (+ `render.js` si rendu) | stories, chars, reference |
| Bug **affichage d'une carte** | `features/vocab/render.js` + `<template>` dans `index.html` + `features/vocab/vocab.css` | core |
| Bug **histoire / popover / quiz** | `features/stories/index.js` + `lib/tokenizer.js` + `core/ui-popover.js` | vocab, chars |
| Bug **schémas / plages N° X–Y** | `features/reference/index.js` + `data/words/l1.js` (en lecture) | les autres |
| Bug **modale caractère / tracé** | `features/chars/index.js` + `core/ui-modal.js` + `data/characters.js` | les autres |
| **Persistance / progression / migration** | `core/store.js` (+ `core/app.js` pour la barre) | features |
| Ajouter une **route / section** | `core/router.js` + `core/registry.js` + `index.html` (script + menu) | features existantes |
| Créer un **module** nouveau | `core/registry.js` (modèle `createCtx`), copier la structure d'une feature | — |
| Ajouter un **test** | `lib/test-harness.js` + un `lib/*.test.js` existant comme modèle | features |
| Étendre vers **HSK 2** | `scripts/migrate-l1.mjs` (modèle), `data/manifest.js`, `core/app.js` (dérivation `level`) | — |

## 3. Contrats à ne jamais violer

1. **Rendu sûr** : données → `textContent` / clonage du `<template>`. `innerHTML`
   réservé au balisage statique de confiance (SVG des schémas, HTML i18n de la
   légende, `group.logic`).
2. **Couleurs de tons** : uniquement via variables CSS (`--tone-*` dans
   `styles/tokens.css`) ; le JS ne manipule que le numéro 1–5.
3. **localStorage** : toujours via `HSK.store` (try/catch intégrés).
   `hsk1_learned_v1` n'est lue qu'une fois (migration) et **jamais supprimée**.
4. **Accessibilité** : `role="progressbar"` + `aria-valuenow`/`aria-valuemax`
   mis à jour dans `core/app.js` — ne pas les retirer.
5. **Évènement de progression** : une case cochée écrit dans le store puis émet
   `CustomEvent('hsk:progress')` ; la barre s'abonne, ne pas court-circuiter.
6. **Routeur** : une feature a `meta.route` (démontable) ou pas (montée unique
   au bootstrap, ex. `chars`) ; `body[data-route]` masque `.vocab-only`.
7. **Fichiers ≤ ~300 lignes, une IIFE chacun, un fichier = une responsabilité.**

## 4. Étendre vers HSK 2

1. Écrire un script de migration `scripts/migrate-l2.mjs` sur le modèle de
   `migrate-l1.mjs` pour générer `data/words/l2.js`, `data/groups/l2.js`,
   `data/stories/l2.js`, puis les référencer dans `data/manifest.js`.
2. Les features itèrent sur `ctx.words({ level })` / `ctx.groups(level)` /
   `ctx.stories(level)` : aucune logique à dupliquer.
3. Compléter l'étymologie des nouveaux caractères dans `data/characters.js`.
