import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {winterArticles} from '../content/winter.mjs';
const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
const FEVER='Sốt từ 38°C: đi khám ngay trong ngày';
assert.equal(winterArticles.length,3);
for(const a of winterArticles){
 const html=read('bai-viet/'+a.id+'.html');
 assert.ok(a.attention.startsWith(FEVER)&&a.attention.includes('115'),a.id);
 assert.equal((html.match(/<div class="compare[ "]/g)||[]).length,1,a.id);
 for(const row of a.extra.table.rows)assert.equal(row.length,a.extra.table.headers.length,a.id);
 // Câu trả lời chính hiện sẵn, không nằm trong mục gập.
 for(const [q] of a.faq)assert.ok(html.includes('<h3>'+q+'</h3>'),a.id+' '+q);
 assert.equal(html.split('id="ghi-nho"')[1].split('</section>')[0].match(/<li>/g).length,3,a.id);
 assert.ok(html.includes('../mua-dong.html')&&html.includes('datetime="2026-12-24"'),a.id);
}
const hub=read('mua-dong.html');
for(const id of [...winterArticles.map(a=>a.id),'cum-va-sot-thai-ky','nghet-mui-viem-mui-khi-mang-thai','covid-19-thai-ky','vaccine-cum','vaccine-tdap','vaccine-rsv'])assert.ok(hub.includes('./bai-viet/'+id+'.html'),id);
assert.ok(hub.includes('sốt từ 38°C')&&hub.includes('href="tel:115"'));
assert.ok(read('index.html').includes('./mua-dong.html')&&read('sitemap.xml').includes('/mua-dong.html</loc>'));
assert.ok(read('bai-viet/nghet-mui-viem-mui-khi-mang-thai.html').includes('đi khám ngay'));
console.log('PASS: cụm bài mùa đông.');
