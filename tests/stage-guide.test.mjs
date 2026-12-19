import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {stages,stageMarkup} from '../scripts/stage-guide.mjs';
import {articles} from '../content/knowledge-data.mjs';
const dist=new URL('../dist/',import.meta.url),read=p=>readFileSync(new URL(p,dist),'utf8');
const library=read('kien-thuc.html'),home=read('index.html'),markup=stageMarkup();
assert.equal(stages.length,8);
assert.equal(new Set(stages.map(s=>s.id)).size,8);
assert.ok(library.includes(markup));
assert.equal((library.match(/id="goi-y-giai-doan"/g)||[]).length,1);
assert.equal((markup.match(/<details class="stage-guide-card"/g)||[]).length,8);
assert.ok(home.includes('href="./kien-thuc.html#goi-y-giai-doan"'));
assert.ok(library.includes('href="./stage-guide.css?v=1"'));
assert.match(read('stage-guide.css'),/@media\(max-width:650px\)/);
assert.equal((library.match(/class="knowledge-article content-card"/g)||[]).length,articles.length);
for(const s of stages){
 assert.ok(s.ids.length>=2);
 assert.equal(new Set(s.ids).size,s.ids.length);
 for(const id of s.ids){
  const a=articles.find(a=>a.id===id);
  assert.ok(a,id);
  assert.ok(existsSync(new URL('bai-viet/'+id+'.html',dist)),id);
  assert.ok(markup.includes('href="./bai-viet/'+id+'.html"'));
  assert.ok(a.stages.includes(s.id)||a.stages.includes('all')||
   (s.id==='newborn'&&a.stages.includes('post'))||
   (s.id==='pre'&&id==='folic')||a.cat===s.category||(s.id==='labor'&&a.stages.includes('q3')),s.id+':'+id);
 }
}
assert.ok(!markup.includes('localStorage')&&!markup.includes('<script'));
assert.ok(library.includes('id="thu-vien-ket-qua"'));
console.log('PASS: eight stage panels, '+stages.reduce((n,s)=>n+s.ids.length,0)+' curated article links, responsive CSS, retained all article cards, no new tracking or storage.');
