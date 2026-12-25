import assert from 'node:assert/strict';
import {rankResults,excerpt} from '../dist/site-search-core.mjs';
import {articles} from '../content/knowledge-data.mjs';
import {readFileSync,readdirSync} from 'node:fs';
const records=articles.map(a=>({title:a.title,summary:a.summary,text:[...a.know,...a.actions,a.attention,a.keywords].join(' '),url:a.id}));
for(const q of ['trào ngược','trao nguoc'])assert.equal(rankResults(records,q)[0].url,'trao-nguoc-da-day');
assert.equal(rankResults(records,'nôn nghén')[0].url,'nghen');
assert.equal(rankResults(records,'nipt')[0].url,'nipt');
assert.equal(rankResults(records,'choc oi')[0].url,'choc-oi');
assert.equal(rankResults(records,'nipt thap sieu am bat thuong')[0].url,'nipt-thap-sieu-am-bat-thuong');
assert.equal(rankResults(records.map(r=>({...r,url:'./bai-viet/'+r.url+'.html'})),'nipt')[0].url,'./bai-viet/nipt.html');
assert.equal(rankResults(records,'zzzzzzzzzz').length,0);
assert.equal(rankResults(records,'   ').length,0);
assert.ok(excerpt({text:'Chuẩn bị đồ đi sinh cho mẹ và bé'},'do di sinh').includes('đồ đi sinh'));
for(const file of readdirSync(new URL('../dist/',import.meta.url)).filter(x=>x.endsWith('.html')&&!/^google[0-9a-f]+\.html$/.test(x))){
 const s=readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
 assert.equal((s.match(/class="site-search shell"/g)||[]).length,1,file);
 assert.ok(s.includes('action="./tim-kiem.html"'),file);
}
console.log('PASS: full-site search form on every page, Vietnamese accent-insensitive search, relevance and empty results.');
