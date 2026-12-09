import assert from 'node:assert/strict';
import {articles,categories,sources} from '../content/knowledge-data.mjs';
import {normalizeText,articleMatches} from '../knowledge-core.mjs';
import {readFileSync} from 'node:fs';
const ids=new Set(articles.map(a=>a.id));
assert.equal(ids.size,articles.length);
assert.equal(categories.length,6);
assert.equal(articles.length,29);
for(const a of articles){
 assert.match(a.id,/^[a-z0-9-]+$/);
 assert.ok(categories.some(c=>c.id===a.cat));
 assert.ok(a.stages.length&&a.stages.every(s=>['q1','q2','q3','all'].includes(s)));
 assert.ok(a.know.length&&a.actions.length&&a.attention&&a.refs.length);
 for(const ref of a.refs)assert.ok(sources[ref]?.url.startsWith('https://'),a.id+' needs a source');
 for(const rel of a.related)assert.ok(ids.has(rel),a.id+' related link');
}
assert.equal(normalizeText('Đái tháo đường & SẮT'),'dai thao duong sat');
const records=articles.map(a=>({id:a.id,category:a.cat,stages:a.stages,search:[a.title,a.summary,...a.know,...a.actions,a.attention,a.keywords].join(' ')}));
const match=(category='all',stage='all',query='')=>records.filter(a=>articleMatches(a,{category,stage,query})).map(a=>a.id);
assert.equal(match('tiem-chung').length,4);
assert.deepEqual(match('tiem-chung','q1'),['vaccine-cum','vaccine-khac']);
assert.deepEqual(match('tiem-chung','q3','tdap'),['vaccine-tdap']);
assert.ok(match('all','q2','dai thao duong').includes('nghiem-phap-duong-huyet'));
assert.ok(match('all','q2','thai chậm tăng trưởng').includes('thai-nho'));
assert.equal(match('all','all','zzzzzz').length,0);
const html=readFileSync(new URL('../kien-thuc.html',import.meta.url),'utf8');
assert.equal((html.match(/class="knowledge-article"/g)||[]).length,articles.length);
assert.ok(articles.every(a=>html.includes('id="'+a.id+'"')));
console.log('PASS: article integrity, medical references, direct links, Vietnamese accent-insensitive search, category and trimester filters.');
