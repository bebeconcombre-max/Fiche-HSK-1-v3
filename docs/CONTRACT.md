# CONTRACT.md — Contrats de données et d'API

> Ce document fixe les formats que le code s'engage à respecter.
> Toute extension (HSK 2…) doit suivre ces formats sans les casser.

## 1. Contraintes d'exécution

- Ouverture par double-clic (`file://`) : scripts classiques, namespace global `HSK`.
- Interdits : `import`/`export`, `fetch`, fichiers `.json`, build, framework, `innerHTML` sur des données.
- Un fichier de code ≤ ~300 lignes ; une IIFE par fichier.
- `localStorage` uniquement dans `core/store.js`.

## 2. Ordre de chargement (`index.html`)

1. `core/registry.js` (crée `window.HSK`)
2. `i18n/fr.js` (`HSK.i18n`)
3. `data/manifest.js`, `data/words/l1.js`, `data/groups/l1.js`, `data/stories/l1.js`, `data/characters.js`, `data/storyLexiconOverrides.js` (remplissent `window.DATA`)
4. `lib/tones.js`, `lib/pinyin.js`, `lib/tokenizer.js` (`HSK.lib.*`, pur, sans DOM)
5. `core/store.js`, `core/ui-modal.js`, `core/ui-popover.js`, `core/router.js`
6. `features/<x>/index.js` (enregistrent via `HSK.registry.register`)
7. `core/app.js` (bootstrap)

## 3. Données (`window.DATA`)

### Mot (`data/words/l1.js` → `DATA.words[]`)

```js
{ id: "w00001", n: 1, level: 1, cat: "pronoun", group: "…", zh: "我们",
  syl: ["wǒ", "men"], py: "wǒmen", fr: "nous", en: "we, us (pl.)",
  tip: "…", example: "…" }
```

- `id` : `"w"` + numéro sur 5 chiffres. Clé de progression et de liaison entre fichiers.
- `syl` : syllabes pré-découpées (générées par `scripts/migrate-l1.mjs`). **Ne jamais éditer à la main**, ni relancer le script sans nécessité.
- `tip` peut contenir des jetons `{w00107}` (remplacés à l'affichage par le `zh` du mot visé).
- `group.logic` peut contenir des plages `{w00026-w00030}` (rendues « N° 26–30 »).

### Groupe (`data/groups/l1.js` → `DATA.groups[]`)

```js
{ id: "pronoun", level: 1, title: "…", range: "N° 1 à 15", logic: "…",
  subgroups: [ { name: "…", words: ["w00001", …] } ] }
```

### Histoire (`data/stories/l1.js` → `DATA.stories[]`)

Récit linéaire : chaque nœud a **un seul** successeur.

```js
{ id: "l1", level: 1, title: "« Une journée à Pékin » (北京的一天)",
  nodes: [ { id: "l1s1", tag: "…", zh: "…", py: "…", fr: "…", next: "l1s2" },
           … { id: "l1s4", …, next: null } ],
  quiz: [ { id: "l1q1", q: "…", a: "…" } ] }
```

### Manifest (`data/manifest.js`)

```js
{ levels: [ { level: 1, code: "HSK1", words: "words/l1", groups: "groups/l1", stories: "stories/l1" } ] }
```

### Caractères

`data/characters.js` → `DATA.characters = { "汉": { pinyin, tone, definition, etymology, mnemonic } }`
(`data/chars/l1.js` uniquement si l'humain le demande, via un script dédié).
`data/storyLexiconOverrides.js` → `DATA.storyLexiconOverrides` : `{ zh: { py, fr, tag } }`, mots non dérivables ; un `tag` contenant « HSK 2 » place l'entrée hors niveau (surlignée `.story-above`).

## 4. Progression (`core/store.js`)

Clé `localStorage` : `hsk_progress_v2`.

```js
{ version: 2,
  learned: { "w00001": 1730000000000, … },   // id → date d'apprentissage
  settings: { statusTab: "all", catFilter: "all",
              hidePinyin: false, hideMeaning: false,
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
  - `words({level})`, `wordById(id)`, `groups(level)`,
  - `characters()`,
  - `openChar(ch)` (délègue à la feature `chars`),
  - `ui` : `createModal(…)` (core/ui-modal.js), `createWordPopover()` (core/ui-popover.js).
- `HSK.loadScript(url)` : injection `<script>` à la demande (hanzi-writer), promesse mémorisée.
- `HSK.lib.tones.detectTone(syllabe)` → 1..5 ; `HSK.lib.pinyin` : `colorizeSyllables(word)`, `displayPinyin(word)`, `hanziTones(word)` ; `HSK.lib.tokenizer.tokenize(texte, lexique[, clés])`.
- Routeur : routes `#/vocab`, `#/stories`, `#/reference` dérivées de `meta.route`/`meta.order` ; route par défaut `#/vocab`.
