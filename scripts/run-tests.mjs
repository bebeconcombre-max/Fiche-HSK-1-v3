#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {}, console };
ctx.window = ctx;
vm.createContext(ctx);

const FILES = [
  'lib/test-harness.js',
  'lib/tones.js',
  'lib/pinyin.js',
  'lib/tokenizer.js',
  'lib/tones.test.js',
  'lib/pinyin.test.js',
  'lib/tokenizer.test.js',
];

for (const f of FILES) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}

const summary = ctx.window.HSK.tests.runAll((res) => {
  for (const r of res.results) {
    console.log((r.ok ? '\u2714' : '\u2716') + ' ' + r.name + (r.ok ? '' : ' \u2192 ' + r.error));
  }
  console.log(res.passed + ' / ' + res.total + ' tests r\u00e9ussis' + (res.failed ? ' \u2014 ' + res.failed + ' \u00e9chec(s)' : ''));
});

process.exit(summary.failed ? 1 : 0);
