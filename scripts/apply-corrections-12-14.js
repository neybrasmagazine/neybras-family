const fs=require('fs'),path=require('path');const R=p=>path.join(__dirname,'..',p);
const E=[
{n:14,fr:"Le programme national d'immunisation couvre gratuitement 11 maladies : BCG, hépatite B, diphtérie, tétanos, coqueluche, polio, rougeole, rubéole, oreillons, pneumocoque. Bilans de santé à 9 mois, 18 mois, 3 ans, 6 ans et 12 ans. Calendrier complet et lieux de vaccination.",
 to:"Le programme national d'immunisation couvre gratuitement douze maladies ciblées. Bilans de santé à 9 mois, 18 mois, 3 ans, 6 ans et 12 ans. Calendrier complet et lieux de vaccination.",
 en:"The national immunisation programme covers twelve targeted diseases free of charge. Health check-ups at 9 months, 18 months, 3 years, 6 years and 12 years. Full schedule and vaccination locations."},
{n:14,fr:"Il couvre 11 maladies et s'administre principalement",to:"Il couvre douze maladies ciblées et s'administre principalement",sub:true,
 enFrom:"It covers 11 diseases and is mainly administered",en:"It covers twelve targeted diseases and is mainly administered"},
{n:14,fr:"Le programme national de vaccination couvre 11 maladies, gratuitement, de la naissance au bac.",to:"Le programme national de vaccination couvre douze maladies, gratuitement, de la naissance au bac.",sub:true,
 enFrom:"covers 11 diseases, free of charge",en:"covers twelve diseases, free of charge"},
{n:12,fr:"Gardez votre calme et demandez l’exigence par écrit. Réclamez une facture détaillée et conservez chaque reçu. Vous pouvez signaler les faits au ministère de la Santé ou saisir le parquet, comme le recommande le Conseil de la concurrence. En cas d’urgence, les soins passent d’abord.",
 to:"Gardez votre calme et demandez une facture détaillée, puis conservez chaque reçu. Vous pouvez signaler les faits au ministère de la Santé ou saisir le parquet. En cas d’urgence, les soins passent d’abord.",
 en:"Stay calm and ask for an itemised invoice, then keep every receipt. You can report the facts to the Ministry of Health or refer the matter to the public prosecutor's office. In an emergency, treatment comes first."},
];
const files=['content-export.json','content-nouveaux.json','generate.js','scripts/build-nouveaux.js','categorie-sante-bien-etre.html','page-4.html','index.html']
 .concat(fs.readdirSync(R('articles')).filter(f=>f.endsWith('.html')).map(f=>'articles/'+f));
let md='\n# Points 12 et 14\n\n';
for(const e of E){let tot=0;const per=[];
 for(const f of files){let t=fs.readFileSync(R(f),'utf8');const j=f.endsWith('.json'),js=f.endsWith('.js');
  const forms=[[e.fr,e.to]];if(j)forms[0]=[JSON.stringify(e.fr).slice(1,-1),JSON.stringify(e.to).slice(1,-1)];
  if(js){forms.push([e.fr.replace(/'/g,"\\'"),e.to.replace(/'/g,"\\'")]);}
  let c=0;for(const [a,b] of forms){const p=t.split(a);if(p.length>1){c+=p.length-1;t=p.join(b);}}
  if(c){fs.writeFileSync(R(f),t);tot+=c;per.push(f+'×'+c);}}
 let dict=0;
 for(const df of ['i18n/en.json','i18n/en-lots.json']){const d=JSON.parse(fs.readFileSync(R(df),'utf8'));let ch=false;
  for(const k of Object.keys(d)){ if(e.sub){ if(k.includes(e.fr)&&d[k].includes(e.enFrom)){const v=d[k].replace(e.enFrom,e.en);const nk=k.replace(e.fr,e.to);delete d[k];d[nk]=v;ch=true;dict++;} }
   else if(k===e.fr){delete d[k];d[e.to]=e.en;ch=true;dict++;} }
  if(ch)fs.writeFileSync(R(df),JSON.stringify(d,null,2));}
 console.log(e.n,per.join(' '),'dico',dict);
 md+=`## Point ${e.n}\n- Fichiers : ${per.join(', ')} · dico EN : ${dict}\n- **Avant (FR)** : ${e.fr}\n- **Après (FR)** : ${e.to}\n- **Après (EN)** : ${e.en}\n\n`;}
fs.appendFileSync(R('i18n/AVANT-APRES-corrections.md'),md);
