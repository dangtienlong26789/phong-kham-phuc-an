import {readFileSync,writeFileSync} from 'node:fs';
import {applySiteFoundation} from './site-foundation.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const main=read('dist/index.html');
const rewrite=s=>s.replace(/href="#(thai-ky|lich-kham|canh-bao)"/g,'href="./index.html#$1"');
const header=rewrite(main.match(/<header class="header"[^>]*>[\s\S]*?<\/header>/)[0]);
const footer=rewrite(main.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0]);
for (const [template,path] of [['journal-template.html','so-theo-doi.html'],['birth-template.html','chuan-bi-sinh.html']]){
 const nav=path==='so-theo-doi.html'?header.replace('href="./so-theo-doi.html"','href="./so-theo-doi.html" aria-current="page"'):header;
 writeFileSync(new URL('../dist/'+path,import.meta.url),read('content/'+template).replace('<!--HEADER-->',nav).replace('<!--FOOTER-->',footer));
 console.log('Built '+path);
}
applySiteFoundation();
