#!/usr/bin/env node
// Renumérote le champ "ord" des mots d'un niveau : contigu (1..N), trié par
// groupe (cat) puis sous-groupe (sub) puis ancien ord. À relancer après tout
// ajout ou retrait de mots. Usage : node scripts/renumber-ord.mjs [--write] [niveau]
// Sans --write : simulation seule (rien n'est écrit).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const write = process.argv.includes('--write');
const args = process.argv.slice(2).filter((a) => a !== '--write');
const LEVEL = Number(args[0]) || 1;

// Chargement identique à scripts/validate-data.mjs : le VRAI registry.js dans un
// contexte simulé, puis le manifeste et les fichiers qu'il déclare.
const ctx = { document: {}, console };
ctx.window = ctx;
vm.createContext(ctx);
const run = (rel) => {
  const f = path.join(ROOT, rel);
  if (!fs.existsSync(f)) throw new Error(`fichier absent : ${rel}`);
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: rel });
};
run('core/registry.js');
run('data/manifest.js');
const M = ctx.DATA.manifest;
const lv = (M.levels || []).find((l) => l.level === LEVEL);
if (!lv) { console.error(`niveau ${LEVEL} introuvable dans le manifeste`); process.exit(1); }
for (const c of lv.chunks || []) run('data/' + c.file);
if (lv.groups) run('data/' + lv.groups);

// Ordre de référence : groupes puis sous-groupes, tels que déclarés dans groups/lN.js
const groupOrder = new Map();
const subOrder = new Map();
for (const g of ctx.DATA.groups.filter((g) => g.level === LEVEL)) {
  (g.subgroups || []).forEach((s, i) => {
    groupOrder.set(`${g.id}/${s.id}`, groupOrder.size);
    subOrder.set(`${g.id}/${s.id}`, i);
  });
}

const words = ctx.DATA.words.filter((w) => w.level === LEVEL);
const unknown = words.filter((w) => !groupOrder.has(`${w.cat}/${w.sub}`));
for (const w of unknown) console.warn(`⚠ cat/sub inconnus, envoyé à la fin : ${w.id} (${w.cat}/${w.sub})`);

const sorted = [...words].sort((a, b) => {
  const ka = `${a.cat}/${a.sub}`, kb = `${b.cat}/${b.sub}`;
  const oa = groupOrder.get(ka) ?? Number.MAX_SAFE_INTEGER;
  const ob = groupOrder.get(kb) ?? Number.MAX_SAFE_INTEGER;
  if (oa !== ob) return oa - ob;
  if (oa === Number.MAX_SAFE_INTEGER) return String(ka).localeCompare(String(kb)) || a.ord - b.ord;
  if (subOrder.get(ka) !== subOrder.get(kb)) return subOrder.get(ka) - subOrder.get(kb);
  return a.ord - b.ord;
});
const newOrd = new Map(sorted.map((w, i) => [w.id, i + 1]));
const changed = sorted.filter((w) => newOrd.get(w.id) !== w.ord);

console.log(`Niveau ${LEVEL} : ${words.length} mots, ${changed.length} ord à modifier${write ? '' : ' (simulation)'}.`);
for (const w of changed.slice(0, 15)) console.log(`  ${w.id} : ${w.ord} → ${newOrd.get(w.id)}`);
if (changed.length > 15) console.log(`  … et ${changed.length - 15} autre(s)`);

if (!write) { if (unknown.length) process.exitCode = 1; process.exit(); }

// Réécriture : uniquement "ord":N sur la ligne du mot (un mot par ligne), rien d'autre.
const files = (lv.chunks || []).map((c) => path.join(ROOT, 'data', c.file));
let written = 0;
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const out = lines.map((line) => {
    const m = line.match(/"id":"(w\d{5})"/);
    if (!m || !newOrd.has(m[1])) return line;
    const next = `"ord":${newOrd.get(m[1])}`;
    const replaced = line.replace(/"ord":\d+/, next);
    if (replaced !== line) written++;
    return replaced;
  });
  if (out.some((l, i) => l !== lines[i])) fs.writeFileSync(file, out.join('\n'));
}
console.log(`${written} ligne(s) de mot réécrite(s).`);
