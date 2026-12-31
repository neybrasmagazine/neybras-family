const fs=require('fs');const cheerio=require('cheerio');const {listPages}=require('./i18n-lib');
const sel=['p','h1','h2','h3','h4','li','img','a','blockquote','table','td','th','strong','em','button','input','label','section','iframe'];
let bad=0;const rows=[];
for(const f of listPages()){
 const a=cheerio.load(fs.readFileSync(f,'utf8')),b=cheerio.load(fs.readFileSync('en/'+f,'utf8'));
 a('li[data-nf-lang]').remove();b('li[data-nf-lang]').remove();
 const d=[];for(const s of sel){const x=a(s).length,y=b(s).length;if(x!==y)d.push(s+' '+x+'→'+y)}
 // mots
 const wa=a('main,body').first().text().split(/\s+/).filter(Boolean).length;
 if(d.length){bad++;console.log(f,d.join(', '))}
}
console.log('pages avec ecart structurel:',bad);
