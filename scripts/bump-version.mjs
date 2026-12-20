import { readFileSync, writeFileSync } from 'node:fs';

const indexUrl = new URL('../index.html', import.meta.url);
const pad = (value) => String(value).padStart(2, '0');
const now = new Date();
const version = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}-${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}`;
let html = readFileSync(indexUrl, 'utf8');
const versionMatch = html.match(/(window\.HSK_V\s*=\s*['"])([^'"]*)(['"])/);
if (!versionMatch) {
  console.error('window.HSK_V introuvable dans index.html');
  process.exit(1);
}
const oldVersion = versionMatch[2];
html = html.replace(versionMatch[0], versionMatch[1] + version + versionMatch[3]);
html = html.replace(/(href|src)="([^"]+)"/g, (tag, attribute, url) => {
  if (/^https?:/i.test(url)) return tag;
  const [base, query = ''] = url.split('?');
  const params = query.split('&').filter((param) => param && !param.startsWith('v='));
  params.push(`v=${version}`);
  return `${attribute}="${base}?${params.join('&')}"`;
});
writeFileSync(indexUrl, html);
console.log(`Ancienne version : ${oldVersion}`);
console.log(`Nouvelle version : ${version}`);
