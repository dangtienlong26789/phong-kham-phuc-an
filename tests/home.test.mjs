import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {alertFor} from '../dist/search-intents.mjs';
import {rankResults} from '../dist/site-search-core.mjs';
const dist=new URL('../dist/',import.meta.url),read=f=>readFileSync(new URL(f,dist),'utf8'),html=read('index.html');
const choices=html.match(/<nav class="home-choices"[\s\S]*?<\/nav>/)[0];
assert.equal(choices.match(/<a /g).length,4);
for(const [,href] of choices.matchAll(/href="([^"]+)"/g))assert.ok(href[0]==='#'?html.includes('id="'+href.slice(1)+'"'):existsSync(new URL(href,dist)),href);
// Ô đỏ phải mở ra trang có khung cảnh báo; mọi ô phải có bài đọc đứng đầu.
const records=[...JSON.parse(read('page-search-index.json')),...JSON.parse(read('article-search-index.json'))];
const symptoms=[...html.matchAll(/<a( class="symptom-(?:alert|soon)")? href="\.\/tim-kiem\.html\?q=([^"]+)"/g)];
assert.equal(symptoms.length,12);
for(const [,red,q] of symptoms){
 const query=q.replaceAll('+',' ');
 assert.equal(Boolean(alertFor(query)),Boolean(red),query);
 assert.equal(alertFor(query)?.level==='soon',Boolean(red?.includes('soon')),query);
 assert.ok(rankResults(records,query)[0].url.startsWith('./bai-viet/'),query);
}
// Khối xem nhanh bằng hình: bốn ô, hình có thật và bài được mở phải có hình minh họa.
const pictures=[...html.match(/<ul class="picture-links">[\s\S]*?<\/ul>/)[0].matchAll(/<a href="([^"]+)"><img [^>]*src="([^"]+)" alt=""/g)];
assert.equal(pictures.length,4);
for(const [,href,src] of pictures){assert.ok(existsSync(new URL('../'+src,import.meta.url))||existsSync(new URL(src,dist)),src);assert.ok(read(href).includes(src.split('/').pop()),href+' có hình '+src);}
for(const id of ['thai-ky','lich-kham','thai-may'])assert.ok(new RegExp('<section (?=[^>]*id="'+id+'")(?=[^>]*home-fold)').test(html)&&html.includes('aria-controls="'+id+'"'),id);
assert.ok(!/<section (?=[^>]*id="canh-bao")(?=[^>]*home-fold)/.test(html),'Dấu hiệu cảnh báo luôn hiện sẵn');
// Khối dịch vụ: sáu ô, liên kết có thật, giá khớp bảng giá phòng khám.
const tiles=[...html.match(/<ul class="service-tiles">[\s\S]*?<\/ul>/)[0].matchAll(/<a href="([^"#]+)(?:#([^"]+))?"><strong>[^<]+<\/strong><span>([^<]+)<\/span>/g)];
assert.equal(tiles.length,6);
const clinic=read('phong-kham-phuc-an.html');
for(const [,href,id,note] of tiles){assert.ok(existsSync(new URL(href,dist)),href);if(id)assert.ok(read(href).includes('id="'+id+'"'),id);if(note.includes('đồng'))assert.ok(clinic.includes(note.replace(/^Từ /,'')),note);}
console.log('PASS: trang chủ rút gọn.');
