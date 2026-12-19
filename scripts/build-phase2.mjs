import {breastfeedingIndex,breastfeedingStyle} from './breastfeeding-groups.mjs';
import {newbornIndex,newbornStyle} from './newborn-groups.mjs';
import {prenatalIndex,prenatalGroupStyle} from './prenatal-groups.mjs';
import {second} from './reading-second.mjs';
import {pilot,pilotAssets,reading} from './pilot.mjs';
import {enrichPage,scanStyle} from './prenatal-reader.mjs';
import {readFileSync,writeFileSync,mkdirSync,readdirSync,rmSync} from 'node:fs';
import {articles,categories,REVIEW_DATE} from '../content/knowledge-data.mjs';
import {applySiteFoundation} from './site-foundation.mjs';
import {buildSearchIndex} from './search-index.mjs';
import {relatedArticles} from './related.mjs';

const root=new URL('../',import.meta.url);
const dist=new URL('../dist/',import.meta.url);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const stageNames={post:'Sau sinh & ngoài thai kỳ',pre:'Trước mang thai',all:'Suốt thai kỳ',q1:'Quý I',q2:'Quý II',q3:'Quý III'};
const catFor=id=>categories.find(c=>c.id===id);
const articleFor=id=>articles.find(a=>a.id===id);
const articleHref=id=>'../bai-viet/'+id+'.html';
const cleanText=s=>String(s).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();

const source=readFileSync(new URL('kien-thuc.html',dist),'utf8');
const index=readFileSync(new URL('index.html',dist),'utf8');
const rawHeader=index.match(/<header class="header">[\s\S]*?<\/header>/)?.[0];
const rawFooter=index.match(/<footer class="footer">[\s\S]*?<\/footer>/)?.[0];
if(!rawHeader||!rawFooter)throw new Error('Không tìm thấy header/footer chuẩn');
const nested=html=>html.replaceAll('href="./','href="../').replaceAll('src="./','src="../');
const header=nested(rawHeader).replace('<a href="../kien-thuc.html">Thư viện kiến thức</a>','<a href="../kien-thuc.html" aria-current="page">Thư viện kiến thức</a>');
const footer=nested(rawFooter);

for(const folder of ['bai-viet','chu-de','dich-vu']){
 const url=new URL(folder+'/',dist);rmSync(url,{recursive:true,force:true});mkdirSync(url,{recursive:true});
}

const articleBlocks=new Map();
for(const a of articles){
 const match=source.match(new RegExp('<article class="knowledge-article" id="'+a.id+'"[\\s\\S]*?<\\/article>'));
 if(!match)throw new Error('Thiếu nội dung bài '+a.id);
 articleBlocks.set(a.id,match[0]);
}

const transformBody=(block,current)=>{
 const body=block.match(/<div class="article-body">([\s\S]*?)<\/div><\/details>/)?.[1];
 if(!body)throw new Error('Không tách được nội dung '+current.id);
 let html=(current.extra&&!pilot(current.id)?enrichPage(body,current,esc):body)
  .replace(/href="#([a-z0-9-]+)"/g,(_,id)=>'href="'+articleHref(id)+'"')
  .replaceAll('href="./','href="../').replaceAll('src="./','src="../');
 html=html.replace(/<a class="permalink"[\s\S]*?<\/a>/,'');
 const related=relatedArticles(current,articles,3);
 const relatedMarkup='<section class="article-related" aria-labelledby="related-title-'+esc(current.id)+'"><p class="kicker">Gợi ý tiếp theo</p><h2 id="related-title-'+esc(current.id)+'">Bài viết liên quan</h2><div class="related-grid">'+related.map(x=>'<a href="'+articleHref(x.id)+'"><span class="related-stage">'+esc(x.stages.map(s=>stageNames[s]).join(' · '))+'</span><strong>'+esc(x.title)+'</strong><span>'+esc(x.summary)+'</span><span class="related-read">Đọc bài</span></a>').join('')+'</div></section>';
 const shareMarkup='<section class="article-share" aria-labelledby="share-title-'+esc(current.id)+'"><div><p class="kicker">Gửi người cần đọc</p><h2 id="share-title-'+esc(current.id)+'">Chia sẻ bài viết</h2><p>Chọn chia sẻ qua ứng dụng để gửi bằng Zalo, Messenger hoặc ứng dụng có trên điện thoại.</p></div><div class="article-share-actions"><button type="button" class="button primary" data-share>Chia sẻ qua ứng dụng</button><button type="button" class="button secondary" data-copy>Sao chép liên kết</button></div><p class="share-status" data-share-status role="status" aria-live="polite"></p></section>';
 const booking='<aside class="article-booking"><div><p class="kicker">Cần được thăm khám trực tiếp?</p><h2>Đặt lịch tại Phòng khám Phúc An</h2><p>Chọn khung giờ phù hợp hoặc nhắn Zalo để được hỗ trợ.</p></div><div class="hero-actions"><a class="button primary booking-cta" href="../phong-kham-phuc-an.html#dat-lich">Đặt lịch khám</a><a class="button secondary" href="https://zalo.me/0942396669" target="_blank" rel="noopener noreferrer">Nhắn Zalo</a></div></aside>';
 if(current.questions)html=html.replace(/<div class="related">[\s\S]*?<\/div>/,'<p><a href="../kien-thuc.html#thai-ky-som">Xem cả 5 bài về thai kỳ sớm</a></p>');
 if(current.faq&&current.cat==='xet-nghiem')html=html.replace(/<div class="related">[\s\S]*?<\/div>/,'<p><a href="../kien-thuc.html#sieu-am-truoc-sinh">Xem các bài về siêu âm và chẩn đoán trước sinh</a></p>');
 return (pilot(current.id)?reading(current,html,esc):html)+shareMarkup+relatedMarkup+(current.cat==='so-sinh'?'<aside class="attention urgent-attention"><h3>Đưa bé đến cơ sở Nhi/Sơ sinh khi cần</h3><p>Không chờ lịch hẹn sản khoa khi bé có dấu hiệu bất thường.</p><a href="../chu-de/so-sinh.html">Xem tất cả bài chăm sóc trẻ sơ sinh</a></aside>':(current.cat==='sua-me'?booking.replace('Cần được thăm khám trực tiếp?', 'Tư vấn sức khỏe của mẹ').replace('Chọn khung giờ phù hợp hoặc nhắn Zalo để được hỗ trợ.', 'Nếu bé có dấu hiệu bất thường, đến cơ sở Nhi/Sơ sinh ngay, không chờ lịch hẹn sản khoa.') :((current.questions||second[current.id])?booking.replace('Cần được thăm khám trực tiếp?', 'Chỉ dành cho khám thường quy').replace('Đặt lịch tại Phòng khám Phúc An','Không chờ lịch hẹn khi có dấu hiệu cấp cứu'):booking)));
};

for(const a of articles){
 const cat=catFor(a.cat);
 const html='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="description" content="'+esc(a.summary)+'"><meta name="theme-color" content="#edf5f2"><title>'+esc(a.title)+' · Đồng hành cùng mẹ và bé</title><link rel="stylesheet" href="../pregnancy.css"><link rel="stylesheet" href="../knowledge.css?v=33"><link rel="stylesheet" href="../content-pages.css?v=3">'+(a.extra?scanStyle:'')+(pilot(a.id)?pilotAssets:'')+'</head><body><a class="skip" href="#noi-dung">Đến nội dung bài viết</a>'+header+
 '<main class="shell content-page" id="noi-dung"><nav class="breadcrumbs" aria-label="Đường dẫn"><a href="../index.html">Trang chủ</a><span>›</span><a href="../kien-thuc.html">Thư viện</a><span>›</span><a href="../chu-de/'+esc(cat.id)+'.html">'+esc(cat.name)+'</a></nav><article class="article-page"><header class="article-page-head"><p class="kicker">'+esc(cat.name)+'</p><h1>'+esc(a.title)+'</h1><p class="article-lead">'+esc(a.summary)+'</p><div class="article-page-meta"><span>'+esc(a.stages.map(s=>stageNames[s]).join(' · '))+'</span><span>Cập nhật '+esc(a.sourceDate||REVIEW_DATE)+'</span><span>ThS. BSCKII Đặng Tiến Long</span></div></header><div class="article-body standalone">'+transformBody(articleBlocks.get(a.id),a)+'</div></article></main>'+footer+'</body></html>';
 const shareScript='<script>(()=>{const status=document.querySelector("[data-share-status]");const url=document.querySelector("link[rel=canonical]")?.href||location.href;async function copy(){try{await navigator.clipboard.writeText(url);status.textContent="Đã sao chép liên kết."}catch{status.textContent=url}}document.querySelector("[data-copy]")?.addEventListener("click",copy);document.querySelector("[data-share]")?.addEventListener("click",async()=>{if(navigator.share){try{await navigator.share({title:document.title,url});return}catch(e){if(e.name==="AbortError")return}}await copy()})})();</script>';
 writeFileSync(new URL('bai-viet/'+a.id+'.html',dist),['so-sinh','sua-me'].includes(a.cat)&&!pilot(a.id)?html.replace('</body>',shareScript+'</body>'):html);
}

const card=a=>'<article class="content-card"><p class="kicker">'+esc(a.stages.map(s=>stageNames[s]).join(' · '))+'</p><h2><a href="../bai-viet/'+esc(a.id)+'.html">'+esc(a.title)+'</a></h2><p>'+esc(a.summary)+'</p><a class="text-link" href="../bai-viet/'+esc(a.id)+'.html">Đọc bài đầy đủ →</a></article>';
for(const c of categories){
 const list=articles.filter(a=>a.cat===c.id);
 const html='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="description" content="'+esc(c.desc)+'. '+list.length+' bài viết được biên soạn cho mẹ và gia đình."><meta name="theme-color" content="#edf5f2"><title>'+esc(c.name)+' · Đồng hành cùng mẹ và bé</title><link rel="stylesheet" href="../pregnancy.css"><link rel="stylesheet" href="../knowledge.css?v=32"><link rel="stylesheet" href="../content-pages.css?v=3"></head><body>'+header+'<main class="shell content-page"><nav class="breadcrumbs" aria-label="Đường dẫn"><a href="../index.html">Trang chủ</a><span>›</span><a href="../kien-thuc.html">Thư viện</a><span>›</span><span>'+esc(c.name)+'</span></nav><section class="cluster-head"><p class="kicker">Cụm kiến thức · '+list.length+' bài</p><h1>'+esc(c.name)+'</h1><p>'+esc(c.desc)+'. Nội dung được sắp xếp để mẹ dễ tìm, dễ đọc và nhận biết khi nào cần đi khám.</p></section><section class="content-grid" aria-label="Danh sách bài viết">'+list.map(card).join('')+'</section><aside class="article-booking"><div><p class="kicker">Phòng khám Phúc An</p><h2>Cần tư vấn theo tình trạng của mẹ?</h2></div><a class="button primary booking-cta" href="../phong-kham-phuc-an.html#dat-lich">Đặt lịch khám</a></aside></main>'+footer+'</body></html>';
 writeFileSync(new URL('chu-de/'+c.id+'.html',dist),c.id==='sua-me'?html.replace('</head>',breastfeedingStyle+'</head>').replace(/<section class="content-grid"[\s\S]*?<\/section>/,breastfeedingIndex(articles,esc,'../',false)):c.id==='so-sinh'?html.replace('</head>',newbornStyle+'</head>').replace(/<section class="content-grid"[\s\S]*?<\/section>/,newbornIndex(articles,esc,'../',false)).replace(/<aside class="article-booking"[\s\S]*?<\/aside>/,''):html);
}

const services=[
 {id:'kham-va-theo-doi-thai',title:'Khám và theo dõi thai kỳ',lead:'Theo dõi từng giai đoạn thai, giải thích kết quả và lập kế hoạch chăm sóc phù hợp.',forWhom:['Mẹ chuẩn bị mang thai hoặc mới phát hiện có thai','Mẹ cần theo dõi định kỳ theo tuổi thai','Thai kỳ có yếu tố nguy cơ cần tư vấn kế hoạch theo dõi'],includes:['Khai thác tiền sử và đánh giá triệu chứng','Đánh giá kết quả xét nghiệm, siêu âm đã có','Tư vấn mốc khám, xét nghiệm và dấu hiệu cảnh báo'],prepare:['Mang sổ khám, đơn thuốc và kết quả cũ','Ghi lại ngày đầu kỳ kinh cuối và câu hỏi cần trao đổi','Đến sớm 5–10 phút so với giờ hẹn']},
 {id:'sieu-am-san-phu-khoa',title:'Siêu âm sản phụ khoa',lead:'Khảo sát thai và cơ quan sinh dục nữ theo chỉ định, giải thích kết quả bằng ngôn ngữ dễ hiểu.',forWhom:['Mẹ cần siêu âm theo mốc thai kỳ','Người có đau bụng, ra máu hoặc triệu chứng phụ khoa','Trường hợp cần đánh giá lại kết quả đã có'],includes:['Siêu âm theo tuổi thai và câu hỏi lâm sàng','Đánh giá hình thái, tăng trưởng hoặc Doppler khi phù hợp','Tư vấn ý nghĩa, giới hạn và bước tiếp theo'],prepare:['Mang toàn bộ phiếu và hình ảnh siêu âm trước','Mặc trang phục thuận tiện','Thực hiện hướng dẫn nhịn tiểu hoặc làm đầy bàng quang nếu được dặn']},
 {id:'tu-van-truoc-mang-thai',title:'Tư vấn trước mang thai',lead:'Chuẩn bị sức khỏe, thuốc, vaccine và xét nghiệm trước khi hai vợ chồng đón em bé.',forWhom:['Cặp đôi dự định có thai trong 3–6 tháng tới','Người có bệnh nền, đang dùng thuốc dài ngày','Gia đình có tiền sử bất thường thai kỳ hoặc di truyền'],includes:['Đánh giá tiền sử của cả hai vợ chồng','Rà soát vaccine, thuốc và vi chất','Lập danh sách xét nghiệm theo nguy cơ cá nhân'],prepare:['Mang hồ sơ bệnh nền và danh sách thuốc','Ghi lại tiền sử thai kỳ và bệnh gia đình','Nếu có, mang kết quả tiêm chủng và xét nghiệm gần đây']},
 {id:'cham-soc-sau-sinh',title:'Chăm sóc mẹ sau sinh',lead:'Đánh giá hồi phục, vết mổ hoặc tầng sinh môn, nuôi con bằng sữa mẹ và sức khỏe tinh thần.',forWhom:['Mẹ sau sinh thường hoặc sinh mổ','Mẹ đau vú, nứt núm vú hoặc khó cho bé bú','Mẹ cần tư vấn tránh thai và phục hồi sau sinh'],includes:['Đánh giá hồi phục và các dấu hiệu bất thường','Hướng dẫn chăm sóc vết thương và cho con bú','Sàng lọc vấn đề tâm lý, tư vấn vận động và tránh thai'],prepare:['Ghi lại triệu chứng, nhiệt độ và thuốc đang dùng','Mang giấy ra viện và đơn thuốc','Không chờ lịch hẹn nếu có sốt, khó thở, đau ngực, ra máu nhiều hoặc ý nghĩ làm hại bản thân/bé']}
];
for(const s of services){
 const list=(title,items)=>'<section class="service-section"><h2>'+title+'</h2><ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>';
 const html='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="description" content="'+esc(s.lead)+'"><meta name="theme-color" content="#edf5f2"><title>'+esc(s.title)+' · Phòng khám Phúc An</title><link rel="stylesheet" href="../pregnancy.css"><link rel="stylesheet" href="../content-pages.css?v=3"></head><body>'+header+'<main class="shell content-page"><nav class="breadcrumbs" aria-label="Đường dẫn"><a href="../index.html">Trang chủ</a><span>›</span><a href="../phong-kham-phuc-an.html">Phòng khám</a><span>›</span><span>'+esc(s.title)+'</span></nav><section class="service-hero"><p class="kicker">Dịch vụ Phòng khám Phúc An</p><h1>'+esc(s.title)+'</h1><p>'+esc(s.lead)+'</p><a class="button primary booking-cta" href="../phong-kham-phuc-an.html#dat-lich">Đặt lịch khám</a></section><div class="service-grid">'+list('Phù hợp với ai?',s.forWhom)+list('Nội dung thăm khám',s.includes)+list('Mẹ nên chuẩn bị',s.prepare)+'</div><aside class="attention urgent-attention"><h2>Lưu ý an toàn</h2><p>Lịch khám trực tuyến không dành cho cấp cứu. Nếu ra máu nhiều, đau dữ dội, khó thở, co giật, thai máy giảm hoặc có triệu chứng nghiêm trọng, hãy đến cơ sở y tế ngay.</p></aside></main>'+footer+'</body></html>';
 writeFileSync(new URL('dich-vu/'+s.id+'.html',dist),html);
}

let library=source;
library=library.replace('</head>','<link rel="stylesheet" href="./content-pages.css?v=3"></head>');
for(const a of articles){
 const cat=catFor(a.cat);const search=[a.title,a.summary,a.keywords,cat.name].join(' ');
 const compact='<article class="knowledge-article content-card" id="'+esc(a.id)+'" data-category="'+esc(a.cat)+'" data-stages="'+esc(a.stages.join(' '))+'" data-search="'+esc(search)+'"><div class="article-meta"><span class="article-cat">'+esc(cat.name)+'</span></div><h2><a href="./bai-viet/'+esc(a.id)+'.html">'+esc(a.title)+'</a></h2><p>'+esc(a.summary)+'</p><div class="article-foot"><span class="stage-tag">'+esc(a.stages.map(s=>stageNames[s]).join(' · '))+'</span>'+(a.urgent?'<span class="alert-tag">Dấu hiệu cần chú ý</span>':'')+'</div><a class="text-link" href="./bai-viet/'+esc(a.id)+'.html">Đọc bài đầy đủ →</a></article>';
 library=library.replace(articleBlocks.get(a.id),compact);
}
for(const a of articles)library=library.replaceAll('href="#'+a.id+'"','href="./bai-viet/'+a.id+'.html"');
library=library.replace('</head>','<style>.early-links .early-card{background:#fff;line-height:1.45}.early-links .early-card:hover{border-color:#17685b;background:#eff8f4}#thai-ky-som .section-head p:last-child{color:#872433;font-weight:600}.early-links .early-card strong{font-size:1.04rem}</style></head>');
const earlyLinks='<section class="section early-links" id="thai-ky-som"><div class="section-head"><p class="kicker">Thai kỳ sớm</p><h2>Từ hai vạch đến lần siêu âm đầu</h2><p>Đau bụng dữ dội, đau chóp vai, ra máu nhiều, choáng hoặc ngất? Gọi 115 hoặc đến khoa Cấp cứu ngay.</p></div><div class="cluster-grid">'+articles.filter(a=>a.questions).map(a=>'<a class="cluster-card early-card" href="./bai-viet/'+a.id+'.html"><strong>'+esc(a.title)+'</strong><span>'+esc(a.summary)+'</span></a>').join('')+'</div></section>';
const prenatalLinks=prenatalIndex(articles,esc);
library=library.replace('</head>',prenatalGroupStyle+newbornStyle+breastfeedingStyle+'</head>');

const clusters='<section class="section"><div class="section-head"><p class="kicker">Đọc theo cụm chủ đề</p><h2>Chọn nhóm kiến thức phù hợp</h2><p>Mỗi nhóm tập hợp các bài liên quan để mẹ theo dõi liền mạch.</p></div><div class="cluster-grid">'+categories.map(c=>'<a class="cluster-card" href="./chu-de/'+esc(c.id)+'.html"><strong>'+esc(c.name)+'</strong><span>'+esc(c.desc)+'</span><small>'+articles.filter(a=>a.cat===c.id).length+' bài viết</small></a>').join('')+'</div></section>';
library=library.replace('<section class="section quick-read"><div class="section-head"><p class="kicker">Chuẩn bị cho hành trình làm cha mẹ</p>',earlyLinks+newbornIndex(articles,esc)+breastfeedingIndex(articles,esc)+prenatalLinks+clusters+'<section class="section quick-read"><div class="section-head"><p class="kicker">Chuẩn bị cho hành trình làm cha mẹ</p>');
const searchVersion=buildSearchIndex();
library=library.replace('src="./knowledge.mjs?v=34"','src="./knowledge.mjs?v=35"').replace('<main class="shell knowledge">','<main class="shell knowledge" data-search-version="'+searchVersion+'">');
writeFileSync(new URL('kien-thuc.html',dist),library);
const searchPage=new URL('tim-kiem.html',dist);
writeFileSync(searchPage,readFileSync(searchPage,'utf8').replace(/src="\.\/site-search\.mjs(?:\?v=[^"]+)?"/,'src="./site-search.mjs?v='+searchVersion+'"'));

const clinicPath=new URL('phong-kham-phuc-an.html',dist);let clinic=readFileSync(clinicPath,'utf8');
const serviceSection='<section class="section" id="dich-vu"><div class="section-head"><p class="kicker">Dịch vụ phòng khám</p><h2>Chăm sóc theo từng nhu cầu</h2><p>Xem trước nội dung thăm khám và những điều cần chuẩn bị.</p></div><div class="service-links">'+services.map(s=>'<a class="card" href="./dich-vu/'+s.id+'.html"><h3>'+esc(s.title)+'</h3><p>'+esc(s.lead)+'</p><span>Tìm hiểu dịch vụ →</span></a>').join('')+'</div></section>';
if(!clinic.includes('id="dich-vu"'))clinic=clinic.replace('<section class="section" id="dat-lich">',serviceSection+'<section class="section" id="dat-lich">');
writeFileSync(clinicPath,clinic);

for(const name of readdirSync(dist).filter(x=>x.endsWith('.html'))){
 const path=new URL(name,dist);let html=readFileSync(path,'utf8');
 for(const a of articles)html=html.replaceAll('kien-thuc.html#'+a.id,'bai-viet/'+a.id+'.html');
 writeFileSync(path,html);
}
applySiteFoundation();
console.log('Built phase 2: '+articles.length+' article pages, '+categories.length+' topic clusters and '+services.length+' service pages.');
