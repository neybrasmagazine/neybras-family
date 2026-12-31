// Extrait les littéraux de chaîne français des scripts inline (hors JSON-LD, hors GA) des pages FR.
const fs=require('fs');const {load,listPages}=require('./i18n-lib');
const out={};
for(const f of listPages()){const $=load(f);
 $('script:not([src]):not([type="application/ld+json"])').each((_,el)=>{const t=$(el).html();
  if(/googletagmanager|gtag\(/.test(t)&&t.length<1500)return;
  const re=/(["'`])((?:(?!\1)[^\\\n]|\\.){4,}?)\1/g;let m;
  while((m=re.exec(t))){const s=m[2];
   if(/[àâçéèêëîïôûùüœÀÉÈ]|\b(Voir|Suivant|Précédent|Merci|votre|Question|Retrouv|Envoi|Erreur|erreur|nuits?|mois|Économique|Confort|Plage|Montagne|Gagné|Bravo|coups|Rejouer)\b/.test(s)) (out[s]=out[s]||[]).push(f);}
 });}
fs.writeFileSync('i18n/js-fr.json',JSON.stringify(out,null,1));
const keys=Object.keys(out);console.log(keys.length,'litteraux');
keys.forEach((k,i)=>console.log(i+'\t'+k.replace(/\n/g,'\\n')+'\t['+[...new Set(out[k])].length+'p]'));
