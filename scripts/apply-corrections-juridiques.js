// Corrections validées (31 déc. 2026) : FR (pages + content-export/nouveaux) et dictionnaire EN.
const fs=require('fs'),path=require('path');
const R=p=>path.join(__dirname,'..',p);
const E=[
{n:1,fr:"La hadana est accordée à la mère jusqu'à 7 ans (garçons) ou jusqu'au mariage (filles). Le père conserve la wilaya. En 2026, la jurisprudence prolonge parfois la garde maternelle. Conditions d'attribution, motifs de déchéance et droits de visite.",
 to:"La hadana est confiée en priorité à la mère, puis au père, puis à la grand-mère maternelle, jusqu'à la majorité légale ; dès 15 ans révolus, l'enfant choisit son parent gardien. Le père conserve la wilaya. En 2026, la jurisprudence prolonge parfois la garde maternelle. Conditions d'attribution, motifs de déchéance et droits de visite.",
 en:"Hadana (custody) is entrusted first to the mother, then to the father, then to the maternal grandmother, until the age of legal majority; from the age of 15 the child chooses which parent has custody. The father keeps the wilaya (legal guardianship). In 2026, case law sometimes extends maternal custody. Conditions for award, grounds for forfeiture and visiting rights."},
{n:2,fr:"La distinction fondamentale : hadana et wilaya (articles 229–276)",to:"La distinction fondamentale : hadana (articles 163–186) et wilaya (articles 229–276)",en:"The fundamental distinction: hadana (articles 163–186) and wilaya (articles 229–276)"},
{n:3,fr:"Le divorce judiciaire pour discorde — chiqaq (articles 78–93)",to:"Le divorce judiciaire pour discorde — chiqaq (articles 94–97)",en:"Judicial divorce for discord — chiqaq (articles 94–97)"},
{n:3,fr:"Le divorce révocable — talaq (articles 78–81)",to:"Le divorce révocable — talaq (articles 78–93)",en:"Revocable divorce — talaq (articles 78–93)"},
{n:3,fr:"Le divorce par consentement mutuel (articles 114–120)",to:"Le divorce par consentement mutuel (article 114)",en:"Divorce by mutual consent (article 114)"},
{n:4,fr:"La Moudawana prévoit quatre types de divorce : consentement mutuel, discorde, préjudice et khôl. Procédures, délais judiciaires, droits de la femme divorcée (pension, logement, garde). Étapes juridiques, tribunaux compétents, honoraires d'avocat et recours.",
 to:"La Moudawana prévoit plusieurs types de divorce, notamment par consentement mutuel, pour discorde et pour préjudice. Procédures, délais judiciaires, droits de la femme divorcée (pension, logement, garde). Étapes juridiques, tribunaux compétents, honoraires d'avocat et recours.",
 en:"The Moudawana (Morocco's Family Code) provides for several types of divorce, notably by mutual consent, for discord and for harm. Procedures, court timelines, the divorced woman's rights (maintenance, housing, custody). Legal steps, competent courts, lawyers' fees and remedies."},
{n:5,fr:"La nafaqa des enfants est due par le père jusqu'à la majorité (18 ans) ou la fin des études (25 ans pour les filles)",
 to:"La nafaqa des enfants est due par le père jusqu'à la majorité, ou jusqu'à 25 ans révolus s'ils poursuivent leurs études ; la fille garde son droit tant qu'elle n'a pas de ressources propres et que son entretien n'incombe pas à son mari (art. 198)",
 en:"Children's nafaqa is owed by the father until the age of majority, or until the age of 25 for those still studying; a daughter keeps her entitlement as long as she has no income of her own and her maintenance is not the responsibility of her husband (art. 198)"},
{n:6,fr:"Il est passible d'une peine d'emprisonnement d'un mois à un an et d'une amende de 200 à 2 000 MAD. La poursuite peut être engagée dès le premier mois d'impayé si la mauvaise foi est établie.",
 to:"Il est passible d'une peine d'emprisonnement d'un mois à un an et d'une amende de 200 à 2 000 MAD. Il suppose que le débiteur omette volontairement de payer, à l'échéance fixée, une pension établie par une décision de justice définitive ou exécutoire.",
 en:"It is punishable by imprisonment of one month to one year and a fine of 200 to 2,000 MAD. It requires that the debtor deliberately fail to pay, on the due date, maintenance set by a final judgment or one enforceable provisionally."},
{n:8,fr:"Le fondement juridique : la responsabilité du fait d'autrui (articles 85 bis et 85 ter DOC)",to:"Le fondement juridique : la responsabilité du fait d'autrui (article 85 bis DOC)",en:"The legal basis: liability for the acts of others (article 85 bis DOC)"},
{n:8,fr:"L'article 85 bis établit une présomption de responsabilité à l'encontre des enseignants pour les dommages causés par leurs élèves ou subis par eux pendant le temps où ils se trouvent sous leur surveillance.",
 to:"L'article 85 bis rend les enseignants responsables des dommages causés par leurs élèves ou subis par eux pendant le temps où ils se trouvent sous leur surveillance ; la faute, l'imprudence ou la négligence qui leur est reprochée doit toutefois être prouvée par la victime.",
 en:"Article 85 bis makes teachers liable for damage caused by their pupils or suffered by them while they are under their supervision; however, the fault, imprudence or negligence alleged against them must be proved by the victim."},
{n:8,fr:"Cette responsabilité est une responsabilité de plein droit : l'enseignant est présumé fautif et ne peut s'exonérer qu'en prouvant qu'il n'a pu empêcher le fait dommageable. Cette présomption traduit l'obligation de surveillance qui pèse sur l'éducateur pendant toute la durée où l'enfant lui est confié.",
 to:"Cette responsabilité n'est donc pas présumée : c'est à la victime de prouver la faute, l'imprudence ou la négligence de l'enseignant. Elle traduit l'obligation de surveillance qui pèse sur l'éducateur pendant toute la durée où l'enfant lui est confié.",
 en:"This liability is therefore not presumed: it is for the victim to prove the teacher's fault, imprudence or negligence. It reflects the duty of supervision that falls on the educator for as long as the child is entrusted to them."},
{n:8,fr:"Pour les établissements publics, l'État se substitue à l'enseignant dans la charge de la responsabilité (article 85 ter DOC). La victime doit diriger son action contre l'État devant le tribunal administratif. L'État dispose ensuite d'un recours contre l'enseignant fautif.",
 to:"Pour les établissements publics, l'État se substitue à l'enseignant dans la charge de la responsabilité (article 85 bis DOC). La victime agit contre l'État devant le tribunal de première instance du lieu où le dommage a été causé, dans un délai de trois ans à compter du fait dommageable. L'État dispose ensuite d'un recours contre l'enseignant fautif.",
 en:"For public schools, the State takes the teacher's place in bearing liability (article 85 bis DOC). The victim brings the action against the State before the court of first instance of the place where the damage occurred, within three years of the harmful event. The State then has a right of recourse against the teacher at fault."},
{n:8,fr:"Lorsqu'un élève cause un dommage à un tiers pendant le temps scolaire, l'enseignant est présumé responsable. Cette présomption couvre également les dommages sur le trajet scolaire si l'élève se trouvait sous la surveillance effective de l'établissement.",
 to:"Lorsqu'un élève cause un dommage à un tiers pendant le temps scolaire, la responsabilité de l'enseignant peut être engagée si la victime prouve sa faute, son imprudence ou sa négligence. Ce principe s'applique également aux dommages sur le trajet scolaire si l'élève se trouvait sous la surveillance effective de l'établissement.",
 en:"When a pupil causes damage to a third party during school time, the teacher's liability may be engaged if the victim proves their fault, imprudence or negligence. This principle also applies to damage on the school journey if the pupil was under the school's effective supervision."},
{n:13,fr:"La couverture médicale : AMO, mutuelle et RAMED",to:"La couverture médicale : AMO (dont l'AMO Tadamon, qui a remplacé le RAMED en décembre 2022) et mutuelle",en:"Health coverage: AMO (including AMO Tadamon, which replaced RAMED in December 2022) and supplementary insurance (mutuelle)"},
{n:16,fr:"La loi marocaine n° 103-13 punit le cyberharcèlement, mais la prise en charge reste insuffisante et le signalement par les victimes demeure faible.",
 to:"Le droit marocain sanctionne certaines de ces atteintes (harcèlement sexuel par messages électroniques, diffusion sans consentement de propos ou de photos privés), mais la prise en charge reste insuffisante et le signalement par les victimes demeure faible.",
 en:"Moroccan law punishes some of these acts (sexual harassment by electronic messages, sharing private remarks or photos without consent), but support remains insufficient and reporting by victims remains low."},
{n:16,fr:"La loi n° 103-13 relative à la lutte contre les violences couvre désormais les violences numériques.",
 to:"La loi n° 103-13 relative à la lutte contre les violences faites aux femmes a introduit au Code pénal le harcèlement sexuel, y compris par messages électroniques (art. 503-1-1), et la diffusion sans consentement de propos privés ou de photos (art. 447-1 à 447-3).",
 en:"Law no. 103-13 on combating violence against women introduced into the Penal Code sexual harassment, including by electronic messages (art. 503-1-1), and the sharing of private remarks or photos without consent (arts. 447-1 to 447-3)."},
{n:16,fr:"Connaître les recours : signalement à la DGSN, plainte CNDP, ligne 119",to:"Connaître les recours : signalement à la DGSN, plainte CNDP",en:"Know the remedies: report to the DGSN (national police), complaint to the CNDP"},
];
const log=[];
const files=fs.readdirSync(R('articles')).filter(f=>f.endsWith('.html')).map(f=>'articles/'+f).concat(['content-export.json','content-nouveaux.json']);
const txt={};files.forEach(f=>txt[f]=fs.readFileSync(R(f),'utf8'));
const cnt={};
for(const e of E){
  let tot=0;
  for(const f of files){
    const isJ=f.endsWith('.json');
    const a=isJ?JSON.stringify(e.fr).slice(1,-1):e.fr, b=isJ?JSON.stringify(e.to).slice(1,-1):e.to;
    const parts=txt[f].split(a);
    if(parts.length>1){tot+=parts.length-1;txt[f]=parts.join(b);(cnt[e.n]=cnt[e.n]||new Set()).add(f);}
  }
  log.push([e,tot]);
}
// dictionnaire EN
let dictHits=0;
for(const df of ['i18n/en.json','i18n/en-lots.json']){
  const d=JSON.parse(fs.readFileSync(R(df),'utf8'));let ch=false;
  for(const e of E){ if(Object.prototype.hasOwnProperty.call(d,e.fr)){delete d[e.fr];d[e.to]=e.en;ch=true;dictHits++;e.dict=df;} }
  if(ch)fs.writeFileSync(R(df),JSON.stringify(d,null,2));
}
if(process.argv[2]==='--write'){files.forEach(f=>fs.writeFileSync(R(f),txt[f]));}
let md='# Avant / après des corrections validées (31 déc. 2026)\n\nAppliquées en local (FR + EN). Rien commité ni publié.\n\n';
for(const [e,t] of log){md+=`## Point ${e.n}\n- Occurrences remplacées : ${t} (${[...(cnt[e.n]||[])].filter((x,i,a)=>true).join(', ')})\n- **Avant (FR)** : ${e.fr}\n- **Après (FR)** : ${e.to}\n- **Après (EN)** : ${e.en}\n\n`;}
fs.writeFileSync(R('i18n/AVANT-APRES-corrections.md'),md);
console.log(log.map(([e,t])=>e.n+':'+t).join(' '),'dict',dictHits);
