// Remplace l'ancienne palette (mauve/prune) par la charte vive. Usage : node scripts/charte-recolor.js
const fs = require('fs');
const path = require('path');

const hex = [
  ['7A5268', '4A5FC9'], ['5E3E50', '3A4BA8'], ['A87D93', '7185EB'], ['6B3A5C', 'A8358F'],
  ['C9A26B', 'CE56B2'], ['C9A15C', 'CE56B2'], ['E4B7C4', '8CD8FF'],
  ['FBF9FA', 'F2F4F7'], ['FAF6F3', 'F2F4F7'], ['FAF5F8', 'F2F4F7'], ['F9F5F3', 'F2F4F7'], ['F4F1F3', 'F2F4F7'],
  ['EFE3E8', 'E6EAFB'], ['E7E1DE', 'DDE2EE'],
  ['2E2430', '1F2340'], ['292023', '1F2340'], ['3B2430', '1F2340'], ['1E3557', '1F2340'],
  ['6B5C66', '4B5070'], ['9B8A94', '6B7090'], ['8A7B81', '6B7090'], ['7A6B72', '6B7090'],
  ['C9A2B5', '8CD8FF'],
];
const rgba = [
  [/rgba\(\s*122\s*,\s*82\s*,\s*104\s*,/g, 'rgba(74, 95, 201,'],
  [/rgba\(\s*46\s*,\s*36\s*,\s*48\s*,/g, 'rgba(31, 35, 64,'],
  [/rgba\(\s*20\s*,\s*12\s*,\s*16\s*,/g, 'rgba(31, 35, 64,'],
  [/rgba\(\s*30\s*,\s*20\s*,\s*25\s*,/g, 'rgba(31, 35, 64,'],
];

function walk(d, out) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git' || e.name === 'en') continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(html|css|js|webmanifest|svg)$/.test(e.name) && !/\.min\./.test(e.name) && !/^(vendors|jquery)/.test(e.name)) out.push(p);
  }
  return out;
}
const root = path.join(__dirname, '..');
const files = walk(root, []).filter(f => !f.includes(path.join('js', 'vendors')) && !f.endsWith('charte-recolor.js'));
let changed = 0, n = 0;
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'); const o = s;
  for (const [a, b] of hex) s = s.replace(new RegExp('#' + a + '\\b', 'gi'), (m) => { n++; return '#' + b; });
  for (const [re, b] of rgba) s = s.replace(re, () => { n++; return b; });
  if (s !== o) { fs.writeFileSync(f, s); changed++; }
}
console.log('fichiers modifies:', changed, '| remplacements:', n);
