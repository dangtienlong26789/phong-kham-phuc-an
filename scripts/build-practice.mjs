import {readFileSync,writeFileSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const main=read('index.html');
const rewrite=s=>s.replace(/href="#(thai-ky|lich-kham|canh-bao)"/g,'href="./index.html#$1"');
const header=rewrite(main.match(/<header class="header">[\s\S]*?<\/header>/)[0]);
const footer=rewrite(main.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0]);
for(const [input,output] of [['movement-template.html','dem-cu-dong-thai.html'],['glucose-template.html','duong-huyet-thai-ky.html']]){
 writeFileSync(new URL('../'+output,import.meta.url),read('content/'+input).replace('<!--HEADER-->',header).replace('<!--FOOTER-->',footer));
 console.log('Built '+output);
}
