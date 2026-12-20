# CONTRACT.md — Contrats de données et d'API

> Ce document fixe les formats que le code s'engage à respecter.
> Toute extension (HSK 2…) doit suivre ces formats sans les casser.

## 1. Contraintes d'exécution

- Ouverture par double-clic (`file://`) : scripts classiques, namespace global `HSK`.
- Interdits : `import`/`export`, `fetch`, fichiers `.json`, build, framework, `innerHTML` sur des données.
- Un fichier de code ≤ ~300 lignes ; une IIFE par fichier.
- `localStorage` uniquement dans `core/store.js`.

## 2. Ordre de chargement (`index.html`)

1. `core/registry.js` (crée `window.HSK` et `window.DATA`, définit `HSK.addWords/addGroups/addStories/setManifest/loadLevel`)
2. `i18n/fr.js` (`HSK.i18n`)
3. `data/manifest.js`, `data/characters.js`, `data/storyLexiconOverrides.js`
4. `lib/tones.js`, `lib/pinyin.js`, `lib/tokenizer.js` (`HSK.lib.*`, pur, sans DOM)
5. `core/store.js`, `core/ui-modal.js`, `core/ui-popover.js`, `core/router.js`
6. `features/<x>/index.js` (enregistrent via `HSK.registry.register`)
7. `core/app.js` : appelle `HSK.loadLevel(niveau)` puis démarre.

Un script inline, seul ajout placé avant `core/registry.js`, définit `window.HSK_V` ; les URL locales de `index.html` et les chargements locaux via `HSK.loadScript` reçoivent `?v=<cette version>`.

**Les mots, groupes et histoires n'ont aucune balise `<script>`** : `HSK.loadLevel` charge à la demande, via le manifeste, tous les fichiers d'un niveau (`HSK.loadScript`, compatible `file://`). Ajouter un lot de mots = une entrée dans `data/manifest.js`, rien d'autre.

## 3. Données (`window.DATA`)

Les fichiers de `data/` sont de la donnée pure : ils ne font qu'appeler `HSK.addWords(...)`, `HSK.addGroups(...)`, `HSK.addStories(...)` ou `HSK.setManifest(...)`. **Ils sont la source de vérité et s'éditent directement** (un lot à la fois), puis `node scripts/validate-data.mjs`. `scripts/migrate-l1.mjs` est historique : il refuse d'écraser des données existantes.

### Mot (`data/words/lN/pNN.js` → `HSK.addWords("lN-pNN", [ … ])`, un mot par ligne)

```js
{"id":"w00098","level":1,"ord":98,"zh":"东西","py":"dōngxi","syl":["dōng","xi"],
 "fr":"chose, objet, truc","en":"thing","pos":null,"cat":"noun","sub":"noun-6",
 "tip":"东 (est) + 西 (ouest) = …","hsk2":1,"hsk3":1,"tags":[],
 "ex":[{"zh":"买东西。","py":"Mǎi dōngxi.","fr":"Faire des achats."}]}
```

| Champ | Règle |
|---|---|
| `id` | `wNNNNN`, **définitif** : jamais renuméroté ni réutilisé. 1–150 = ancien HSK 1. Clé de progression |
| `level` | 1…9 = niveaux HSK 3.0 ; 10 = « Bonus » (mots hors listes officielles) |
| `ord` | Numéro d'affichage dans le niveau (« N° 98 »), unique par niveau |
| `zh`, `py` | Forme principale, **sans parenthèses** (la variante va dans `alt`) |
| `syl` | Pinyin **découpé en syllabes** (tableau). `syl.join('')` doit recoller `py`. Sert à colorer les tons |
| `alt` | Variante facultative `{zh, py, syl}` (ex. 这 → 这儿). Affichée « 这 (这儿) » |
| `pos` | `n v adj adv pron num mw prep conj part interj expr aux pref`, ou `null` tant que non produit. **Requis avant le quiz** |
| `cat`, `sub` | Catégorie et sous-groupe (`data/groups/lN.js`). C'est **le mot** qui porte son rattachement |
| `tip` | Mnémo affichée. Jeton `{w00107}` → « 不客气 (107) » (hanzi + numéro du mot visé) |
| `note` | **Jamais affichée.** Remarques internes de contenu |
| `ex` | Exemples `{zh, py, fr}` rattachés au mot (au moins un) |
| `hsk2` | `hsk2:1` si le mot figurait dans la liste 2.0 |
| `hsk3` | Facultatif : `hsk3:1` si le mot figure dans la liste officielle 3.0 du niveau indiqué par `level` ; `hsk3:0` s'il en est absent (niveau Bonus). Toute autre valeur = erreur (validateur) |
| `tags` | Libre |

### Groupe (`data/groups/lN.js` → `HSK.addGroups(niveau, [ … ])`)

```js
{ id: "noun", title: "Noms (par familles thématiques)", logic: "… ({w00026-w00030}) …",
  subgroups: [ { id: "noun-6", name: "F. Notions générales, Études & Mobilier {range}" } ] }
```

- **Aucune liste de mots** : `HSK.vocab.hydrateGroups` les calcule (mots dont `cat` et `sub` correspondent, triés par `ord`).
- Calculés, jamais écrits en dur : la numérotation des titres (« 4. Noms… »), les plages (« N° 44 à 105 »), le jeton `{range}` des noms de sous-groupes (→ « (98–105) ») et les plages `{w00026-w00030}` de `logic` (→ « N° 26–30 »).
- `logic` est du HTML de confiance (`<strong>`, `<code>`).
- Fichier **facultatif** pour un niveau : sans lui (`ctx.groups(level)` renvoie une liste vide), la vue vocabulaire affiche un **repli par catégorie** : un pseudo-groupe par `cat` présent dans les mots du niveau, ordonnés par plus petit `ord`. Chaque pseudo-groupe a un titre issu de la clé i18n `vocab.cat.<cat>` (repli sur l'id de la catégorie si la clé manque), pas de `logic`, et un seul sous-groupe sans nom contenant ses mots triés par `ord`. La numérotation des titres (« 1. Noms… ») et les plages (« N° x à y ») restent calculées par `HSK.vocab.hydrateGroups` : rien n'est écrit en dur.

### Histoire (`data/stories/lN.js` → `HSK.addStories(niveau, [ … ])`)

Récit linéaire : chaque nœud a **un seul** successeur.

```js
{ id: "l1", title: "« Une journée à Pékin » (北京的一天)",
  nodes: [ { id: "l1s1", tag: "…", zh: "…", py: "…", fr: "…", next: "l1s2" },
           … { id: "l1s4", …, next: null } ],
  quiz: [ { id: "l1q1", q: "…", a: "…" } ] }
```

#### Histoire interactive (à choix) — contrat prévu, pas encore implémenté

> **Statut : prévu.** `features/stories/index.js` et `scripts/validate-data.mjs` ne
> connaissent que le format linéaire ci-dessus. Quand la fonctionnalité sera
> développée, ce contrat est **la référence** : on adapte le code et le validateur
> à ce texte, jamais l'inverse. Le format linéaire reste valide (rétrocompatible).

Un nœud peut proposer des **choix** au lieu d'un unique `next` :

```js
{ id: "l1-b1", title: "« Au marché » (在市场)", start: "l1-b1s1",
  nodes: [
    { id: "l1-b1s1", tag: "…", zh: "…", py: "…", fr: "…",
      choices: [ { id: "c1", zh: "买苹果。", py: "Mǎi píngguǒ.", fr: "Acheter des pommes.", next: "l1-b1s2" },
                 { id: "c2", zh: "买茶。",   py: "Mǎi chá.",      fr: "Acheter du thé.",     next: "l1-b1s3" } ] },
    { id: "l1-b1s2", …, next: "l1-b1s4" },
    { id: "l1-b1s3", …, next: "l1-b1s4" },
    { id: "l1-b1s4", …, next: null, ending: true }   // fin de l'histoire
  ],
  quiz: [ … ] }   // facultatif, inchangé
```

| Champ | Règle |
|---|---|
| `start` | Id du premier nœud. **Facultatif** : à défaut, le premier de `nodes` (comme aujourd'hui) |
| `choices` | Tableau de 2 à 4 choix `{id, zh, py, fr, next}`. Un nœud a **soit** `next`, **soit** `choices`, jamais les deux |
| `choices[].next` | Id d'un nœud existant de la même histoire. Jamais `null` (une fin = un nœud avec `ending:true`) |
| `ending` | `true` sur un nœud final (`next:null`, pas de `choices`). Une histoire a au moins une fin |
| Textes | `zh`/`py`/`fr` de chaque nœud **et de chaque choix** suivent les mêmes règles que les nœuds linéaires (tokenisés, jamais en `innerHTML`) |
| Vocabulaire | Les mots d'une histoire doivent exister dans les données du niveau, sinon `storyLexiconOverrides` |

À faire **dans le même changement** que la fonctionnalité : étendre `scripts/validate-data.mjs`
(ids de `choices[].next` connus, pas de `next` + `choices` ensemble, toute branche mène à une fin,
pas de nœud orphelin) et ajouter les clés i18n (`story.choose`, `story.restart`, …).
L'état de lecture (nœud courant, choix faits) est **volatil** par défaut ; le stocker dans
`HSK.store` demande d'abord d'étendre §4.

### Manifeste (`data/manifest.js` → `HSK.setManifest({...})`)

```js
{ schema: 2,
  levels: [ { level: 1, code: "HSK1",
              chunks: [ { id: "l1-p01", file: "words/l1/p01.js", count: 150, reviewed: false, source: "…" } ],
              groups: "groups/l1.js", stories: "stories/l1.js" } ] }
```

- Un lot = 50 à 150 mots (30 à 50 Ko), pour la relecture humaine et pour limiter le contexte donné aux agents.
- `count` doit égaler le nombre de mots du fichier (vérifié).
- `reviewed:true` **uniquement** après relecture humaine du lot.

### Caractères

`data/characters.js` → `DATA.characters = { "汉": { pinyin, tone, definition, etymology, mnemonic } }`
(`data/chars/l1.js` uniquement si l'humain le demande, via un script dédié).
`data/storyLexiconOverrides.js` → `DATA.storyLexiconOverrides` : `{ zh: { py, fr, tag } }`, mots non dérivables ; un `tag` contenant « HSK 2 » place l'entrée hors niveau (surlignée `.story-above`).

## 4. Progression (`core/store.js`)

Clé `localStorage` : `hsk_progress_v2`.

```js
{ version: 2,
  learned: { "w00001": 1730000000000, … },   // id → date d'apprentissage
  settings: { hidePinyin: false, hideMeaning: false,
              storyHidePinyin: false, storyHideTranslation: false },
  meta: { createdAt, updatedAt, migratedV1 } }
```

- Migration unique : `hsk1_learned_v1` (tableau de numéros) → `learned["w" + pad5(n)]`, date = maintenant. **La clé `hsk1_learned_v1` n'est jamais supprimée.**
- API : `get(path, fallback)`, `set(path, value)`, `exportJSON()`, `importJSON(texte)`, `reset(section)` (`"learned"`, `"settings"`, ou tout). Lecture/écriture en try/catch.

## 5. API `HSK`

- `HSK.t(key, vars)` : traduction `i18n/fr.js`, variables `{level}`, `{count}`…
- `HSK.registry.register(name, module)` ; module = `{ meta: { order, route, titleKey }, mount(view, ctx), unmount() }`.
- `HSK.createCtx(name)` → `ctx` :
  - `t(key, vars)`, `store`,
  - `level` (niveau courant), `levelCode()` (« HSK1 »),
  - `words({level})`, `wordById(id)`, `groups(level)`, `stories(level)`,
  - `characters()`,
  - `openChar(ch)` (délègue à la feature `chars`),
  - `ui` : `createModal(…)` (core/ui-modal.js), `createWordPopover()` (core/ui-popover.js).
- `HSK.loadLevel(niveau)` : charge les fichiers du niveau déclarés dans le manifeste, trie les mots par `ord`, fixe `HSK.currentLevel`. `HSK.levelEntry(niveau)` renvoie son entrée de manifeste.
- `HSK.vocab.hydrateGroups(groupes, mots)` : renseigne `subgroups[].words`, `range`, `displayTitle`, `displayName`.
- `HSK.loadScript(url)` : injection `<script>` à la demande (hanzi-writer), promesse mémorisée.
- `HSK.lib.tones.detectTone(syllabe)` → 1..5 ; `HSK.lib.pinyin` : `colorizeSyllables(word)`, `displayPinyin(word)`, `hanziTones(word)` ; `HSK.lib.tokenizer.tokenize(texte, lexique[, clés])`.
- Routeur : routes `#/vocab`, `#/review`, `#/stories`, `#/reference` dérivées de `meta.route`/`meta.order` ; route par défaut `#/vocab`. Un `meta.badgeCount(niveau)` optionnel affiche un compteur dans le menu.
