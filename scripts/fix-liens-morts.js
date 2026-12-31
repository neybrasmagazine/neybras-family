// Remplace les anciennes URL Ghost (mortes) par les pages actuelles : articles/*.html + content-export.json (source du générateur).
// node scripts/fix-liens-morts.js [--dry]
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), D = 'https://neybras-family.com/', DRY = process.argv.includes('--dry');
const A = {
 'garde-des-enfants-au-maroc-cadre-juridique-et-jurisprudence': 'garde-enfants-hadana-maroc-conditions',
 'le-divorce-au-maroc-procedures-droits-et-reformes': 'divorce-maroc-moudawana-procedures-droits',
 'pension-alimentaire-au-maroc-obligations-calcul-et-recours': 'pension-alimentaire-nafaqa-maroc-calcul',
 'lheritage-en-droit-marocain-regles-calcul-et-planification': 'heritage-succession-droit-musulman-maroc',
 'responsabilite-des-etablissements-scolaires-au-maroc': 'responsabilite-ecoles-privees-maroc-accidents',
 'enfants-et-internet-au-maroc-proteger-sans-isoler': 'cyberharcelement-enfants-maroc-protection',
 'les-erreurs-financieres-les-plus-frequentes-des-familles-marocaines': 'erreurs-financieres-familles-maroc-pieges',
 'strategie-financiere-familiale-batir-un-plan-solide-au-maroc': 'strategie-financiere-famille-maroc-plan',
 'charges-du-foyer-au-maroc-10-astuces-pour-reduire-ses-factures': 'reduire-charges-foyer-maroc-astuces-economies',
 'epargne-pour-enfants-au-maroc-preparer-leur-avenir-financier': 'epargne-enfants-maroc-placements-strategie',
 'fintech-au-maroc-la-revolution-des-services-financiers': 'fintech-maroc-mobile-banking-crowdfunding',
 'cout-education-maroc': 'cout-education-privee-maroc-budget',
 'nutrition-familiale-au-maroc-bien-manger-sans-exploser-le-budget': 'nutrition-familiale-maroc-petit-budget',
 'budget-familial-au-maroc-methodes-et-outils-pratiques': 'budget-familial-maroc-methodes-outils',
 'developper-la-creativite-lintelligence-qui-construit-lavenir': 'creativite-enfant-activites-intelligence',
 'elever-un-enfant-confiant-le-fondement-de-la-reussite': 'confiance-en-soi-enfant-maroc',
 'outils-digitaux-et-reussite-scolaire-ce-que-dit-la-recherche': 'outils-numeriques-reussite-scolaire-recherche',
 'les-competences-du-futur-preparer-lenfant-au-monde-de-demain': 'competences-futures-enfant-maroc',
 'orientation-apres-bac-au-maroc-universite-privee-ou-publique': 'orientation-bac-universite-publique-privee-maroc',
 'etudes-a-letranger-le-guide-strategique-du-depart': 'etudes-etranger-maroc-guide-preparation',
 'lautorite-parentale-en-droit-marocain-wilaya-et-tutelle-legale': 'autorite-parentale-wilaya-tutelle-maroc',
 'lintelligence-artificielle-au-maroc-etat-des-lieux-et-perspectives-strategiques': 'intelligence-artificielle-maroc-etat-lieux',
 'week-ends-nature-autour-de-casablanca-8-idees-a-moins-de-2h': 'week-ends-nature-casablanca-escapades-famille',
 'concilier-travail-et-vie-de-famille-au-maroc-le-guide-pratique': 'equilibre-travail-famille-maroc-strategies',
 'leducation-digitale-au-maroc-etat-des-lieux-et-perspectives': 'education-numerique-maroc-etat-lieux',
 'calendrier-de-sante-de-lenfant-au-maroc-vaccins-bilans-reperes': 'calendrier-vaccinal-enfant-maroc-vaccins',
 'escapades-familiales-maroc': 'escapades-familiales-maroc-budget-3000-mad'
};
const MAP = {}; for (const k in A) MAP[k] = 'articles/' + A[k];
for (const t of ['droit', 'finance', 'education', 'tech', 'lifestyle-famille', 'voyage-decouverte', 'sante-bien-etre']) MAP['tag/' + t] = 'categorie-' + t;
const count = {};
function fix(txt, esc) {
  const sl = esc ? '\\/' : '/';
  for (const [o, n] of Object.entries(MAP)) {
    const from = (D + o + '/').replace(/\//g, sl), to = (D + n).replace(/\//g, sl);
    const parts = txt.split(from); if (parts.length > 1) { count[o] = (count[o] || 0) + parts.length - 1; txt = parts.join(to); }
  }
  return txt;
}
let files = 0;
for (const f of fs.readdirSync(path.join(R, 'articles')).filter(x => x.endsWith('.html'))) {
  const p = path.join(R, 'articles', f), t = fs.readFileSync(p, 'utf8'), n = fix(t, false);
  if (n !== t) { files++; if (!DRY) fs.writeFileSync(p, n); }
}
const jp = path.join(R, 'content-export.json'), jt = fs.readFileSync(jp, 'utf8'), jn = fix(jt, true);
if (jn !== jt && !DRY) fs.writeFileSync(jp, jn);
console.log((DRY ? '[dry] ' : '') + files + ' pages HTML modifiees ; liens remplaces (HTML + JSON) :', Object.values(count).reduce((a, b) => a + b, 0));
