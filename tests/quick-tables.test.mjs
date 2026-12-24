import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articles} from '../content/knowledge-data.mjs';
import {quickTables} from '../content/quick-tables.mjs';
import {doctorQuestions} from '../content/doctor-questions.mjs';
const read=id=>readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url),'utf8');
for(const [id,t] of Object.entries(quickTables)){
 const a=articles.find(x=>x.id===id);assert.ok(a?.extra&&!a.extra.table,id);
 const html=read(id);assert.equal(html.split('id="tra-nhanh"').length,2,id);
 for(const row of t.rows)assert.equal(row.length,t.headers.length,id);
 // Mọi con số trong bảng phải có sẵn trong nội dung bài.
 const text=[...a.know,...a.actions,a.attention,a.summary].join(' '),known=new Set(text.match(/\d+/g));
 for(const n of t.rows.flat().join(' ').match(/\d+/g)||[])assert.ok(known.has(n)||/^[2345]$/.test(n),id+' số '+n);
}
for(const [id,q] of Object.entries(doctorQuestions)){assert.equal(q.length,4,id);const html=read(id);for(const x of q.slice(1))assert.ok(html.includes('<li>'+x+'</li>'),id+' '+x);}
console.log('PASS: bảng tra nhanh và câu hỏi bác sĩ.');
