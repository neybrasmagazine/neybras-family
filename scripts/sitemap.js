// Génère sitemap.xml et robots.txt : toutes les pages .html indexables (hors noindex).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), D = 'https://neybras-family.com';
const files = [...fs.readdirSync(ROOT), ...fs.readdirSync(path.join(ROOT, 'articles')).map(f => 'articles/' + f)]
  .filter(f => f.endsWith('.html')).sort();
const urls = [];
for (const f of files) {
  const h = fs.readFileSync(path.join(ROOT, f), 'utf8');
  if (/name="robots"[^>]*noindex/.test(h)) continue;
  const m = h.match(/<link rel="canonical" href="([^"]+)"/);
  if (m) urls.push(m[1]);
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  [...new Set(urls)].map(u => `  <url><loc>${u}</loc></url>`).join('\n') + `\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${D}/sitemap.xml\n`);
console.log(urls.length + ' URL');
