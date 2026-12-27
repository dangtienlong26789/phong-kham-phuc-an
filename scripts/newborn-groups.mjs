import {prenatalGroupStyle} from './prenatal-groups.mjs';
export const newbornStyle=prenatalGroupStyle.replaceAll('prenatal-accordion-style','newborn-accordion-style').replaceAll('#sieu-am-truoc-sinh','#cham-soc-so-sinh');
const groups=[
 ['Dinh dưỡng và bú sữa',['be-bu-du','sut-can-so-sinh','non-tro-so-sinh']],
 ['Các vấn đề thường gặp',['vang-da-so-sinh','phan-tre-so-sinh','tre-so-sinh-nhieu-ri-mat','cham-soc-ron-tre-so-sinh','tam-va-cham-soc-da-so-sinh']],
 ['Dấu hiệu bất thường cần đi khám',['dau-hieu-nguy-hiem-so-sinh','sot-ha-than-nhiet-so-sinh','tho-kho-khe-tho-nhanh-so-sinh']],
 ['Giấc ngủ, quấy khóc và an toàn',['be-khoc-dem','giac-ngu-an-toan-so-sinh']],
 ['Sàng lọc, tiêm chủng và lịch khám',['sang-loc-so-sinh','lich-tiem-kham-tre-so-sinh']]
];
export function newbornIndex(articles,esc,prefix='./',heading=true){
 const cards=groups.map(([title,ids])=>'<details class="prenatal-group" name="newborn-topics"><summary><span class="prenatal-group-name">'+esc(title)+'</span><span class="prenatal-count">'+ids.length+' bài</span><svg class="prenatal-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><ul class="prenatal-list">'+ids.map(id=>{const a=articles.find(a=>a.id===id);if(!a)throw new Error(id);return '<li><a class="prenatal-card" href="'+prefix+'bai-viet/'+id+'.html"><strong>'+esc(a.title)+'</strong><span>'+esc(a.summary)+'</span></a></li>'}).join('')+'</ul></details>').join('');
 return '<section class="section early-links" id="cham-soc-so-sinh">'+(heading?'<div class="section-head"><p class="kicker">28 ngày đầu đời</p><h2>Chăm sóc trẻ sơ sinh</h2><p>Chạm vào nhóm để xem các bài viết dành cho bé.</p></div>':'')+'<aside class="attention urgent-attention"><p><strong>Bé bỏ bú, sốt, lạnh bất thường, thở khó, tím tái hoặc lừ đừ?</strong> Đưa bé đến cơ sở Nhi/Sơ sinh ngay. Nếu bé tím, ngừng thở, co giật hoặc không đáp ứng, gọi <a href="tel:115">115</a>.</p><p><a href="'+prefix+'bai-viet/dau-hieu-nguy-hiem-so-sinh.html">Xem dấu hiệu nguy hiểm ở trẻ sơ sinh</a></p></aside><div class="prenatal-groups">'+cards+'</div></section>';
}
