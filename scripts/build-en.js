// Génère la version anglaise statique dans /en/ à partir des pages FR et de i18n/en.json.
//   node scripts/build-en.js            -> toutes les pages dont TOUTES les unités sont traduites
//   node scripts/build-en.js --only=articles/massar-connexion-mot-de-passe.html,index.html
//   node scripts/build-en.js --report   -> liste seulement l'état de chaque page
// Injecte aussi, de façon idempotente, le sélecteur FR | EN et les hreflang dans les pages FR.
const fs = require('fs');
const path = require('path');
const { ROOT, listPages, walk, load, norm, lookup } = require('./i18n-lib');

const SITE = 'https://neybras-family.com';
const rd = f => fs.existsSync(path.join(ROOT, 'i18n', f)) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n', f), 'utf8')) : {};
const EN = Object.assign({}, rd('en.json'), rd('en-lots.json'));
const onlyArg = (process.argv.find(a => a.startsWith('--only=')) || '').replace('--only=', '');
const ONLY = onlyArg ? onlyArg.split(',') : null;
const REPORT = process.argv.includes('--report');

const urlFr = f => f === 'index.html' ? SITE + '/' : SITE + '/' + f.replace(/\.html$/, '');
const urlEn = f => f === 'index.html' ? SITE + '/en/' : SITE + '/en/' + f.replace(/\.html$/, '');
const pathFr = f => f === 'index.html' ? '/' : '/' + f.replace(/\.html$/, '');
const pathEn = f => f === 'index.html' ? '/en/' : '/en/' + f.replace(/\.html$/, '');
const ASSET = /^((?:\.\.\/)*)((?:images|css|js|fonts|demos)\/|site\.webmanifest)/;
const abs = v => v.replace(ASSET, (_, __, d) => '/' + d);

const LEGACY = {"cout-education-maroc":"cout-education-privee-maroc-budget","budget-familial-au-maroc-methodes-et-outils-pratiques":"budget-familial-maroc-methodes-outils","les-erreurs-financieres-les-plus-frequentes-des-familles-marocaines":"erreurs-financieres-familles-maroc-pieges","epargne-pour-enfants-au-maroc-preparer-leur-avenir-financier":"epargne-enfants-maroc-placements-strategie","enfants-et-internet-au-maroc-proteger-sans-isoler":"cyberharcelement-enfants-maroc-protection","strategie-financiere-familiale-batir-un-plan-solide-au-maroc":"strategie-financiere-famille-maroc-plan","responsabilite-des-etablissements-scolaires-au-maroc":"responsabilite-ecoles-privees-maroc-accidents","outils-digitaux-et-reussite-scolaire-ce-que-dit-la-recherche":"outils-numeriques-reussite-scolaire-recherche","lheritage-en-droit-marocain-regles-calcul-et-planification":"heritage-succession-droit-musulman-maroc","garde-des-enfants-au-maroc-cadre-juridique-et-jurisprudence":"garde-enfants-hadana-maroc-conditions","fintech-au-maroc-la-revolution-des-services-financiers":"fintech-maroc-mobile-banking-crowdfunding","lintelligence-artificielle-au-maroc-etat-des-lieux-et-perspectives-strategiques":"intelligence-artificielle-maroc-etat-lieux","les-competences-du-futur-preparer-lenfant-au-monde-de-demain":"competences-futures-enfant-maroc","le-divorce-au-maroc-procedures-droits-et-reformes":"divorce-maroc-moudawana-procedures-droits","lautorite-parentale-en-droit-marocain-wilaya-et-tutelle-legale":"autorite-parentale-wilaya-tutelle-maroc","pension-alimentaire-au-maroc-obligations-calcul-et-recours":"pension-alimentaire-nafaqa-maroc-calcul","orientation-apres-bac-au-maroc-universite-privee-ou-publique":"orientation-bac-universite-publique-privee-maroc","nutrition-familiale-au-maroc-bien-manger-sans-exploser-le-budget":"nutrition-familiale-maroc-petit-budget","etudes-a-letranger-le-guide-strategique-du-depart":"etudes-etranger-maroc-guide-preparation","charges-du-foyer-au-maroc-10-astuces-pour-reduire-ses-factures":"reduire-charges-foyer-maroc-astuces-economies","leducation-digitale-au-maroc-etat-des-lieux-et-perspectives":"education-numerique-maroc-etat-lieux","elever-un-enfant-confiant-le-fondement-de-la-reussite":"confiance-en-soi-enfant-maroc","developper-la-creativite-lintelligence-qui-construit-lavenir":"creativite-enfant-activites-intelligence","concilier-travail-et-vie-de-famille-au-maroc-le-guide-pratique":"equilibre-travail-famille-maroc-strategies","week-ends-nature-autour-de-casablanca-8-idees-a-moins-de-2h":"week-ends-nature-casablanca-escapades-famille","escapades-familiales-maroc":"escapades-familiales-maroc-budget-3000-mad","calendrier-de-sante-de-lenfant-au-maroc-vaccins-bilans-reperes":"calendrier-vaccinal-enfant-maroc-vaccins"};
const legacy = h => { const m = h.match(/^\/en\/([^\/#?]+)\/?(#.*)?$/); if (m && LEGACY[m[1]]) return '/en/articles/' + LEGACY[m[1]] + (m[2] || ''); const t = h.match(/^\/en\/tag\/([^\/#?]+)\/?$/); if (t) return '/en/categorie-' + t[1]; return h; };
// Textes visibles des scripts (quiz, calculateur) : remplacements exacts, sans toucher à la logique.
// Les titres de profil envoyés à Formspree (profil_resultat) restent en français : seul l'affichage est traduit.
const JS_PAIRS = rd('en-js.json');
const TITLES_EN = { 'Profil Scientifique & Ingénieur': 'Science & Engineering Profile', 'Profil Business & Gestion': 'Business & Management Profile', 'Profil Droit & Sciences Humaines': 'Law & Humanities Profile', 'Profil Santé & Soin': 'Health & Care Profile', 'Profil Technique & Professionnel': 'Technical & Vocational Profile', 'Profil Créatif & Communication': 'Creative & Communication Profile', 'Routine Minimaliste': 'Minimalist Routine', 'Routine Douce Anti-Imperfections': 'Gentle Anti-Blemish Routine', 'Routine Protection Solaire Prioritaire': 'Sun Protection First Routine' };
function jsEn(t) {
  if (!Array.isArray(JS_PAIRS)) return t;
  for (const [a, b] of JS_PAIRS) if (t.includes(a)) t = t.split(a).join(b);
  t = t.replace(/textContent = p\.title;/g, 'textContent = (' + JSON.stringify(TITLES_EN) + '[p.title] || p.title);');
  return t;
}
function switcher(f, lang) {
  const fr = lang === 'fr', here = fr ? 'FR' : 'EN', other = fr ? 'EN' : 'FR';
  const href = fr ? pathEn(f) : pathFr(f);
  const cur = `<span class="nf-lang-cur" aria-current="true">${here}</span>`;
  const lnk = `<a href="${href}" class="nf-lang-link" lang="${other.toLowerCase()}" hreflang="${other.toLowerCase()}" aria-label="${fr ? 'Read this page in English' : 'Lire cette page en français'}">${other}</a>`;
  const body = fr ? `${cur}<span class="nf-lang-sep" aria-hidden="true">|</span>${lnk}` : `${lnk}<span class="nf-lang-sep" aria-hidden="true">|</span>${cur}`;
  return `<li class="nav-item nf-lang" data-nf-lang="1">${body}</li>`;
}
function alternates(f) {
  return `<link rel="alternate" hreflang="fr" href="${urlFr(f)}">\n        <link rel="alternate" hreflang="en" href="${urlEn(f)}">\n        <link rel="alternate" hreflang="x-default" href="${urlFr(f)}">`;
}

// Traduction des chaînes d'un bloc JSON-LD (headline, description, name, articleSection...)
function ldTranslate(obj, f, missing) {
  const T = s => { const t = lookup(EN, norm(s)); return t === undefined ? s : t; };
  const walkLd = o => {
    if (Array.isArray(o)) return o.map(walkLd);
    if (o && typeof o === 'object') {
      const r = {};
      for (const [k, v] of Object.entries(o)) {
        if (['headline', 'description', 'name', 'alternativeHeadline', 'articleSection'].includes(k) && typeof v === 'string' && !/^https?:/.test(v)) {
          const t = T(v); if (t === v && /[a-zàâçéèêëîïôûùüÿœ]/i.test(v) && !/^(Neybras|Finance|Tech|Education)$/.test(v) && !/^Neybras/.test(v)) missing.add('ld:' + v.slice(0, 60)); r[k] = t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
        } else if ((k === 'url' || k === '@id' || k === 'item') && typeof v === 'string' && v.startsWith(SITE) && !/\/images\//.test(v)) {
          r[k] = v.replace(SITE, SITE + '/en').replace(/\/en\/$/, '/en/');
          if (v === SITE + '/' || v === SITE) r[k] = SITE + '/en/';
        } else r[k] = walkLd(v);
      }
      return r;
    }
    return o;
  };
  const o = walkLd(obj);
  if (o && typeof o === 'object' && !Array.isArray(o) && o['@type'] && /Article|WebPage|CollectionPage|Blog/.test(String(o['@type']))) o.inLanguage = 'en';
  return o;
}

function buildPage(f) {
  const $ = load(f);
  const missing = new Set();
  $('li[data-nf-lang]').remove();
  // 1) collecter toutes les unités (clés calculées sur le DOM d'origine), 2) appliquer ensuite
  const todo = [];
  walk($, (kind, key, apply) => {
    const t = lookup(EN, key); if (t !== undefined) todo.push([(kind === 'html' || kind === 'text') ? t : t.replace(/&amp;/g, '&'), apply]); else missing.add(key.slice(0, 70));
  });
  todo.forEach(([t, apply]) => apply(t));
  // langue, canonical, og
  $('html').attr('lang', 'en');
  $('link[rel="canonical"]').attr('href', urlEn(f));
  $('meta[property="og:url"]').attr('content', urlEn(f));
  $('meta[property="og:locale"]').attr('content', 'en_US');
  if (!$('meta[property="og:locale"]').length && $('meta[property="og:title"]').length) $('meta[property="og:title"]').first().before('<meta property="og:locale" content="en_US">\n        ');
  // JSON-LD
  $('script[type="application/ld+json"]').each((_, el) => {
    try { const o = JSON.parse($(el).html()); $(el).html(JSON.stringify(ldTranslate(o, f, missing))); } catch (e) { missing.add('ld-json-invalide'); }
  });
  // hreflang
  $('link[rel="alternate"][hreflang]').remove();
  $('link[rel="canonical"]').after('\n        ' + alternates(f));
  // liens internes absolus -> /en/ ; ressources -> absolues
  $('a[href]').each((_, el) => {
    let h = $(el).attr('href');
    if (h === '/') h = '/en/';
    else if (/^\/(articles\/|categorie-|page-|a-propos|le-magazine|partenaires|mentions-legales|calculateur|jeu-|quiz-|orientation-|guide-)/.test(h)) h = '/en' + h;
    else if (h.startsWith(SITE + '/')) { const rest = h.slice(SITE.length); h = rest === '/' ? '/en/' : '/en' + rest; }
    $(el).attr('href', legacy(h));
  });
  // (après la réécriture des liens, pour que le lien FR ne soit pas renvoyé vers /en/) sélecteur FR | EN (retire un éventuel ancien, l'ajoute après « À propos »)
  $('li[data-nf-lang]').remove();
  $('li.nav-item').filter((_, el) => /a-propos/.test($(el).find('a').attr('href') || '')).each((_, el) => { $(el).after(switcher(f, 'en')); });
  $('[src],[href],[data-src],[poster]').each((_, el) => {
    for (const a of ['src', 'href', 'data-src', 'poster']) { const v = $(el).attr(a); if (v && ASSET.test(v)) $(el).attr(a, abs(v)); }
  });
  $('[srcset]').each((_, el) => $(el).attr('srcset', $(el).attr('srcset').split(',').map(p => abs(p.trim())).join(', ')));
  $('[style]').each((_, el) => $(el).attr('style', $(el).attr('style').replace(/url\((['"]?)((?:\.\.\/)*)(images|fonts)\//g, 'url($1/$3/')));
  $('style').each((_, el) => $(el).html($(el).html().replace(/url\((['"]?)((?:\.\.\/)*)(images|fonts)\//g, 'url($1/$3/')));
  $('script:not([src]):not([type="application/ld+json"])').each((_, el) => {
    const t = $(el).html(); let n = t.replace(/(['"`])((?:\.\.\/)*)(images\/)/g, '$1/$3');
    n = jsEn(n);
    if (n !== t) $(el).html(n);
  });
  return { html: $.html(), missing: [...missing] };
}

// Injecte sélecteur + hreflang dans une page FR (idempotent), en chaînes pour ne pas reformater le fichier.
function patchFr(f) {
  const p = path.join(ROOT, f);
  let s = fs.readFileSync(p, 'utf8'); const o = s;
  s = s.replace(/<li class="nav-item nf-lang" data-nf-lang="1">.*?<\/li>/g, '');
  s = s.replace(/(<li class="nav-item"><a href="[^"]*a-propos" class="nav-link">À propos<\/a><\/li>)/g, '$1' + switcher(f, 'fr'));
  s = s.replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g, '');
  s = s.replace(/(<link rel="canonical" href="[^"]+"\s*\/?>)/, '$1\n        ' + alternates(f));
  s = s.replace(/<html class="no-js" lang="fr">/, '<html class="no-js" lang="fr">');
  if (s !== o) fs.writeFileSync(p, s);
  return s !== o;
}

const pages = listPages().filter(f => !ONLY || ONLY.includes(f));
let built = 0, skipped = [];
for (const f of pages) {
  const { html, missing } = buildPage(f);
  if (REPORT) { console.log((missing.length ? 'A FAIRE ' : 'OK      ') + f + (missing.length ? ' (' + missing.length + ' unites)' : '')); continue; }
  if (missing.length) { skipped.push([f, missing]); if (!ONLY) continue; console.log('! ' + f + ' : ' + missing.length + ' unite(s) non traduite(s)'); missing.slice(0, 5).forEach(m => console.log('    -', m)); }
  const out = path.join(ROOT, 'en', f);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  built++;
}
let patched = 0;
if (!REPORT) for (const f of listPages()) if (patchFr(f)) patched++;
console.log('EN generees:', built, '| non generees (incompletes):', skipped.length, '| pages FR mises a jour (selecteur + hreflang):', patched);
