// Prépare (sans déployer) les redirections des anciennes URL Ghost vers les pages actuelles.
// Hébergement = GitHub Pages (+ .nojekyll) : pas de 301 serveur possible. Solution retenue : une page
// "relais" par ancienne URL (/<ancien-slug>/index.html) avec rel=canonical + meta refresh 0 + lien de secours.
// Google traite un meta refresh immédiat + canonical comme une redirection permanente.
// Sortie : redirections-pretes/ (hors racine du site, rien n'est servi tant qu'on ne la copie pas à la racine).
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), OUT = path.join(R, 'redirections-pretes'), D = 'https://neybras-family.com';
const src = fs.readFileSync(path.join(__dirname, 'fix-liens-morts.js'), 'utf8');
const A = eval('(' + src.match(/const A = (\{[\s\S]*?\n\});/)[1] + ')');
const MAP = {}; for (const k in A) MAP[k] = 'articles/' + A[k];
for (const t of ['droit', 'finance', 'education', 'tech', 'lifestyle-famille', 'voyage-decouverte', 'sante-bien-etre']) MAP['tag/' + t] = 'categorie-' + t;
fs.rmSync(OUT, { recursive: true, force: true });
const rows = [], redirects = [];
for (const [o, n] of Object.entries(MAP)) {
  const to = D + '/' + n;
  const html = `<!DOCTYPE html>\n<html lang="fr"><head><meta charset="utf-8"><title>Page déplacée — Neybras Family</title>\n<link rel="canonical" href="${to}">\n<meta http-equiv="refresh" content="0; url=${to}">\n<script>location.replace(${JSON.stringify(to)});</script></head>\n<body><p>Cette page a été déplacée : <a href="${to}">${to}</a></p></body></html>\n`;
  const dir = path.join(OUT, 'racine', o); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  rows.push(`| \`/${o}/\` | \`/${n}\` |`); redirects.push(`/${o}  /${n}  301\n/${o}/  /${n}  301`);
}
fs.writeFileSync(path.join(OUT, '_redirects.netlify-cloudflare.txt'), redirects.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'LISEZ-MOI.md'), `# Redirections prêtes (non déployées)\n\n${rows.length} anciennes URL → pages actuelles.\n\n## Hébergement actuel : GitHub Pages\nPas de vrai 301 possible. Le dossier \`racine/\` contient une page relais par ancienne URL (canonical + meta refresh immédiat + JS). **Pour déployer** : copier le contenu de \`racine/\` à la racine du dépôt (les dossiers \`/<ancien-slug>/\` n'existent pas aujourd'hui) puis publier — sur votre accord uniquement.\n\n## Si un jour le site passe derrière Cloudflare / Netlify\nUtiliser \`_redirects.netlify-cloudflare.txt\` : de vrais 301.\n\n## Table\n| Ancienne URL | Nouvelle URL |\n|---|---|\n${rows.join('\n')}\n\nLes 5 correspondances incertaines (validées le 31 déc.) : enfants-et-internet → cyberharcèlement ; cout-education-maroc → cout-education-privee ; responsabilité établissements → écoles privées ; calendrier de santé → calendrier vaccinal ; stratégie financière familiale → strategie-financiere-famille-maroc-plan (autre article proche : finance-patrimoine-familial-maroc-strategies).\n`);
console.log(rows.length + ' redirections preparees dans redirections-pretes/');
