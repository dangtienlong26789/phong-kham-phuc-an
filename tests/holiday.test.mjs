import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {holiday} from '../scripts/holiday-notice.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
const count=(s,x)=>s.split(x).length-1;
const home=read('index.html'),clinic=read('phong-kham-phuc-an.html');
assert.equal(count(home,'class="holiday-notice"'),1);
assert.equal(count(clinic,'class="holiday-notice"'),2);
for(const h of [home,clinic]){assert.ok(h.includes(holiday.title));assert.ok(h.includes(holiday.until));assert.ok(h.includes(holiday.urgent));}
// Hết đúng 24 giờ của ngày nghỉ, theo giờ Việt Nam.
assert.equal(Date.parse(holiday.until)-Date.parse(holiday.date+'T00:00:00+07:00'),864e5);
const schema=[...clinic.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(s=>s.openingHoursSpecification);
assert.deepEqual(schema.specialOpeningHoursSpecification,[{'@type':'OpeningHoursSpecification',validFrom:holiday.date,validThrough:holiday.date,opens:'00:00',closes:'00:00'}]);
console.log('PASS: thông báo ngày nghỉ.');
