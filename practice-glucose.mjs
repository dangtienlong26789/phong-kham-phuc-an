import {glucoseClass,glucoseSummary,GLUCOSE_TARGETS} from './practice-core.mjs';
const $=id=>document.getElementById(id);
const slots=[['fasting','Lúc đói'],['meal','Sau ăn sáng'],['meal','Sau ăn trưa'],['meal','Sau ăn tối']];
let inputs=[],persistent=false,storageError=false;
const STORAGE_KEY='dong-hanh-me-bau-glucose-v1';
for(let d=1;d<=7;d++){
 const row=document.createElement('tr');
 const day=document.createElement('th');day.scope='row';day.textContent='Ngày '+d;
 const date=document.createElement('input');date.type='date';date.setAttribute('aria-label','Ngày đo '+d);day.append(date);row.append(day);
 for(const [i,[timing,label]] of slots.entries()){
  const cell=document.createElement('td'),input=document.createElement('input'),status=document.createElement('span');cell.dataset.label=label;
  input.type='text';input.inputMode='decimal';input.autocomplete='off';input.maxLength=8;input.placeholder='—';input.setAttribute('aria-label','Ngày '+d+' '+label);input.id='gl-'+d+'-'+i;
  status.className='cell-status';status.id='status-'+d+'-'+i;input.setAttribute('aria-describedby',status.id);
  cell.append(input,status);row.append(cell);inputs.push({input,status,timing});
 }
 const noteTd=document.createElement('td'),note=document.createElement('textarea');noteTd.dataset.label='Ghi chú';note.rows=2;note.maxLength=180;note.placeholder='Món ăn, giờ đo…';note.setAttribute('aria-label','Ghi chú ngày '+d);noteTd.append(note);row.append(noteTd);
 $('log-rows').append(row);
}
function fields(){return [...$('log-rows').querySelectorAll('input,textarea')];}
function canRestore(data){
 const f=fields();
 return data?.version===1&&['mg','mmol'].includes(data.unit)&&['one','two'].includes(data.after)&&Array.isArray(data.values)&&data.values.length===f.length&&data.values.every((x,i)=>typeof x==='string'&&x.length<=(f[i].maxLength>0?f[i].maxLength:10));
}
try{
 const saved=localStorage.getItem(STORAGE_KEY);
 if(saved){const data=JSON.parse(saved);if(canRestore(data)){
  $('glucose-unit').value=data.unit;$('glucose-after').value=data.after;fields().forEach((f,i)=>{f.value=data.values[i];});persistent=true;$('save-glucose').checked=true;
 }else storageError=true;}
}catch{storageError=true;}
function sync(){
 if(persistent){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify({version:1,unit:$('glucose-unit').value,after:$('glucose-after').value,values:fields().map(x=>x.value)}));storageError=false;}
  catch{persistent=false;storageError=true;$('save-glucose').checked=false;}
 }
 $('glucose-storage').textContent=persistent?'Đang lưu trên trình duyệt này. Tắt lưu để xóa bản lưu.':storageError?'Không thể xác nhận lưu hoặc xóa dữ liệu. Kiểm tra cài đặt trình duyệt; in bản riêng nếu cần.':'Chưa bật lưu lâu dài. Tắt trang hoặc tải lại sẽ mất dữ liệu chưa lưu.';
}
$('save-glucose').addEventListener('change',()=>{
 persistent=$('save-glucose').checked;
 if(!persistent){
  try{localStorage.removeItem(STORAGE_KEY);storageError=false;}catch{storageError=true;}
 }
 sync();
});
const labels={empty:'',good:'Trong đích',high:'Chưa đạt',low:'Thấp',invalid:'Kiểm tra'};
function advise(level,title,msg){
 const a=$('glucose-advice'),h=document.createElement('h3'),p=document.createElement('p');a.className='assessment '+level;h.textContent=title;p.textContent=msg;a.replaceChildren(h,p);
}
function render(){
 const unit=$('glucose-unit').value,after=$('glucose-after').value;
 for(const r of inputs){
  const state=glucoseClass(r.input.value,unit,r.timing==='fasting'?'fasting':after);
  r.status.textContent=labels[state];r.status.className='cell-status '+state;r.input.className='reading '+state;r.input.setAttribute('aria-invalid',state==='invalid'?'true':'false');
 }
 const any=inputs.some(x=>x.input.value.trim()!=='');
 $('glucose-unit').disabled=any;$('glucose-after').disabled=any;
 const s=glucoseSummary(inputs.map(x=>({value:x.input.value,timing:x.timing})),unit,after);
 $('log-total').textContent=s.total;$('log-high').textContent=s.high;$('log-low').textContent=s.low;
 if(s.low)advise('danger','Có '+s.low+' số đo thấp','Nếu là số đo hiện tại, xử trí hạ đường huyết ngay theo phần bên dưới (15 g carbohydrate hấp thu nhanh, đo lại sau 15 phút nếu còn tỉnh và nuốt được). Nếu lơ mơ/không nuốt được, gọi 115. Báo bác sĩ, kể cả số đo cũ chưa được đánh giá.');
 else if(s.invalid)advise('caution','Có '+s.invalid+' ô cần kiểm tra','Kiểm tra cách nhập và đơn vị. Nếu máy hiển thị HI hoặc LO, hoặc mẹ có triệu chứng bất thường, cần liên hệ y tế khẩn; không dùng bảng này để đánh giá.');
 else if(s.high>=3||s.fastingHigh>=2)advise('caution','Có nhiều kết quả chưa đạt','Trao đổi sớm với bác sĩ hoặc nhóm theo dõi; đừng đợi tới lịch khám xa hay tự đổi thuốc. Tiêu chí 3 lần trong tuần là ví dụ của CUH NHS, không phải ngưỡng chẩn đoán; nếu cao rõ rệt hay không khỏe, cần tư vấn khẩn.');
 else if(s.high)advise('caution','Có '+s.high+' số đo chưa đạt','Ghi thời gian, bữa ăn và hoạt động. Trao đổi sớm theo kế hoạch bác sĩ; không đợi đủ số lần nếu đường cao rõ rệt hoặc mẹ không khỏe. Không tự bỏ bữa hay đổi thuốc.');
 else if(s.total)advise('','Đã ghi '+s.total+' số đo trong mục tiêu tham khảo','Chỉ phản ánh các ô đã nhập; ô trống chưa có kết quả. Không bảo đảm toàn bộ đường huyết hay sức khỏe thai bình thường. Tiếp tục theo kế hoạch của bác sĩ.');
 else advise('','Chưa có kết quả','Nhập kết quả thực tế để đối chiếu ngưỡng tham khảo. Chọn đúng đơn vị và thời điểm trước khi nhập.');
}
function changed(){render();sync();}
$('log-rows').addEventListener('input',changed);
$('glucose-unit').addEventListener('change',changed);$('glucose-after').addEventListener('change',changed);
$('reset-log').addEventListener('click',()=>{
 const all=[...$('log-rows').querySelectorAll('input,textarea')];
 if(all.some(x=>x.value)&&!confirm('Xóa nhật ký đang nhập? Nếu cần, hãy in hoặc lưu bản riêng trước.'))return;
 for(const x of all)x.value='';changed();
});
$('print-log').addEventListener('click',()=>{
 // Print copy of fields as text so date/notes are visible even if disabled or clipped.
 const el=$('glucose-table'),table=el.cloneNode(true);table.id='print-glucose-table';
 const orig=[...el.querySelectorAll('input,textarea')],copies=[...table.querySelectorAll('input,textarea')];
 copies.forEach((c,i)=>{const t=document.createElement('span');t.className='print-value';t.textContent=orig[i].value||'—';c.replaceWith(t);});
 const print=document.createElement('section');print.id='print-only';
 const h=document.createElement('h1'),p=document.createElement('p'),p2=document.createElement('p');
 h.textContent='Nhật ký đường huyết thai kỳ · 7 ngày';p.textContent='Đơn vị: '+($('glucose-unit').value==='mg'?'mg/dL':'mmol/L')+' · Sau ăn '+($('glucose-after').value==='one'?'1 giờ':'2 giờ')+' tính từ miếng đầu tiên';const g=GLUCOSE_TARGETS[$('glucose-unit').value];p2.textContent='Mục tiêu tham khảo: đói < '+g.fasting+'; sau ăn < '+g[$('glucose-after').value]+'; thấp < '+g.low+'. Mang bản ghi khi tái khám, không tự đổi thuốc. Thông tin sức khỏe cần giữ riêng.';
 print.append(h,p,p2,table);document.querySelector('#print-only')?.remove();document.body.append(print);window.print();print.remove();
});
const menu=[...document.querySelectorAll('[data-menu]')],panels=[...document.querySelectorAll('[data-menu-panel]')];
for(const b of menu)b.addEventListener('click',()=>{const index=b.dataset.menu;for(const k of menu)k.setAttribute('aria-pressed',String(k.dataset.menu===index));for(const p of panels)p.hidden=p.dataset.menuPanel!==index;});
changed();
