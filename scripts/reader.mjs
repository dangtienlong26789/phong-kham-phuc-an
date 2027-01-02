import {decemberArticles} from '../content/december.mjs';
import {safetyArticles as safety} from '../content/safety.mjs';
import {gynArticles} from '../content/gynecology.mjs';
import {prenatal} from '../content/prenatal.mjs';
const safetyArticles=[...safety,...[...gynArticles,...prenatal,...decemberArticles].filter(a=>a.batch==='dec25')];
import {early} from '../content/early.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
const dist=new URL('../dist/',import.meta.url);
const magnifier='M17 10.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0z M15.5 15.5 20 20';
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const calendar='M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M9 15l2 2 4-4';
const chat='M3 4h18v13H9l-6 4z M8 10h8 M8 13h5';
const tools=[
 ['dem-cu-dong-thai','Đếm cử động thai','M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z'],
 ['duong-huyet-thai-ky','Nhật ký đường huyết','M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z M9 15q0 2 2 3'],
 ['so-theo-doi','Sổ theo dõi thai kỳ',calendar,'so-me-bau'],
 ['chuan-bi-sinh','Chuẩn bị đi sinh','M3 7h18v14H3z M8 7V3h8v4 M8 7v14 M16 7v14'],
 ['bach-phan-vi','Bách phân vị thai','M4 3v17h17 M7 15l5-6 3 2 5-7','cong-cu'],
 ['phong-kham-phuc-an','Bác sĩ và phòng khám','M4 21V4h16v17 M2 21h20 M9 21v-6h6v6 M9 9h6 M12 6v6','phong-kham']
];
export function policy(){
 const home=readFileSync(new URL('index.html',dist),'utf8');
 const header=home.match(/<header class="header"[^>]*>[\s\S]*?<\/header>/)[0].replaceAll('href="#','href="./index.html#');
 const footer=home.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0].replace('href="#canh-bao"','href="./index.html#canh-bao"');
 const body=readFileSync(new URL('../content/policy.html',import.meta.url),'utf8');
 writeFileSync(new URL('chinh-sach.html',dist),'<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index, follow"><title>Thông tin y khoa và quyền riêng tư · Phúc An</title><meta name="description" content="Cách biên soạn tài liệu, phạm vi sử dụng công cụ, quyền riêng tư và cách liên hệ Phúc An."><link rel="stylesheet" href="./pregnancy.css"><link rel="stylesheet" href="./clinic.css"></head><body><a class="skip" href="#noi-dung">Đến nội dung chính</a>'+header+body+footer+'</body></html>');
}
// Hàng nút trên điện thoại. Trang chủ, trang tìm kiếm và trang 404 để sẵn ô tìm kiếm.
const searchOpen=['index.html','tim-kiem.html','404.html'];
export function compactHeader(s,file,prefix){
 if(!s.includes('<header class="header"'))return s;
 s=s.replace(/<div class="head-tools">[\s\S]*?<\/div>/,'').replace(/<script data-head-js>[\s\S]*?<\/script>/,'').replace(/<script type="module" src="[^"]*site-header\.mjs[^"]*"><\/script>/,'');
 const alert=(file==='index.html'?'':prefix+'index.html')+'#canh-bao';
 const tools='<div class="head-tools"><a class="head-alert" href="'+alert+'" aria-label="Dấu hiệu cảnh báo">Cảnh báo</a><button type="button" data-head="tim" aria-expanded="false" aria-controls="tim-toan-trang" aria-label="Tìm kiếm">'+icon(magnifier)+'</button><button type="button" data-head="menu" aria-expanded="false" aria-controls="menu-chinh">'+icon('M4 7h16 M4 12h16 M4 17h16')+'Menu</button></div>';
 s=s.replace(/<a class="nav-clinic"[^>]*>[^<]*<\/a>/g,'').replace('<a class="nav-alert"',()=>'<a class="nav-clinic" href="'+prefix+'phong-kham-phuc-an.html">Phòng khám</a><a class="nav-clinic" href="'+prefix+'phong-kham-phuc-an.html#bang-gia">Bảng giá</a><a class="nav-alert"');
 return s.replace(/<header class="header"[^>]*>/,'<header class="header"'+(searchOpen.includes(file)?' data-tim-san':'')+'>')
  .replace(/<nav (?:id="menu-chinh" )?aria-label="Điều hướng chính">/,tools+'<nav id="menu-chinh" aria-label="Điều hướng chính">')
  .replace(/<form (?:id="tim-toan-trang" )?class="site-search shell"/,'<form id="tim-toan-trang" class="site-search shell"')
  .replace('</head>','<script data-head-js>document.documentElement.classList.add("js")</script></head>')
  .replace('</body>','<script type="module" src="'+prefix+'site-header.mjs?v=2"></script></body>');
}
export function enhance(s,file,prefix){
 s=compactHeader(s,file,prefix);
 if(prefix==='../')s=s.replaceAll('action="./tim-kiem.html"','action="../tim-kiem.html"').replace(/href="#(thai-ky|lich-kham|canh-bao)"/g,'href="../index.html#$1"');
 if(file==='index.html'){
  if(!s.includes('href="./kien-thuc.html#thai-ky-som"'))s=s.replace('bộ lọc theo chủ đề, quý thai kỳ.</p>', 'bộ lọc theo chủ đề, quý thai kỳ.</p><p><a href="./kien-thuc.html#thai-ky-som"><strong>Thai kỳ sớm · Từ hai vạch đến lần siêu âm đầu →</strong></a></p>');
  if(!s.includes('href="./kien-thuc.html#sieu-am-truoc-sinh"'))s=s.replace('bộ lọc theo chủ đề, quý thai kỳ.</p>', 'bộ lọc theo chủ đề, quý thai kỳ.</p><p><a href="./kien-thuc.html#sieu-am-truoc-sinh"><strong>Siêu âm và chẩn đoán trước sinh →</strong></a></p>');
  const cards=tools.map(([slug,title,path,id])=>'<a '+(id?'id="'+id+'" ':'')+'href="./'+slug+'.html">'+icon(path)+'<span>'+title+'</span></a>').join('');
  s=s.replace(/<section class="section" id="thuc-hanh">[\s\S]*?(?=<section class="section sources" id="nguon">)/,'<section class="section" id="thuc-hanh"><div class="section-head"><p class="kicker">05 · Tra cứu nhanh</p><h2>Công cụ và phòng khám</h2></div><div class="quick-tools">'+cards+'</div></section>\n  ');
  s=s.replace('Từng tuần một, cùng mẹ an tâm','Đồng hành cùng mẹ và bé').replace('Biết mình đang ở tuần thai nào, chuẩn bị các mốc khám quan trọng và nhận biết khi nào cần gặp bác sĩ.','Tính tuổi thai, xem lịch khám và nhận biết dấu hiệu cần đi khám ngay.').replace('Theo dõi thai kỳ của mẹ</a>','Tính tuổi thai</a>');
 }
 if(file==='kien-thuc.html')s=s.replace('Nội dung tổng hợp 10/12/2026, chưa thay thế khám và tư vấn cá nhân hóa.', 'Xem ngày tổng hợp nguồn trong từng bài. Thông tin tham khảo không thay thế tư vấn riêng.');
 if(file.startsWith('bai-viet/')){
  const date=s.match(/Ngày tổng hợp nguồn: (\d{2}\/\d{2}\/\d{4})/)?.[1];
  s=s.replace(/<a class="source-jump" href="#tai-lieu">[^<]*<\/a>/,'<a class="source-jump" href="#tai-lieu">Nguồn tổng hợp ngày '+date+'</a>');
  if(!date)throw Error('Missing source date for '+file);
  s=s.replace(/<span>Cập nhật [^<]+<\/span><span>ThS. BSCKII Đặng Tiến Long<\/span>/,'<span>Tác giả · ThS. BSCKII Đặng Tiến Long</span><a class="source-jump" href="#tai-lieu">Nguồn tổng hợp ngày '+date+'</a>').replace('<div class="article-sources">','<div class="article-sources" id="tai-lieu">');
  s=s.replace(/<p class="editor-note">[\s\S]*?<\/p>/g,'').replace('<h3>Nguồn tham khảo</h3>', '<h3>Nguồn tham khảo</h3><p class="editor-note">Cập nhật trình bày và liên kết ngày <time datetime="2026-12-16">16/12/2026</time> · <a href="../chinh-sach.html#bien-tap">Cách biên tập và góp ý</a></p>');
  if(s.includes('class="pilot"')){const own=safetyArticles.find(a=>file==='bai-viet/'+a.id+'.html')?.sourceDate||'24/12/2026';s=s.replace('2026-12-16">16/12/2026',own.split('/').reverse().join('-')+'">'+own);}
  if([...early,...prenatal].some(a=>file==='bai-viet/'+a.id+'.html'))s=s.replace('Tác giả · ThS. BSCKII Đặng Tiến Long','Thư viện · Đồng hành cùng mẹ và bé');
 }
 if(file!=='index.html')s=s.replace('index.html#thai-ky">Thai kỳ của tôi</a>','index.html#thai-ky">Thai kỳ</a>');
 s=s.replace(/<link rel="stylesheet" data-reader[^>]*>/g,'').replace('</head>','<link rel="stylesheet" data-reader href="'+prefix+'reader.css?v=85"></head>');
 s=s.replace(/<nav class="policy-links shell"[\s\S]*?<\/nav>/g,'').replace(/<nav class="care-bar"[\s\S]*?<\/nav>/g,'').replaceAll(' · Phiên bản 3.3','');
 const info=prefix+'chinh-sach.html';
 // Trang phòng khám đã có hướng dẫn đặt lịch, nên nút ở thanh dưới mở thẳng trang chọn giờ.
 const booking=file==='phong-kham-phuc-an.html'?'https://cal.com/phongkhamphucan/dat-lich-kham':prefix+'phong-kham-phuc-an.html#dat-lich';
 return s.replace('</footer>','<nav class="policy-links shell" aria-label="Thông tin website"><a href="'+info+'#bien-tap">Biên tập y khoa</a><a href="'+info+'#bao-mat">Quyền riêng tư</a><a href="'+info+'#pham-vi">Giới hạn sử dụng</a></nav></footer><nav class="care-bar" aria-label="Thao tác nhanh"><a href="'+prefix+'tim-kiem.html" data-tim-nhanh aria-label="Tìm kiếm">'+icon(magnifier)+'Tìm</a><a href="tel:0942396669" aria-label="Gọi phòng khám">'+icon('M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z')+'Gọi</a><a href="https://zalo.me/0942396669" target="_blank" rel="noopener noreferrer">'+icon(chat)+'Zalo</a><a href="'+booking+'">'+icon(calendar)+'Đặt lịch khám</a></nav>');
}
