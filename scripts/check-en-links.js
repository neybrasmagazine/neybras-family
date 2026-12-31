const fs=require('fs'),path=require('path');const cheerio=require('cheerio');
function all(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?all(path.join(d,e.name)):e.name.endsWith('.html')?[path.join(d,e.name)]:[])}
const files=all(path.join(__dirname,'..','en'));const bad={};let nl=0;
const ex=p=>fs.existsSync(p)&&fs.statSync(p).isFile();
for(const f of files){const $=cheerio.load(fs.readFileSync(f,'utf8'));
 const add=x=>(bad[f]=bad[f]||[]).push(x);
 $('a[href],link[href],img[src],script[src],source[src]').each((_,el)=>{const a=$(el);const h=a.attr('href')||a.attr('src');if(!h||/^(mailto:|tel:|#|https?:|javascript|data:|\/\/)/.test(h))return;nl++;
  const clean=h.split('#')[0].split('?')[0];if(!clean||clean==='/')return;let t;
  if(clean.startsWith('/en/')||clean==='/en/'){t=clean.slice(1);if(t.endsWith('/'))t+='index.html';}
  else if(clean.startsWith('/')){t=clean.slice(1);}
  else t=path.join(path.dirname(f),clean);
  t=t.replace(/\\/g,'/');
  const ok=ex(t)||ex(t+'.html');
  if(!ok)add('CASSE '+h);
  else if(!a.hasClass('nf-lang-link')&&clean.startsWith('/')&&!clean.startsWith('/en/')&&!/\.(webp|png|jpg|jpeg|svg|ico|css|js|woff2?|ttf|webmanifest|pdf|mp4|gif)$/i.test(clean)&&el.name==='a')add('VERS FR '+h);
 });
}
for(const f in bad){console.log(f);[...new Set(bad[f])].slice(0,8).forEach(x=>console.log('  ',x))}
console.log('liens testes',nl,'pages avec soucis',Object.keys(bad).length,'/',files.length);
