// Visuels neutres de marque (aucune photo, aucun enfant) pour les 12 articles de décembre 2026.
const sharp = require('sharp'); const path = require('path');
const d = require('../content-nouveaux.json'); const tags = require('../content-export.json').db[0].data.tags;
(async () => {
  for (const p of d) {
    const name = tags.find(t => t.slug === p.tag).name.toUpperCase().replace(/&/g, '&amp;');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A5268"/><stop offset="1" stop-color="#4a2f3f"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/><circle cx="1350" cy="150" r="320" fill="#fff" fill-opacity=".05"/><circle cx="200" cy="820" r="260" fill="#fff" fill-opacity=".05"/><text x="800" y="440" text-anchor="middle" font-family="Georgia, serif" font-size="92" fill="#fff">Neybras Family</text><text x="800" y="530" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" letter-spacing="8" fill="#fff" fill-opacity=".8">${name}</text></svg>`;
    await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(path.join(__dirname, '..', 'images/content/2026/12', `nf-${p.slug}.webp`));
  }
  console.log('images ok');
})();
