const fs=require('fs'),path=require('path');const R=p=>path.join(__dirname,'..',p);
const E=[
{n:10,fr:"L’assurance mérite une attention particulière. La loi 06-00 oblige l’établissement à assurer tous ses élèves contre les accidents scolaires et à informer les tuteurs des clauses du contrat. Demandez ce qui est couvert, et jusqu’à quel montant.",
 to:"L’assurance mérite une attention particulière. Les établissements privés doivent veiller à ce que tous leurs élèves soient couverts contre les accidents scolaires et informer les parents des garanties du contrat (loi 59-21, art. 39). Demandez ce qui est couvert, et jusqu’à quel montant.",
 en:"Insurance deserves particular attention. Private schools must ensure that all their pupils are covered against school accidents and inform parents of the contract's guarantees (law 59-21, art. 39). Ask what is covered, and up to what amount."},
{n:10,fr:"L'assurance scolaire, bien que non obligatoire en droit marocain, est fortement recommandée. Elle couvre les dommages corporels subis par l'élève et les dommages causés par l'élève à des tiers.",
 to:"L'assurance scolaire est obligatoire dans l'enseignement privé (loi 59-21, art. 39) ; vérifiez ce que couvre le contrat. Elle couvre généralement les dommages corporels subis par l'élève et les dommages causés par l'élève à des tiers.",
 en:"School insurance is compulsory in private education (law 59-21, art. 39); check what the contract covers. It generally covers bodily injury suffered by the pupil and damage caused by the pupil to third parties."},
{n:9,fr:"La loi n° 06-22 relative aux établissements d'enseignement scolaire privé renforce ces exigences en imposant des conditions strictes d'autorisation portant sur la sécurité des locaux, la qualification du personnel et le respect des normes pédagogiques.",
 to:"La loi n° 59-21 relative à l'enseignement scolaire, qui a remplacé la loi 06-00, encadre les établissements privés ; plusieurs de ses dispositions n'entrent en vigueur qu'avec la publication de leurs textes d'application (art. 113).",
 en:"Law no. 59-21 on school education, which replaced law 06-00, regulates private schools; several of its provisions only take effect once their implementing texts are published (art. 113)."},
];
const files=fs.readdirSync(R('articles')).filter(f=>f.endsWith('.html')).map(f=>'articles/'+f).concat(['content-export.json','content-nouveaux.json','scripts/build-nouveaux.js']);
let md='\n# Points 9 et 10 (loi 59-21)\n\n';
for(const e of E){let tot=0;
 for(const f of files){let t=fs.readFileSync(R(f),'utf8');const j=f.endsWith('.json');
  const forms=j?[[JSON.stringify(e.fr).slice(1,-1),JSON.stringify(e.to).slice(1,-1)]]:[[e.fr,e.to]];
  if(f.endsWith('.js')){forms.push([e.fr.replace(/'/g,"\\'"),e.to.replace(/'/g,"\\'")]);}
  for(const [a,b] of forms){const p=t.split(a);if(p.length>1){tot+=p.length-1;t=p.join(b);}}
  fs.writeFileSync(R(f),t);}
 for(const df of ['i18n/en.json','i18n/en-lots.json']){const d=JSON.parse(fs.readFileSync(R(df),'utf8'));
  if(e.fr in d){delete d[e.fr];d[e.to]=e.en;fs.writeFileSync(R(df),JSON.stringify(d,null,2));tot+=100;}}
 md+=`## Point ${e.n} (occurrences : ${tot%100}, dico : ${tot>=100?'oui':'NON'})\n- **Avant (FR)** : ${e.fr}\n- **Après (FR)** : ${e.to}\n- **Après (EN)** : ${e.en}\n\n`;console.log(e.n,tot);}
fs.appendFileSync(R('i18n/AVANT-APRES-corrections.md'),md);
