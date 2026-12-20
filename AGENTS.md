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
- **`data/` est la source de vérité et s'édite directement**, un lot à la fois
  (jamais plusieurs lots en même temps), puis `node scripts/validate-data.mjs`
  doit afficher « Aucune erreur ». `scripts/migrate-l1.mjs` est historique (il
  refuse d'écraser des données). Les IDs de mots `wNNNNN` sont définitifs : ne
  jamais renuméroter ni réutiliser. `reviewed:true` (manifeste) = relecture humaine
  uniquement ; le champ `note` d'un mot n'est jamais affiché.
- **Les données se chargent à la demande** (`HSK.loadLevel`, via `data/manifest.js`) :
  aucune balise `<script>` pour `data/words|groups|stories`.
- Ouvrir `index.html` dans un navigateur (double-clic, `file://` fonctionne).
  Progression en `localStorage` (clé `hsk_progress_v2`, migration unique depuis
  `hsk1_learned_v1` — ne jamais supprimer cette ancienne clé). hanzi-writer est
  chargé à la demande depuis un CDN, avec repli typographique KaiTi hors ligne.

- Avant de terminer toute demande qui modifie un fichier chargé par le site (JS, CSS, data) : lancer `node scripts/bump-version.mjs` et inclure `index.html` dans le commit.

## 1. Carte des fichiers — rôle et API exposée

### Coquille et orchestration

| Fichier | Contient | À lire seulement si… |
|---|---|---|
| `index.html` (~68 l.) | Sidebar (`#routeMenu` vertical, `#searchInput`, sélecteur de niveau, `#btnSettings`), toolbar (Pinyin, Traduction), `<main id="view">`, `<template id="word-card-template">` (classes `.vocab-*`), **l'ordre des scripts** | On touche aux IDs DOM, au template de carte, ou on ajoute un script |
| `core/app.js` (~270 l.) | Bootstrap : i18n de la coquille (`data-i18n*`), sélecteur de niveau (dérivé du manifeste, inséré dans la sidebar, mémorisé dans `settings.level`) avec la barre de progression des fiches « connues » superposée dans son cadre + pourcentage dans le libellé (calcul mutualisé `levelProgress()`), modale Paramètres (export/import/reset, câblés par ID après insertion dans le DOM) | On touche à la coquille, à la progression, à l'export/import, au changement de niveau, à la modale Paramètres |
| `core/router.js` (70 l.) | `HSK.router` : routes `#/vocab` `#/review` `#/stories` `#/reference`, menu vertical de la sidebar (`buildMenu`, compteurs via `meta.badgeCount`), montage/démontage des features, `body[data-route]` | On ajoute/modifie une route |

### Socle technique

| Fichier | API exposée | À lire seulement si… |
|---|---|---|
| `core/registry.js` (129 l.) | `HSK.registry.register/list/get`, `HSK.t(clef, vars)`, helpers `el/escHtml/escAttr/debounce/loadScript`, enregistrement des données `addWords/addGroups/addStories/setManifest`, `HSK.levels()`, `HSK.loadLevel(niveau)`, fabrique `HSK.createCtx(nom)` → `{level, levelCode, t, store, words, wordById, groups, stories, characters, openChar, ui}` | On crée un module, on cherche un helper |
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
| `features/vocab/render.js` (153 l.) | `HSK.vocab.hydrateGroups` (listes de mots, plages et numéros dérivés), `buildCard/buildSection/buildExamplesBox`, `resolveTokens` (jetons `{w00107}`, `{w00026-w00030}`), `deaccent` (recherche sans accents) | les événements |
| `features/vocab/index.js` (233 l.) | Montage des routes `vocab` (« Tous ») et `review` (« À réviser », compteur en menu) : légende tons, sections, recherche (debounce 150 ms), flou, cases → `store.set('learned')` + évènement `hsk:progress`, clic caractère → `ctx.openChar` | le header/toolbar (coquille) |
| `features/stories/index.js` (182 l.) | Lexique dérivé des mots + `storyLexiconOverrides`, paragraphes tokenisés cliquables, surlignage auto HSK2 (`.story-above`), quiz ; expose `api.attachPopover` | le tokenizer (lib) |
| `features/reference/index.js` (76 l.) | 3 SVG statiques (extraits du legacy), titres et plages « N° X–Y » **dérivés** des données | rien d'autre |
| `features/chars/index.js` (287 l.) | Modale caractère : hanzi-writer chargé à la demande via `HSK.loadScript` (CDN, mémoïsé), repli KaiTi « hors ligne », tracé pas-à-pas, mots utilisant le caractère ; expose `api.openChar` | les autres modales |

### Données (pures, jamais de logique)

| Fichier | Contenu | À lire seulement si… |
|---|---|---|
| `data/manifest.js` | Niveaux → `{level, code, chunks[{id,file,count,reviewed,source}], groups, stories}` | On ajoute un lot ou un niveau |
| `data/words/lN/pNN.js` | 50 à 150 mots/lot, un par ligne : `{id, level, ord, zh, alt?, py, syl[], fr, en, pos, cat, sub, tip, note?, tags, ex[{zh,py,fr}]}` | On modifie ou ajoute un mot (ce lot seulement) |
| `data/groups/lN.js` | Groupes `{id, title, logic (HTML confiance), subgroups[{id, name}]}` ; **sans liste de mots** (les mots portent `cat` + `sub`) | On modifie la structure des catégories |
| `data/stories/l1.js` | 1 histoire, 4 nœuds linéaires + quiz | On modifie l'histoire |
| `data/characters.js` | 250 caractères `{pinyin, tone, definition, etymology, mnemonic}` | Étymologie/mnémo d'un caractère |
| `data/storyLexiconOverrides.js` | 60 entrées de lexique non dérivables (composés, HSK2, tags) | Un mot de l'histoire s'affiche mal |

### Périphérie

| Fichier | Rôle |
|---|---|
| `i18n/fr.js` (84 l.) | **Toutes** les chaînes d'interface, clés `app.* nav.* settings.* toolbar.* vocab.* story.* chars.* ref.* legend.*`, variables `{level} {count} {pct} {range} {n}` |
| `styles/tokens.css` | Variables `:root` (dont `--tone-1..5`) — seule source des couleurs |
| `styles/base.css` (~315 l.) | Structure, sidebar, toolbar, progression (superposée dans le sélecteur de niveau), boutons, modale Paramètres, flou (`.vocab-pinyin/.vocab-meaning*`), responsive (sidebar en bandeau haut ≤768px)/print, masquage `.vocab-only` hors route vocab |
| `features/*/[feature].css` | Styles de la feature, préfixés par son nom |
| `scripts/migrate-l1.mjs` | Historique : a généré `data/` du niveau 1 depuis `legacy/`. Refuse d'écraser (`--force`) |
| `scripts/bump-version.mjs` | Calcule AAAAMMJJ-HHMM et met à jour `window.HSK_V` ainsi que les `?v=` locaux dans `index.html` |
| `scripts/validate-data.mjs` | Charge le vrai `registry.js` + manifeste ; vérifie schéma, ids, `syl`/`py`, `cat`/`sub`, jetons, notes internes, histoires, couverture caractères |
| `scripts/renumber-ord.mjs` | Renumérote `ord` par groupe/sous-groupe (contigu 1..N) ; à relancer après tout ajout ou retrait de mots (`--write` pour appliquer) |
| `legacy/`, `docs/` | Référence figée et contrats — ne jamais modifier le contenu applicatif à partir de `legacy/` |

## 2. Table de routage : tâche → fichiers à lire (et à ignorer)

| Tâche | Lire (dans l'ordre) | Ne PAS lire |
|---|---|---|
| Corriger/modifier une **chaîne affichée** | `i18n/fr.js` | tout le JS |
| Changer une **couleur / style d'une feature** | `styles/tokens.css` + le `*.css` de la feature | le JS |
| Changer le **style de la coquille** (sidebar, toolbar, responsive) | `styles/base.css` + `index.html` (classes) | features |
| Modifier **un mot / les données** | `docs/CONTRACT.md` §3 + le lot concerné `data/words/lN/pNN.js`, puis `node scripts/validate-data.mjs` | features, core, autres lots |
| Étymologie / mnémo d'un **caractère** | `data/characters.js` | tout le reste |
| Mot d'**histoire** mal tokenisé/tagué | `data/storyLexiconOverrides.js` (+ `features/stories/index.js` si la règle de dérivation change) | features autres |
| Bug **recherche / filtres / cases / flou** | `features/vocab/index.js` (+ `render.js` si rendu) | stories, chars, reference |
| Bug **affichage d'une carte** | `features/vocab/render.js` + `<template>` dans `index.html` + `features/vocab/vocab.css` | core |
| Bug **histoire / popover / quiz** | `features/stories/index.js` + `lib/tokenizer.js` + `core/ui-popover.js` | vocab, chars |
| Bug **schémas / plages N° X–Y** | `features/reference/index.js` + `data/words/lN/pNN.js` (en lecture) | les autres |
| Bug **modale caractère / tracé** | `features/chars/index.js` + `core/ui-modal.js` + `data/characters.js` | les autres |
| **Persistance / progression / migration** | `core/store.js` (+ `core/app.js` pour la barre) | features |
| Ajouter une **route / section** | `core/router.js` + `core/registry.js` + `index.html` (`<link>` CSS + `<script>` ; le menu se construit tout seul depuis `meta`) | features existantes |
| Créer une **fonctionnalité** nouvelle (flashcards, quiz…) | §5 ci-dessous, puis `features/reference/index.js` comme modèle (le plus court) | autres features |
| Histoire **interactive (à choix)** | `docs/CONTRACT.md` §3 « Histoire interactive » (le contrat d'abord), `features/stories/index.js`, `scripts/validate-data.mjs`, `data/stories/lN.js` | vocab, chars, reference |
| Créer un **module** nouveau | `core/registry.js` (modèle `createCtx`), copier la structure d'une feature | — |
| Ajouter un **test** | `lib/test-harness.js` + un `lib/*.test.js` existant comme modèle | features |
| Ajouter un **niveau** | `docs/CONTRACT.md` §3, `data/manifest.js`, un lot existant comme modèle | features |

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

## 4. Ajouter un niveau (HSK 2 à 9) ou un lot de mots

1. Créer `data/words/lN/p01.js` (`HSK.addWords("lN-p01", [...])`, 50 à 150 mots
   (les lots du niveau 1 HSK 3.0 font ~50 mots), ids suivants non utilisés) en
   suivant `docs/CONTRACT.md` §3. Un lot = un fichier. Après tout ajout ou retrait
   de mots, relancer `node scripts/renumber-ord.mjs --write` (renumérotation de
   `ord`).
2. Déclarer le lot (et, pour un nouveau niveau, `{level, code, chunks, groups?, stories?}`)
   dans `data/manifest.js`, avec `reviewed:false`. Le niveau `10` = « Bonus »
   (mots hors listes officielles).
3. `node scripts/validate-data.mjs` doit afficher « Aucune erreur ».
4. Les features lisent `ctx.words({level})` / `ctx.groups(level)` / `ctx.stories(level)` ;
   `ctx.level` est le niveau courant. Le **sélecteur de niveau** existe (toolbar, construit
   par `core/app.js` depuis `HSK.levels()` = `DATA.manifest.levels` ; choix mémorisé dans
   `HSK.store` → `settings.level`, défaut = premier niveau du manifeste). **Sans `groups`
   pour un niveau** : repli automatique par `cat` (pseudo-groupes, cf. `docs/CONTRACT.md` §3).
5. Compléter l'étymologie des nouveaux caractères dans `data/characters.js`.

## 5. Recette : ajouter une fonctionnalité (flashcards, quiz, histoires à choix…)

Une fonctionnalité = **un dossier**, quatre points de contact, rien d'autre.

1. **`features/<nom>/index.js`** (une IIFE) : `HSK.registry.register('<nom>', { meta: { order, route: '<nom>', titleKey: 'nav.<nom>' }, mount(view, ctx) { … view.replaceChildren(…) }, unmount() {} })`.
   Données et services **uniquement via `ctx`** (`ctx.words`, `ctx.store`, `ctx.t`, `ctx.openChar`…). Modèle : `features/reference/index.js`.
2. **`features/<nom>/<nom>.css`** : classes préfixées `<nom>-`, couleurs via `styles/tokens.css`.
3. **`index.html`** : un `<link>` CSS avec les autres, un `<script src="features/<nom>/index.js">` **après** les autres features et **avant** `core/app.js`. Le bouton de menu et la route apparaissent automatiquement.
4. **`i18n/fr.js`** : `nav.<nom>` (libellé du menu) et `<nom>.*` (tous les textes). Aucun texte en dur dans le JS.

Règles associées :

- Ne **pas** modifier une autre feature. Besoin d'un service partagé → le proposer dans `core/` (demander d'abord).
- Logique pure (calcul, tri, tirage de cartes…) → `lib/` + un `lib/*.test.js` + une ligne dans `tests.html`.
- Besoin de **sauvegarder** quelque chose (révision, scores) → nouvelle section dans `core/store.js` **sans toucher à `learned`** ; mettre à jour `docs/CONTRACT.md` §4 dans le même changement.
- Nouveau format de données → **le contrat (`docs/CONTRACT.md`) d'abord**, le code ensuite.
- Terminer en ajoutant une ligne à la table §1 et au `README`.

## 6. Modèle de demande (pour l'humain)

Coller ce message, rempli, à chaque demande. Il évite de lire des fichiers inutiles.

```
Tâche : (texte / style / bug / mot / nouvelle fonctionnalité)
Lis seulement : (fichiers indiqués dans AGENTS.md §2)
Je veux : …
Ne touche pas à : …
```

Une demande = un objectif = une branche/PR. Les idées en vrac vont dans `ROADMAP.md`, une seule à la fois est confiée à l'agent.
