import {prenatalGroupStyle} from './prenatal-groups.mjs';
export const breastfeedingStyle=prenatalGroupStyle.replaceAll('prenatal-accordion-style','breastfeeding-accordion-style').replaceAll('#sieu-am-truoc-sinh','#nuoi-con-bang-sua-me');
const groups=[
 ['Bắt đầu cho bú và nguồn sữa',['bu-me-nhung-ngay-dau','khop-ngam-tu-the-bu-me','it-sua-me']],
 ['Hút, bảo quản và cho bú bình',['vat-hut-sua-me','bao-quan-ra-dong-sua-me','bu-binh-dap-ung']],
 ['Bổ sung sữa và chăm sóc mẹ',['bo-sung-sua-cong-thuc','dinh-duong-me-cho-bu','thuoc-khi-cho-bu']],
 ['Tình huống đặc biệt và cai sữa',['nuoi-song-thai-bang-sua-me','me-di-lam-van-cho-bu','cai-sua-an-toan']]
];
export function breastfeedingIndex(articles,esc,prefix='./',heading=true){
 const cards=groups.map(([title,ids])=>'<details class="prenatal-group" name="breastfeeding-topics"><summary><span class="prenatal-group-name">'+esc(title)+'</span><span class="prenatal-count">'+ids.length+' bài</span><svg class="prenatal-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><ul class="prenatal-list">'+ids.map(id=>{const a=articles.find(a=>a.id===id);if(!a)throw new Error(id);return '<li><a class="prenatal-card" href="'+prefix+'bai-viet/'+id+'.html"><strong>'+esc(a.title)+'</strong><span>'+esc(a.summary)+'</span></a></li>'}).join('')+'</ul></details>').join('');
 return '<section class="section early-links" id="nuoi-con-bang-sua-me">'+(heading?'<div class="section-head"><p class="kicker">Sau sinh · cho con bú</p><h2>Nuôi con bằng sữa mẹ</h2><p>Chạm vào nhóm phù hợp để xem hướng dẫn.</p></div>':'')+'<div class="prenatal-groups">'+cards+'</div><div class="related">'+(heading?'<h3>Đọc thêm</h3>':'<h2>Đọc thêm</h2>')+'<a href="'+prefix+'bai-viet/be-bu-du.html">Dấu hiệu bé bú đủ</a><a href="'+prefix+'bai-viet/cuong-sua-tac-tia-sua-viem-vu.html">Cương sữa, tắc tia sữa và viêm vú</a><a href="'+prefix+'bai-viet/sut-can-so-sinh.html">Theo dõi cân nặng sơ sinh</a></div><aside class="attention urgent-attention"><p><strong>Bé bỏ bú, lừ đừ, ít tiểu rõ hoặc vàng da tăng?</strong> Đưa bé đi khám Nhi/Sơ sinh ngay, không chờ lịch tư vấn bú mẹ.</p></aside></section>';
}
