// Thông báo các kỳ nghỉ. Mỗi kỳ tự hiện từ `from` (bỏ trống: hiện ngay) và tự ẩn khi qua `until`, theo giờ Việt Nam.
// Thêm kỳ nghỉ mới vào `holidays`; đặt `from` sau `until` của kỳ trước để mẹ chỉ thấy một lịch nghỉ mỗi lúc.
import {readFileSync,writeFileSync} from 'node:fs';
const urgent='Nếu ra máu, ra nước ối, đau bụng nhiều, thai máy ít hoặc có dấu hiệu bất thường khác, mẹ đến ngay bệnh viện gần nhất, không chờ phòng khám mở cửa.';
export const holidays=[
 {date:'2027-01-01',last:'2027-01-01',until:'2027-01-02T00:00:00+07:00',name:'Lịch nghỉ Tết Dương lịch',line:'Nghỉ Tết Dương lịch: 1/1/2027',
  title:'Phòng khám nghỉ Tết Dương lịch thứ Sáu 1/1/2027',
  text:'Ngày này phòng khám không nhận đặt lịch và không khám trực tiếp. Các ngày khác khám bình thường; thứ Bảy 2/1 mở cửa 07:00 – 12:00.',
  short:'<strong>Phòng khám xin nghỉ Tết Dương lịch 1 ngày, thứ Sáu 1/1/2027.</strong> Các mẹ chọn giúp phòng khám một ngày khác để đến khám nhé. Chúc mẹ và bé năm mới bình an, mạnh khỏe!'},
 {date:'2027-02-05',last:'2027-02-10',from:'2027-01-02T00:00:00+07:00',until:'2027-02-11T00:00:00+07:00',name:'Lịch nghỉ Tết Nguyên đán',line:'Nghỉ Tết: 5/2 đến hết 10/2/2027',
  title:'Phòng khám nghỉ Tết Nguyên đán từ 5/2 đến hết 10/2/2027',
  text:'Buổi khám cuối trước Tết là thứ Năm 4/2 (28 tháng Chạp), 17:00 – 20:00. Phòng khám mở lại thứ Năm 11/2 (mùng 6), 17:00 – 20:00. Mẹ có hẹn khám rơi vào những ngày nghỉ, mẹ đặt lịch sớm trước Tết giúp phòng khám nhé.',
  short:'<strong>Phòng khám xin nghỉ Tết Nguyên đán từ thứ Sáu 5/2 đến hết thứ Tư 10/2/2027.</strong> Phòng khám đón các mẹ trở lại từ thứ Năm 11/2 (mùng 6). Mẹ nào có hẹn khám dịp này, mẹ đặt lịch sớm trước Tết nhé. Chúc gia đình mình năm mới bình an, sum vầy!'}
].map(h=>({...h,urgent}));
const box='margin:1rem 0;padding:1rem 1.1rem;border:1px solid #e6c59b;border-radius:14px;background:#fff7e8;color:#5c390d;line-height:1.55';
const open=(h,label)=>'<aside class="holiday-notice" aria-label="'+label+'"'+(h.from?' data-from="'+h.from+'" hidden':'')+' data-until="'+h.until+'" style="'+box+'">';
const toggle='<script data-holiday>document.querySelectorAll(".holiday-notice").forEach(function(x){var n=Date.now(),d=x.dataset;x.hidden=!!d.from&&n<Date.parse(d.from)||n>=Date.parse(d.until)});(function(m){var f=function(){document.querySelectorAll(".holiday-more").forEach(function(x){x.open=m.matches})};f();m.addEventListener&&m.addEventListener("change",f)})(matchMedia("(min-width:651px)"))</script>';
// Điện thoại: chỉ hiện dòng `line`, chạm để xem hết. Màn hình rộng: luôn mở sẵn, ẩn dòng rút gọn (reader.css).
const full=h=>open(h,h.name)+'<details class="holiday-more"><summary>'+h.line+'</summary><strong style="display:block;font-size:1.1rem">'+h.title+'</strong><p style="margin:.35rem 0 0">'+h.text+'</p><p style="margin:.35rem 0 0">'+h.urgent+'</p></details></aside>';
const short=h=>open(h,h.name+', phần đặt lịch')+h.short+'</aside>';
export function insertHoliday(html,anchor,markup){
 if(html.split(anchor).length!==2)throw new Error('Không thấy đúng một chỗ đặt thông báo nghỉ: '+anchor);
 return html.replace(anchor,()=>markup+toggle+anchor);
}
export const holidaySchema=()=>holidays.map(h=>({'@type':'OpeningHoursSpecification',validFrom:h.date,validThrough:h.last,opens:'00:00',closes:'00:00'}));
export function applyHolidayNotice(){
 for(const [file,places] of [
  ['index.html',[['<section class="hero"',full]]],
  ['phong-kham-phuc-an.html',[['<section class="clinic-hero"',full],['<div class="booking-inline card"',short]]]
 ]){
  const url=new URL('../dist/'+file,import.meta.url);
  let html=readFileSync(url,'utf8').replace(/(?:<aside class="holiday-notice"[\s\S]*?<\/aside>)+<script data-holiday>[\s\S]*?<\/script>/g,'');
  for(const [anchor,markup] of places)html=insertHoliday(html,anchor,holidays.map(markup).join(''));
  writeFileSync(url,html);
 }
}
