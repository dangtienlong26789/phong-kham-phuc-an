import {readFileSync} from 'node:fs';
import {pilotAssets} from './pilot.mjs';
import {addIllustration} from './illustrations.mjs';
import {articles} from '../content/knowledge-data.mjs';
const client=readFileSync(new URL('pilot-client.js',import.meta.url),'utf8');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bodyStart='<div class="article-body standalone">';
const toc='<details><summary>Mục lục bài viết</summary><nav>';
const withId='<details class="article-toc" id="muc-luc-bai-viet"><summary>Mục lục bài viết</summary><nav aria-label="Mục lục bài viết">';
const shareScript=/<script>\(\(\)=>\{const status=document\.querySelector\("\[data-share-status\]"\);[\s\S]*?<\/script>/;
function standardReader(html,a){
 const start=html.indexOf(bodyStart)+bodyStart.length;
 const end=html.indexOf('<div class="article-sources" id="tai-lieu">',start);
 if(start<bodyStart.length||end<0)throw Error('Missing article body '+a.id);
 let original=html.slice(start,end);
 const readingTime=Math.max(1,Math.ceil(original.replace(/<[^>]+>/g,' ').split(/\s+/).length/200));
 const action=original.match(/<h3>Mẹ nên làm gì\?<\/h3><ul>[\s\S]*?<\/ul>/)?.[0];
 const warning=original.match(/<aside class="attention [^"]*">[\s\S]*?<\/aside>/)?.[0];
 if(!action||!warning)throw Error('Missing actions or warning '+a.id);
 const label=warning.match(/<h3>([^<]+)<\/h3>/)?.[1];
 if(!label)throw Error('Missing warning label '+a.id);
 original=original.replace(action,'').replace(warning,'');
 // Preserve every original paragraph and action, and use the existing full action list as the quick section.
 const links=[];
 let n=0;
 original=original.replace(/<h3>([^<]+)<\/h3>/g,(whole,title)=>{const id='noi-dung-'+(++n);links.push('<a href="#'+id+'">'+title+'</a>');return '<h3 id="'+id+'">'+title+'</h3>';});
 const controls='<div class="readTools"><span>Đọc nội dung chính khoảng '+readingTime+' phút</span><button type="button" data-save data-article-id="'+esc(a.id)+'" aria-pressed="false">Lưu bài</button><button type="button" data-copy>Sao chép liên kết</button><button type="button" data-share>Chia sẻ</button></div><div role="status" aria-live="polite"></div><input aria-label="Liên kết bài viết" hidden readonly>';
 const quick='<section class="instant" id="doc-nhanh"><b>Mẹ đọc nhanh</b>'+action.replace('<h3>','<h2>').replace('</h3>','</h2>')+'</section>';
 const caution=warning.replace('<aside class="attention ','<aside id="di-kham" class="attention ').replace('<h3>','<h2>').replace('</h3>','</h2>');
 const contents=withId+'<a href="#di-kham">'+label+'</a><a href="#doc-nhanh">Mẹ nên làm gì?</a>'+links.join('')+'<a href="#tai-lieu">Nguồn tham khảo</a></nav></details>';
 html=html.slice(0,start)+'<div class="pilot article-standard"><progress aria-label="Tiến độ đọc" max="1" value="0"></progress>'+controls+caution+quick+contents+'<div class="article-standard-content"><h2 id="doc-day-du">Tìm hiểu chi tiết</h2>'+original+'</div></div>'+html.slice(end);
 html=html.replace(shareScript,'').replace('</body>','<script>'+client+'</script></body>').replace('</head>',pilotAssets+'</head>');
 return html;
}
// Cỡ chữ mẹ đã chọn được áp dụng trước khi vẽ trang để chữ không nhảy.
const textSizeHead='<script>try{const c=localStorage.getItem("dong-hanh-co-chu");if(c==="lon"||c==="rat-lon")document.documentElement.dataset.coChu=c}catch{}</script><noscript><style>.co-chu{display:none!important}</style></noscript>';
const textSize='<div class="co-chu" role="group" aria-label="Cỡ chữ bài viết"><span aria-hidden="true">Cỡ chữ</span>'+[['vua','Vừa'],['lon','Lớn'],['rat-lon','Rất lớn']].map(([id,name])=>'<button type="button" data-co="'+id+'" aria-pressed="'+(id==='vua')+'">'+name+'</button>').join('')+'</div>';
// Số 115 trong khung cảnh báo bấm vào là gọi được; số đã có liên kết thì giữ nguyên.
const callable115=box=>box.split(/(<a\b[\s\S]*?<\/a>|<[^>]+>)/).map(part=>part.startsWith('<')?part:part.replace(/(?<!\d)115(?!\d)/g,'<a href="tel:115">115</a>')).join('');
export function improveArticle(html,file){
 if(!file.startsWith('bai-viet/'))return html;
 if(html.includes('data-article-experience'))return html;
 const a=articles.find(x=>file==='bai-viet/'+x.id+'.html');
 if(!a)throw Error('Unknown article '+file);
 if(!html.includes('class="pilot"'))html=standardReader(html,a);
 else{
  if(!html.includes(toc)||!html.includes('<section class="instant">'))throw Error('Missing existing reading controls '+file);
  html=html.replace(toc,withId).replace('<section class="instant">','<section class="instant" id="doc-nhanh">');
 }
 const warning=html.match(/<(?:aside|section)\b[^>]*id="di-kham"[^>]*><h2>([^<]+)<\/h2>/)?.[1];
 if(!warning)throw Error('Missing safety heading '+file);
 const nav='<nav class="article-quick-nav" data-article-experience aria-label="Đi nhanh trong bài"><a href="#doc-nhanh">Đọc nhanh</a><a class="article-safety-jump" href="#di-kham">'+warning+'</a><a href="#muc-luc-bai-viet">Mục lục</a><a href="#related-title-'+esc(a.id)+'">Bài liên quan</a></nav>';
 // Đưa “Đọc nhanh” lên trước hàng nút lưu, sao chép, chia sẻ.
 const tools=html.match(/<div class="readTools">[\s\S]*?<input [^>]*readonly>/)?.[0],instant=html.match(/<section class="instant"[\s\S]*?<\/section>/)?.[0];
 if(!tools||!instant)throw Error('Missing reading tools '+file);
 html=html.replace(tools,'').replace(instant,()=>instant+tools);
 html=html.replace(bodyStart,bodyStart+nav);
 html=addIllustration(html,a.id).replace('</header><div class="article-body',textSize+'</header><div class="article-body');
 if(!html.includes('class="co-chu"'))throw Error('Missing article header '+file);
 const relatedEnd=html.match(/<section class="article-related"[^>]*>[\s\S]*?<\/section>/)?.[0];
 if(!relatedEnd)throw Error('Missing related '+file);
 const category='<p class="article-category-more"><a href="../chu-de/'+esc(a.cat)+'.html">Xem thêm bài trong chuyên đề</a></p>';
 html=html.replace(relatedEnd,relatedEnd.replace('</section>',category+'</section>'));
 html=html.replace(/<(aside|section)\b[^>]*id="di-kham"[\s\S]*?<\/\1>/,callable115);
 return html.replace('</head>',textSizeHead+'<link rel="stylesheet" href="../article-experience.css?v=7"></head>').replace('</body>','<script type="module" src="../article-experience.mjs?v=2"></script></body>');
}
