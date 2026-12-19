import assert from 'node:assert/strict';
import {movementAssessment as m,glucoseClass as g,glucoseSummary as summary,GLUCOSE_TARGETS as targets} from '../dist/practice-core.mjs';
for(const [p,n,min,result] of [['changed',10,20,'urgent-change'],['changed','','','urgent-change'],['usual',10,120,'recorded'],['usual',10,121,'late-count'],['usual',9,120,'urgent-count'],['usual',0,120,'urgent-count'],['usual',9,119,'incomplete'],['usual',10,0,'invalid'],['usual',-1,120,'invalid'],['usual',2.5,30,'invalid'],['','10','60','unselected'],['usual','','','invalid']])assert.equal(m(p,n,min),result);
for(const unit of ['mg','mmol'])for(const t of ['fasting','one','two']){
 const a=targets[unit];assert.equal(g(a[t],unit,t),'high');assert.equal(g(a[t]-(unit==='mg'?1:.1),unit,t),'good');assert.equal(g(a.low-(unit==='mg'?1:.1),unit,t),'low');assert.equal(g(a.low,unit,t),'good');
}
assert.equal(g('5,3','mmol','fasting'),'high');assert.equal(g('7,7','mmol','one'),'good');assert.equal(g('6,7','mmol','two'),'high');assert.equal(g('','mg','fasting'),'empty');assert.equal(g('HI','mg','fasting'),'invalid');assert.equal(g('0','mmol','fasting'),'invalid');assert.equal(g('99a','mg','fasting'),'invalid');assert.equal(g('-1','mg','fasting'),'invalid');assert.equal(g('700','mg','fasting'),'high');
const data=[{value:'5.3',timing:'fasting'},{value:'5.4',timing:'fasting'},{value:'7.7',timing:'meal'},{value:'3.8',timing:'meal'},{value:'',timing:'meal'},{value:'HI',timing:'meal'}];
assert.deepEqual(summary(data,'mmol','one'),{total:4,good:1,high:2,low:1,invalid:1,fastingHigh:2});
assert.deepEqual(summary(data,'mmol','two'),{total:4,good:0,high:3,low:1,invalid:1,fastingHigh:2});
console.log('PASS: pregnancy movement concern overrides count, cutoff 10/120; glucose targets both units, inclusive high boundaries, low precedence, blank/invalid and trend counts.');
