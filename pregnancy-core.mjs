export const DAY=86400000;
export const MAX_AGE=42*7+6;
export function parseDate(str) {
 if(typeof str!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(str)) return null;
 const [y,m,d]=str.split('-').map(Number);
 if(y<1900||y>2200) return null;
 const date=new Date(Date.UTC(y,m-1,d));
 if(date.getUTCFullYear()!==y||date.getUTCMonth()!==m-1||date.getUTCDate()!==d) return null;
 return Math.round(date.getTime()/DAY);
}
export function localToday(date=new Date()) {
 return parseDate([date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-'));
}
export function iso(day) { return new Date(day*DAY).toISOString().slice(0,10); }
export function formDate(day) { return new Intl.DateTimeFormat('vi-VN',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(day*DAY)); }
function validAge(n){ return Number.isInteger(n)&&n>=0&&n<=MAX_AGE; }
export function calculate({mode,due,visit,weeks,days,today}) {
 if(!Number.isInteger(today)) return {error:'Không xác định được ngày hiện tại. Hãy kiểm tra ngày giờ trên thiết bị.'};
 let dueDay;
 if(mode==='due'){
   dueDay=parseDate(due);
   if(dueDay===null) return {error:'Vui lòng nhập ngày dự sinh đã được bác sĩ xác định.'};
 } else if(mode==='visit') {
   const visitDay=parseDate(visit);
   if(visitDay===null||visitDay>today) return {error:'Nhập ngày khám hợp lệ, không sau ngày hôm nay.'};
   if(String(weeks).trim()===''||String(days).trim()==='') return {error:'Nhập đủ số tuần và số ngày tại lần khám.'};
   const w=Number(weeks),d=Number(days);
   if(!Number.isInteger(w)||!Number.isInteger(d)||w<0||w>42||d<0||d>6) return {error:'Tuần từ 0–42; ngày từ 0–6, đều là số nguyên.'};
   dueDay=visitDay+280-(w*7+d);
 } else return {error:'Vui lòng chọn cách tính tuổi thai.'};
 const age=280+today-dueDay;
 if(!validAge(age)) return {error:'Tuổi thai tính ra ngoài phạm vi 0 đến 42 tuần 6 ngày. Kiểm tra lại ngày hoặc liên hệ bác sĩ để xác định tuổi thai.'};
 return {age,dueDay,week:Math.floor(age/7),day:age%7,remaining:280-age};
}
export function trimester(age) {return age<98?'Tam cá nguyệt I':age<196?'Tam cá nguyệt II':'Tam cá nguyệt III';}
export function milestoneStatus(m,age,done=false) {
 if(done)return 'done';
 if(age===null)return 'reference';
 if(age<m.start)return 'upcoming';
 if(age>m.end)return 'past';
 return 'current';
}
export function windowDates(m,dueDay) {
 const origin=dueDay-280;
 return [origin+m.start,origin+m.end];
}
