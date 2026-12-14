import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const root=new URL('../',import.meta.url);
const origin='https://dong-hanh-cung-me-va-be.frozengrape33.chatgpt.site';
const ogImage=origin+'/images/bs-dang-tien-long.jpeg';
const pages={
 'index.html':{path:'/',type:'website',index:true},
 'kien-thuc.html':{path:'/kien-thuc',type:'website',index:true},
 'phong-kham-phuc-an.html':{path:'/phong-kham-phuc-an',type:'website',index:true},
 'bach-phan-vi.html':{path:'/bach-phan-vi',type:'website',index:true},
 'dem-cu-dong-thai.html':{path:'/dem-cu-dong-thai',type:'article',index:true},
 'duong-huyet-thai-ky.html':{path:'/duong-huyet-thai-ky',type:'article',index:true},
 'chuan-bi-sinh.html':{path:'/chuan-bi-sinh',type:'article',index:true},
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

const clean=s=>s.replace(/<link rel="canonical"[^>]*>\s*/g,'')
 .replace(/<link rel="sitemap"[^>]*>\s*/g,'')
 .replace(/<meta (?:property|name)="(?:og:[^"]+|twitter:[^"]+)"[^>]*>\s*/g,'')
 .replace(/<script type="application\/ld\+json" data-site-seo>[\s\S]*?<\/script>\s*/g,'')
 .replace(/<script type="module" src="(?:\.\.\/|\.\/)site-events\.mjs(?:\?v=[^"]+)?" data-site-events><\/script>\s*/g,'');
const attr=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c');

function schemaFor(file,title,description,url){
 if(file==='index.html')return {'@context':'https://schema.org','@type':'WebSite',name:'Đồng hành cùng mẹ và bé',url:origin+'/',description,inLanguage:'vi-VN',publisher:{'@type':'Person',name:'ThS. BSCKII Đặng Tiến Long'}};
 if(file==='phong-kham-phuc-an.html')return {'@context':'https://schema.org','@type':'MedicalClinic',name:'Phòng khám Sản phụ khoa Phúc An',url,address:{'@type':'PostalAddress',streetAddress:'293 Quang Trung',addressLocality:'Hà Đông',addressRegion:'Hà Nội',addressCountry:'VN'},telephone:'+84942396669',medicalSpecialty:'Obstetric',founder:{'@type':'Physician',name:'ThS. BSCKII Đặng Tiến Long'}};
 return {'@context':'https://schema.org','@type':file==='kien-thuc.html'||file.startsWith('chu-de/')?'CollectionPage':file==='bach-phan-vi.html'?'WebApplication':file.startsWith('dich-vu/')?'MedicalWebPage':'MedicalWebPage',name:title,url,description,inLanguage:'vi-VN',author:{'@type':'Physician',name:'ThS. BSCKII Đặng Tiến Long'},dateModified:'2026-12-14'};
}

export function applySiteFoundation(){
 const indexed=[];
 const allPages=discoverPages();
 for(const [file,cfg] of Object.entries(allPages)){
  const path=new URL('dist/'+file,root); if(!existsSync(path))continue;
  let html=clean(readFileSync(path,'utf8'));
  html=html.replace(/<img\b(?![^>]*\bdecoding=)([^>]*)>/g,'<img decoding="async"$1>');
  const title=html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.replace(/<[^>]+>/g,'').trim()||'Đồng hành cùng mẹ và bé';
  const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1]||'Kiến thức và công cụ đồng hành cùng mẹ và bé trong thai kỳ.';
  const url=origin+cfg.path;
  html=html.replace(/<meta name="robots" content="[^"]*">/,'<meta name="robots" content="'+(cfg.index?'index, follow, max-image-preview:large':'noindex, follow')+'">');
  const prefix=file.includes('/')?'../':'./';
  const social='<link rel="canonical" href="'+url+'">'+
   '<link rel="sitemap" type="application/xml" href="'+prefix+'sitemap.xml">'+
   '<meta property="og:locale" content="vi_VN"><meta property="og:type" content="'+cfg.type+'">'+
   '<meta property="og:site_name" content="Đồng hành cùng mẹ và bé"><meta property="og:title" content="'+attr(title)+'">'+
   '<meta property="og:description" content="'+attr(description)+'"><meta property="og:url" content="'+url+'">'+
   '<meta property="og:image" content="'+ogImage+'"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="1280">'+
   '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+attr(title)+'">'+
   '<meta name="twitter:description" content="'+attr(description)+'"><meta name="twitter:image" content="'+ogImage+'">'+
   '<script type="application/ld+json" data-site-seo>'+json(schemaFor(file,title,description,url))+'</script>';
  html=html.replace('</head>',social+'</head>');
  if(cfg.index){html=html.replace('</body>','<script type="module" src="'+prefix+'site-events.mjs?v=55" data-site-events></script></body>');indexed.push({url,lastmod:'2026-12-14'});}
  writeFileSync(path,html);
 }
 const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indexed.map(x=>'  <url><loc>'+x.url+'</loc><lastmod>'+x.lastmod+'</lastmod></url>').join('\n')+'\n</urlset>\n';
 writeFileSync(new URL('dist/sitemap.xml',root),sitemap);
 writeFileSync(new URL('dist/robots.txt',root),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
 console.log('Applied SEO, sharing metadata and sitemap to '+Object.keys(allPages).length+' pages.');
}

if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1])applySiteFoundation();
