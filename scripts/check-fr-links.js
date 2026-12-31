// Liens internes des pages FR : signale ceux qui ne mènent à aucun fichier.
const fs=require('fs'),path=require('path');const cheerio=require('cheerio');const {listPages}=require('./i18n-lib');
const R=path.join(__dirname,'..');const ex=p=>fs.existsSync(path.join(R,p))&&fs.statSync(path.join(R,p)).isFile();let n=0;const bad={};
for(const f of listPages()){const $=cheerio.load(fs.readFileSync(path.join(R,f),'utf8'));
 $('a[href],link[href],img[src],script[src]').each((_,el)=>{let h=$(el).attr('href')||$(el).attr('src');if(!h||/^(mailto:|tel:|#|javascript|data:|\/\/)/.test(h))return;
  if(h.startsWith('https://neybras-family.com'))h=h.slice(26)||'/';if(/^https?:/.test(h))return;n++;
  const c=h.split('#')[0].split('?')[0];if(!c||c==='/'||c==='/en/')return;let t=c.startsWith('/')?c.slice(1):path.join(path.dirname(f),c);t=t.replace(/\\/g,'/').replace(/\/$/,'');
  if(!(ex(t)||ex(t+'.html')))(bad[h]=bad[h]||new Set()).add(f)});}
console.log('liens FR testes',n,'| liens morts distincts',Object.keys(bad).length);for(const h in bad)console.log(bad[h].size+'p',h);
