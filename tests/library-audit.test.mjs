import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import {articles} from '../content/knowledge-data.mjs';
import {normalizeText,textScore} from '../dist/knowledge-core.mjs';
import {rankResults} from '../dist/site-search-core.mjs';
const base=new URL('../dist/',import.meta.url);
const read=path=>readFileSync(new URL(path,base),'utf8');
const library=read('kien-thuc.html');
const records=articles.map(a=>{
 const path='bai-viet/'+a.id+'.html';
 const card=library.split('id="'+a.id+'" data-category=')[1]?.split('</article>')[0];
 assert.ok(card?.includes('href="./'+path+'"'),path);
 return {title:a.title,summary:a.summary,text:card.match(/data-search="([^"]*)"/)[1],path};
});
const bad=new Set(),cache=new Map();
for(const path of ['kien-thuc.html','tim-kiem.html',...records.map(r=>r.path)]){
 const html=read(path);
 if(path.startsWith('bai-viet/')){
  for(const tag of ['<h1','id="tai-lieu"','name="viewport"'])assert.ok(html.includes(tag),path+' '+tag);
  if(html.includes('class="pilot"'))for(const tag of ['.pilot progress{position:fixed','.pilot summary:after','data-copy','data-share'])assert.ok(html.includes(tag),path+' '+tag);
  assert.equal(html.match(/<h1\b/g)?.length,1);
 }
 for(const [,href] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  const url=new URL(href,new URL(path,base));
  if(url.protocol!=='file:')continue;
  const hash=decodeURIComponent(url.hash.slice(1));url.hash='';url.search='';
  if(!existsSync(url)){bad.add(href);continue}
  if(!hash)continue;
  if(!cache.has(url.href))cache.set(url.href,new Set([...readFileSync(url,'utf8').matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])));
  if(!cache.get(url.href).has(hash))bad.add(href);
 }
}
assert.deepEqual([...bad],[]);
for(const r of records){
 for(const q of [r.title,normalizeText(r.title)]){
  assert.ok(textScore(r,q)>0);
  assert.equal(rankResults(records,q)[0]?.path,r.path,q);
 }
}
for(const [a,b] of [['thai máy','thai may'],['độ mờ da gáy','do mo da gay'],['giãn não thất','gian nao that'],['tiêm chủng','tiem chung'],['ĐƯỜNG HUYẾT','duong huyet']]){
 const hits=q=>rankResults(records,q).map(x=>x.path);
 assert.ok(hits(a).length);
 assert.deepEqual(hits(a),hits(b));
}
for(const [title,q] of [['Vaccine cúm','vắc xin cúm'],['Thai máy','bé đạp'],['Đái tháo đường','tiểu đường']]){
 assert.equal(rankResults([{title}],q).length,1);
}
