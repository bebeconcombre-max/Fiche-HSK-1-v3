#!/usr/bin/env node
// Migration ponctuelle (HISTORIQUE) : legacy/app.legacy.js -> données du niveau 1 au format de docs/CONTRACT.md.
//   data/words/l1/p01.js   150 mots, liste plate, 1 mot par ligne
//   data/groups/l1.js      catégories + sous-groupes + notes « Lien logique » (sans liste de mots)
//   data/manifest.js       niveaux et lots
// Une fois exécuté, data/ devient la SOURCE DE VÉRITÉ et s'édite directement (puis validate-data.mjs).
// Garde-fou : le script refuse d'écraser des données existantes sans --force.
// Usage : node scripts/migrate-l1.mjs [--force]
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const force = process.argv.includes('--force');
const target = path.join(root, 'data/words/l1/p01.js');
if (fs.existsSync(target) && !force) {
  console.error('data/words/l1/p01.js existe déjà : les données sont la source de vérité, rien n\'est écrit. (--force pour écraser)');
  process.exit(1);
}
const src = fs.readFileSync(path.join(root, 'legacy/app.legacy.js'), 'utf8');

// ---------- 1. Extraction depuis le legacy (rien n'est recopié à la main) ----------
const cut = (from, to) => {
  const a = src.indexOf(from);
  assert(a >= 0, `repère introuvable dans app.legacy.js : ${from}`);
  const b = src.indexOf(to, a);
  assert(b >= 0, `repère introuvable dans app.legacy.js : ${to}`);
  return src.slice(a, b);
};
const categories = new Function(
  (cut('const categories = [', '\n];') + '\n]').replace('const categories = ', 'return ')
)();
const splitPinyin = new Function(
  cut('function splitPinyinSyllables', 'function formatHanziWithTones') + '\nreturn splitPinyinSyllables;'
)();

// ---------- 2. Corrections de contenu (chacune est vérifiée avant application) ----------
const TIP_FIXES = [ // [n, ancien, nouveau, note interne facultative]
  [6, '添加 儿 (-r)', 'Ajouter 儿 (-r)'],
  [7, '添加 儿 (-r)', 'Ajouter 儿 (-r)'],
  [16, ' (Restauré du PDF source).', '', 'Restauré du PDF source'],
  [34, 'Souvent encadré avec 了 : 太太 / 太过了！', 'Souvent suivi de 了 : 太好了！'],
  [55, 'Note : le tableau PDF écrit 里 avec le pinyin lǐmiàn (里 ou 里面).', '里 (intérieur) + 面 (face/côté).', 'Ancienne tip : note sur le tableau PDF source (里 ou 里面)'],
  [120, '(Caractère restauré du PDF). ', '', 'Caractère restauré du PDF'],
  [122, '(Caractère restauré du PDF). ', '', 'Caractère restauré du PDF'],
  [132, '我在家北京', '我住在北京'],
  [147, ' (Corrigé vs PDF).', '', 'Corrigé par rapport au PDF source'],
  [148, ' (Corrigé vs PDF).', '', 'Corrigé par rapport au PDF source'],
];
const EX_FIXES = [ // [n, champ, ancien, nouveau] — appliqué au premier exemple du mot
  [11, 'fr', "Qu'manges-tu ?", 'Que manges-tu ?'],
  [67, 'zh', '十分。', '十分钟。'],
  [67, 'py', 'Shí fēn.', 'Shí fēnzhōng.'],
];
const TITLE_FIXES = { 'Noms (Organisés en 6 Familles Thématiques Logiques)': 'Noms (par familles thématiques)' };
const NAME_FIXES = { 'Les 9 Adjectifs du HSK 1': 'Adjectifs' };

// ---------- 3. Aplatissement ----------
const pad = (n) => 'w' + String(n).padStart(5, '0');
const PAREN_PAIR = /^(.+?)\s*\((.+)\)$/;
const syl = (py) => splitPinyin(py);

function buildWord(w, cat, sub) {
  let { zh, py } = w;
  let alt;
  const mz = zh.match(PAREN_PAIR);
  if (mz) {
    const mp = py.match(PAREN_PAIR);
    assert(mp, `n°${w.n} : zh avec variante mais py sans variante`);
    alt = { zh: mz[2], py: mp[2], syl: syl(mp[2]) };
    zh = mz[1];
    py = mp[1];
  }
  return { id: pad(w.n), level: 1, ord: w.n, zh, alt, py, syl: syl(py), fr: w.fr, en: w.en, pos: null, cat, sub,
    tip: w.tip, note: undefined, hsk2: 1, tags: [], ex: [] };
}

function parseExample(str) {
  const i = str.indexOf(':');
  assert(i > 0, `exemple illisible : ${str}`);
  const key = str.slice(0, i).trim();
  const rest = str.slice(i + 1).trim();
  const p = rest.indexOf('(');
  assert(p > 0, `exemple sans traduction : ${str}`);
  const zh = rest.slice(0, p).replace(/\s+/g, '');
  const m = rest.slice(p).match(/^\(([\s\S]*)\)\s*$/);
  assert(m, `parenthèses d'exemple illisibles : ${str}`);
  const d = m[1].indexOf(' - ');
  assert(d > 0, `séparateur « - » absent : ${str}`);
  return { key, ex: { zh, py: m[1].slice(0, d).trim(), fr: m[1].slice(d + 3).trim() } };
}

const words = [];
const groups = [];
for (const cat of categories) {
  const title = cat.title.replace(/^\d+\.\s*/, '');
  const g = { id: cat.id, level: 1, title: TITLE_FIXES[title] || title, logic: cat.logic, subgroups: [] };
  cat.subgroups.forEach((sg, si) => {
    const subId = `${cat.id}-${si + 1}`;
    // La plage « (44–55) » est calculée à l'affichage : jeton {range} dans le nom.
    const raw = sg.name.replace(/\s*\(\d+[–-]\d+\)/, ' {range}').replace(/\s+/g, ' ').trim();
    g.subgroups.push({ id: subId, name: NAME_FIXES[raw.replace(' {range}', '')] ? NAME_FIXES[raw.replace(' {range}', '')] + ' {range}' : raw });
    const sw = sg.words.map((w) => buildWord(w, cat.id, subId));
    (sg.examples || []).forEach((str, idx) => {
      const { key, ex } = parseExample(str);
      const target = sw.find((x) => x.zh === key || (x.alt && x.zh + ' (' + x.alt.zh + ')' === key));
      assert(target, `exemple « ${key} » : aucun mot correspondant dans « ${sg.name} »`);
      assert.equal(target, sw[idx], `exemple « ${key} » : l'appariement par clé diffère de l'ancien appariement par index`);
      target.ex.push(ex);
    });
    words.push(...sw);
  });
  groups.push(g);
}

// ---------- 4. Corrections ----------
const byOrd = new Map(words.map((w) => [w.ord, w]));
for (const [n, from, to, note] of TIP_FIXES) {
  const w = byOrd.get(n);
  assert(w.tip.includes(from), `n°${n} : texte à corriger introuvable : « ${from} »`);
  w.tip = w.tip.replace(from, to).trim();
  if (note) w.note = w.note ? `${w.note} ; ${note}` : note;
}
for (const [n, field, from, to] of EX_FIXES) {
  const ex = byOrd.get(n).ex[0];
  assert(ex && ex[field] === from, `n°${n} : exemple.${field} attendu « ${from} », trouvé « ${ex && ex[field]} »`);
  ex[field] = to;
}
// Renvois « 不客气 (107) » -> {w00107}, vérifiés contre le mot visé
for (const w of words) {
  w.tip = w.tip.replace(/([一-鿿]+)\s*\((\d{1,3})\)/g, (all, zh, n) => {
    const t = byOrd.get(Number(n));
    assert(t && t.zh === zh, `n°${w.ord} : renvoi « ${all} » ne correspond pas au mot n°${n}`);
    return `{${pad(Number(n))}}`;
  });
}
// Plages « (26–30) » dans les notes de catégorie -> {w00026-w00030}
for (const g of groups) {
  g.logic = g.logic.replace(/\((\d+)[–-](\d+)\)/g, (all, a, b) => {
    assert(byOrd.has(Number(a)) && byOrd.has(Number(b)), `plage hors limites : ${all}`);
    return `({${pad(Number(a))}-${pad(Number(b))}})`;
  });
}

// ---------- 5. Assertions globales ----------
assert.equal(words.length, 150, 'il doit y avoir 150 mots');
assert.deepEqual(words.map((w) => w.ord).sort((a, b) => a - b), Array.from({ length: 150 }, (_, i) => i + 1), 'n doit couvrir exactement 1..150');
for (const [n, zh] of Object.entries({ 1: '我', 98: '东西', 107: '不客气', 144: '小', 150: '漂亮' })) assert.equal(byOrd.get(Number(n)).zh, zh, `contrôle n°${n}`);
assert(words.every((w) => w.ex.length > 0), 'chaque mot doit avoir un exemple');

// ---------- 6. Écriture ----------
const write = (rel, text) => {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  console.log(`écrit  ${rel}  (${(Buffer.byteLength(text) / 1024).toFixed(1)} Ko)`);
};
write('data/words/l1/p01.js',
  `// HSK niveau 1 (hérité de la fiche HSK 2.0), lot 01. Un mot par ligne. Schéma : docs/CONTRACT.md\n` +
  `HSK.addWords("l1-p01", [\n${words.map((w) => '  ' + JSON.stringify(w)).join(',\n')}\n]);\n`);
write('data/groups/l1.js',
  `// Structure éditoriale du niveau 1. Les mots portent cat + sub ; aucune liste de mots ici.\n` +
  `// Jetons : {range} (nom de sous-groupe) = « (a–b) » calculé ; {w00107} = hanzi du mot ; {w00026-w00030} = « N° 26–30 ».\n` +
  `HSK.addGroups(1, ${JSON.stringify(groups, null, 1)});\n`);
write('data/manifest.js',
  `// Niveaux et lots de données. Un nouveau lot = une entrée ici (chargé à la demande, aucune balise <script>).\n` +
  `// reviewed:true UNIQUEMENT après relecture humaine du lot.\n` +
  `HSK.setManifest(${JSON.stringify({
    schema: 2,
    levels: [{ level: 1, code: 'HSK1',
      chunks: [{ id: 'l1-p01', file: 'words/l1/p01.js', count: words.length, reviewed: false, source: 'legacy-hsk2.0-l1' }],
      groups: 'groups/l1.js', stories: 'stories/l1.js' }],
  }, null, 2)});\n`);
console.log(`\nOK : ${words.length} mots, ${groups.length} catégories, ${groups.reduce((a, g) => a + g.subgroups.length, 0)} sous-groupes.`);
console.log(`Notes internes : n° ${words.filter((w) => w.note).map((w) => w.ord).join(', ')} | variantes (alt) : n° ${words.filter((w) => w.alt).map((w) => w.ord).join(', ')}`);
