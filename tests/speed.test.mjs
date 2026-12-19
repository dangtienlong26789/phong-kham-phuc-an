import assert from 'node:assert/strict';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {pages,recordsFromPage,dynamicRecords} from '../scripts/search-pages.mjs';
import {rankResults} from '../dist/site-search-core.mjs';
import {textScore} from '../dist/knowledge-core.mjs';
const dist=new URL('../dist/',import.meta.url),read=f=>readFileSync(new URL(f,dist),'utf8');
const utility=JSON.parse(read('page-search-index.json')),articles=JSON.parse(read('article-search-index.json'));
assert.deepEqual(utility,pages.flatMap(([file,cat])=>recordsFromPage(read(file),file,cat)).concat(dynamicRecords()));
for(const r of utility){
 const url=new URL(r.url,dist),hash=decodeURIComponent(url.hash.slice(1));url.hash='';url.search='';
 assert.ok(existsSync(url),r.url);
 if(hash)assert.ok(readFileSync(url,'utf8').includes('id="'+hash+'"'),r.url);
}
const records=[...articles,...utility];
for(const [q,path] of [['NIPT','bai-viet/nipt.html'],['bách phân vị thai','bach-phan-vi.html'],['đếm cử động thai','dem-cu-dong-thai.html'],['Phòng khám Phúc An','phong-kham-phuc-an.html']])assert.ok(rankResults(records,q).some(r=>r.url.includes(path)),q);
const row={title:'Chăm sóc mẹ',summary:'Thai kỳ',text:'Chuẩn bị đi sinh'};
assert.ok(textScore(row,'di sinh'));row.text='NIPT';assert.equal(textScore(row,'di sinh'),0);assert.ok(textScore(row,'nipt'));
const old=pages.reduce((a,[file])=>a+gzipSync(read(file)).length,0);
assert.ok(gzipSync(read('page-search-index.json')).length<old);
const clinic=read('phong-kham-phuc-an.html');
let images=0;
for(const tag of clinic.match(/<img\b[^>]*>/g)||[]){
 if(!tag.includes('images/responsive/'))continue;
 images++;
 const original=tag.match(/src="\.\/([^"]+)"/)[1];
 assert.ok(tag.includes('loading="lazy"'));
 for(const [,v] of tag.matchAll(/\.\/(images\/responsive\/[^ ]+) \d+w/g)){
  assert.ok(statSync(new URL(v,dist)).size<statSync(new URL(original,dist)).size);
 }
 if(original.startsWith('images/hanh-trinh-goc/'))assert.ok(clinic.includes('href="./'+original+'"'));
}
assert.equal(images,11);
assert.ok(read('tim-kiem.html').includes('&amp;p='));
console.log('PASS: prebuilt public index, route integrity, cache invalidation, smaller responsive images and preserved original links.');
