import {articles,categories} from '../content/knowledge-data.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const path=new URL('../dist/kien-thuc.html',import.meta.url);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const groups=[
 ['Chuẩn bị mang thai & sức khỏe phụ nữ',['tien-hon-nhan','hiem-muon','phu-khoa','tranh-thai']],
 ['Chăm sóc thai kỳ hằng ngày',['dinh-duong','vi-chat','tiem-chung','hoi-dap']],
 ['Khám thai, bệnh lý & sinh con',['xet-nghiem','benh-ly','chuyen-da']],
 ['Sau sinh & chăm sóc bé',['hau-san','sua-me','so-sinh']]
];
const symptoms=[
 ['Ra máu khi mang thai','ra-mau'],['Đau bụng lâm râm','dau-bung-lam-ram-khi-mang-thai'],
 ['Buồn nôn, nôn nghén','nghen'],['Thai máy thay đổi','thai-may'],
 ['Nghi rỉ ối','ri-oi'],['Đau đầu','dau-dau-khi-mang-thai'],
 ['Phù chân','phu-chan-cuoi-thai-ky'],['Sốt hoặc cúm','cum-va-sot-thai-ky'],
 ['Cảm lạnh, sổ mũi','cam-lanh-khi-mang-thai'],['Ho, đau họng','ho-dau-hong-khi-mang-thai'],
 ['Khí hư khi mang thai','viem-am-dao-thai-ky'],['Tiểu buốt','tieu-buot'],
 ['Khí hư, ngứa ngoài thai kỳ','khi-hu-ngua-am-dao'],['Kinh nguyệt bất thường','rong-kinh-ra-mau-bat-thuong']
];
function symptomMarkup(){
 return '<section class="section mobile-symptoms" id="van-de-thuong-gap" aria-labelledby="symptom-title"><div class="section-head"><h2 id="symptom-title">Mẹ đang gặp vấn đề gì?</h2><p>Chọn triệu chứng hoặc vấn đề muốn tìm hiểu.</p></div><div class="symptom-grid">'+symptoms.map(([label,id])=>{if(!articles.some(a=>a.id===id))throw Error('Missing article: '+id);return '<a href="./bai-viet/'+id+'.html">'+esc(label)+'</a>';}).join('')+'</div></section>';
}
function topicMarkup(){
 return '<section class="section mobile-topics" id="chu-de-kien-thuc" aria-labelledby="topic-title"><div class="section-head"><h2 id="topic-title">Khám phá theo chuyên đề</h2><p>'+categories.length+' chuyên đề · '+articles.length+' bài viết</p></div><div class="topic-group-grid">'+groups.map(([label,ids])=>{
 const count=articles.filter(a=>ids.includes(a.cat)).length;
 return '<details class="library-topic-group"><summary><span><strong>'+esc(label)+'</strong><small>'+ids.length+' chuyên đề · '+count+' bài</small></span></summary><div class="topic-links">'+ids.map(id=>{const c=categories.find(c=>c.id===id);if(!c)throw Error('Missing category: '+id);return '<a href="./chu-de/'+id+'.html"><span>'+esc(c.name)+'</span><small>'+articles.filter(a=>a.cat===id).length+' bài</small></a>';}).join('')+'</div></details>';
 }).join('')+'</div></section>';
}
export function mobileLibrary(html){
 // The existing stage generator may run again. Always restore the stage block immediately after search.
 const stage=html.match(/<section class="section stage-guide" id="goi-y-giai-doan"[\s\S]*?<\/section>/)?.[0];
 if(!stage)throw Error('Missing stage guide');
 html=html.replace(stage,'');
 const search=html.match(/<section class="section knowledge-search-top" id="thu-vien"[\s\S]*?<\/section>/)?.[0];
 if(!search)throw Error('Missing search');
 if(html.includes('id="van-de-thuong-gap"'))return html.replace(search,search+stage);
 let top=search.replace(/<div class="section-head"><p class="kicker">Thư viện<\/p><h2 id="library-title">[\s\S]*?<\/div>/,'<div class="section-head"><h2 id="library-title">Tìm bài viết</h2></div>');
 const reading=top.match(/<div class="continue-reading card"[\s\S]*?<\/button><\/div><\/div>/)?.[0];
 if(reading)top=top.replace(reading,'').replace('</section>',reading+'</section>');
 const filter=top.match(/<div class="filter-group" role="group"[\s\S]*?<\/div>/)?.[0];
 if(!filter)throw Error('Missing filters');
 const saved=filter.match(/<button type="button" class="knowledge-filter saved-filter"[\s\S]*?<\/button>/)?.[0];
 if(!saved)throw Error('Missing saved filter');
 top=top.replace(filter,'<div class="library-quick-actions">'+saved+'<a class="library-jump" href="#thu-vien-ket-qua">Xem tất cả '+articles.length+' bài</a></div><details class="library-filter-panel" id="library-filter-panel"><summary>Lọc theo chuyên đề</summary>'+filter.replace(saved,'')+'</details>');
 top=top.replace('<p class="saved-note">Bài đã lưu chỉ nằm trên trình duyệt này; xóa dữ liệu trang web sẽ xóa danh sách.</p>','<p class="saved-note">Bài đã lưu trên trình duyệt này.</p>');
 html=html.replace(search,'');
 const hero=html.match(/<section class="knowledge-hero">[\s\S]*?<\/section>/)?.[0];
 if(!hero)throw Error('Missing hero');
 html=html.replace(hero,'<section class="knowledge-hero library-compact-hero"><div><h1>Thư viện kiến thức mẹ &amp; bé</h1><p>'+articles.length+' bài viết · '+categories.length+' chuyên đề</p></div></section>');
 // Keep urgent guidance ahead of all browsing choices; search immediately follows.
 const urgent=html.match(/<a class="urgent-strip"[^>]*>[\s\S]*?<\/a>/)?.[0];
 if(!urgent)throw Error('Missing urgent strip');
 html=html.replace(urgent,urgent+top+stage+symptomMarkup()+topicMarkup());
 // Keep all section IDs, contents, and links, but fold the old deep guides.
 const guides=[
 ['thai-ky-som','Thai kỳ sớm: từ hai vạch đến siêu âm đầu'],
 ['cham-soc-so-sinh','Chăm sóc trẻ sơ sinh'],
 ['nuoi-con-bang-sua-me','Nuôi con bằng sữa mẹ'],
 ['sieu-am-truoc-sinh','Đọc phiếu siêu âm & chẩn đoán trước sinh']
 ];
 for(const [id,label] of guides){
  const re=new RegExp('<section class="section early-links" id="'+id+'">[\\s\\S]*?<\\/section>');
  html=html.replace(re,section=>'<details class="library-collection"><summary>'+esc(label)+'</summary>'+section+'</details>');
 }
 const oldTopics=/<section class="section"><div class="section-head"><p class="kicker">Đọc theo cụm chủ đề<\/p>[\s\S]*?<\/section>/;
 if(!oldTopics.test(html))throw Error('Missing original topic grid');
 html=html.replace(oldTopics,'');
 const quicks=[
 [/<section class="section quick-read"><div class="section-head"><p class="kicker">Chuẩn bị cho hành trình làm cha mẹ<\/p>[\s\S]*?<\/section>/,'Lịch tiêm chủng & khám tiền hôn nhân'],
 [/<section class="section quick-read" aria-labelledby="quick-title">[\s\S]*?<\/section>/,'8 chủ đề nổi bật'],
 [/<section class="section"><div class="section-head"><p class="kicker">[\s\S]*?<h2>Hướng dẫn từng bước<\/h2>[\s\S]*?<\/section>/,'Công cụ theo dõi thai máy & đường huyết']
 ];
 for(const [re,label] of quicks){
  if(!re.test(html))throw Error('Missing quick guide '+label);
  html=html.replace(re,section=>'<details class="library-collection"><summary>'+esc(label)+'</summary>'+section+'</details>');
 }
 // Section IDs and article cards remain in HTML, including when scripting is unavailable.
 const result=html.match(/<section class="section" id="thu-vien-ket-qua"[\s\S]*?<\/section>/)?.[0];
 if(!result)throw Error('Missing article results');
 html=html.replace(result,'<details id="all-articles-panel" class="library-collection library-all"><summary>Tất cả '+articles.length+' bài viết</summary>'+result+'</details>');
 const firstGuide='<details class="library-collection">';
 html=html.replace(firstGuide,'<h2 class="library-guide-title">Hướng dẫn chuyên sâu &amp; công cụ</h2>'+firstGuide);
 return html.replace('</head>','<link rel="stylesheet" href="./library-mobile.css?v=1"></head>').replace(/src="\.\/knowledge\.mjs\?v=\d+"/,'src="./knowledge.mjs?v=4i"');
}
export function applyMobileLibrary(){const html=readFileSync(path,'utf8');writeFileSync(path,mobileLibrary(html));}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1])applyMobileLibrary();
