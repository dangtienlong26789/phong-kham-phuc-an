import {parseDate,localToday,iso,formDate,calculate} from './pregnancy-core.mjs';
import {STORAGE_KEY,CHECKLIST,checkIds,emptyJournal,fmtAge,fmtNum,ageFromDue,validateRecord,validateAppointment,validateJournal,growthAssessment,rankText,bpLevel,sortRecords,upcoming,overdue,createCalendarEvent,makeId,hasJournalContent,mergeJournals,backupAge} from './journal-core.mjs?v=4e';
import {growthChart,measurementChart} from './journal-charts.mjs';
import {CARE_STAGES,stageForAge,careProgress,toggleCareCheck} from './care-checklist.mjs';
import {loadDue,saveDue,forgetDue,readingFor,journalDueDecision,hasJournalHistory,STORE_KEY} from './pregnancy-journey.mjs?v=4c';
import {visitPlan} from './visit-plan.mjs?v=4d';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const dateLabel=v=>formDate(parseDate(v));
const today=()=>localToday();
const methods={unknown:'Chưa rõ công thức',hadlock3:'Hadlock HC, AC, FL',hadlock4:'Hadlock BPD, HC, AC, FL'};
const BACKUP_KEY=STORAGE_KEY+'-backup';
let lastRaw=null,safeCopy='';
let state=emptyJournal(),persistent=false,editingRecord=null,editingAppointment=null,storageBlocked=false;
try{const raw=localStorage.getItem(STORAGE_KEY);if(raw){const parsed=validateJournal(JSON.parse(raw));if(parsed){state=parsed;persistent=true;lastRaw=raw;}else storageBlocked=true;}}catch{storageBlocked=true;}
$('persist').checked=persistent;
$('journal-due').value=state.due;
function inform(msg){$('journal-status').textContent=msg;$('journal-status').hidden=false;}
function showError(id,msg){$(id).textContent=msg??'';$(id).hidden=!msg;}
function readStored(){
 const raw=localStorage.getItem(STORAGE_KEY);
 if(!raw)return {raw:null,journal:null};
 try{return {raw,journal:validateJournal(JSON.parse(raw))};}catch{return {raw,journal:null};}
}
// Sổ có thể đang mở ở tab khác: luôn lấy bản mới nhất trước khi ghi, để tab này không ghi đè tab kia.
function pullStored(){
 let stored;try{stored=readStored();}catch{return;}
 if(stored.raw===lastRaw&&(persistent||stored.raw===null))return;
 if(persistent){
  if(stored.journal){state=stored.journal;lastRaw=stored.raw;}
  else{persistent=false;$('persist').checked=false;lastRaw=null;storageBlocked=stored.raw!==null;inform(stored.raw===null?'Bản lưu của sổ đã được xóa ở tab khác. Nội dung đang hiện ở đây chưa được lưu.':'Không đọc được bản lưu của sổ. Hãy tải bản sao nội dung đang mở.');}
 }else if(stored.journal&&!hasJournalContent(state)&&!state.due){state=stored.journal;lastRaw=stored.raw;persistent=true;storageBlocked=false;$('persist').checked=true;}
 else return;
 if(!dueDirty)$('journal-due').value=state.due;
 syncStorage();render();
}
const unsaved=()=>!persistent&&hasJournalContent(state)&&JSON.stringify(state)!==safeCopy;
function lastBackup(){try{return backupAge(localStorage.getItem(BACKUP_KEY));}catch{return null;}}
function renderSafety(){
 const risky=unsaved();
 for(const box of document.querySelectorAll('[data-save-notice]'))box.hidden=!risky;
 const age=lastBackup(),remind=persistent&&hasJournalContent(state)&&(age===null||age>=7);
 $('backup-reminder').hidden=!remind;
 if(remind)$('backup-text').textContent=age===null?'Sổ chưa có bản sao.':'Bản sao gần nhất đã '+age+' ngày.';
}
function tell(id,msg){$(id).textContent=msg;$(id).hidden=false;}
const savedNote=()=>persistent?' Đã lưu trên trình duyệt này.':' Chưa lưu: nội dung sẽ mất khi đóng hoặc tải lại trang.';
function syncStorage(){
 if(persistent){
  try{const raw=JSON.stringify(state);if(raw!==lastRaw)localStorage.setItem(STORAGE_KEY,raw);lastRaw=raw;storageBlocked=false;}
  catch{persistent=false;$('persist').checked=false;storageBlocked=true;inform('Không thể ghi bộ nhớ trình duyệt. Sổ vẫn còn trong phiên hiện tại; hãy tải bản sao trước khi đóng trang.');}
 }
 $('storage-state').textContent=persistent?'Đang lưu trên trình duyệt này. Không đồng bộ sang thiết bị khác.':storageBlocked?'Không thể đọc/ghi dữ liệu lưu của trình duyệt. Hãy dùng bản sao JSON hoặc xóa bản lưu cũ nếu muốn.':'Chưa lưu. Dữ liệu sẽ mất khi đóng hoặc tải lại trang, trừ khi mẹ bật lưu hoặc tải bản sao.';
 renderSafety();
}
function changed(){syncStorage();render();}
function renderSummary(){
 const age=state.due?ageFromDue(iso(today()),state.due):null;
 $('summary-age').textContent=state.due?(age===null?'Ngoài phạm vi':fmtAge(age)):'Chưa nhập';
 $('summary-due').textContent=state.due?'Dự sinh: '+dateLabel(state.due):'Ngày dự sinh chưa ghi';
 $('summary-count').textContent=state.records.length;
 const last=sortRecords(state.records).at(-1);$('summary-last').textContent=last?'Gần nhất: '+dateLabel(last.date):'Chưa có lần ghi nhận';
 const next=upcoming(state.appointments)[0],late=overdue(state.appointments).length;
 $('summary-appt').textContent=next?dateLabel(next.date):'Chưa có';
 $('summary-appt-note').textContent=next?(next.time?next.time+' · ':'')+next.title:late?late+' lịch đã qua chưa đánh dấu':'Thêm ngày bác sĩ hẹn';
}
function displayRecord(r){
 const values=[r.efw!==null?'EFW '+fmtNum(r.efw,0)+' g':null,r.sys!==null?r.sys+'/'+r.dia+' mmHg':null,r.weight!==null?fmtNum(r.weight)+' kg (mẹ)':null].filter(Boolean);
 return '<article class="record-row"><div class="record-top"><span class="record-kind">'+esc(r.kind)+'</span><strong>'+esc(dateLabel(r.date))+'</strong></div><p class="record-age">'+(r.age!==null?esc(fmtAge(r.age)):'Chưa ghi tuổi thai')+'</p>'+(values.length?'<div class="value-pills">'+values.map(v=>'<span>'+esc(v)+'</span>').join('')+'</div>':'')+(bpLevel(r.sys,r.dia)==='urgent'?'<p class="bp-note red">Số đo cao nghiêm trọng. Nếu hiện tại, cần đánh giá ngay; nếu cũ chưa được đánh giá, báo bác sĩ.</p>':bpLevel(r.sys,r.dia)==='raised'?'<p class="bp-note amber">Số đo cao. Nếu hiện tại, liên hệ khoa sản trong ngày; nếu cũ, cần trao đổi với bác sĩ.</p>':'')+(r.note?'<p class="record-note"><strong>Ghi chú:</strong> '+esc(r.note)+'</p>':'')+(r.next?'<p class="record-note"><strong>Muốn trao đổi:</strong> '+esc(r.next)+'</p>':'')+'<div class="row-actions"><button type="button" data-edit-record="'+esc(r.id)+'">Chỉnh sửa</button><button type="button" data-delete-record="'+esc(r.id)+'" class="delete-action">Xóa lần này</button></div></article>';
}
function renderHistory(){
 $('history-count').textContent=state.records.length+' lần ghi nhận';
 $('record-list').innerHTML=state.records.length?sortRecords(state.records).reverse().map(displayRecord).join(''):'<div class="journal-empty">Chưa có nội dung. Thêm lần khám hoặc đo đầu tiên.</div>';
}
function renderCharts(){
 const standard=$('growth-standard').value;const readings=sortRecords(state.records);const data=readings.filter(r=>r.efw!==null&&r.age!==null);
 $('growth-chart').innerHTML=growthChart(readings,standard);
 $('growth-table').innerHTML=data.length?'<table><caption>Các lần siêu âm đã ghi</caption><thead><tr><th>Ngày</th><th>Tuổi thai</th><th>EFW</th><th>Bách phân vị</th><th>Công thức / lưu ý</th></tr></thead><tbody>'+data.map(r=>{const a=growthAssessment(r,standard);return '<tr><td>'+esc(dateLabel(r.date))+'</td><td>'+esc(fmtAge(r.age))+'</td><td>'+fmtNum(r.efw,0)+' g</td><td>'+esc(rankText(a))+'</td><td>'+esc(methods[r.method]+(a.reason?' · '+a.reason:''))+'</td></tr>';}).join('')+'</tbody></table>':'';
 $('bp-chart').innerHTML=measurementChart(readings,'bp');$('weight-chart').innerHTML=measurementChart(readings,'weight');
 const latest=readings.filter(r=>r.sys!==null&&r.dia!==null).at(-1);
 if(!latest){$('bp-attention').innerHTML='';return;}
 const level=bpLevel(latest.sys,latest.dia),value=latest.sys+'/'+latest.dia+' mmHg · '+dateLabel(latest.date);
 let advice='Ghi nhận số đo gần nhất. Kết quả này không loại trừ biến chứng thai kỳ.';
 if(level==='urgent')advice='Nếu đây là số đo hiện tại, liên hệ ngay khoa sản hoặc đến cấp cứu sản khoa để đánh giá. Không chờ tới lịch hẹn. Nếu là số đo cũ chưa được đánh giá, liên hệ bác sĩ để được hướng dẫn.';
 else if(level==='raised')advice='Nếu đây là số đo hiện tại, liên hệ đơn vị sản khoa trong ngày để được hướng dẫn. Nếu có triệu chứng cảnh báo, đi đánh giá ngay. Nếu là số đo cũ chưa trao đổi, báo bác sĩ.';
 $('bp-attention').innerHTML='<div class="bp-note '+(level==='urgent'?'red':level==='raised'?'amber':'')+'"><strong>'+esc(value)+'</strong><p>'+esc(advice)+'</p></div>';
}
function renderAppointments(){
 const sorted=[...state.appointments].sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time));
 $('appointment-list').innerHTML=sorted.length?sorted.map(a=>{const past=!a.done&&parseDate(a.date)<today();return '<article class="record-row appointment-row"><div class="record-top"><strong>'+esc(dateLabel(a.date)+(a.time?' · '+a.time:''))+'</strong><span class="record-kind '+(past?'past-label':'')+'">'+(a.done?'Đã đánh dấu xong':past?'Đã qua ngày':'Lịch hẹn')+'</span></div><p class="record-note">'+esc(a.title)+'</p><label class="journal-check"><input type="checkbox" data-appointment-done="'+esc(a.id)+'" '+(a.done?'checked':'')+'> Đánh dấu đã thực hiện</label><div class="row-actions"><button type="button" data-ics="'+esc(a.id)+'">Tải tệp lịch (.ics)</button><button type="button" data-edit-appointment="'+esc(a.id)+'">Chỉnh sửa</button><button type="button" data-delete-appointment="'+esc(a.id)+'" class="delete-action">Xóa</button></div></article>';}).join(''):'<div class="journal-empty">Chưa có lịch hẹn. Ghi lại ngày thực tế bác sĩ đã hẹn.</div>';
}
function renderChecklist(){
 const progress=Math.round(state.checks.length/checkIds.length*100);$('checklist-count').textContent=state.checks.length+' / '+checkIds.length;
 $('check-progress-fill').style.width=progress+'%';$('check-progress-fill').parentElement.setAttribute('aria-valuenow',String(progress));
 $('checklist-items').innerHTML=CHECKLIST.map(([key,title,items])=>'<div class="checklist-group"><h3>'+esc(title)+'</h3>'+items.map((t,i)=>{const id=key+'-'+i;return '<label class="journal-check"><input type="checkbox" data-bag="'+id+'" '+(state.checks.includes(id)?'checked':'')+'> <span>'+esc(t)+'</span></label>';}).join('')+'</div>').join('');
}
function renderCare(){
 if(!$('care-stage'))return;
 const age=state.due?ageFromDue(iso(today()),state.due):null;
 const current=stageForAge(age);
 const selection=$('care-stage').value;
 const stage=CARE_STAGES.find(s=>s.id===(selection==='auto'?current:selection));
 $('care-summary').textContent=current?'Gợi ý theo tuổi thai hôm nay: '+CARE_STAGES.find(s=>s.id===current).title+'.':'Chưa xác định giai đoạn tự động. Mẹ có thể chọn một giai đoạn hoặc cập nhật ngày dự sinh.';
 $('care-stage-list').innerHTML=CARE_STAGES.map(s=>{const p=careProgress(s,state.careChecks);return '<button type="button" class="care-stage-chip" data-care-stage="'+s.id+'" aria-pressed="'+(stage?.id===s.id)+'"><strong>'+esc(s.title)+'</strong><small>'+p.done+' / '+p.total+' việc</small></button>'}).join('');
 $('care-panel').hidden=!stage;
 $('care-empty').hidden=!!stage;
 if(!stage)return;
 const p=careProgress(stage,state.careChecks);
 $('care-title').textContent=stage.title+' · '+stage.range;
 $('care-count').textContent=p.done+' / '+p.total+' việc đã đánh dấu';
 $('care-progress').setAttribute('aria-valuenow',String(p.percent));$('care-progress-fill').style.width=p.percent+'%';
 const focused=document.activeElement?.dataset?.careCheck;
 $('care-items').innerHTML=stage.items.map(([id,task,article])=>'<div class="care-task"><label class="journal-check"><input type="checkbox" data-care-check="'+id+'" '+(state.careChecks.includes(id)?'checked':'')+'><span>'+esc(task)+'</span></label><a href="./bai-viet/'+article+'.html">Đọc hướng dẫn</a></div>').join('');
 if(focused)$('care-items').querySelector('[data-care-check="'+focused+'"]')?.focus({preventScroll:true});
}
$('care-stage')?.addEventListener('change',renderCare);
$('care-stage-list')?.addEventListener('click',ev=>{const b=ev.target.closest('button[data-care-stage]');if(!b)return;$('care-stage').value=b.dataset.careStage;renderCare();$('care-stage-list').querySelector('[data-care-stage="'+b.dataset.careStage+'"]')?.focus({preventScroll:true});});
$('care-items')?.addEventListener('change',ev=>{const b=ev.target.closest('input[data-care-check]');if(!b)return;state.careChecks=toggleCareCheck(state.careChecks,b.dataset.careCheck,b.checked);syncStorage();renderCare();});
let currentVisitId=null;
function renderVisitPlan(){
 if(!$('visit-plan-title'))return;
 const plan=visitPlan(state,today()), next=plan.next;
 currentVisitId=next?.id??null;
 $('visit-next-date').textContent=next?dateLabel(next.date)+(next.time?' · '+next.time:''):'Chưa có lịch hẹn';
 $('visit-next-detail').textContent=next?[next.title,plan.daysUntil===0?'Hôm nay':'Còn '+plan.daysUntil+' ngày',plan.nextAge===null?'':'Tuổi thai ngày hẹn: '+fmtAge(plan.nextAge)].filter(Boolean).join(' · '):'Mẹ ghi lại ngày và giờ bác sĩ đã hẹn.';
 $('visit-last-record').textContent=plan.last?'Lần ghi nhận gần nhất: '+dateLabel(plan.last.date)+' · '+plan.last.kind:'Chưa có lần khám được ghi trong sổ.';
 $('visit-past').hidden=!plan.overdue;
 $('visit-past').textContent=plan.overdue?plan.overdue+' lịch đã qua chưa đánh dấu. Kiểm tra lại trong sổ; nếu cần, liên hệ cơ sở khám để xác nhận lịch.':'';
 $('visit-calendar').hidden=!next;
 $('visit-open-appointments').textContent=next?'Xem hoặc cập nhật lịch hẹn':'Ghi lịch bác sĩ đã hẹn';
 const body=$('visit-milestones');body.replaceChildren();
 $('visit-milestones-status').textContent=plan.age===null?'Nhập ngày dự sinh hợp lệ để xem mốc phù hợp.':plan.pastDue?'Đã đến hoặc qua ngày dự sinh. Thực hiện kế hoạch theo dõi riêng của bác sĩ; nếu chưa có, liên hệ cơ sở sản khoa.':'Các khoảng dưới đây để trao đổi với bác sĩ, không phải lịch hẹn hay chỉ định bắt buộc.';
 for(const [label,items] of [['Đang trong khoảng tham khảo',plan.current],['Mốc sắp tới',plan.future]]){
  if(!items.length)continue;
  const heading=document.createElement('h4');heading.textContent=label;body.append(heading);
  for(const m of items){
   const card=document.createElement('article');card.className='visit-milestone';
   const title=document.createElement('strong');title.textContent=m.title;
   const range=document.createElement('p');range.className='hint';range.textContent=m.range+(m.dates?' · '+dateLabel(m.dates[0])+' – '+dateLabel(m.dates[1]):'');
   const action=document.createElement('p');action.textContent=m.action;
   const link=document.createElement('a');link.href='./bai-viet/'+m.article+'.html';link.textContent='Đọc hướng dẫn';
   card.append(title,range,action,link);body.append(card);
  }
 }
}
$('visit-calendar')?.addEventListener('click',()=>{
 const a=state.appointments.find(a=>a.id===currentVisitId&&!a.done);
 if(a){download(createCalendarEvent(a),'lich-hen.ics','text/calendar;charset=utf-8');inform('Đã yêu cầu tải tệp lịch. Mẹ mở tệp trong ứng dụng lịch và kiểm tra nhắc lịch.');}
});
function render(){renderSummary();renderVisitPlan();renderCare();drawSharedReading();renderHistory();renderCharts();renderAppointments();renderChecklist();}
const sharedStorage={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)};
let sharedDue=loadDue(sharedStorage,today()), dueDirty=false, shareDirty=false, autoDue='';
function drawSharedReading(){
 const area=$('journal-reading');if(!area)return;
 const age=state.due?ageFromDue(iso(today()),state.due):null;
 area.hidden=age===null;const links=$('journal-reading-links');links.replaceChildren();
 if(age===null)return;
 $('journal-reading-title').textContent='Bài đọc phù hợp tuần '+Math.floor(age/7);
 for(const item of readingFor(age)){const a=document.createElement('a');a.href='./bai-viet/'+item.id+'.html';a.textContent=item.title;links.append(a);}
}
function refreshJournalDue(){
 sharedDue=loadDue(sharedStorage,today());
 const decision=journalDueDecision(state,sharedDue),button=$('use-home-due'),hint=$('shared-due-status');
 if(!dueDirty&&decision.kind==='adopt'){
  state.due=decision.due;autoDue=decision.due;$('journal-due').value=state.due;syncStorage();
 }else if(!dueDirty&&decision.kind==='none'&&autoDue&&state.due===autoDue&&!persistent&&!hasJournalHistory(state)){
  state.due='';autoDue='';$('journal-due').value='';
 }
 const status=journalDueDecision(state,sharedDue);
 button.hidden=status.kind!=='conflict';
 if(!dueDirty&&!shareDirty)$('share-due').checked=sharedDue.status==='saved';
 hint.textContent=sharedDue.status==='unavailable'?'Trình duyệt không cho phép truy cập ngày dùng chung.':status.kind==='conflict'?'Ngày dùng chung: '+dateLabel(status.due)+'. Sổ đang có ngày hoặc dữ liệu khác; chọn ngày dùng chung nếu đúng thai kỳ.':status.kind==='aligned'?'Đang dùng ngày dự sinh chung với Thai kỳ của tôi.':status.kind==='adopt'?'Có ngày dùng chung. Hoàn tất chỉnh sửa đang nhập để áp dụng.':'Chưa có ngày dự sinh dùng chung. Mẹ có thể bật dùng chung rồi cập nhật.';
 render();
}
$('journal-due').addEventListener('input',()=>{dueDirty=true;});
$('use-home-due').addEventListener('click',()=>{
 const next=loadDue(sharedStorage,today());if(next.status!=='saved'){refreshJournalDue();return;}
 const due=iso(next.result.dueDay);
 if((state.due&&state.due!==due||hasJournalHistory(state))&&!confirm('Dùng ngày dự sinh '+dateLabel(due)+' cho sổ này? Chỉ chọn nếu đúng cùng thai kỳ. Các lần khám, lịch hẹn và checklist cũ không đổi. Nếu là thai kỳ mới, hãy sao lưu và bắt đầu sổ mới.'))return;
 state.due=due;autoDue='';dueDirty=false;$('journal-due').value=due;$('care-stage').value='auto';changed();refreshJournalDue();inform('Đã áp dụng ngày dự sinh dùng chung.');
});
$('share-due').addEventListener('change',()=>{
 shareDirty=true;
 if($('share-due').checked){inform('Bấm Cập nhật ngày dự sinh để lưu dùng chung.');return;}
 if(loadDue(sharedStorage,today()).status==='saved'){
  if(!confirm('Tắt dùng chung và xóa ngày dự sinh đã ghi nhớ ở Thai kỳ của tôi? Ngày riêng và lịch sử sổ vẫn giữ.')){$('share-due').checked=true;return;}
  if(!forgetDue(sharedStorage)){inform('Không thể xác minh đã xóa ngày dùng chung.');$('share-due').checked=true;return;}
  autoDue='';shareDirty=false;refreshJournalDue();
 }
});
window.addEventListener('pageshow',()=>{pullStored();refreshJournalDue();});
window.addEventListener('storage',e=>{if(e.key===STORAGE_KEY||e.key===null)pullStored();if(e.key===BACKUP_KEY)renderSafety();if(e.key===STORE_KEY||e.key===null)refreshJournalDue();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){pullStored();refreshJournalDue();}});
for(const type of ['submit','change'])document.addEventListener(type,pullStored,true);
document.addEventListener('click',ev=>{if(ev.target.closest?.('button'))pullStored();},true);
window.addEventListener('beforeunload',ev=>{if(unsaved()){ev.preventDefault();ev.returnValue='';}});

$('persist').addEventListener('change',()=>{
 if($('persist').checked){
  if(!confirm('Lưu thông tin sức khỏe trên trình duyệt này? Dữ liệu không được ứng dụng mã hóa. Không bật trên thiết bị dùng chung.')){$('persist').checked=false;return;}
  if(storageBlocked&&!confirm('Có thể đang có bản lưu cũ không hợp lệ. Ghi đè bản lưu đó bằng sổ hiện tại?')){$('persist').checked=false;return;}
  let stored=null;try{stored=readStored().journal;}catch{}
  if(stored&&JSON.stringify(stored)!==JSON.stringify(state)){
   const merged=mergeJournals(stored,state);
   if(!merged){$('persist').checked=false;inform('Trình duyệt đã có một sổ khác và hai sổ gộp lại vượt giới hạn. Hãy tải bản sao nội dung đang mở, rồi tải lại trang.');return;}
   state=merged;$('journal-due').value=state.due;inform('Đã gộp với sổ đang lưu sẵn trên trình duyệt này. Mẹ kiểm tra lại lịch sử ghi nhận và ngày dự sinh.');
  }
  persistent=true;changed();
  if(persistent){navigator.storage?.persist?.().catch(()=>{});for(const id of ['record-saved','appointment-saved'])if(!$(id).hidden)tell(id,'Đã lưu sổ trên trình duyệt này.');}
 }else{
  if(!confirm('Tắt lưu lâu dài và xóa bản lưu trên thiết bị? Sổ đang mở vẫn còn đến khi đóng/tải lại trang.')){$('persist').checked=true;return;}
  persistent=false;lastRaw=null;for(const id of ['record-saved','appointment-saved'])$(id).hidden=true;try{localStorage.removeItem(STORAGE_KEY);localStorage.removeItem(BACKUP_KEY);storageBlocked=false;}catch{storageBlocked=true;inform('Không thể xóa bộ nhớ trình duyệt. Kiểm tra cài đặt dữ liệu trang web trên thiết bị.');}syncStorage();
 }
});
$('due-form').addEventListener('submit',ev=>{ev.preventDefault();const v=$('journal-due').value;
 if(!v||parseDate(v)===null){inform('Nhập ngày dự sinh hợp lệ. Nếu chưa biết, có thể để trống.');return;}
 const attempt=calculate({mode:'due',due:v,today:today()});
 if($('share-due').checked&&attempt.error){inform(attempt.error+' Không thể dùng chung ngày ngoài phạm vi thai kỳ.');return;}
 const saved=loadDue(sharedStorage,today());
 if((state.due&&state.due!==v||$('share-due').checked&&saved.status==='saved'&&iso(saved.result.dueDay)!==v||!state.due&&hasJournalHistory(state))&&!confirm('Cập nhật ngày dự sinh cho cùng thai kỳ? Tuổi thai các lần đã lưu không đổi. Nếu là thai kỳ mới, hãy sao lưu và bắt đầu sổ mới.'))return;
 state.due=v;autoDue='';dueDirty=false;if($('care-stage'))$('care-stage').value='auto';changed();
 let message='Đã cập nhật ngày dự sinh của sổ.';
 if($('share-due').checked)message=saveDue(sharedStorage,attempt)?'Đã cập nhật ngày dự sinh dùng chung.':'Đã cập nhật trong sổ, nhưng trình duyệt không cho phép lưu dùng chung.';
 shareDirty=false;refreshJournalDue();inform(message);
});
$('clear-due').addEventListener('click',()=>{
 const saved=loadDue(sharedStorage,today());
 if(saved.status==='saved'){
  if(!confirm('Bỏ ngày dự sinh trong sổ và ngày dùng chung với Thai kỳ của tôi? Các lần ghi nhận vẫn được giữ.'))return;
  if(!forgetDue(sharedStorage)){inform('Không thể xóa ngày dùng chung; hãy kiểm tra cài đặt trình duyệt.');return;}
 }
 state.due='';autoDue='';dueDirty=false;shareDirty=false;$('journal-due').value='';changed();refreshJournalDue();inform('Đã bỏ ngày dự sinh; các lần ghi nhận vẫn được giữ.');
});
const recordKeys=['date','kind','weeks','days','efw','method','sys','dia','weight','note','next'];
function resetRecord(){
 editingRecord=null;$('record-form').reset();$('record-date').value=iso(today());$('record-title').textContent='Thêm lần ghi nhận';$('record-submit').textContent='Thêm vào sổ';$('record-cancel').hidden=true;showError('record-error');
}
$('record-date').max=iso(today());
$('suggest-age').addEventListener('click',()=>{
 const age=state.due?ageFromDue($('record-date').value,state.due):null;
 if(age===null){showError('record-error','Chưa có ngày dự sinh hoặc ngày ghi nhận nằm ngoài phạm vi thai kỳ.');return;}
 $('record-weeks').value=Math.floor(age/7);$('record-days').value=age%7;showError('record-error');
});
$('record-form').addEventListener('submit',ev=>{
 ev.preventDefault();showError('record-error');
 const raw={id:editingRecord??makeId()};for(const k of recordKeys)raw[k]=$('record-'+k).value;
 const result=validateRecord(raw);if(result.error){showError('record-error',result.error);return;}
 if(!editingRecord&&state.records.length>=500){showError('record-error','Sổ đã đủ 500 lần ghi nhận. Hãy tải bản sao hoặc xóa mục không cần.');return;}
 if(editingRecord&&state.records.some(r=>r.id===editingRecord))state.records=state.records.map(r=>r.id===editingRecord?result.record:r);else state.records.push(result.record);
 const newRecord=result.record;resetRecord();changed();tell('record-saved','Đã thêm lần ghi nhận ngày '+dateLabel(newRecord.date)+'.'+savedNote());
});
$('record-cancel').addEventListener('click',resetRecord);
$('record-list').addEventListener('click',ev=>{
 const edit=ev.target.closest('button[data-edit-record]'),del=ev.target.closest('button[data-delete-record]');
 if(edit){const r=state.records.find(x=>x.id===edit.dataset.editRecord);if(!r)return;editingRecord=r.id;
  const data={...r,weeks:r.age===null?'':Math.floor(r.age/7),days:r.age===null?0:r.age%7};
  for(const k of recordKeys)$('record-'+k).value=data[k]??'';
  $('record-title').textContent='Chỉnh sửa lần ghi nhận';$('record-submit').textContent='Cập nhật';$('record-cancel').hidden=false;showError('record-error');$('record-form').scrollIntoView({block:'start'});$('record-date').focus({preventScroll:true});
 }else if(del){const id=del.dataset.deleteRecord;if(confirm('Xóa lần ghi nhận này khỏi sổ?')){state.records=state.records.filter(x=>x.id!==id);if(editingRecord===id)resetRecord();changed();inform('Đã xóa lần ghi nhận.');}}
});
$('growth-standard').addEventListener('change',renderCharts);
function resetAppointment(){editingAppointment=null;$('appointment-form').reset();$('appointment-date').value=iso(today());$('appointment-title').textContent='Thêm lịch tái khám';$('appointment-cancel').hidden=true;showError('appointment-error');}
$('appointment-form').addEventListener('submit',ev=>{
 ev.preventDefault();showError('appointment-error');
 const old=state.appointments.find(a=>a.id===editingAppointment);
 const res=validateAppointment({id:editingAppointment??makeId(),date:$('appointment-date').value,time:$('appointment-time').value,title:$('appointment-name').value,done:old?.done??false});
 if(res.error){showError('appointment-error',res.error);return;}
 if(!editingAppointment&&state.appointments.length>=300){showError('appointment-error','Sổ đã đủ 300 lịch hẹn. Tải bản sao hoặc xóa mục cũ.');return;}
 if(editingAppointment&&state.appointments.some(a=>a.id===editingAppointment))state.appointments=state.appointments.map(a=>a.id===editingAppointment?res.appointment:a);else state.appointments.push(res.appointment);
 resetAppointment();changed();tell('appointment-saved','Đã thêm lịch vào sổ.'+savedNote()+' Mẹ có thể tải tệp lịch để tự thêm vào điện thoại.');
});
$('appointment-cancel').addEventListener('click',resetAppointment);
function download(content,name,mime){
 const blob=new Blob([content],{type:mime});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
$('appointment-list').addEventListener('click',ev=>{
 const ics=ev.target.closest('button[data-ics]'),edit=ev.target.closest('button[data-edit-appointment]'),del=ev.target.closest('button[data-delete-appointment]');
 if(ics){const a=state.appointments.find(x=>x.id===ics.dataset.ics);if(!a)return;download(createCalendarEvent(a),'lich-hen.ics','text/calendar;charset=utf-8');inform('Đã yêu cầu tải tệp lịch. Mở tệp trong ứng dụng lịch và kiểm tra nhắc lịch; tiêu đề tệp lịch là “Lịch hẹn cá nhân”.');}
 else if(edit){const a=state.appointments.find(x=>x.id===edit.dataset.editAppointment);if(!a)return;editingAppointment=a.id;$('appointment-date').value=a.date;$('appointment-time').value=a.time;$('appointment-name').value=a.title;$('appointment-title').textContent='Chỉnh sửa lịch hẹn';$('appointment-cancel').hidden=false;$('appointment-form').scrollIntoView({block:'start'});$('appointment-date').focus({preventScroll:true});}
 else if(del){const id=del.dataset.deleteAppointment;if(confirm('Xóa lịch này khỏi sổ? Nếu đã thêm vào lịch điện thoại, mẹ cần xóa riêng trong ứng dụng lịch.')){state.appointments=state.appointments.filter(x=>x.id!==id);if(editingAppointment===id)resetAppointment();changed();inform('Đã xóa lịch khỏi sổ.');}}
});
$('appointment-list').addEventListener('change',ev=>{const box=ev.target.closest('input[data-appointment-done]');if(!box)return;const a=state.appointments.find(x=>x.id===box.dataset.appointmentDone);if(a){a.done=box.checked;const id=a.id;changed();$('appointment-list').querySelector('[data-appointment-done="'+id+'"]')?.focus({preventScroll:true});}});
$('checklist-items').addEventListener('change',ev=>{const box=ev.target.closest('input[data-bag]');if(!box)return;const id=box.dataset.bag;if(box.checked&&!state.checks.includes(id))state.checks.push(id);if(!box.checked)state.checks=state.checks.filter(x=>x!==id);syncStorage();renderChecklist();$('checklist-items').querySelector('[data-bag="'+id+'"]')?.focus({preventScroll:true});});
function exportCopy(){
 if(!confirm('Tệp JSON chứa dữ liệu sức khỏe của mẹ. Chỉ tải xuống thiết bị an toàn. Tiếp tục?'))return;
 download(JSON.stringify(state,null,2),'so-theo-doi-thai-ky-'+iso(today())+'.json','application/json');
 safeCopy=JSON.stringify(state);if(persistent)try{localStorage.setItem(BACKUP_KEY,String(Date.now()));}catch{}
 renderSafety();inform('Đã yêu cầu tải bản sao. Kiểm tra tệp trong mục Tải về và giữ riêng tư.');
}
for(const b of document.querySelectorAll('#export-data,[data-export]'))b.addEventListener('click',exportCopy);
for(const b of document.querySelectorAll('[data-save-now]'))b.addEventListener('click',()=>$('persist').click());
$('choose-import').addEventListener('click',()=>$('import-data').click());
$('import-data').addEventListener('change',async ev=>{
 const f=ev.target.files[0];if(!f)return;
 try{if(f.size>1e6)throw new Error('Tệp quá lớn');const next=validateJournal(JSON.parse(await f.text()));if(!next)throw new Error('Không đúng định dạng sổ');
  if(confirm('Nhập bản sao và thay thế toàn bộ nội dung sổ hiện tại? Hãy tải bản sao hiện tại trước nếu cần.')){state=next;autoDue='';dueDirty=false;if($('care-stage'))$('care-stage').value='auto';$('journal-due').value=state.due;resetRecord();resetAppointment();changed();refreshJournalDue();inform('Đã nhập bản sao. Kiểm tra ngày dự sinh dùng chung nếu có sự khác biệt.');}
 }catch{inform('Không đọc được bản sao. Hãy chọn tệp JSON hợp lệ được tải từ sổ này (tối đa 1 MB).');}finally{ev.target.value='';}
});
$('clear-data').addEventListener('click',()=>{
 if(!confirm('Bắt đầu thai kỳ mới hoặc xóa toàn bộ sổ? Sẽ xóa lần khám, lịch hẹn, checklist và ngày dự sinh dùng chung trên trình duyệt. Hãy tải bản sao trước nếu muốn giữ hồ sơ cũ. Không thể khôi phục nếu chưa có bản sao.'))return;
 if(!forgetDue(sharedStorage)){inform('Không thể xóa ngày dự sinh dùng chung. Chưa xóa sổ; hãy kiểm tra bộ nhớ trình duyệt.');return;}
 autoDue='';dueDirty=false;shareDirty=false;
 state=emptyJournal();if($('care-stage'))$('care-stage').value='auto';persistent=false;lastRaw=null;for(const id of ['record-saved','appointment-saved'])$(id).hidden=true;$('persist').checked=false;$('journal-due').value='';try{localStorage.removeItem(STORAGE_KEY);localStorage.removeItem(BACKUP_KEY);storageBlocked=false;}catch{storageBlocked=true;}
 resetRecord();resetAppointment();changed();refreshJournalDue();inform(storageBlocked?'Đã xóa dữ liệu đang mở, nhưng không thể xác nhận xóa bản lưu trình duyệt. Kiểm tra cài đặt dữ liệu trang web.':'Đã xóa toàn bộ sổ và tắt lưu trên trình duyệt.');
});
resetRecord();resetAppointment();syncStorage();refreshJournalDue();if(persistent)navigator.storage?.persist?.().catch(()=>{});
