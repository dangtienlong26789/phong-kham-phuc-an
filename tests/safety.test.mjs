import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {safetyArticles} from '../content/safety.mjs';
const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
for(const a of safetyArticles){
 const html=read('bai-viet/'+a.id+'.html');
 for(const row of a.extra.table.rows)assert.equal(row.length,a.extra.table.headers.length);
 for(const [q] of a.faq)assert.ok(html.includes('<h3>'+q+'</h3>'),q);
 assert.ok(a.attention.includes('115')&&html.includes('72 giờ')&&html.includes('datetime="2026-12-24"'));
 assert.ok(read('sitemap.xml').includes('/bai-viet/'+a.id)&&read('chu-de/'+a.cat+'.html').includes(a.id));
}
console.log('PASS: bài té ngã khi mang thai.');
