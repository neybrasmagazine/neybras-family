// node scripts/pending-en.js dump <from> <count>   -> affiche les unités non traduites "id<TAB>FR"
// node scripts/pending-en.js import <fichier>       -> fusionne un lot "id<TAB>EN" dans i18n/en-lots.json
// node scripts/pending-en.js status
const fs = require('fs');
const path = require('path');
const { ROOT, listPages, lookup } = require('./i18n-lib');
const I = p => path.join(ROOT, 'i18n', p);
const units = JSON.parse(fs.readFileSync(I('units-fr.json'), 'utf8'));
let ids;
if (fs.existsSync(I('ids.json'))) ids = JSON.parse(fs.readFileSync(I('ids.json'), 'utf8'));
else {
  const pages = listPages(); const rank = f => pages.indexOf(f);
  ids = Object.keys(units).sort((a, b) => (units[b].length > 8) - (units[a].length > 8) || rank(units[a][0]) - rank(units[b][0]));
  fs.writeFileSync(I('ids.json'), JSON.stringify(ids));
}
const load = f => fs.existsSync(I(f)) ? JSON.parse(fs.readFileSync(I(f), 'utf8')) : {};
const all = () => Object.assign({}, load('en.json'), load('en-lots.json'));
const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'dump') {
  const en = all(); let n = 0;
  ids.forEach((k, i) => { if (i >= +a && n < +b && lookup(en, k) === undefined) { console.log(i + '\t' + k); n++; } });
} else if (cmd === 'import') {
  const lots = load('en-lots.json'); let n = 0, bad = 0;
  for (const line of fs.readFileSync(a, 'utf8').split(/\r?\n/)) {
    if (!line.trim()) continue;
    const t = line.indexOf('\t'); const id = +line.slice(0, t); const val = line.slice(t + 1).trim();
    if (!(id in ids) || !val) { console.log('ligne ignoree:', line.slice(0, 60)); bad++; continue; }
    const key = ids[id];
    // contrôle : mêmes balises <aN> que la source
    const tags = s => (s.match(/<\/?[a-z][a-z0-9]*/gi) || []).sort().join(',');
    if (tags(key) !== tags(val)) { console.log('BALISES DIFFERENTES id ' + id + ' :', key.slice(0, 60), '=>', val.slice(0, 60)); bad++; }
    lots[key] = val; n++;
  }
  fs.writeFileSync(I('en-lots.json'), JSON.stringify(lots, null, 1));
  console.log('importees:', n, '| problemes:', bad);
} else {
  const en = all(); const miss = ids.filter(k => lookup(en, k) === undefined);
  console.log('total', ids.length, '| a traduire', miss.length, '| mots restants', miss.reduce((s, k) => s + k.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length, 0));
}
