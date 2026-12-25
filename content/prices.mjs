// Bảng giá phòng khám do bác sĩ cung cấp ngày 25/12/2026. Sửa giá ở đây, trang phòng khám và các trang dịch vụ cập nhật theo.
export const price={
 follicle:'150.000 đồng',gynUltrasound:'150.000 đồng',early:'200.000 đồng',later:'250.000 đồng',anatomy:'350.000 đồng',
 ctg:'200.000 đồng',glucose:'200.000 đồng',gynExam:'100.000 đồng',colposcopy:'200.000 đồng',discharge:'100.000 đồng',cotest:'1.030.000 đồng',sti:'1.300.000 đồng',birthFile:'3.232.000 đồng',nipt:'Từ 1.600.000 đồng'
};
const groups=[
 ['Siêu âm',[['Siêu âm canh trứng (nang noãn)',price.follicle],['Siêu âm phụ khoa',price.gynUltrasound],['Siêu âm thai dưới 11 tuần',price.early],['Siêu âm thai từ 11 tuần',price.later],['Siêu âm hình thái 4D',price.anatomy]]],
 ['Phụ khoa',[['Khám phụ khoa',price.gynExam],['Khám phụ khoa và soi cổ tử cung',price.colposcopy],['Soi dịch âm đạo',price.discharge],['ThinPrep và HPV PCR (40 type)',price.cotest],['12 bệnh lây truyền qua đường tình dục (PCR)',price.sti]]],
 ['Dịch vụ khác',[['Monitoring sản khoa',price.ctg],['Nghiệm pháp đường huyết, gồm 3 lần lấy máu',price.glucose],['Xét nghiệm NIPT, tùy gói',price.nipt],['Hồ sơ sinh, đã gồm xét nghiệm liên cầu B',price.birthFile]]]
];
export const priceSection='<section class="section" id="bang-gia"><div class="section-head"><p class="kicker">Bảng giá</p><h2>Khám thai và tư vấn miễn phí</h2><p>Mẹ chỉ trả chi phí siêu âm, xét nghiệm và dịch vụ được thực hiện.</p></div><div class="price-grid">'+groups.map(([title,rows])=>'<div class="card price-card"><h3>'+title+'</h3><dl>'+rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl></div>').join('')+'</div><p class="hint">Hồ sơ sinh, xét nghiệm máu cơ bản và liên cầu khuẩn nhóm B: phòng khám gửi về Bệnh viện Phụ Sản Hà Nội. Tiền hồ sơ sinh được gửi toàn bộ về bệnh viện, chưa gồm siêu âm và monitoring. <a href="./dich-vu/lam-ho-so-sinh.html">Xem cách làm hồ sơ sinh</a>. Với xét nghiệm khác, mẹ hỏi trước qua <a href="https://zalo.me/0942396669" target="_blank" rel="noopener noreferrer">Zalo</a>. <a href="./dich-vu/sang-loc-truoc-sinh.html#goi-nipt">Xem các gói NIPT</a>.</p><p class="hint">Giá áp dụng từ tháng 12/2026, có thể thay đổi.</p></section>';
