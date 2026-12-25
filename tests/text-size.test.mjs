import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {articles} from '../content/knowledge-data.mjs';
import {illustrations} from '../scripts/illustrations.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
for(const a of articles){
 const s=read('bai-viet/'+a.id+'.html');
 assert.equal(s.split('class="co-chu"').length,2,a.id);
 assert.equal((s.match(/data-co="/g)||[]).length,3,a.id);
 assert.ok(s.indexOf('dong-hanh-co-chu')<s.indexOf('<body'),a.id+': áp dụng cỡ chữ trước khi vẽ trang');
 assert.equal(s.includes('class="minh-hoa'),a.id in illustrations,a.id);
}
const pages=[...Object.keys(illustrations).map(id=>'bai-viet/'+id+'.html'),'dem-cu-dong-thai.html'];
let n=0;
for(const p of pages)for(const [tag,file] of read(p).matchAll(/<img [^>]*images\/minh-hoa\/([a-z0-9-]+\.svg)[^>]*>/g)){
 n++;assert.match(tag,/ alt="[^"]{20,}"/,p);assert.match(tag,/width="320" height="210"/,p);
 assert.ok(existsSync(new URL('../images/minh-hoa/'+file,import.meta.url))||existsSync(new URL('../dist/images/minh-hoa/'+file,import.meta.url)),file);
}
assert.equal(n,138);
assert.ok(read('bai-viet/bao-quan-ra-dong-sua-me.html').includes('</figure></div><p class="minh-hoa-luu-y"><strong>Các mốc này dành cho bé khỏe, đủ tháng.'));
console.log('PASS: cỡ chữ có ở mọi bài và 138 vị trí hình minh họa đủ mô tả.');
