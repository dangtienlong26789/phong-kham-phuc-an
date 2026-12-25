import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articles} from '../content/knowledge-data.mjs';
import {improveArticle} from '../scripts/article-experience.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
let upgraded=0;
for(const a of articles){
 const file='bai-viet/'+a.id+'.html',s=read(file);
 assert.equal(improveArticle(s,file),s,'idempotence '+file);
 for(const id of ['doc-nhanh','di-kham','muc-luc-bai-viet','related-title-'+a.id,'tai-lieu'])assert.equal((s.match(new RegExp('id="'+id+'"','g'))||[]).length,1,file+' '+id);
 assert.ok(s.includes('data-article-experience'));
 assert.equal((s.match(/data-article-experience/g)||[]).length,1);
 assert.equal((s.match(/data-save data-article-id="/g)||[]).length,1);
 assert.equal((s.match(/const bookmarkKey=/g)||[]).length,1);
 {const box=s.match(/<(aside|section)\b[^>]*id="di-kham"[\s\S]*?<\/\1>/)[0];assert.ok(!/(?<!\d)115(?!\d)/.test(box.replace(/<a href="tel:115"[^>]*>[\s\S]*?<\/a>/g,'').replace(/<[^>]+>/g,'')),'115 trong khung cảnh báo phải bấm gọi được');}
 assert.ok(s.includes('article-experience.css?v=8')&&s.includes('article-experience.mjs?v=2'));
 if(s.includes('class="pilot article-standard"')){
  upgraded++;
  assert.ok(s.includes('id="doc-day-du"'));
  assert.ok(s.includes('Mẹ nên làm gì?</h2>'));
  assert.ok(s.indexOf('id="di-kham"')<s.indexOf('id="doc-nhanh"'),file);
 }
}
assert.equal(upgraded,24);
console.log('PASS: reading controls, direct anchors, safety sections and source links on all '+articles.length+' pages, 24 newly standardized readers.');
