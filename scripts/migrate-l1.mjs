#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LEGACY_APP = path.join(ROOT, 'legacy', 'app.legacy.js');
const LEGACY_HTML = path.join(ROOT, 'legacy', 'index.legacy.html');
const DATA_DIR = path.join(ROOT, 'data');

const pad5 = (n) => 'w' + String(n).padStart(5, '0');
const stripTags = (s) => s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

function extractCategories() {
  const src = fs.readFileSync(LEGACY_APP, 'utf8');
  const start = src.indexOf('const categories = ');
  const end = src.indexOf('const HSK_WORDS_COUNT');
  if (start === -1 || end === -1) throw new Error('categories introuvables dans app.legacy.js');
  const ctx = {};
  vm.createContext(ctx);
  return vm.runInContext(src.slice(start, end) + '\ncategories;', ctx);
}

function extractExplicitMap() {
  const src = fs.readFileSync(LEGACY_APP, 'utf8');
  const marker = 'const explicitMap = {';
  const start = src.indexOf(marker);
  const end = src.indexOf('\n  };', start);
  if (start === -1 || end === -1) throw new Error('explicitMap introuvable');
  const inner = src.slice(start + marker.length, end);
  return vm.runInNewContext('({' + inner + '})', {});
}

function splitPinyinSyllables(py, explicitMap) {
  if (explicitMap[py]) return explicitMap[py];
  return py.split(/\s+/).filter(Boolean);
}

function cleanTip(tip) {
  return String(tip)
    .replace(/\s*\((?:Restaur\u00e9 du PDF source|Caract\u00e8re restaur\u00e9 du PDF|Corrig\u00e9 vs PDF)\)\.?/g, '')
    .replace('le tableau PDF', 'le tableau officiel')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildWords(categories, explicitMap) {
  const words = [];
  for (const cat of categories) {
    for (const sg of cat.subgroups) {
      sg.words.forEach((w, idx) => {
        words.push({
          id: pad5(w.n),
          n: w.n,
          level: 1,
          cat: cat.id,
          group: sg.name,
          zh: w.zh,
          syl: splitPinyinSyllables(w.py, explicitMap),
          py: w.py,
          fr: w.fr,
          en: w.en,
          tip: cleanTip(w.tip),
          example: sg.examples ? sg.examples[idx] : null,
        });
      });
    }
  }
  words.sort((a, b) => a.n - b.n);
  return words;
}

function buildGroups(categories) {
  return categories.map((cat) => ({
    id: cat.id,
    level: 1,
    title: cat.title,
    range: cat.range,
    logic: cat.logic
      .replace('(26\u201330)', '{w00026-w00030}')
      .replace('(31\u201336)', '{w00031-w00036}')
      .replace('(56\u201369)', '{w00056-w00069}'),
    subgroups: cat.subgroups.map((sg) => ({
      name: sg.name,
      words: sg.words.map((w) => pad5(w.n)),
    })),
  }));
}

function extractStories() {
  const html = fs.readFileSync(LEGACY_HTML, 'utf8');
  const section = html.slice(html.indexOf('id="storySection"'));
  const titleMatch = section.match(/<h2>[\s\S]*?:\s*(.*?)<\/h2>/);
  const title = titleMatch ? stripTags(titleMatch[1]) : 'Histoire HSK 1';

  const quizMatch = section.match(/<div class="story-quiz">([\s\S]*?)<\/ol>/);
  const quiz = [];
  if (quizMatch) {
    const liRe = /<li>([\s\S]*?)<\/li>/g;
    let li;
    while ((li = liRe.exec(quizMatch[1]))) {
      const ansMatch = li[1].match(/<span class="quiz-ans">([\s\S]*?)<\/span>/);
      quiz.push({
        id: 'l1q' + (quiz.length + 1),
        q: stripTags(li[1].split('\u2192')[0]),
        a: ansMatch ? stripTags(ansMatch[1]) : '',
      });
    }
  }

  const tags = [];
  const tagRe = /<span class="story-tag">([\s\S]*?)<\/span>/g;
  let m;
  while ((m = tagRe.exec(section))) tags.push(stripTags(m[1]));

  const zhList = [];
  const zhRe = /<div class="story-zh">([\s\S]*?)<\/div>/g;
  while ((m = zhRe.exec(section))) zhList.push(stripTags(m[1]));
  const pyList = [];
  const pyRe = /<div class="story-py">([\s\S]*?)<\/div>/g;
  while ((m = pyRe.exec(section))) pyList.push(stripTags(m[1]));
  const frList = [];
  const frRe = /<div class="story-fr">([\s\S]*?)<\/div>/g;
  while ((m = frRe.exec(section))) frList.push(stripTags(m[1]));

  const count = Math.min(tags.length, zhList.length, pyList.length, frList.length);
  const nodes = [];
  for (let i = 0; i < count; i++) {
    nodes.push({ id: 'l1s' + (i + 1), tag: tags[i], zh: zhList[i], py: pyList[i], fr: frList[i], next: i + 1 < count ? 'l1s' + (i + 2) : null });
  }
  return { title, nodes, quiz };
}

function writeFile(file, value, header) {
  const body = Array.isArray(value)
    ? value.map((item) => JSON.stringify(item)).join(',\n')
    : JSON.stringify(value, null, 2);
  const tail = Array.isArray(value) ? '\n];\n' : '\n';
  fs.writeFileSync(file, header + '\n' + body + tail, 'utf8');
  console.log('écrit', path.relative(ROOT, file), '-', Array.isArray(value) ? value.length + ' entrées' : '');
}

const categories = extractCategories();
const explicitMap = extractExplicitMap();
const words = buildWords(categories, explicitMap);
const groups = buildGroups(categories);
const { title, nodes, quiz } = extractStories();
const manifest = {
  levels: [
    { level: 1, code: 'HSK1', words: 'words/l1', groups: 'groups/l1', stories: 'stories/l1' },
  ],
};

fs.mkdirSync(path.join(DATA_DIR, 'words'), { recursive: true });
fs.mkdirSync(path.join(DATA_DIR, 'groups'), { recursive: true });
fs.mkdirSync(path.join(DATA_DIR, 'stories'), { recursive: true });

writeFile(path.join(DATA_DIR, 'words', 'l1.js'), words, 'window.DATA = window.DATA || {};\nwindow.DATA.words = [');
writeFile(path.join(DATA_DIR, 'groups', 'l1.js'), groups, 'window.DATA = window.DATA || {};\nwindow.DATA.groups = [');
writeFile(
  path.join(DATA_DIR, 'stories', 'l1.js'),
  [{ id: 'l1', level: 1, title, nodes, quiz }],
  'window.DATA = window.DATA || {};\nwindow.DATA.stories = ['
);
writeFile(path.join(DATA_DIR, 'manifest.js'), manifest, 'window.DATA = window.DATA || {};\nwindow.DATA.manifest =');
console.log('Titre histoire :', title);
console.log('Quiz :', quiz.length, 'questions ; nœuds :', nodes.length);
