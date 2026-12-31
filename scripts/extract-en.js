// Inventaire des unités à traduire : node scripts/extract-en.js
// Écrit i18n/units-fr.json {unité: [pages]} et affiche les volumes. Ne touche à aucune page.
const fs = require('fs');
const path = require('path');
const { ROOT, listPages, walk, load, lookup } = require('./i18n-lib');

const units = {};
let total = 0;
for (const f of listPages()) {
  const $ = load(f);
  walk($, (kind, key) => { total++; (units[key] = units[key] || new Set()).add(f); });
}
const out = {};
let words = 0;
for (const [k, v] of Object.entries(units)) { out[k] = [...v]; words += k.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length; }
fs.mkdirSync(path.join(ROOT, 'i18n'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'i18n', 'units-fr.json'), JSON.stringify(out, null, 1));
const en = fs.existsSync(path.join(ROOT, 'i18n', 'en.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n', 'en.json'), 'utf8')) : {};
const missing = Object.keys(out).filter(k => lookup(en, k) === undefined);
console.log('occurrences:', total, '| unites uniques:', Object.keys(out).length, '| mots uniques:', words, '| deja traduites:', Object.keys(out).length - missing.length);
