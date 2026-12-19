import assert from 'node:assert/strict';
import {parseDate} from '../dist/pregnancy-core.mjs';
import {emptyJournal,ageFromDue,validateRecord,validateJournal,validateAppointment,growthAssessment,rankText,bpLevel,upcoming,overdue,createCalendarEvent,checkIds} from '../dist/journal-core.mjs';
import {growthChart,measurementChart} from '../dist/journal-charts.mjs';
const day=parseDate('2026-12-09');
const base={id:'r1',date:'2026-12-09',kind:'Siêu âm',weeks:32,days:0,efw:1600,method:'hadlock3',sys:120,dia:80,weight:'62,5',note:'test',next:''};
const {record:r}=validateRecord(base,day);assert.equal(r.age,224);assert.equal(r.weight,62.5);assert.equal(ageFromDue('2026-12-09','2027-02-03'),224);
for(const bad of [{weeks:32,days:7},{efw:'1.6'},{weeks:''},{sys:130,dia:''},{sys:70,dia:90},{date:'2026-12-10'},{weight:'not-number'},{kind:'x'}])assert.ok(validateRecord({...base,...bad},day).error);
const a=growthAssessment(r,'nichd');assert.ok(Math.abs(a.rank.p-10.08144)<.001);assert.match(rankText(a),/P10/);assert.ok(growthAssessment(r,'hadlock').reason);assert.ok(growthAssessment({...r,method:'unknown'},'nichd').reason);
assert.ok(growthAssessment({...r,age:14*7},'ig').reason);assert.ok(growthAssessment({...r,age:41*7,method:'hadlock4'},'hadlock').reason);assert.ok(growthAssessment({...r,method:'hadlock4'},'hadlock').rank);
assert.equal(bpLevel(160,80),'urgent');assert.equal(bpLevel(135,110),'urgent');assert.equal(bpLevel(140,80),'raised');assert.equal(bpLevel(130,90),'raised');assert.equal(bpLevel(120,80),'recorded');assert.equal(bpLevel(null,null),'none');
const {appointment:h}=validateAppointment({id:'a1',date:'2026-12-16',time:'10:30',title:'PRIVATE TEST ONLY'});const {appointment:past}=validateAppointment({id:'a2',date:'2026-12-01',title:'old'});
assert.equal(upcoming([h,past],day)[0].id,'a1');assert.equal(overdue([h,past],day)[0].id,'a2');
const s={...emptyJournal(),due:'2027-02-03',records:[r],appointments:[h],checks:[checkIds[0]]};assert.deepEqual(validateJournal(JSON.parse(JSON.stringify(s)),day),s);assert.equal(validateJournal({...s,records:[r,r]},day),null);assert.equal(validateJournal({...s,checks:['unknown']},day),null);
const ics=createCalendarEvent(h,new Date('2026-12-09T00:00:00Z'));assert.match(ics,/DTSTART:20261216T103000/);assert.match(ics,/TRIGGER:-P1D/);assert.ok(!ics.includes(h.title));assert.match(createCalendarEvent(past),/DTEND;VALUE=DATE:20261202/);
const chart=growthChart([r],'nichd');assert.match(chart,/P10 tham chiếu/);assert.match(chart,/EFW phù hợp công thức/);assert.doesNotMatch(chart,/NaN|Infinity/);const outside=growthChart([{...r,age:70}],'ig');assert.match(outside,/ngoài phạm vi/);assert.doesNotMatch(outside,/P10 tham chiếu/);
for(const kind of ['bp','weight']){const chart=measurementChart([r],kind);assert.match(chart,/<svg/);assert.doesNotMatch(chart,/NaN|Infinity/);}
console.log('PASS: validated records, dating, compatible reference and rank, bounds, BP flags, appointment dates, import schema, checklist, private calendar file and graph data.');
