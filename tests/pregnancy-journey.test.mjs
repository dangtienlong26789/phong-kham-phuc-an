import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {readingFor,saveDue,loadDue,forgetDue,STORE_KEY} from '../dist/pregnancy-journey.mjs';
import {calculate,parseDate,iso,MAX_AGE} from '../dist/pregnancy-core.mjs';
const today=parseDate('2026-12-19');
for(let age=0;age<=MAX_AGE;age++){
 const links=readingFor(age);assert.ok(links.length>=3&&links.length<=4);
 assert.equal(new Set(links.map(a=>a.id)).size,links.length);
 for(const a of links)assert.ok(existsSync(new URL('../dist/bai-viet/'+a.id+'.html',import.meta.url)),a.id);
}
assert.equal(readingFor(24*7)[0].id,'nghiem-phap-duong-huyet');
assert.equal(readingFor(40*7)[0].id,'thai-qua-ngay-du-sinh');
assert.deepEqual(readingFor(-1),[]);assert.deepEqual(readingFor(301),[]);
const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
assert.equal(loadDue(storage,today).status,'empty');
const result=calculate({mode:'due',due:iso(today+108),today});
assert.equal(saveDue(storage,result),true);assert.deepEqual([...map],[[STORE_KEY,iso(result.dueDay)]]);
assert.deepEqual(loadDue(storage,today),{status:'saved',result});
assert.equal(loadDue(storage,today+1).result.age,result.age+1);
assert.equal(forgetDue(storage),true);assert.equal(loadDue(storage,today).status,'empty');
map.set(STORE_KEY,'bad');assert.equal(loadDue(storage,today).status,'expired');assert.equal(map.size,0);
map.set(STORE_KEY,iso(today-21));assert.equal(loadDue(storage,today).status,'expired');
const denied={getItem(){throw Error()},setItem(){throw Error()},removeItem(){throw Error()}};
assert.equal(loadDue(denied,today).status,'unavailable');assert.equal(saveDue(denied,result),false);assert.equal(forgetDue(denied),false);
const html=readFileSync(new URL('../dist/index.html',import.meta.url),'utf8');
assert.match(html,/<input type="checkbox" id="remember-due" aria-describedby="remember-hint">/);
for(const id of ['journey-links','remember-status','return-current','reset-age'])assert.ok(html.includes('id="'+id+'"'));
console.log('PASS: reading links for every gestational day, week boundaries, optional local memory, expiration, deletion, blocked storage and UI markup.');
