import {readFileSync,writeFileSync} from 'node:fs';
import {applySiteFoundation} from './site-foundation.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const main=read('dist/index.html');
const rewrite=s=>s.replace(/href="#(thai-ky|lich-kham|canh-bao)"/g,'href="./index.html#$1"');
const header=rewrite(main.match(/<header class="header"[^>]*>[\s\S]*?<\/header>/)[0]);
const footer=rewrite(main.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0]);
for(const [input,output] of [['movement-template.html','dem-cu-dong-thai.html'],['glucose-template.html','duong-huyet-thai-ky.html']]){
 writeFileSync(new URL('../dist/'+output,import.meta.url),read('content/'+input).replace('<!--HEADER-->',header).replace('<!--FOOTER-->',footer));
 console.log('Built '+output);
}
applySiteFoundation();
