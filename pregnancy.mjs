import {SOURCES,STAGES,MILESTONES,WARNINGS} from './pregnancy-data.mjs';
import {calculate,localToday,iso,formDate,trimester,milestoneStatus,windowDates} from './pregnancy-core.mjs';
const $=id=>document.getElementById(id);
const statusText={reference:'Mốc tham khảo',upcoming:'Sắp tới',current:'Trong khoảng tham khảo',past:'Đã qua khoảng',done:'Đã thực hiện'};
const symbols={
  drop:'<path d="M12 3C9 8 5.5 11 5.5 15a6.5 6.5 0 0 0 13 0C18.5 11 15 8 12 3Z"/>',
  movement:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  pain:'<path d="M5 5l14 14M19 5L5 19"/><circle cx="12" cy="12" r="10"/>',
  head:'<path d="M9 18v3h9v-5l3-3-3-3a7 7 0 1 0-9 8Z"/><path d="M9 9h4M11 7v4"/>',
  temp:'<path d="M10 14V5a2 2 0 0 1 4 0v9a5 5 0 1 1-4 0Z"/><path d="M12 10v7"/>',
  heart:'<path d="M12 20 4 12c-5-6 3-12 8-6 5-6 13 0 8 6Z"/><path d="M5 12h4l2-4 3 7 2-3h3"/>',
  mental:'<path d="M4 10a8 8 0 0 1 16 0c0 5-8 11-8 11S4 15 4 10Z"/><path d="M12 7v5m0 2v1"/>'
};
const svg=key=>'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[key]+'</svg>';
const sourceLinks=(ids)=>ids.map(id=>'<a target="_blank" rel="noopener" href="'+SOURCES[id].url+'">'+SOURCES[id].name+'</a>').join(' · ');
let result=null, previewAge=null, checked=new Set(), expanded=new Set();
const getAge=()=> result?result.age:previewAge;
const mode=()=>document.querySelector('input[name="ageMode"]:checked').value;
function showMode(){const dueMode=mode()==='due';$('due-fields').hidden=!dueMode;$('visit-fields').hidden=dueMode;}
function showError(msg){$('age-error').textContent=msg||'';$('age-error').hidden=!msg;}
function formDirty(){if(!result)return;result=null;previewAge=null;checked.clear();render();$('age-caption').textContent='Thông tin đã thay đổi. Bấm Tính tuổi thai và lịch khám để cập nhật.';}
function renderDashboard(){
 const age=getAge(), hasAge=age!==null;
 $('trimester').textContent=hasAge?trimester(age):'Chưa nhập tuổi thai';
 $('result-label').textContent=result?'Tuần thai của mẹ':previewAge!==null?'Tuần thai đang xem':'Tuần thai của mẹ';
 $('age-display').textContent=hasAge?Math.floor(age/7)+' tuần'+(result?' '+age%7+' ngày':''):'Cùng bắt đầu nhé!';
 $('age-caption').textContent=result?'Tính theo ngày trên thiết bị của mẹ: '+formDate(localToday())+'.':previewAge!==null?'Đang xem một tuần thai mẫu. Chưa có ngày dự sinh để cá nhân hóa lịch.':'Nhập ngày dự sinh hoặc tuổi thai ở lần khám để xem giai đoạn hiện tại.';
 $('age-progress').hidden=!hasAge;
 const pct=hasAge?Math.round(Math.min(100,age/280*100)):0;
 $('progress-fill').style.width=pct+'%';$('age-progress').querySelector('[role=progressbar]').setAttribute('aria-valuenow',String(pct));
 $('result-dates').hidden=!result;
 if(result){$('result-due').textContent=formDate(result.dueDay);$('remaining').textContent=result.remaining>0?'Còn '+result.remaining+' ngày':result.remaining===0?'Hôm nay':'Đã qua '+(-result.remaining)+' ngày';}
 let candidate=hasAge?MILESTONES.filter(m=>!checked.has(m.id)&&m.end>=age).sort((a,b)=>a.start-b.start)[0]:null;
 if(result&&age>=280){$('next-title').textContent='Theo dõi cuối thai kỳ';$('next-desc').textContent='Nếu đã đến hoặc qua ngày dự sinh mà chưa có kế hoạch theo dõi, hãy liên hệ cơ sở sản khoa. Thai máy giảm cần đánh giá ngay.';}
 else if(candidate){$('next-title').textContent=candidate.title;$('next-desc').textContent=candidate.range+' · '+candidate.desc;}
 else{$('next-title').textContent='Lịch khám theo giai đoạn';$('next-desc').textContent=hasAge?'Xem lịch đã đánh dấu và tiếp tục theo dõi theo hẹn của bác sĩ.':'Xem lịch tham khảo từ lần khám đầu đến chuẩn bị sinh.';}
}
function renderStage(){
 const age=getAge();if(age===null){$('stage-title').textContent='Khám phá các tuần thai';$('stage-note').textContent='Chọn tuần ở trên để hiện nội dung phù hợp.';$('stage-content').innerHTML='<article><h4>Em bé phát triển ra sao?</h4><p>Các giai đoạn thai kỳ đều có những thay đổi riêng. Bác sĩ sẽ giúp mẹ theo dõi sự phát triển của em bé.</p></article><article><h4>Mẹ cần làm gì?</h4><p>Khám đúng hẹn, trao đổi các thắc mắc, hiểu kết quả xét nghiệm và theo dõi dấu hiệu cảnh báo.</p></article>';return;}
 const week=Math.floor(age/7);const stage=STAGES.find(s=>week>=s.from&&week<=s.to);
 $('stage-title').textContent=stage.title;$('stage-note').textContent='Tuần '+week+' · Thông tin chung cho giai đoạn '+stage.from+'–'+stage.to+' tuần.';
 $('stage-content').innerHTML='<article><h4>Em bé đang phát triển</h4><p>'+stage.baby+'</p></article><article><h4>Cơ thể của mẹ</h4><p>'+stage.mother+'</p></article><article><h4>Việc mẹ nên làm</h4><ul>'+stage.tasks.map(t=>'<li>'+t+'</li>').join('')+'</ul></article><article><h4>Triệu chứng có thể gặp</h4><p>'+stage.common+'</p></article><article class="alert"><h4>Những dấu hiệu cần lưu ý</h4><p>'+stage.watch+' <a href="#canh-bao">Xem dấu hiệu cảnh báo</a>.</p></article>';
}
const milestoneReading={initial:'xet-nghiem-ban-dau',screen:'nipt','first-scan':'nipt',anatomy:'sieu-am-hinh-thai',gdm:'nghiem-phap-duong-huyet',growth:'hieu-sieu-am',birth:'ri-oi',term:'thai-may'};
function renderTimeline(){
 const age=getAge();$('completed-count').textContent=checked.size+' / '+MILESTONES.length;
 $('calendar-info').textContent=result?'Các khoảng ngày được tính từ ngày dự sinh '+formDate(result.dueDay)+'. Đây là mốc tham khảo, không phải lịch hẹn.':previewAge!==null?'Đang xem lịch tham khảo cho tuần '+Math.floor(age/7)+'. Nhập ngày dự sinh để hiện khoảng ngày cụ thể.':'Nhập tuổi thai để xem ngày dự kiến và mốc liên quan. Có thể đánh dấu hoàn thành trong phiên này.';
 const focused=document.activeElement?.id;
 $('timeline').innerHTML=MILESTONES.map(m=>{
  const status=milestoneStatus(m,age,checked.has(m.id));const dates=result&&m.id!=='initial'?windowDates(m,result.dueDay):null;
  return '<article class="timeline-row '+status+'"><div><span class="range">'+m.range+'</span>'+(dates?'<span class="date-window">'+formDate(dates[0])+' – '+formDate(dates[1])+'</span>':'')+'<span class="timeline-status">'+statusText[status]+'</span></div><div class="timeline-copy"><h3>'+m.title+'</h3><p>'+m.desc+'</p><details data-detail="'+m.id+'" '+(expanded.has(m.id)?'open':'')+'><summary>Chuẩn bị và lưu ý</summary><p>'+m.action+'</p>'+(milestoneReading[m.id]?'<p><a href="./kien-thuc.html#'+milestoneReading[m.id]+'">Đọc thêm trong cẩm nang</a></p>':'')+'<p class="source-mini">Nguồn: '+sourceLinks(m.sources)+'</p></details><label class="check-row" for="check-'+m.id+'"><input type="checkbox" id="check-'+m.id+'" data-check="'+m.id+'" '+(checked.has(m.id)?'checked':'')+'> Đánh dấu đã thực hiện / đã trao đổi với bác sĩ</label></div></article>';
 }).join('');
 $('timeline').querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)expanded.add(d.dataset.detail);else expanded.delete(d.dataset.detail);}));
 if(focused?.startsWith('check-'))$(focused)?.focus({preventScroll:true});
}
function render(){renderDashboard();renderStage();renderTimeline();}
const today=localToday();$('visit').max=iso(today);$('visit').value=iso(today);
for(let i=0;i<=42;i++)$('browse-week').add(new Option('Tuần '+i,String(i)));
document.querySelectorAll('input[name="ageMode"]').forEach(r=>r.addEventListener('change',()=>{showMode();showError('');formDirty();}));
['due','visit','week','day'].forEach(id=>$(id).addEventListener('input',()=>{showError('');formDirty();}));
$('age-form').addEventListener('submit',ev=>{ev.preventDefault();const t=localToday();$('visit').max=iso(t);
 const attempt=calculate({mode:mode(),due:$('due').value,visit:$('visit').value,weeks:$('week').value,days:$('day').value,today:t});
 if(attempt.error){showError(attempt.error);return;}
 showError('');if(result&&result.dueDay!==attempt.dueDay)checked.clear();result=attempt;previewAge=null;$('browse-week').value='';render();
});
$('browse-week').addEventListener('change',ev=>{result=null;previewAge=ev.target.value===''?null:Number(ev.target.value)*7;checked.clear();showError('');render();});
$('reset-age').addEventListener('click',()=>{$('age-form').reset();$('visit').value=iso(localToday());$('browse-week').value='';checked.clear();expanded.clear();result=null;previewAge=null;showMode();showError('');render();});
$('timeline').addEventListener('change',ev=>{const box=ev.target.closest('input[data-check]');if(!box)return;if(box.checked)checked.add(box.dataset.check);else checked.delete(box.dataset.check);renderDashboard();renderTimeline();});
$('warnings').innerHTML=WARNINGS.map(m=>'<article class="warning-card"><span class="warning-icon">'+svg(m.icon)+'</span><div><h3>'+m.title+'</h3><p>'+m.desc+'</p></div></article>').join('');
$('sources-list').innerHTML=Object.keys(SOURCES).map(key=>'<li>'+sourceLinks([key])+'</li>').join('');
const publicWeek=new URLSearchParams(location.search).get('week');
if(publicWeek!==null && /^\d{1,2}$/.test(publicWeek) && Number(publicWeek)<=42){previewAge=Number(publicWeek)*7;$('browse-week').value=publicWeek;}
render();
