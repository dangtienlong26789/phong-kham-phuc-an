import {decemberArticles} from '../content/december.mjs';
import {commonArticles} from '../content/common-questions.mjs';
import {winterArticles} from '../content/winter.mjs';
import {tetArticles} from '../content/tet.mjs';
import {safetyArticles} from '../content/safety.mjs';
import {gynArticles} from '../content/gynecology.mjs';
import {followupArticles} from '../content/art-followup.mjs';
import {breastfeedingArticles} from '../content/breastfeeding.mjs';
import {artArticles} from '../content/art.mjs';
import {infertilityArticles} from '../content/infertility.mjs';
import {preconceptionArticles} from '../content/preconception.mjs';
import {newbornArticles} from '../content/newborn.mjs';
import {buildPageSearchIndex} from './search-pages.mjs';
import {applySeoPerformance} from './seo-performance.mjs';
import {applyMobileLibrary} from './library-mobile.mjs';
import {applyStageGuide} from './stage-guide.mjs';
import {prenatal} from '../content/prenatal.mjs';
import {early} from '../content/early.mjs';
import {laborBirthArticles} from '../content/labor-birth.mjs';
import {improveArticle} from './article-experience.mjs';
import {enhance,policy} from './reader.mjs';
import {headExtras} from './head-extras.mjs';
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const root=new URL('../',import.meta.url);
const origin='https://dangtienlong.vn';
const ogImage=origin+'/images/bs-dang-tien-long.jpeg';
const pages={
 'chinh-sach.html':{path:'/chinh-sach',type:'website',index:true},
 'index.html':{path:'/',type:'website',index:true},
 'kien-thuc.html':{path:'/kien-thuc',type:'website',index:true},
 'phong-kham-phuc-an.html':{path:'/phong-kham-phuc-an',type:'website',index:true},
 'bach-phan-vi.html':{path:'/bach-phan-vi',type:'website',index:true},
 'dem-cu-dong-thai.html':{path:'/dem-cu-dong-thai',type:'article',index:true},
 'duong-huyet-thai-ky.html':{path:'/duong-huyet-thai-ky',type:'article',index:true},
 'chuan-bi-sinh.html':{path:'/chuan-bi-sinh',type:'article',index:true},
 'mua-dong.html':{path:'/mua-dong',type:'article',index:true},
 'tet.html':{path:'/tet',type:'article',index:true},
 'so-theo-doi.html':{path:'/so-theo-doi',type:'website',index:false},
 'tim-kiem.html':{path:'/tim-kiem',type:'website',index:false}
};

function discoverPages(){
 const found={...pages};
 for(const dir of ['bai-viet','chu-de','dich-vu']){
  const folder=new URL('dist/'+dir+'/',root);if(!existsSync(folder))continue;
  for(const file of readdirSync(folder).filter(x=>x.endsWith('.html'))){
   const key=dir+'/'+file;
   found[key]={path:'/'+dir+'/'+file.replace(/\.html$/,''),type:dir==='bai-viet'?'article':'website',index:true};
  }
 }
 return found;
}

const clean=s=>s.replace(/<script type="application\/ld\+json" data-site-crumbs>[\s\S]*?<\/script>/g,'').replace(/<link rel="canonical"[^>]*>\s*/g,'')
 .replace(/<link rel="sitemap"[^>]*>\s*/g,'')
 .replace(/<meta (?:property|name)="(?:og:[^"]+|twitter:[^"]+)"[^>]*>\s*/g,'')
 .replace(/<script type="application\/ld\+json" data-site-seo>[\s\S]*?<\/script>\s*/g,'')
 .replace(/<script type="module" src="(?:\.\.\/|\.\/)site-events\.mjs(?:\?v=[^"]+)?" data-site-events><\/script>\s*/g,'');
const attr=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c');

const safetyDate=file=>[...safetyArticles,...[...gynArticles,...prenatal,...decemberArticles].filter(a=>a.batch==='dec25')].find(a=>file==='bai-viet/'+a.id+'.html')?.sourceDate.split('/').reverse().join('-');
const articleDate=file=>safetyDate(file)||(file==='bai-viet/nghet-mui-viem-mui-khi-mang-thai.html'||[...winterArticles,...tetArticles,...safetyArticles].some(a=>file==='bai-viet/'+a.id+'.html')?'2026-12-24':[...gynArticles,...commonArticles].some(a=>file==='bai-viet/'+a.id+'.html')?'2026-12-19':[...laborBirthArticles,...newbornArticles,...breastfeedingArticles,...preconceptionArticles,...infertilityArticles,...artArticles,...followupArticles].some(a=>file==='bai-viet/'+a.id+'.html')?'2026-12-18':['organs12','thoraco10','placenta12','diagnostics8','faq10','pregnancy13'].includes(prenatal.find(a=>file==='bai-viet/'+a.id+'.html')?.batch)||['bai-viet/thieu-mau.html','bai-viet/sinh-non.html'].includes(file)?'2026-12-18':prenatal.some(a=>a.batch&&file==='bai-viet/'+a.id+'.html')?'2026-12-17':'2026-12-16');
// Đường dẫn phân cấp cho Google, lấy từ thanh đường dẫn có sẵn trong trang.
function crumbSchema(html,file,url){
 const nav=html.match(/<nav class="breadcrumbs"[^>]*>([\s\S]*?)<\/nav>/)?.[1];if(!nav||!file.includes('/'))return '';
 const text=x=>x.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').trim();
 const items=[...nav.matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/g)].map(([,href,name])=>({name:text(name),item:new URL(href,url).href.replace(/\/index\.html$/,'/')}));
 items.push({name:text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]||''),item:url});
 return '<script type="application/ld+json" data-site-crumbs>'+json({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,...x}))})+'</script>';
}
function schemaFor(file,title,description,url,modified){
 if([...early,...prenatal,...laborBirthArticles,...newbornArticles,...breastfeedingArticles,...preconceptionArticles,...infertilityArticles,...artArticles,...followupArticles,...decemberArticles,...gynArticles,...commonArticles,...winterArticles,...tetArticles,...safetyArticles].some(a=>file==='bai-viet/'+a.id+'.html'))return {'@context':'https://schema.org','@type':'MedicalWebPage',name:title,url,description,inLanguage:'vi-VN',datePublished:articleDate(file),dateModified:modified,isPartOf:{'@type':'WebSite',name:'Đồng hành cùng mẹ và bé',url:origin+'/'}};
 if(file==='chinh-sach.html')return {'@context':'https://schema.org','@type':'WebPage',name:title,url,description,inLanguage:'vi-VN',dateModified:'2026-12-16'};
 if(file==='index.html')return {'@context':'https://schema.org','@type':'WebSite',name:'Đồng hành cùng mẹ và bé',url:origin+'/',description,inLanguage:'vi-VN',publisher:{'@type':'Person',name:'ThS. BSCKII Đặng Tiến Long'}};
 if(file==='phong-kham-phuc-an.html')return {'@context':'https://schema.org','@type':'MedicalClinic',name:'Phòng khám Sản phụ khoa Phúc An',url,address:{'@type':'PostalAddress',streetAddress:'293 Quang Trung',addressLocality:'Hà Đông',addressRegion:'Hà Nội',addressCountry:'VN'},telephone:'+84942396669',medicalSpecialty:'Obstetric',founder:{'@type':'Physician',name:'ThS. BSCKII Đặng Tiến Long'}};
 return {'@context':'https://schema.org','@type':file==='kien-thuc.html'||file.startsWith('chu-de/')?'CollectionPage':file==='bach-phan-vi.html'?'WebApplication':file.startsWith('dich-vu/')?'MedicalWebPage':'MedicalWebPage',name:title,url,description,inLanguage:'vi-VN',author:{'@type':'Physician',name:'ThS. BSCKII Đặng Tiến Long'},dateModified:file.startsWith('dich-vu/')?'2026-12-25':['mua-dong.html','tet.html','chu-de/dinh-duong.html','chu-de/hoi-dap.html'].includes(file)||file==='chu-de/benh-ly.html'?'2026-12-24':['kien-thuc.html','chu-de/phu-khoa.html'].includes(file)?'2026-12-19':file==='chu-de/hiem-muon.html'?'2026-12-18':'2026-12-16'};
}

export function applySiteFoundation(){
 policy();
 applyStageGuide();
 if(readFileSync(new URL("dist/kien-thuc.html",root),"utf8").includes('class="knowledge-article content-card"'))applyMobileLibrary();
 const indexed=[];
 const allPages=discoverPages();
 for(const [file,cfg] of Object.entries(allPages)){
  const path=new URL('dist/'+file,root); if(!existsSync(path))continue;
  let html=clean(readFileSync(path,'utf8'));
  html=html.replace(/<img\b(?![^>]*\bdecoding=)([^>]*)>/g,'<img decoding="async"$1>');
  const title=html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.replace(/<[^>]+>/g,'').trim()||'Đồng hành cùng mẹ và bé';
  const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1]||'Kiến thức và công cụ đồng hành cùng mẹ và bé trong thai kỳ.';
  const url=origin+(file==="index.html"?"/":"/"+file);
  html=html.replace(/<meta name="robots" content="[^"]*">/,'<meta name="robots" content="'+(cfg.index?'index, follow, max-image-preview:large':'noindex, follow')+'">');
  const prefix=file.includes('/')?'../':'./';
  html=headExtras(enhance(html,file,prefix),prefix);
  html=improveArticle(html,file);
  // Các bài dùng khuôn đọc chung được trình bày lại ngày 24/12/2026.
  const modified=html.includes('class="pilot"')?safetyDate(file)||'2026-12-24':articleDate(file);
  const social='<link rel="canonical" href="'+url+'">'+
   '<link rel="sitemap" type="application/xml" href="'+prefix+'sitemap.xml">'+
   '<meta property="og:locale" content="vi_VN"><meta property="og:type" content="'+cfg.type+'">'+
   '<meta property="og:site_name" content="Đồng hành cùng mẹ và bé"><meta property="og:title" content="'+attr(title)+'">'+
   '<meta property="og:description" content="'+attr(description)+'"><meta property="og:url" content="'+url+'">'+
   '<meta property="og:image" content="'+ogImage+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="1280">'+
   '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+attr(title)+'">'+
   '<meta name="twitter:description" content="'+attr(description)+'"><meta name="twitter:image" content="'+ogImage+'">'+
   '<script type="application/ld+json" data-site-seo>'+json(schemaFor(file,title,description,url,modified))+'</script>'+crumbSchema(html,file,url);
  html=html.replace('</head>',social+'</head>');
  if(cfg.index){html=html.replace('</body>','<script type="module" src="'+prefix+'site-events.mjs?v=62" data-site-events></script></body>');indexed.push({url,lastmod:file.startsWith('dich-vu/')?'2026-12-25':['mua-dong.html','tet.html','chu-de/dinh-duong.html','chu-de/hoi-dap.html','chu-de/benh-ly.html'].includes(file)?'2026-12-24':['kien-thuc.html','chu-de/phu-khoa.html','chu-de/hoi-dap.html','chu-de/tranh-thai.html','index.html'].includes(file)?'2026-12-19':['chu-de/xet-nghiem.html','chu-de/benh-ly.html','chu-de/chuyen-da.html','chu-de/tien-hon-nhan.html','chu-de/hiem-muon.html','index.html'].includes(file)?'2026-12-18':modified});}
  writeFileSync(path,html);
 }
 const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indexed.map(x=>'  <url><loc>'+x.url+'</loc><lastmod>'+x.lastmod+'</lastmod></url>').join('\n')+'\n</urlset>\n';
 writeFileSync(new URL('dist/sitemap.xml',root),sitemap);
 writeFileSync(new URL('dist/robots.txt',root),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
 applySeoPerformance();
 buildPageSearchIndex();
 console.log('Applied SEO, sharing metadata and sitemap to '+Object.keys(allPages).length+' pages.');
}

if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1])applySiteFoundation();
