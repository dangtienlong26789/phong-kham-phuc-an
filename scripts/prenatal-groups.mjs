// The ultrasound index is a compact, independent navigation view of the prenatal library.
export const prenatalGroupStyle='<style id="prenatal-accordion-style">#sieu-am-truoc-sinh .prenatal-groups{display:grid;gap:.55rem}#sieu-am-truoc-sinh .prenatal-group{background:#fff;border:1px solid var(--line,#ccded5);border-radius:14px;overflow:hidden}#sieu-am-truoc-sinh .prenatal-group summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:.65rem;padding:.85rem 1rem;color:#16594e;font-size:1rem;font-weight:700;min-height:48px;line-height:1.4}#sieu-am-truoc-sinh .prenatal-group summary::-webkit-details-marker{display:none}#sieu-am-truoc-sinh .prenatal-group summary:focus-visible{outline:3px solid #367f71;outline-offset:-3px;border-radius:12px}#sieu-am-truoc-sinh .prenatal-group summary:hover,#sieu-am-truoc-sinh .prenatal-group[open] summary{background:#eaf5ef}#sieu-am-truoc-sinh .prenatal-group-name{flex:1;min-width:0}#sieu-am-truoc-sinh .prenatal-count{font-size:.85rem;font-weight:500;white-space:nowrap;color:#516760}#sieu-am-truoc-sinh .prenatal-chevron{flex:none;width:1.1rem;height:1.1rem;transition:transform .15s ease}#sieu-am-truoc-sinh .prenatal-group[open] .prenatal-chevron{transform:rotate(180deg)}#sieu-am-truoc-sinh .prenatal-list{list-style:none;margin:0;padding:0 1rem}#sieu-am-truoc-sinh .prenatal-list li+li{border-top:1px solid #e2ebe6}#sieu-am-truoc-sinh .prenatal-list a{display:block;padding:.8rem 0;text-decoration:none;color:#16594e;line-height:1.4}#sieu-am-truoc-sinh .prenatal-list a strong{display:block;font-size:1rem}#sieu-am-truoc-sinh .prenatal-list a span{display:block;color:#52635b;font-size:.9rem;margin-top:.25rem}#sieu-am-truoc-sinh .prenatal-list a:hover strong{text-decoration:underline}@media(max-width:480px){#sieu-am-truoc-sinh .prenatal-group summary{padding:.75rem .85rem;gap:.5rem}#sieu-am-truoc-sinh .prenatal-list{padding:0 .85rem}}@media(prefers-reduced-motion:reduce){#sieu-am-truoc-sinh .prenatal-chevron{transition:none}}</style>';
const groups=[
 ['Dấu hiệu sàng lọc quý I',['do-mo-da-gay-tang','xuong-mui-ngan']],
 ['Não và thần kinh',['nang-dam-roi-mach-mac','gian-nao-that-ben-thai-nhi','vong-dau-thai-nho','vong-dau-thai-lon'],['Não và thần kinh']],
 ['Mặt, môi và hàm',['sut-moi-ho-ham-ech']],
 ['Tim mạch',['not-tang-am-trong-tim-thai','thong-lien-that-thai-nhi','ton-tai-tinh-mach-ron-phai'],['Tim mạch']],
 ['Phổi và lồng ngực',[],['Lồng ngực']],
 ['Tiêu hóa và thành bụng',['ruot-tang-am-vang'],['Tiêu hóa','Thành bụng']],
 ['Thận và tiết niệu',['gian-be-than-thai-nhi'],['Thận và tiết niệu']],
 ['Xương và chi',['xuong-dui-ngan','ban-chan-khoeo-thai-nhi']],
 ['Bánh rau và dây rốn',['day-ron-quan-co','rau-bam-thap-rau-tien-dao','day-ron-mot-dong-mach','rau-voi-hoa-do-3','nang-day-ron'],['Bánh rau và dây rốn']],
 ['Tăng trưởng, nước ối, ngôi thai và cổ tử cung',['thieu-oi-da-oi','vong-dau-vong-bung-thai','co-tu-cung-ngan','doppler-thai-nhi-bat-thuong','sai-so-can-nang-thai','ngoi-mong','ngoi-ngang']],
 ['Nhiễm trùng bào thai',[],['Nhiễm trùng bào thai']],
 ['Biến chứng song thai',[],['Biến chứng song thai']],
 ['Chẩn đoán trước sinh và xét nghiệm chuyên sâu',[],['Chẩn đoán trước sinh và xét nghiệm chuyên sâu']],
 ['Giải đáp thắc mắc khi siêu âm',[],['Giải đáp thắc mắc khi siêu âm']]
];
export function groupPrenatal(articles){
 const eligible=articles.filter(a=>a.cat==='xet-nghiem'&&a.faq&&a.organGroup!=='Bệnh lý và biến chứng thai kỳ');
 const used=new Set();
 const result=groups.map(([title,ids,old=[]])=>{
  const selected=eligible.filter(a=>ids.includes(a.id)||old.includes(a.organGroup)).filter(a=>!used.has(a.id));
  selected.forEach(a=>used.add(a.id));
  return {title,articles:selected};
 });
 const remaining=eligible.filter(a=>!used.has(a.id));
 if(remaining.length)result.push({title:'Các chủ đề siêu âm khác',articles:remaining});
 return result.filter(g=>g.articles.length);
}
export function prenatalIndex(articles,esc){
 const cards=groupPrenatal(articles).map(g=>'<details class="prenatal-group" name="prenatal-topics"><summary><span class="prenatal-group-name">'+esc(g.title)+'</span><span class="prenatal-count">'+g.articles.length+' bài</span><svg class="prenatal-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><ul class="prenatal-list">'+g.articles.map(a=>'<li><a class="prenatal-card" href="./bai-viet/'+esc(a.id)+'.html"><strong>'+esc(a.title)+'</strong><span>'+esc(a.summary)+'</span></a></li>').join('')+'</ul></details>').join('');
 return '<section class="section early-links" id="sieu-am-truoc-sinh"><div class="section-head"><p class="kicker">Đọc phiếu siêu âm</p><h2>Siêu âm và chẩn đoán trước sinh</h2><p>Chạm vào nhóm phù hợp để mở danh sách bài viết.</p></div><div class="prenatal-groups">'+cards+'</div></section>';
}
