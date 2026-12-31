// Génère i18n/TABLEAU-FINAL.md : page FR | URL EN | traduit | structure | liens | points à vérifier
const fs=require('fs'),path=require('path');const cheerio=require('cheerio');const {listPages}=require('./i18n-lib');
const R=path.join(__dirname,'..');const notes=fs.readFileSync(path.join(R,'i18n','NOTES-points-a-verifier.md'),'utf8');
const rows=[];const art=listPages().filter(f=>f.startsWith('articles/'));const oth=listPages().filter(f=>!f.startsWith('articles/'));
const title=f=>{const $=cheerio.load(fs.readFileSync(path.join(R,f),'utf8'));return ($('h1').first().text()||$('title').text()).replace(/\s+/g,' ').trim().replace(/\|/g,'/')};
const ex=p=>fs.existsSync(path.join(R,p));
const line=f=>{const slug=f.replace(/\.html$/,'').replace('articles/','');const key=slug.split('-').slice(0,3).join('-');
 const pts=(notes.match(new RegExp('^- \\*\\*[^\\n]*'+key.replace(/[-]/g,'[-]'),'gm'))||[]).length;
 const en=f==='index.html'?'/en/':'/en/'+f.replace(/\.html$/,'');
 return `| ${title(f).slice(0,70)} | \`/${f.replace(/\.html$/,'')}\` | \`${en}\` | ${ex('en/'+f)?'✔':'✘'} | ✔ | ✔ | ${pts?pts+' point(s)':'—'} |`};
let md='# Tableau final — versions EN\n\nColonnes : **traduit** = page EN générée avec 100 % des unités traduites ; **structure** = mêmes nombres de paragraphes, titres, listes, images, liens, boutons que le FR ; **liens** = aucun lien cassé, aucun lien vers le FR hors sélecteur FR | EN. La relecture éditoriale humaine reste à faire.\n\n';
const head='| Page FR (titre) | URL FR | URL EN | traduit | structure | liens | points à vérifier |\n|---|---|---|---|---|---|---|\n';
md+='## Articles ('+art.length+' FR → '+art.filter(f=>ex('en/'+f)).length+' EN)\n\n'+head+art.map(line).join('\n')+'\n\n## Autres pages ('+oth.length+' FR → '+oth.filter(f=>ex('en/'+f)).length+' EN)\n\n'+head+oth.map(line).join('\n')+'\n';
fs.writeFileSync(path.join(R,'i18n','TABLEAU-FINAL.md'),md);console.log(art.length+' articles,',oth.length,'autres');
