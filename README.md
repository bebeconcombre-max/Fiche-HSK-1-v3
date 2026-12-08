# Fiche de Révision Intelligente — HSK 1 (150 mots)

Application statique d'apprentissage du vocabulaire HSK 1 : cartes de vocabulaire,
progression persistée, histoire de synthèse cliquable, inspection calligraphique
des caractères (ordre des traits via [hanzi-writer](https://hanziwriter.org/)).

## Structure

```
index.html                        Page (structure sémantique, charge les scripts)
styles.css                        Styles organisés en sections commentées + variables
app.js                            Logique métier + interface (IIFE, portée isolée)
data/
  characters.js                   Base d'inspection des caractères (étymologie, tons, mnémos)
  storyLexiconOverrides.js        Lexique de l'histoire : entrées non dérivables
                                  (mots composés, HSK 2, tags spécifiques)
```

## Architecture

- **Source unique de vérité** : le tableau `categories` (dans `app.js`) décrit les
  150 mots. Le compteur de progression, le lexique de l'histoire et les mots
  cliquables en sont dérivés automatiquement.
- **Séparation données / logique / interface** : les données vivent dans `data/`,
  les fonctions pures (tons, pinyin, tokenisation, filtre) sont séparées du rendu
  DOM. Les cartes sont rendues via un `<template>` cloné (aucune donnée injectée
  non échappée).
- **Configuration centralisée** : `CONFIG` (dans `app.js`) porte le niveau
  (`level`) et la clé de stockage ; le titre de page en est dérivé.
- **Persistance** : `localStorage` clé `hsk1_learned_v1` (lecture/sauvegarde
  protégées, tolère un stockage corrompu ou indisponible).

## Utilisation

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
npx serve .
```

Aucune dépendance à installer ; `hanzi-writer` est chargé depuis un CDN avec
fallback typographique (KaiTi) hors ligne.

## Étendre (HSK 2…)

- Ajouter des mots dans `categories` (`app.js`) : cartes, exemples, lexique et
  progression suivent automatiquement.
- Compléter l'étymologie des nouveaux caractères dans `data/characters.js`
  (`{ pinyin, tone, definition, etymology, mnemonic }`).
- Les mots composés de l'histoire non dérivables vont dans
  `data/storyLexiconOverrides.js`.
