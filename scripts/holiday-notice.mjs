// Thông báo ngày nghỉ trên trang chủ và trang phòng khám. Tự ẩn khi qua giờ `until` (giờ Việt Nam).
// Lần nghỉ sau: chỉ sửa `holiday`.
import {readFileSync,writeFileSync} from 'node:fs';
export const holiday={
 date:'2027-01-01',until:'2027-01-02T00:00:00+07:00',
 title:'Phòng khám nghỉ Tết Dương lịch thứ Sáu 1/1/2027',
 text:'Ngày này phòng khám không nhận đặt lịch và không khám trực tiếp. Các ngày khác khám bình thường; thứ Bảy 2/1 mở cửa 07:00 – 12:00.',
 urgent:'Nếu ra máu, ra nước ối, đau bụng nhiều, thai máy ít hoặc có dấu hiệu bất thường khác, mẹ đến ngay bệnh viện gần nhất, không chờ phòng khám mở cửa.'
};
const box='margin:1rem 0;padding:1rem 1.1rem;border:1px solid #e6c59b;border-radius:14px;background:#fff7e8;color:#5c390d;line-height:1.55';
const hide='<script data-holiday>if(Date.now()>=Date.parse("'+holiday.until+'"))document.querySelectorAll(".holiday-notice").forEach(function(x){x.hidden=true})</script>';
const full='<aside class="holiday-notice" aria-label="Thông báo nghỉ" style="'+box+'"><strong style="display:block;font-size:1.1rem">'+holiday.title+'</strong><p style="margin:.35rem 0 0">'+holiday.text+'</p><p style="margin:.35rem 0 0">'+holiday.urgent+'</p></aside>';
const short='<aside class="holiday-notice" aria-label="Lịch nghỉ Tết Dương lịch" style="'+box+'"><strong>Phòng khám xin nghỉ Tết Dương lịch 1 ngày, thứ Sáu 1/1/2027.</strong> Các mẹ chọn giúp phòng khám một ngày khác để đến khám nhé. Chúc mẹ và bé năm mới bình an, mạnh khỏe!</aside>';
export function insertHoliday(html,anchor,markup){
 if(html.split(anchor).length!==2)throw new Error('Không thấy đúng một chỗ đặt thông báo nghỉ: '+anchor);
 return html.replace(anchor,()=>markup+hide+anchor);
}
export function applyHolidayNotice(){
 for(const [file,places] of [
  ['index.html',[['<section class="hero"',full]]],
  ['phong-kham-phuc-an.html',[['<section class="clinic-hero"',full],['<div class="booking-inline card"',short]]]
 ]){
  const url=new URL('../dist/'+file,import.meta.url);
  let html=readFileSync(url,'utf8').replace(/<aside class="holiday-notice"[\s\S]*?<\/aside><script data-holiday>[\s\S]*?<\/script>/g,'');
  for(const [anchor,markup] of places)html=insertHoliday(html,anchor,markup);
  writeFileSync(url,html);
 }
}
