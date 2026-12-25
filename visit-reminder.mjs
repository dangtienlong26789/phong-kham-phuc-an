// Gợi ý đặt lịch hoặc lưu lời nhắc cho từng mốc khám. Mọi tính toán nằm trên thiết bị của mẹ.
import {iso,windowDates} from './pregnancy-core.mjs';
// Hệ thống nhận đặt trước tối đa 7 ngày, nên nhắc mẹ trước mốc 5 ngày.
export const REMIND_BEFORE=5;
export function visitAction(m,{age,dueDay=null,today,done=false}){
 if(done||age===null||dueDay===null||age>=280||age>m.end)return null;
 if(age>=m.start-REMIND_BEFORE)return {type:'book'};
 return {type:'remind',day:windowDates(m,dueDay)[0]-REMIND_BEFORE};
}
// Nội dung lời nhắc cố ý không ghi tuần thai, vì lịch điện thoại có thể dùng chung.
export function reminderIcs(day,id,stamp=new Date()){
 const d=iso(day).replaceAll('-','');
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dong hanh cung me va be//Nhac kham//VI','CALSCALE:GREGORIAN','BEGIN:VEVENT',
  'UID:nhac-'+id+'-'+d+'@dangtienlong.vn','DTSTAMP:'+stamp.toISOString().replace(/[-:]|\.\d+/g,''),
  'DTSTART:'+d+'T080000','DTEND:'+d+'T081500','SUMMARY:Đặt lịch khám Phúc An',
  'DESCRIPTION:Mở trang để đặt lịch.','URL:https://dangtienlong.vn/phong-kham-phuc-an.html',
  'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:Đặt lịch khám Phúc An','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}
