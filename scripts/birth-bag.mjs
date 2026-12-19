const groups=[
 ['Giấy tờ',['Sổ khám có mã bệnh án và mã hồ sơ sinh','CCCD gắn chip hoặc VNeID mức 2','Phiếu siêu âm gần nhất','Hồ sơ bệnh đang điều trị, hội chẩn nếu có','Giấy tờ bảo hiểm nếu dùng']],
 ['Túi của mẹ',['3 đôi tất','3–6 miếng bỉm người lớn','1 gói băng vệ sinh sau sinh','Quần lót','Thuốc cá nhân nếu có, báo nhân viên y tế','1 bộ đồ dài tay rộng khi ra viện','Mũ, kính râm nếu cần']],
 ['Túi của bé',['1 bộ quần áo ra viện','1 chăn sơ sinh','3 bộ bao tay chân','1 khăn bông bay','10 khăn sữa','1 gói giấy ướt','3 tưa lưỡi','2 lọ nước nhỏ mắt sơ sinh','10 bỉm sơ sinh','1 gói tăm bông sơ sinh']],
 ['Người đi cùng',['Quần áo','Đồ vệ sinh cá nhân']],
 ['Bổ sung cho khoa Thường',['Đồ vệ sinh cá nhân cho mẹ','Chậu nhỏ và cốc','Chăn mỏng và gối cho người nhà']]
];
function track(){
 const bag=document.querySelector('#tui-do'),key='birth-bag-v1',dept=bag.querySelector('select'),boxes=[...bag.querySelectorAll('input')],note=bag.querySelector('small');
 try{const saved=JSON.parse(localStorage.getItem(key)||'{}');if(saved.service)dept.value='service';for(const b of boxes)b.checked=saved.items?.includes(b.value)||false}catch{}
 function update(){
 const service=dept.value==='service';
 bag.querySelector('[data-standard]').hidden=service;
 const active=boxes.filter(b=>!b.closest('[hidden]'));
 bag.querySelector('output').textContent='Đã đánh dấu '+active.filter(b=>b.checked).length+' / '+active.length+' mục';
 try{localStorage.setItem(key,JSON.stringify({service,items:boxes.filter(b=>b.checked).map(b=>b.value)}))}
 catch{note.textContent='Trình duyệt chưa cho phép lưu. Dấu tích chỉ giữ trong lúc mở trang.'}
 }
 bag.addEventListener('change',update);update();
}
export function bag(){
 return '<style>#tui-do fieldset{min-width:0;margin:1rem 0;border:1px solid #bcd7cd;border-radius:15px;padding:.6rem 1rem}#tui-do legend,#tui-do output{font-weight:700;color:#13594c}#tui-do label{display:flex;gap:.7rem;align-items:center;min-height:46px;cursor:pointer}#tui-do input{width:21px;height:21px;accent-color:#116757;flex:none}#tui-do input:checked+span{text-decoration:line-through;color:#47675d}#tui-do select{padding:.6rem;font:inherit;border:1px solid #95b9ae;border-radius:10px;background:white;color:#144d46}#tui-do output,#tui-do small{display:block;margin-top:.6rem}#tui-do [hidden]{display:none}</style><label>Khoa dự kiến <select><option value="regular">Khoa Thường</option><option value="service">Khoa Dịch vụ</option></select></label><output aria-live="polite"></output><small>Dấu tích lưu trên trình duyệt này. Mục không áp dụng có thể bỏ qua.</small><p>Đồ chăm sóc mắt, miệng và tai của bé chỉ dùng theo hướng dẫn của nhân viên y tế.</p>'+groups.map(([name,items],i)=>'<fieldset'+(i===4?' data-standard':'')+'><legend>'+name+'</legend>'+items.map((label,j)=>'<label><input type="checkbox" value="'+i+'-'+j+'"><span>'+label+'</span></label>').join('')+'</fieldset>').join('')+'<script>('+track.toString()+')()</script>';
}
