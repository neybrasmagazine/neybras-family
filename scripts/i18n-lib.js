// Bibliothèque commune : découpe une page en « unités » traduisibles (FR -> EN).
// Une unité = le innerHTML d'un bloc dont les enfants sont tous en ligne (p, li, h1..., a, span...),
// ou un nœud texte isolé, ou un attribut (alt, title, aria-label, placeholder, meta content).
const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const ROOT = path.join(__dirname, '..');
const INLINE = new Set(['a', 'span', 'strong', 'b', 'em', 'i', 'u', 'br', 'small', 'sup', 'sub', 'cite', 'mark', 'abbr', 'time', 'code', 'wbr', 'bdi', 'bdo', 'q', 's']);
const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'head']);
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];
const hasLetters = s => /[A-Za-zÀ-ÿ\u0600-\u06FF]/.test(s.replace(/&[a-z#0-9]+;/gi, ' '));
const norm = s => s.replace(/\s+/g, ' ').trim();

function listPages() {
  const out = [];
  for (const f of fs.readdirSync(ROOT)) if (f.endsWith('.html')) out.push(f);
  for (const f of fs.readdirSync(path.join(ROOT, 'articles'))) if (f.endsWith('.html')) out.push('articles/' + f);
  return out.sort();
}

// Appelle visit(kind, key, apply) pour chaque unité ; apply(newValue) la remplace.
function walk($, visit) {
  const metaSel = 'meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"],meta[property="og:image:alt"],meta[name="twitter:image:alt"]';
  $(metaSel).each((_, el) => { const v = $(el).attr('content'); if (v && hasLetters(v)) visit('meta', norm(v), t => $(el).attr('content', t)); });
  $('title').each((_, el) => { const v = $(el).text(); if (hasLetters(v)) visit('title', norm(v), t => $(el).text(t)); });
  $('body').find('*').each((_, el) => {
    const tag = el.tagName && el.tagName.toLowerCase();
    if (!tag || SKIP.has(tag)) return;
    for (const a of ATTRS) {
      const v = $(el).attr(a);
      if (v && hasLetters(v)) visit('attr', norm(v), t => $(el).attr(a, t));
    }
  });
  const consumed = new WeakSet();
  const rec = el => {
    const $el = $(el);
    const tag = el.tagName && el.tagName.toLowerCase();
    if (!tag || SKIP.has(tag)) return;
    const kids = $el.children().toArray();
    const hasText = $el.contents().toArray().some(n => n.type === 'text' && hasLetters(n.data));
    const allInline = kids.every(k => INLINE.has(k.tagName.toLowerCase()));
    if (allInline && (hasText || kids.some(k => hasLetters($(k).text())))) {
      if (INLINE.has(tag) && el.parent && el.parent.tagName && INLINE.has(el.parent.tagName.toLowerCase())) return;
      const raw = norm($el.html() || '');
      const anchors = [];
      let n = 0;
      const h = raw.replace(/<a\b[^>]*>|<\/a>/g, m => { if (m === '</a>') return '</a' + n + '>'; anchors.push(m); n++; return '<a' + n + '>'; });
      if (hasLetters(h.replace(/<[^>]+>/g, ' '))) visit('html', h, t => $el.html(t.replace(/<a(\d+)>/g, (_, i) => anchors[i - 1] || '').replace(/<\/a\d+>/g, '</a>')));
      return;
    }
    // bloc mixte : nœuds texte directs puis enfants
    $el.contents().each((_, n) => {
      if (n.type === 'text' && hasLetters(n.data)) {
        const k = norm(n.data);
        visit('text', k, t => { n.data = n.data.replace(n.data.trim(), t); });
      }
    });
    kids.forEach(rec);
  };
  $('body').children().each((_, el) => rec(el));
}

function load(file) {
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  return cheerio.load(html, { decodeEntities: false });
}

// Recherche d'une traduction : exacte, puis variantes &amp;/&, puis «<a1>X</a1>» déduit de X.
function lookup(EN, key) {
  if (key in EN) return EN[key];
  const alt = key.includes('&amp;') ? key.replace(/&amp;/g, '&') : key.replace(/&(?!amp;|[a-z#0-9]+;)/gi, '&amp;');
  if (alt in EN) return EN[alt];
  const m = key.match(/^<a1>([^<]*)<\/a1>$/);
  if (m) { const r = lookup(EN, m[1]); if (r !== undefined) return '<a1>' + r + '</a1>'; }
  return undefined;
}

module.exports = { lookup, ROOT, listPages, walk, load, norm, hasLetters };
