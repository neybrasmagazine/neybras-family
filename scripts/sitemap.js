// Génère sitemap.xml (FR + EN avec alternates hreflang) et robots.txt : pages indexables seulement (hors noindex).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), D = 'https://neybras-family.com';
const files = [...fs.readdirSync(ROOT), ...fs.readdirSync(path.join(ROOT, 'articles')).map(f => 'articles/' + f)]
  .filter(f => f.endsWith('.html')).sort();
const canon = f => { try { const m = fs.readFileSync(path.join(ROOT, f), 'utf8').match(/<link rel="canonical" href="([^"]+)"/); return m && m[1]; } catch (e) { return null; } };
const noindex = f => /name="robots"[^>]*noindex/.test(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const entries = [];
for (const f of files) {
  if (noindex(f)) continue;
  const fr = canon(f); if (!fr) continue;
  const enFile = 'en/' + f; const hasEn = fs.existsSync(path.join(ROOT, enFile));
  const en = hasEn ? canon(enFile) : null;
  const alt = en ? `\n    <xhtml:link rel="alternate" hreflang="fr" href="${fr}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${fr}"/>` : '';
  entries.push(`  <url>\n    <loc>${fr}</loc>${alt}\n  </url>`);
  if (en) entries.push(`  <url>\n    <loc>${en}</loc>${alt}\n  </url>`);
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${D}/sitemap.xml\n`);
console.log(entries.length + ' URL (FR + EN)');
