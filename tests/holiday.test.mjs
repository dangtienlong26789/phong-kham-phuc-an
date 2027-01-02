import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {holidays,holidaySchema} from '../scripts/holiday-notice.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
const count=(s,x)=>s.split(x).length-1;
const home=read('index.html'),clinic=read('phong-kham-phuc-an.html');
assert.equal(count(home,'class="holiday-notice"'),holidays.length);
assert.equal(count(clinic,'class="holiday-notice"'),2*holidays.length);
for(const h of holidays){
 for(const page of [home,clinic]){assert.ok(page.includes(h.title));assert.ok(page.includes(h.urgent));}
 assert.ok(clinic.includes(h.short));
 // Ẩn đúng lúc hết ngày nghỉ cuối, theo giờ Việt Nam.
 assert.equal(Date.parse(h.until)-Date.parse(h.last+'T00:00:00+07:00'),864e5);
}
// Mỗi lúc chỉ hiện một kỳ nghỉ.
holidays.slice(1).forEach((h,i)=>assert.ok(Date.parse(h.from)>=Date.parse(holidays[i].until)));
// Chạy đoạn mã trên trang tại các mốc giờ, đếm kỳ nghỉ đang hiện.
const code=home.match(/<script data-holiday>([\s\S]*?)<\/script>/)[1];
const shown=time=>{
 const els=holidays.map(h=>({dataset:{from:h.from,until:h.until}}));
 new Function('document','Date','matchMedia',code)({querySelectorAll:q=>q==='.holiday-notice'?els:[]},{now:()=>Date.parse(time),parse:Date.parse},()=>({matches:false}));
 return els.map((x,i)=>x.hidden?null:holidays[i].date).filter(Boolean);
};
assert.deepEqual(shown('2027-01-01T23:59:00+07:00'),['2027-01-01']);
assert.deepEqual(shown('2027-01-02T00:00:00+07:00'),['2027-02-05']);
assert.deepEqual(shown('2027-02-10T23:59:00+07:00'),['2027-02-05']);
assert.deepEqual(shown('2027-02-11T00:00:00+07:00'),[]);
const schema=[...clinic.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(s=>s.openingHoursSpecification);
assert.deepEqual(schema.specialOpeningHoursSpecification,holidaySchema());
console.log('PASS: thông báo ngày nghỉ.');
// Trang Tết ghi đúng lịch nghỉ Tết Nguyên đán, không lẫn lịch nghỉ Tết Dương lịch.
const tet=read('tet.html'),dm=x=>Number(x.slice(8))+'/'+Number(x.slice(5,7)),lunar=holidays.find(h=>h.date==='2027-02-05');
assert.ok(tet.includes('nghỉ Tết Nguyên đán từ thứ Sáu '+dm(lunar.date)+' đến hết thứ Tư '+dm(lunar.last)+'/2027'));
assert.ok(!tet.includes('Dương lịch')&&!tet.includes('holiday-notice'));
// Dòng rút gọn trên điện thoại ghi đủ ngày nghỉ.
for(const h of holidays)for(const page of [home,clinic])assert.ok(page.includes('<summary>'+h.line+'</summary>')&&h.line.includes(dm(h.last)+'/2027'));
assert.ok(lunar.line.includes(dm(lunar.date)));
