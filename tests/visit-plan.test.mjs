import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {visitPlan} from '../dist/visit-plan.mjs';
import {emptyJournal} from '../dist/journal-core.mjs';
import {parseDate,iso} from '../dist/pregnancy-core.mjs';
const today=parseDate('2026-12-19'),base=emptyJournal(),date=n=>iso(today+n);
const appt=(id,n,time='',done=false)=>({id,date:date(n),time,done,title:'Lịch thử'});
assert.equal(visitPlan(base,today).age,null);
assert.deepEqual(visitPlan(base,today).current,[]);
const state={...base,due:date(109),appointments:[appt('later',10),appt('done',0,'07:00',true),appt('past',-1),appt('next',2,'09:00')],records:[{id:'1',date:date(-5),kind:'Khám thai'},{id:'2',date:date(-2),kind:'Siêu âm'}]};
const before=JSON.stringify(state),plan=visitPlan(state,today);
assert.equal(plan.age,171);assert.equal(plan.next.id,'next');assert.equal(plan.nextAge,173);assert.equal(plan.daysUntil,2);assert.equal(plan.overdue,1);assert.equal(plan.last.id,'2');
assert.ok(plan.current.some(x=>x.id==='gdm'));assert.equal(plan.future[0].id,'growth');assert.equal(JSON.stringify(state),before);
assert.equal(visitPlan({...base,due:date(84)},today).current.length,2); // overlapping 28th week
assert.equal(visitPlan({...base,due:date(-2)},today).pastDue,true);
assert.equal(visitPlan({...base,due:date(-20)},today).current.length,0);
assert.equal(visitPlan({...base,due:date(-21)},today).age,null);
assert.equal(visitPlan({...base,appointments:[appt('today',0)]},today).daysUntil,0);
for(let age=0;age<=300;age++){
 const result=visitPlan({...base,due:date(280-age)},today);
 for(const item of [...result.current,...result.future]){
  assert.ok(existsSync(new URL('../dist/bai-viet/'+item.article+'.html',import.meta.url)),item.article);
  if(item.id!=='initial')assert.ok(item.dates[0]<=item.dates[1]);
 }
 assert.ok(result.future.length<=2);
}
for(const file of ['../dist/so-theo-doi.html','../content/journal-template.html']){
 const html=readFileSync(new URL(file,import.meta.url),'utf8');
 for(const id of ['chuan-bi-lan-kham','visit-next-date','visit-calendar','visit-milestones','visit-past'])assert.equal(html.split('id="'+id+'"').length,2,id);
}
console.log('PASS: actual appointment ordering, gestational age and date windows, overlapping milestones, past due, immutable state, valid article links and markup.');
