#!/usr/bin/env node
// Validation des données (schéma : docs/CONTRACT.md). Usage : node scripts/validate-data.mjs
// Charge le VRAI core/registry.js dans un contexte simulé, puis data/manifest.js et tous les fichiers
// qu'il déclare : les données sont validées exactement comme l'app les enregistre.
// Code de sortie 1 si au moins une ERREUR (les AVERTISSEMENTS n'échouent pas).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

const ctx = { document: {}, console };
ctx.window = ctx;
vm.createContext(ctx);
const run = (rel) => {
  const f = path.join(ROOT, rel);
  if (!fs.existsSync(f)) { err(`fichier absent : ${rel}`); return false; }
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: rel }); return true; }
  catch (e) { err(`${rel} : ${e.message}`); return false; }
};
run('core/registry.js');
if (!run('data/manifest.js') || !ctx.DATA.manifest) { console.error(errors.join('\n') || 'manifest illisible'); process.exit(1); }
const M = ctx.DATA.manifest;
if (M.schema !== 2 || !Array.isArray(M.levels) || !M.levels.length) err('manifest : schema:2 et levels[] requis');
for (const lv of M.levels || []) {
  for (const c of lv.chunks || []) run('data/' + c.file);
  if (lv.groups) run('data/' + lv.groups);
  if (lv.stories) run('data/' + lv.stories);
}
run('data/characters.js');
run('data/storyLexiconOverrides.js');
const D = ctx.DATA;

const HAN = /[㐀-鿿]/;
const NOTE = /\bPDF\b|restaur[ée]e?s?\b(?!ant)|corrig[ée]\s+vs|TODO|FIXME/i;
const TONE = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
const POS = new Set(['n', 'v', 'adj', 'adv', 'pron', 'num', 'mw', 'prep', 'conj', 'part', 'interj', 'expr', 'aux', 'pref']);
const outsideParens = (s) => s.replace(/\([^)]*\)/g, '');
const hanCount = (s) => [...s.replace(/[^㐀-鿿]/g, '')].length;
const bare = (s) => s.replace(/[\s'’]+/g, '');

// ---- manifeste <-> lots ----
let noPos = 0;
const ids = new Map();
const ords = new Set();
const refs = [];
const wordsByLevel = {};
for (const w of D.words) (wordsByLevel[w.level] ||= []).push(w);
for (const lv of M.levels || []) {
  const total = (lv.chunks || []).reduce((a, c) => a + c.count, 0);
  const got = (wordsByLevel[lv.level] || []).length;
  if (total !== got) err(`niveau ${lv.level} : manifeste annonce ${total} mots, ${got} chargés`);
}

// ---- mots ----
const checkForm = (at, form, label) => {
  if (!form.zh || !form.py) err(`${at} : ${label} sans zh/py`);
  if (!Array.isArray(form.syl) || !form.syl.length || form.syl.some((s) => typeof s !== 'string' || !s)) { err(`${at} : ${label}.syl doit être un tableau de syllabes`); return; }
  if (bare(form.syl.join('')) !== bare(form.py)) err(`${at} : ${label}.syl [${form.syl}] ≠ py « ${form.py} »`);
  if (form.syl.length !== hanCount(form.zh) && !(/儿$/.test(form.zh) && form.syl.length === hanCount(form.zh) - 1)) warn(`${at} : ${label} ${form.syl.length} syllabes pour ${hanCount(form.zh)} caractères`);
  if (!TONE.test(form.py) && !/^[a-züv'’\s]+$/.test(form.py)) err(`${at} : ${label}.py suspect « ${form.py} »`);
};
for (const w of D.words) {
  const at = `${w.id}(${w.zh})`;
  if (!/^w\d{5}$/.test(w.id || '')) err(`${at} : id invalide`);
  if (ids.has(w.id)) err(`${at} : id dupliqué`);
  ids.set(w.id, w);
  if (!Number.isInteger(w.level) || w.level < 1 || w.level > 10) err(`${at} : level hors 1..10`);
  if (!Number.isInteger(w.ord)) err(`${at} : ord manquant`);
  const k = `${w.level}:${w.ord}`;
  if (ords.has(k)) err(`${at} : ord ${w.ord} dupliqué au niveau ${w.level}`);
  ords.add(k);
  for (const f of ['zh', 'py', 'fr', 'en', 'cat']) if (!w[f]) err(`${at} : champ « ${f} » manquant`);
  if (w.zh && !HAN.test(w.zh)) err(`${at} : zh sans caractère chinois`);
  if (/[()（）]/.test(w.zh || '')) err(`${at} : parenthèses dans zh : utiliser le champ alt`);
  checkForm(at, w, 'mot');
  if (w.alt) checkForm(at, w.alt, 'alt');
  if (w.pos == null) noPos++; else if (!POS.has(w.pos)) err(`${at} : pos « ${w.pos} » inconnu`);
  if (!Array.isArray(w.tags)) err(`${at} : tags doit être un tableau`);
  if (w.hsk3 != null && w.hsk3 !== 0 && w.hsk3 !== 1) err(`${at} : hsk3 « ${w.hsk3} » invalide (0 ou 1 uniquement, facultatif)`);
  for (const f of ['fr', 'en', 'tip']) {
    const v = w[f];
    if (typeof v !== 'string') continue;
    if (f !== 'tip' && HAN.test(outsideParens(v))) err(`${at} : chinois dans « ${f} » : ${v}`);
    if (NOTE.test(v)) err(`${at} : note interne visible dans « ${f} » : ${v}`);
  }
  if (/\s{2,}|\bqu'(?=[bcdfghjklmnpqrstvwxz])/i.test(w.fr || '')) err(`${at} : élision ou espaces suspects dans fr : ${w.fr}`);
  for (const m of (w.tip || '').matchAll(/\{(w\d{5})\}/g)) refs.push([at, m[1]]);
  if (!Array.isArray(w.ex) || !w.ex.length) err(`${at} : ex doit contenir au moins un exemple`);
  else for (const [i, e] of w.ex.entries()) {
    if (!e.zh || !e.py || !e.fr) { err(`${at} : ex[${i}] incomplet (zh, py, fr)`); continue; }
    if (!e.zh.includes(w.zh) && !(w.alt && e.zh.includes(w.alt.zh))) warn(`${at} : ex[${i}] « ${e.zh} » ne contient pas le mot`);
    if (HAN.test(outsideParens(e.fr))) err(`${at} : ex[${i}].fr contient du chinois : ${e.fr}`);
    if (NOTE.test(e.fr)) err(`${at} : ex[${i}].fr note interne`);
  }
}
for (const [at, id] of refs) if (!ids.has(id)) err(`${at} : renvoi {${id}} vers un mot inexistant`);

// ---- groupes (cat / sub) ----
for (const lv of M.levels || []) {
  const groups = D.groups.filter((g) => g.level === lv.level);
  const cats = new Set(groups.map((g) => g.id));
  const subs = new Set(groups.flatMap((g) => g.subgroups.map((s) => `${g.id}/${s.id}`)));
  const used = new Set();
  for (const w of wordsByLevel[lv.level] || []) {
    if (groups.length && !cats.has(w.cat)) err(`${w.id} : cat « ${w.cat} » absente de ${lv.groups}`);
    if (groups.length && !subs.has(`${w.cat}/${w.sub}`)) err(`${w.id} : sub « ${w.sub} » absente de la catégorie « ${w.cat} »`);
    used.add(`${w.cat}/${w.sub}`);
  }
  for (const s of subs) if (!used.has(s)) warn(`sous-groupe sans mot : ${s}`);
  for (const g of groups) {
    for (const sg of g.subgroups) if (sg.words) err(`groupe ${g.id}/${sg.id} : « words » interdit (les mots portent cat + sub)`);
    for (const m of g.logic.matchAll(/\{(w\d{5})(?:-(w\d{5}))?\}/g))
      for (const id of [m[1], m[2]].filter(Boolean)) if (!ids.has(id)) err(`groupe ${g.id} : renvoi {${id}} inexistant`);
  }
}

// ---- histoires ----
for (const s of D.stories) {
  const nodeIds = new Set(s.nodes.map((n) => n.id));
  if (!Array.isArray(s.quiz) || !s.quiz.length) warn(`histoire ${s.id} : quiz vide`);
  for (const q of s.quiz || []) if (!q.q || !q.a) err(`histoire ${s.id} : question/réponse incomplète (${q.id})`);
  for (const n of s.nodes) if (n.next && !nodeIds.has(n.next)) err(`histoire ${s.id} : next « ${n.next} » inconnu (${n.id})`);
}

// ---- caractères et lexique d'histoire ----
const known = D.characters || {};
const missing = new Set();
for (const w of D.words) for (const ch of w.zh + (w.alt ? w.alt.zh : '')) if (HAN.test(ch) && !known[ch]) missing.add(ch);
if (missing.size) warn(`${missing.size} caractère(s) sans fiche d'inspection : ${[...missing].join('')}`);
for (const [zh, info] of Object.entries(D.storyLexiconOverrides || {})) if (!info.py || !info.fr || !info.tag) err(`override « ${zh} » : champ manquant`);

// ---- rapport ----
const unrev = (M.levels || []).flatMap((l) => l.chunks).filter((c) => !c.reviewed).length;
console.log(`${D.words.length} mots, ${(M.levels || []).length} niveau(x), ${unrev} lot(s) non relu(s).`);
if (noPos) console.log(`~ ${noPos} mot(s) sans « pos » (requis pour les distracteurs de quiz)`);
if (warns.length) { console.log(`\n${warns.length} avertissement(s) :`); for (const w of warns.slice(0, 15)) console.log('  ~ ' + w); if (warns.length > 15) console.log(`  … et ${warns.length - 15} autre(s)`); }
if (errors.length) { console.log(`\n${errors.length} ERREUR(S) :`); for (const e of errors) console.log('  ✗ ' + e); process.exit(1); }
console.log('\nAucune erreur.');
