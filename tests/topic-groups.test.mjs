import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articles,categories} from '../content/knowledge-data.mjs';
import {groupedTopics,groupTopic,OTHER} from '../scripts/topic-groups.mjs';
for(const c of categories){
 const list=articles.filter(a=>a.cat===c.id).map(a=>a.id).sort();
 const html=readFileSync(new URL('../dist/chu-de/'+c.id+'.html',import.meta.url),'utf8');
 if(list.length>=12&&!['so-sinh','sua-me'].includes(c.id))assert.ok(groupedTopics.includes(c.id),c.id+' nhiều bài, cần chia nhóm');
 if(!groupedTopics.includes(c.id))continue;
 const groups=groupTopic(c.id,articles);
 assert.deepEqual(groups.flatMap(g=>g.articles.map(a=>a.id)).sort(),list,c.id+': đủ bài, không trùng');
 assert.ok(!groups.some(g=>g.title===OTHER),c.id+': còn bài chưa xếp nhóm: '+groups.find(g=>g.title===OTHER)?.articles.map(a=>a.id));
 for(const id of list)assert.equal(html.split('class="prenatal-card" href="../bai-viet/'+id+'.html"').length,2,id);
}
console.log('PASS: chủ đề nhiều bài được chia nhóm, đủ bài và không trùng.');
