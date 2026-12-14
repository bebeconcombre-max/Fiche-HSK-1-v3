# AGENTS.md — Guide pour agents de code

> **Contexte** : ce fichier s'adresse aux IA/agents qui modifient ce dépôt.
> Il décrit l'architecture, les dépendances entre fichiers et les pièges à éviter,
> afin de ne lire que les fichiers nécessaires à la tâche demandée.

## Application

Fiche de révision HSK 1 (150 mots), application **100 % statique** : HTML + CSS + JS,
**zéro build, zéro dépendance à installer, zéro framework, zéro fetch**. Ouvrir
`index.html` dans un navigateur (double-clic, `file://` fonctionne). Les modules
sont des scripts classiques (IIFE) partageant le namespace global `HSK` — pas
d'import/export, donc l'**ordre des `<script>` dans `index.html` est un contrat**
(voir `docs/CONTRACT.md`). Progression persistée en `localStorage` (clé
`hsk_progress_v2`, migration unique depuis `hsk1_learned_v1` — ne jamais
supprimer cette ancienne clé). Le tracé calligraphique charge hanzi-writer à la
demande depuis un CDN, avec fallback typographique KaiTi hors ligne.

## Carte des fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Coquille : header, toolbar, `<main id="view">`, `<template id="word-card-template">`, ordre des scripts. **Aucune logique, aucune donnée** |
| `core/registry.js` | Namespace `HSK`, registre des modules, helpers (`el`, `escHtml`, `debounce`, `loadScript`), `HSK.t()`, fabrique de contexte `createCtx` |
| `core/store.js` | Persistance `hsk_progress_v2` (`get`/`set`/`exportJSON`/`importJSON`/`reset`), migration `hsk1_learned_v1` |
| `core/router.js` | Routes `#/vocab`, `#/stories`, `#/reference` (montage/démontage des features) |
| `core/ui-modal.js` / `core/ui-popover.js` | Modale et popover réutilisables (`HSK.ui`) |
| `core/app.js` | Bootstrap : i18n de la coquille, progression, export/import, montage des features sans route |
| `i18n/fr.js` | Toutes les chaînes d'interface (`{level}`, `{count}`, `{done}`, `{pct}`, `{range}`, `{n}`) |
| `lib/tones.js`, `lib/pinyin.js`, `lib/tokenizer.js` | **Logique pure**, testable hors DOM |
| `lib/*.test.js` + `tests.html` | Tests : double-clic sur `tests.html` (sans Node) ou `node scripts/run-tests.mjs` (optionnel) |
| `features/vocab/` | Cartes, recherche (insensible aux accents), onglets, filtre catégorie, flou, progression |
| `features/stories/` | Histoire tokenisée cliquable, popover, quiz, surlignage des mots HSK 2 |
| `features/reference/` | 3 schémas SVG (tons, espace, syntaxe), plages « N° X–Y » dérivées des données |
| `features/chars/` | Modale caractère : calligraphie hanzi-writer, repli KaiTi, étymologie, mots utilisant le caractère |
| `data/` | **Données pures générées** (`words/`, `groups/`, `stories/`, `manifest.js`) + `characters.js`, `storyLexiconOverrides.js` |
| `scripts/migrate-l1.mjs` | Génère `data/` depuis `legacy/` — **ne jamais éditer `data/` à la main** |
| `scripts/validate-data.mjs` | Valide `data/` (ids, références, jetons, couverture caractères) |
| `legacy/` | Copie figée de l'ancienne version monolithique (référence uniquement) |
| `docs/CONTRACT.md`, `docs/MIGRATION.md` | Contrats de formats / ordre de chargement, suivi de migration |

## Règles de dépendance — quels fichiers lire selon la tâche

| Tâche | Fichiers nécessaires | Fichiers inutiles |
|---|---|---|
| Ajouter / modifier un **mot** | régénérer via `scripts/migrate-l1.mjs` (jamais à la main dans `data/`) | le reste |
| Modifier l'**étymologie / ton / mnémo d'un caractère** | `data/characters.js` | les autres |
| Modifier un **style, couleur, responsive** | `styles/tokens.css`, `styles/base.css` ou le `*.css` de la feature concernée | `data/` |
| Modifier une **chaîne d'interface** | `i18n/fr.js` | `data/` |
| Modifier un **comportement** (recherche, filtre, modale, popover) | la feature concernée + `index.html` (IDs) + `core/registry.js` (helpers) | `data/` |
| Ajouter un **mot de l'histoire** non dérivable | `data/storyLexiconOverrides.js` | les autres |
| Ajouter un **test** de logique pure | `lib/*.test.js` (cas partagés navigateur/Node) | le reste |

## Pièges à connaître

1. **Tout est dérivé** : compteurs, lexique de l'histoire, plages « N° X–Y » des
   schémas et titres sont calculés depuis `data/`. **Ne jamais coder en dur
   « 150 »** ni dupliquer pinyin/traductions.
2. **Namespace `HSK`** : chaque module est une IIFE qui enregistre ses API dans
   `HSK` (registre, `HSK.lib`, `HSK.store`, `HSK.ui`, `HSK.router`, `HSK.vocab`).
   Les features accèdent aux données et services via le contexte passé à
   `mount(view, ctx)` (`ctx.t`, `ctx.words`, `ctx.store`, `ctx.openChar`…).
3. **Pas d'`innerHTML` sur les données** : cartes rendues par clonage de
   `<template id="word-card-template">` rempli en `textContent`. Exceptions
   assumées : balisage statique de confiance (SVG des schémas, HTML i18n de la
   légende, notes pédagogiques des groupes).
4. **Couleurs des tons** : uniquement en variables CSS (`--tone-*` dans
   `styles/tokens.css`). Le JS ne porte que le numéro de ton (1–5).
5. **localStorage protégé** : toujours passer par `HSK.store` (try/catch intégrés).
   Clé `hsk_progress_v2` ; `hsk1_learned_v1` n'est lue qu'une fois (migration) et
   jamais supprimée.
6. **Accessibilité** : la barre de progression porte `role="progressbar"` avec
   `aria-valuenow`/`aria-valuemax` mis à jour dans `core/app.js` — ne pas les retirer.
7. **Ordre de chargement** : `core/registry.js` → `i18n/fr.js` → `data/manifest.js`
   → données → `lib/` → `core/store.js` → `core/ui-*.js` → `core/router.js` →
   features (vocab, stories, reference, chars) → `core/app.js`. Tout nouveau
   module doit respecter les dépendances de ce contrat.
8. **Routes** : une feature a `meta.route` (`#/…`) ou pas (montée unique au
   bootstrap, comme `chars`). `body[data-route]` masque les contrôles
   `.vocab-only` hors de la route vocabulaire.
9. **Tests** : `tests.html` fonctionne en double-clic sans Node ; les mêmes cas
   passent sous Node via `scripts/run-tests.mjs` (optionnel).

## Étendre vers HSK 2

1. Écrire un script de migration `scripts/migrate-l2.mjs` sur le modèle de
   `migrate-l1.mjs` pour générer `data/words/l2.js`, `data/groups/l2.js`,
   `data/stories/l2.js`, puis les référencer dans `data/manifest.js`.
2. Les features itèrent sur `ctx.words({ level })` / `ctx.groups(level)` /
   `ctx.stories(level)` : aucune logique à dupliquer.
3. Compléter l'étymologie des nouveaux caractères dans `data/characters.js`.
