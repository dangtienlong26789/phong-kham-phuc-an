import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articles} from '../content/knowledge-data.mjs';
import {inviteIds,isUrgentTopic,invite,freeLine,serviceOf} from '../scripts/booking-invite.mjs';
import {visitAction,reminderIcs} from '../dist/visit-reminder.mjs';
import {MILESTONES} from '../dist/pregnancy-data.mjs';
import {parseDate,iso} from '../dist/pregnancy-core.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
const ids=new Set(articles.map(a=>a.id));
for(const id of inviteIds)assert.ok(ids.has(id),'Mã bài không có: '+id);
for(const a of articles){
 const box=read('bai-viet/'+a.id+'.html').match(/<aside class="article-booking">[\s\S]*?<\/aside>/g)||[];
 if(a.cat==='so-sinh'){assert.equal(box.length,0,a.id);continue;}
 assert.equal(box.length,1,a.id);assert.ok(box[0].includes('#dat-lich'),a.id);
 // Mọi khung đều nhắc không chờ lịch hẹn; bài nguy hiểm để lời nhắc này ở tiêu đề.
 assert.match(box[0],/không chờ lịch hẹn/i,a.id);
 assert.equal(box[0].includes('#bang-gia'),!isUrgentTopic(a.id),a.id);
 if(!isUrgentTopic(a.id))assert.ok(box[0].includes('<strong>'+freeLine(a)+'</strong>'),a.id);
 if(a.cat==='phu-khoa')assert.ok(!box[0].includes('Khám thai và'),a.id);
 if(isUrgentTopic(a.id))assert.match(box[0],/<h2>Không chờ lịch hẹn/,a.id);
 else assert.ok(box[0].includes('<h2>'+invite(a).title+'</h2>'),a.id);
}
for(const [id,service] of [['nipt','sang-loc-truoc-sinh'],['nghiem-phap-duong-huyet','nghiem-phap-duong-huyet'],['bom-tinh-trung-iui','tu-van-hiem-muon'],['chi-phi-di-sinh-ha-noi','lam-ho-so-sinh']]){assert.ok(read('bai-viet/'+id+'.html').includes('../dich-vu/'+service+'.html'),id);assert.ok(read('dich-vu/'+service+'.html').includes('<h1>'));}
// Mỗi trang dịch vụ đều có bài viết dẫn sang; bài nguy hiểm không dẫn sang dịch vụ.
const linked=new Set();
for(const a of articles){
 if(a.cat==='so-sinh')continue;
 const box=read('bai-viet/'+a.id+'.html').match(/<aside class="article-booking">[\s\S]*?<\/aside>/)[0],s=box.match(/\.\.\/dich-vu\/([a-z-]+)\.html/)?.[1]||null;
 assert.equal(s,isUrgentTopic(a.id)?null:serviceOf(a),a.id);if(s)linked.add(s);
}
assert.equal(linked.size,9);
// Trang khám phụ khoa: đủ giá phụ khoa, cảnh báo riêng, không gọi nhầm sang bài khám vú.
const gynPage=read('dich-vu/kham-phu-khoa.html'),gynMain=gynPage.slice(gynPage.indexOf('<main'),gynPage.indexOf('</main>'));
for(const p of ['100.000','200.000','1.030.000','1.300.000','150.000'])assert.ok(gynMain.includes(p+' đồng'),p);
assert.ok(!/thai máy/i.test(gynMain)&&!/\bmẹ\b/i.test(gynMain)&&gynMain.includes('gọi 115'));
for(const id of ['sang-loc-ung-thu-vu','phat-hien-khoi-o-vu'])assert.ok(!read('bai-viet/'+id+'.html').includes('dich-vu/kham-phu-khoa'),id);
const today=parseDate('2026-12-25');
for(let age=0;age<=300;age++)for(const m of MILESTONES){
 const dueDay=today+280-age,a=visitAction(m,{age,dueDay,today});
 if(age>=280||age>m.end)assert.equal(a,null);
 else if(a.type==='remind'){assert.ok(a.day>today);assert.equal(a.day,dueDay-280+m.start-5);}
 else assert.ok(m.start-age<=5);
 assert.equal(visitAction(m,{age,dueDay,today,done:true}),null);
}
assert.equal(visitAction(MILESTONES[3],{age:100,today}),null);
const ics=reminderIcs(today,'anatomy');
assert.ok(ics.includes('DTSTART:20261225T080000')&&iso(today)==='2026-12-25');
assert.doesNotMatch(ics,/tuần|thai/i);
for(const line of ics.split('\r\n'))assert.ok(Buffer.byteLength(line)<=75,line);
console.log('PASS: lời mời đặt lịch theo bài, bài nguy hiểm không mời, nhắc lịch đúng ngày.');

const clinicPage=read('phong-kham-phuc-an.html');
assert.equal((clinicPage.match(/id="bang-gia"/g)||[]).length,1);
assert.ok(clinicPage.includes('350.000 đồng')&&clinicPage.includes('Tư vấn miễn phí'));
assert.ok(read('dich-vu/tu-van-hiem-muon.html').includes('Phòng khám không thực hiện IUI'));
// Tổng chi phí hồ sơ sinh ghi trên trang phải khớp với các giá thành phần.
import {price} from '../content/prices.mjs';
const dong=x=>Number(x.replace(/\D/g,''));
const birthPage=read('dich-vu/lam-ho-so-sinh.html');
for(const file of [price.birthFile])assert.ok(birthPage.includes((dong(file)+dong(price.later)+dong(price.ctg)).toLocaleString('de-DE')+' đồng'),file);
// Từ 12/2026 bệnh viện yêu cầu mọi hồ sơ sinh làm liên cầu B: không còn mức giá không có xét nghiệm này.
assert.ok(!birthPage.includes('2.582.000')&&!birthPage.includes('3.032.000'));

assert.ok(birthPage.includes('lấy số chờ')&&birthPage.includes('có nhân viên từ 6h30')&&!birthPage.includes('Đến từ 7h sáng'));
// Trang hồ sơ sinh: giờ đến buổi chiều nằm trước nút đặt lịch đầu tiên.
assert.ok(birthPage.indexOf('Đến từ 16h30, trước 17h30')>0&&birthPage.indexOf('Đến từ 16h30, trước 17h30')<birthPage.indexOf('Đặt lịch khám làm hồ sơ sinh'));
assert.ok(birthPage.includes('sổ hộ khẩu có công chứng')&&birthPage.includes('Giấy chuyển viện'));
const glucosePage=read('dich-vu/nghiem-phap-duong-huyet.html');
assert.ok(glucosePage.includes('Có nhân viên từ 6h30')&&!glucosePage.includes('7h sáng'));
// Trang nghiệm pháp đường huyết: giờ đến nằm trước nút đặt lịch đầu tiên trong trang.
const glucoseMain=glucosePage.slice(glucosePage.indexOf('<main'));
assert.ok(glucoseMain.indexOf('Đến trước 9h, có nhân viên từ 6h30')>0&&glucoseMain.indexOf('Đến trước 9h, có nhân viên từ 6h30')<glucoseMain.indexOf('booking-cta'));
assert.ok(glucoseMain.includes('sớm lấy số chờ'));
// Đặt lịch qua Cal.com: không còn link Google cũ, lời hướng dẫn khớp trang mới.
{
 const {readFileSync:rf}=await import('node:fs'),page=rf(new URL('../dist/phong-kham-phuc-an.html',import.meta.url),'utf8');
 if(page.split('href="https://cal.com/phongkhamphucan/dat-lich-kham"').length!==4)throw new Error('Trang phòng khám phải có đúng 3 nút Cal.com, gồm thanh dưới');
 if(/calendar\.app\.google|Google Calendar|múi giờ/.test(page))throw new Error('Còn lời hoặc link đặt lịch Google cũ');
}
