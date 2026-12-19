import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {articles,categories} from '../content/knowledge-data.mjs';
import {rankResults} from '../dist/site-search-core.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
const library=read('kien-thuc.html'),home=read('index.html');
const index=JSON.parse(read('article-search-index.json'));
assert.equal(index.length,articles.length);
assert.equal(new Set(index.map(x=>x.id)).size,articles.length);
for(const a of articles){
 const r=index.find(x=>x.id===a.id);
 assert.equal(r.text,[a.title,a.summary,a.know.join(' '),a.actions.join(' '),a.attention,a.keywords,categories.find(c=>c.id===a.cat).name].join(' '));
 assert.equal(r.url,'./bai-viet/'+a.id+'.html');
}
for(const q of ['thai máy','thai may','NIPT','tieu duong','độ mờ da gáy'])assert.ok(rankResults(index,q).length,q);
assert.equal((home.match(/class="stage-guide-entry"/g)||[]).length,1);
assert.ok(gzipSync(library).length<100000,'Library initial payload should stay compact');
console.log('PASS: entire article index preserved, compact library, no duplicate home entry.');
