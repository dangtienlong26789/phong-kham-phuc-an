import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {CARE_STAGES,careIds,stageForAge,careProgress,validateCareChecks,toggleCareCheck} from '../dist/care-checklist.mjs';
import {emptyJournal,validateJournal,checkIds} from '../dist/journal-core.mjs';
assert.equal(CARE_STAGES.length,5);
assert.equal(careIds.length,25);
assert.equal(new Set(careIds).size,25);
for(const s of CARE_STAGES)for(const [id,task,article] of s.items){
 assert.ok(id&&task&&existsSync(new URL('../dist/bai-viet/'+article+'.html',import.meta.url)),article);
}
for(const [age,stage] of [[0,'q1'],[97,'q1'],[98,'q2'],[195,'q2'],[196,'q3'],[251,'q3'],[252,'birth'],[300,'birth'],[-1,null],[301,null],[null,null]])assert.equal(stageForAge(age),stage);
let checks=toggleCareCheck([],careIds[0],true);assert.deepEqual(toggleCareCheck(checks,careIds[0],true),checks);
assert.deepEqual(careProgress(CARE_STAGES[0],checks),{done:1,total:5,percent:20});
assert.deepEqual(careProgress(CARE_STAGES[1],checks),{done:0,total:5,percent:0});
assert.deepEqual(toggleCareCheck(checks,careIds[0],false),[]);
assert.equal(validateCareChecks(['bad-key']),null);
const journal={...emptyJournal(),checks:[checkIds[0]],careChecks:checks};
assert.deepEqual(validateJournal(JSON.parse(JSON.stringify(journal))),journal);
const {careChecks,...legacy}=journal;
assert.deepEqual(validateJournal(legacy),{...legacy,careChecks:[]});
assert.equal(validateJournal({...journal,careChecks:'bad'}),null);
const html=readFileSync(new URL('../dist/so-theo-doi.html',import.meta.url),'utf8');
for(const id of ['viec-can-lam','care-stage','care-panel','care-items','use-home-due','persist','checklist-items','appointment-list'])assert.equal(html.split('id="'+id+'"').length,2,id);
assert.ok(html.includes('name="robots" content="noindex, follow"'));
console.log('PASS: 25 educational checklist actions, stage limits, cross-stage progress, legacy journal recovery, backup validation, link and UI integrity.');
