import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {journalDueDecision,hasJournalHistory,loadDue,saveDue,forgetDue,readingFor,STORE_KEY} from '../dist/pregnancy-journey.mjs';
import {calculate,parseDate,iso} from '../dist/pregnancy-core.mjs';
import {emptyJournal,ageFromDue} from '../dist/journal-core.mjs';
const today=parseDate('2026-12-19'),due=iso(today+108),other=iso(today+100);
const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
const result=calculate({mode:'due',due,today});
assert.equal(journalDueDecision(emptyJournal(),loadDue(storage,today)).kind,'none');
assert.equal(saveDue(storage,result),true);
const saved=loadDue(storage,today);
assert.deepEqual(journalDueDecision(emptyJournal(),saved),{kind:'adopt',due});
assert.deepEqual(journalDueDecision({...emptyJournal(),due},saved),{kind:'aligned',due});
assert.deepEqual(journalDueDecision({...emptyJournal(),due:other},saved),{kind:'conflict',due});
for(const key of ['records','appointments','careChecks','checks']){
 const existing={...emptyJournal(),[key]:['existing']};
 assert.ok(hasJournalHistory(existing));assert.equal(journalDueDecision(existing,saved).kind,'conflict');
}
assert.equal(ageFromDue(iso(today),due),result.age);
assert.equal(ageFromDue(iso(today+1),due),result.age+1);
assert.ok(readingFor(result.age).length);
assert.equal(saveDue(storage,calculate({mode:'due',due:other,today})),true);
assert.equal(journalDueDecision({...emptyJournal(),due},loadDue(storage,today)).kind,'conflict');
assert.ok(forgetDue(storage));assert.equal(journalDueDecision(emptyJournal(),loadDue(storage,today)).kind,'none');
map.set(STORE_KEY,'bad');assert.equal(journalDueDecision(emptyJournal(),loadDue(storage,today)).kind,'none');
assert.equal(journalDueDecision(emptyJournal(),{status:'unavailable'}).kind,'none');
for(const f of ['../dist/so-theo-doi.html','../content/journal-template.html']){
 const html=readFileSync(new URL(f,import.meta.url),'utf8');
 for(const id of ['share-due','shared-due-status','journal-reading','journal-reading-links','clear-data'])assert.equal(html.split('id="'+id+'"').length,2,id);
 assert.ok(html.includes('journal.mjs?v=4c'));
}
console.log('PASS: shared date adoption, old history conflict, consent removal, bad storage, daily age, curated reading and UI integrity.');
