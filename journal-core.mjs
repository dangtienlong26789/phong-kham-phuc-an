import {validateCareChecks} from './care-checklist.mjs';
import {parseDate,localToday,iso,MAX_AGE} from './pregnancy-core.mjs';
import {reference,rank,validAge,validMeasurement,standards} from './models.mjs';
export const STORAGE_KEY='dong-hanh-me-bau-journal-v1';
export const METHODS=['unknown','hadlock3','hadlock4'];
export const KINDS=['Khám thai','Siêu âm','Xét nghiệm','Đo tại nhà','Khác'];
export const CHECKLIST=[
 ['hoson','Hồ sơ & kế hoạch',['Phiếu khám thai, siêu âm, xét nghiệm và danh sách thuốc','Giấy tờ tùy thân, bảo hiểm và giấy nhập viện nếu có','Thống nhất cơ sở sinh, số liên hệ khoa sản và đường đi','Người hỗ trợ, phương tiện di chuyển và phương án khi cần cấp cứu']],
 ['me','Đồ dùng cho mẹ',['Quần áo rộng, dép, đồ vệ sinh cá nhân','Đồ lót, áo cho con bú và băng vệ sinh sau sinh','Điện thoại, sạc, chai nước và đồ theo quy định bệnh viện']],
 ['be','Đồ dùng cho bé',['Quần áo sơ sinh, mũ, khăn và tã/bỉm','Khăn mềm, đồ dùng theo danh sách cơ sở sinh','Phương án đưa bé về nhà an toàn']]
];
export const checkIds=CHECKLIST.flatMap(([key,_,items])=>items.map((_,i)=>key+'-'+i));
export const emptyJournal=()=>({version:1,due:'',records:[],appointments:[],checks:[],careChecks:[]});
export const fmtAge=age=>age===null||!Number.isInteger(age)?'—':Math.floor(age/7)+'+'+(age%7)+' tuần';
export const fmtNum=(n,d=1)=>n===null?'—':new Intl.NumberFormat('vi-VN',{maximumFractionDigits:d}).format(n);
export function ageFromDue(date,due){const d=parseDate(date),dd=parseDate(due);if(d===null||dd===null)return null;const age=280+d-dd;return age>=0&&age<=MAX_AGE?age:null;}
export function makeId(){return globalThis.crypto?.randomUUID?.()??'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
function num(raw){if(raw===null||raw===undefined||String(raw).trim()==='')return null;const s=String(raw).trim().replace(',','.');if(!/^\d+(\.\d+)?$/.test(s))return NaN;return Number(s);}
function cleanText(v,max=400){return typeof v==='string'?v.trim().slice(0,max):'';}
function bounded(n,min,max,int=false){return n===null||Number.isFinite(n)&&n>=min&&n<=max&&(!int||Number.isInteger(n));}
function acceptedId(id){return typeof id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(id);}
export function validateRecord(raw,today=localToday()){
 const date=String(raw.date??''), dateN=parseDate(date);if(dateN===null||dateN>today)return {error:'Ngày ghi nhận không hợp lệ hoặc sau hôm nay.'};
 if(!KINDS.includes(raw.kind))return {error:'Chọn loại lần ghi nhận.'};
 const weeks=num(raw.weeks),days=num(raw.days),efw=num(raw.efw),sys=num(raw.sys),dia=num(raw.dia),weight=num(raw.weight);
 if(weeks===null&&days!==null&&days!==0)return {error:'Nhập đủ tuần và ngày tuổi thai.'};
 let age=null;
 if(weeks!==null){if(!bounded(weeks,0,42,true)||!bounded(days,0,6,true)||days===null)return {error:'Tuổi thai: tuần 0–42, ngày 0–6, nhập số nguyên.'};age=weeks*7+days;}
 if(efw!==null&&(!Number.isInteger(efw)||!validMeasurement('EFW',efw)))return {error:'EFW nhập bằng gram, số nguyên 10–9000 g. Kiểm tra đơn vị trên phiếu.'};
 if(efw!==null&&(age===null||!validAge(Math.floor(age/7),age%7)))return {error:'Để ghi EFW, nhập tuổi thai đã xác lập từ 10+0 đến 42+0 tuần.'};
 if(!bounded(sys,30,300,true)||!bounded(dia,20,250,true)||(sys===null)!==(dia===null)||sys!==null&&sys<=dia)return {error:'Nhập cả hai chỉ số huyết áp (mmHg), tâm thu lớn hơn tâm trương. Kiểm tra số đo.'};
 if(!bounded(weight,15,350))return {error:'Nhập cân nặng mẹ bằng kg, giá trị 15–350 kg. Kiểm tra đơn vị.'};
 const note=cleanText(raw.note),next=cleanText(raw.next,200);
 if(age===null&&!note&&!next&&efw===null&&sys===null&&weight===null)return {error:'Nhập ít nhất một thông tin để lưu.'};
 const method=METHODS.includes(raw.method)?raw.method:'unknown';
 return {record:{id:acceptedId(raw.id)?raw.id:makeId(),date,kind:raw.kind,age,efw,method:efw===null?'unknown':method,sys,dia,weight,note,next}};
}
export function validateAppointment(raw){
 const date=String(raw.date??'');if(parseDate(date)===null)return {error:'Chọn ngày tái khám hợp lệ.'};
 const time=String(raw.time??'');if(time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))return {error:'Giờ khám không hợp lệ.'};
 const title=cleanText(raw.title,100);if(!title)return {error:'Nhập nội dung lịch hẹn.'};
 return {appointment:{id:acceptedId(raw.id)?raw.id:makeId(),date,time,title,done:raw.done===true}};
}
export function validateJournal(data,today=localToday()){
 if(!data||data.version!==1||!Array.isArray(data.records)||!Array.isArray(data.appointments)||!Array.isArray(data.checks)||data.records.length>500||data.appointments.length>300)return null;
 if(data.due!==''&&parseDate(data.due)===null)return null;
 const records=[],appointments=[],ids=new Set();
 for(const r of data.records){
  if(!r||!acceptedId(r.id)||ids.has(r.id)||r.age!==null&&(!Number.isInteger(r.age)||r.age<0||r.age>MAX_AGE))return null;
  const result=validateRecord({...r,weeks:r.age===null?'':Math.floor(r.age/7),days:r.age===null?'':r.age%7},today);if(result.error)return null;
  ids.add(r.id);records.push(result.record);
 }
 for(const a of data.appointments){if(!a||!acceptedId(a.id)||ids.has(a.id))return null;const result=validateAppointment(a);if(result.error)return null;ids.add(a.id);appointments.push(result.appointment);}
 if(data.checks.some(x=>!checkIds.includes(x)))return null;
 const careChecks=validateCareChecks(data.careChecks);if(careChecks===null)return null;
 return {version:1,due:data.due,records,appointments,checks:[...new Set(data.checks)],careChecks};
}
export function hasJournalContent(s){return !!(s.records.length||s.appointments.length||s.checks.length||s.careChecks.length);}
// Gộp hai bản sổ cùng trình duyệt: giữ mọi mục của cả hai, mục trùng mã lấy theo bản đang mở. Trả null nếu vượt giới hạn.
export function mergeJournals(stored,current){
 const join=(a,b)=>{const m=new Map(a.map(x=>[x.id,x]));for(const x of b)m.set(x.id,x);return [...m.values()];};
 const records=join(stored.records,current.records),appointments=join(stored.appointments,current.appointments);
 if(records.length>500||appointments.length>300)return null;
 return {version:1,due:current.due||stored.due,records,appointments,checks:[...new Set([...stored.checks,...current.checks])],careChecks:[...new Set([...stored.careChecks,...current.careChecks])]};
}
export function backupAge(at,now=Date.now()){const n=Number(at);return Number.isFinite(n)&&n>0&&n<=now?Math.floor((now-n)/864e5):null;}
export function growthAssessment(item,standard){
 if(!standards.some(s=>s.id===standard)||item.efw===null||item.age===null)return {reason:'Chưa đủ số đo.'};
 const ref=reference(standard,'EFW',Math.floor(item.age/7),item.age%7);
 if(ref.unavailable)return {reason:ref.unavailable};
 const expected=standard==='hadlock'?'hadlock4':'hadlock3';
 if(item.method!==expected)return {reason:item.method==='unknown'?'Chưa xác định công thức EFW.':'Công thức EFW khác với chuẩn đã chọn.'};
 return {rank:rank(ref,item.efw),ref};
}
export function rankText(res){if(!res?.rank)return 'Không xếp hạng';const r=res.rank;if(r.relation==='range')return 'P'+fmtNum(r.p)+'–P'+fmtNum(r.end);if(r.relation==='=')return (r.approximate?'≈ ':'')+'P'+fmtNum(r.p);return (r.relation==='<'?'< ': '> ')+'P'+fmtNum(r.p);}
export function bpLevel(sys,dia){if(sys===null||dia===null)return 'none';if(sys>=160||dia>=110)return 'urgent';if(sys>=140||dia>=90)return 'raised';return 'recorded';}
export function sortRecords(records){return [...records].sort((a,b)=>parseDate(a.date)-parseDate(b.date)||a.id.localeCompare(b.id));}
export function upcoming(appointments,today=localToday()){return [...appointments].filter(a=>!a.done&&parseDate(a.date)>=today).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time));}
export function overdue(appointments,today=localToday()){return appointments.filter(a=>!a.done&&parseDate(a.date)<today);}
function icsEscape(s){return String(s).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');}
export function createCalendarEvent(a,now=new Date()){
 const day=a.date.replace(/-/g,''),stamp=now.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z');
 // Generic title deliberately excludes health details and user-entered text.
 const dt=a.time?'DTSTART:'+day+'T'+a.time.replace(':','')+'00':'DTSTART;VALUE=DATE:'+day;
 const end=a.time?'':'DTEND;VALUE=DATE:'+iso(parseDate(a.date)+1).replace(/-/g,'');
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dong hanh cung me bau//Lich hen//VI','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+icsEscape(a.id)+'@dong-hanh-me-bau','DTSTAMP:'+stamp,dt,...(end?[end]:[]),'SUMMARY:Lich hen ca nhan','DESCRIPTION:Kiem tra lai lich hen voi co so kham.','BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Nhac lich hen ca nhan','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
}
