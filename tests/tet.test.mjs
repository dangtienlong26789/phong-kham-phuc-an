import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tetArticles} from '../content/tet.mjs';
const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
assert.equal(tetArticles.length,3);
const hub=read('tet.html');
for(const a of tetArticles){
 const html=read('bai-viet/'+a.id+'.html');
 assert.ok(a.attention.includes('Sốt từ 38°C: đi khám ngay trong ngày')&&a.attention.includes('115'),a.id);
 for(const row of a.extra.table.rows)assert.equal(row.length,a.extra.table.headers.length,a.id);
 for(const [q] of a.faq)assert.ok(html.includes('<h3>'+q+'</h3>'),a.id+' '+q);
 assert.ok(html.includes('../tet.html'),a.id);
 for(const id of a.related)assert.ok(readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url)),id);
 assert.ok(hub.includes('./bai-viet/'+a.id+'.html'),a.id);
}
assert.ok(hub.includes('sốt từ 38°C')&&hub.includes('href="tel:115"'));
// Mục tiêu đường huyết phải trùng với công cụ đường huyết.
const glucose=read('duong-huyet-thai-ky.html'),gdm=read('bai-viet/dai-thao-duong-thai-ky-ngay-tet.html');
for(const n of ['5,3','7,8','6,7'])assert.ok(glucose.includes(n)&&gdm.includes(n),n);
assert.ok(read('index.html').includes('./tet.html')&&read('sitemap.xml').includes('/tet.html</loc>'));
console.log('PASS: cụm bài Tết.');
