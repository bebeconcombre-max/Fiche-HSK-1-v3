#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
ctx.window = ctx;
vm.createContext(ctx);

const FILES = ['manifest.js', 'words/l1.js', 'groups/l1.js', 'stories/l1.js', 'characters.js', 'storyLexiconOverrides.js'];
for (const f of FILES) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'), ctx, { filename: f });
}

const DATA = ctx.window.DATA;
const errors = [];
const warnings = [];

if (!DATA.manifest || !Array.isArray(DATA.manifest.levels) || !DATA.manifest.levels.length) {
  errors.push('manifest.js : DATA.manifest.levels manquant ou vide');
}

const words = DATA.words || [];
if (words.length !== 150) errors.push(`words : ${words.length} mots au lieu de 150`);
const seenIds = new Set();
const seenNums = new Set();
for (const w of words) {
  const expectedId = 'w' + String(w.n).padStart(5, '0');
  if (w.id !== expectedId) errors.push(`word n°${w.n} : id "${w.id}" ≠ "${expectedId}"`);
  if (seenIds.has(w.id)) errors.push(`word : id dupliqué ${w.id}`);
  if (seenNums.has(w.n)) errors.push(`word : numéro dupliqué ${w.n}`);
  seenIds.add(w.id);
  seenNums.add(w.n);
  if (!Array.isArray(w.syl) || !w.syl.length || w.syl.some((s) => !s)) errors.push(`word ${w.id} : syl invalide`);
  if (w.level !== 1) errors.push(`word ${w.id} : level ≠ 1`);
  if (!w.zh || !w.py || !w.fr) errors.push(`word ${w.id} : champ zh/py/fr manquant`);
}

const groups = DATA.groups || [];
if (groups.length !== 6) errors.push(`groups : ${groups.length} groupes au lieu de 6`);
const referenced = new Set();
for (const g of groups) {
  if (g.level !== 1) errors.push(`group ${g.id} : level ≠ 1`);
  for (const sg of g.subgroups) {
    for (const id of sg.words) {
      referenced.add(id);
      if (!seenIds.has(id)) errors.push(`group ${g.id} : id inconnu ${id}`);
    }
  }
}
if (referenced.size !== words.length) errors.push(`groups : ${referenced.size} mots référencés ≠ ${words.length}`);

const numById = Object.fromEntries(words.map((w) => [w.id, w.n]));
const tokenRe = /\{w(\d{5})(?:-w(\d{5}))?\}/g;
const checkTokens = (owner, text) => {
  let m;
  while ((m = tokenRe.exec(text))) {
    for (const id of ['w' + m[1], m[2] ? 'w' + m[2] : null]) {
      if (id && !seenIds.has(id)) errors.push(`${owner} : jeton ${id} inconnu`);
    }
  }
  tokenRe.lastIndex = 0;
};
for (const w of words) checkTokens(`tip ${w.id}`, w.tip || '');
for (const g of groups) checkTokens(`logic ${g.id}`, g.logic || '');

const stories = DATA.stories || [];
if (!stories.length) errors.push('stories : aucune histoire');
const nodeIds = new Set();
for (const s of stories) {
  s.nodes.forEach((n) => nodeIds.add(n.id));
  if (!Array.isArray(s.quiz) || !s.quiz.length) warnings.push(`story ${s.id} : quiz vide`);
  for (const q of s.quiz) {
    if (!q.q || !q.a) errors.push(`story ${s.id} : question/réponse incomplète (${q.id})`);
  }
}
for (const s of stories) {
  for (const n of s.nodes) {
    if (n.next && !nodeIds.has(n.next)) errors.push(`story ${s.id} : next "${n.next}" inconnu (${n.id})`);
  }
}

const chars = DATA.characters || {};
for (const w of words) {
  const zhMain = w.zh.replace(/\s*\(.*\)\s*/, '');
  for (const ch of zhMain) {
    if (!/[\u4e00-\u9fff]/.test(ch)) continue;
    if (!chars[ch]) warnings.push(`word ${w.id} : pas de données d'inspection pour « ${ch} »`);
  }
}

const overrides = DATA.storyLexiconOverrides || {};
for (const [zh, info] of Object.entries(overrides)) {
  if (!info.py || !info.fr || !info.tag) errors.push(`override « ${zh} » : champ manquant`);
}

if (errors.length) {
  console.error(`${errors.length} erreur(s) :`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
for (const w of warnings) console.warn('⚠ ' + w);
console.log('Aucune erreur', warnings.length ? `(${warnings.length} avertissement(s))` : '');
