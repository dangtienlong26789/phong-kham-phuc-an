import {holiday} from './holiday-notice.mjs';
import {readFileSync,writeFileSync} from 'node:fs';
import {responsiveClinicImages} from './responsive-clinic.mjs';
import {fileURLToPath} from 'node:url';
const dist=new URL('../dist/',import.meta.url);
const origin='https://dangtienlong.vn';
const clinic=origin+'/phong-kham-phuc-an.html';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c');
export const metadata={
 'index.html':{title:'Đồng hành cùng mẹ và bé | Bác sĩ sản phụ khoa Đặng Tiến Long, Hà Đông',description:'Cẩm nang thai kỳ của bác sĩ Đặng Tiến Long, Phòng khám Sản phụ khoa Phúc An, 293 Quang Trung, Hà Đông, Hà Nội: tính tuổi thai, lịch khám và đặt lịch.'},
 'phong-kham-phuc-an.html':{title:'Bác sĩ Đặng Tiến Long – Phòng khám Phúc An, Hà Đông',description:'ThS. BSCKII Đặng Tiến Long – Phòng khám Sản phụ khoa Phúc An, 293 Quang Trung, Hà Đông, Hà Nội. Xem lịch làm việc, dịch vụ và đặt lịch khám trực tuyến.'},
 'kien-thuc.html':{title:'Kiến thức thai kỳ và sau sinh | Đồng hành cùng mẹ và bé',description:'Thư viện kiến thức của bác sĩ Đặng Tiến Long: chuẩn bị mang thai, chăm sóc từng quý thai kỳ, siêu âm, sau sinh và trẻ sơ sinh.'}
};
export const libraryStyle='<style data-render-performance>@supports (content-visibility:auto){#knowledge-articles .knowledge-article:nth-child(n+9):not([hidden]):not(:target):not(:focus-within){content-visibility:auto;contain-intrinsic-block-size:auto 250px}}</style>';
export function optimizePage(html,file){
 const m=metadata[file];if(!m)return html;
 const title=esc(m.title),desc=esc(m.description);
 html=html.replace(/<title>[\s\S]*?<\/title>/,'<title>'+title+'</title>')
 .replace(/(<meta name="description" content=")[^"]*(")/,'$1'+desc+'$2')
 .replace(/(<meta property="og:title" content=")[^"]*(")/,'$1'+title+'$2')
 .replace(/(<meta property="og:description" content=")[^"]*(")/,'$1'+desc+'$2')
 .replace(/(<meta name="twitter:title" content=")[^"]*(")/,'$1'+title+'$2')
 .replace(/(<meta name="twitter:description" content=")[^"]*(")/,'$1'+desc+'$2');
 const schemaTag=/<script type="application\/ld\+json" data-site-seo>[\s\S]*?<\/script>/;
 const current=html.match(schemaTag)?.[0];if(!current)throw new Error('Missing schema for '+file);
 const schema=JSON.parse(current.replace(/^.*?>([\s\S]*)<\/script>$/,'$1'));
 schema.description=m.description;
 if(file==='index.html'){
  schema['@id']=origin+'/#website';
  schema.publisher={...schema.publisher,url:clinic};
 }
 if(file==='phong-kham-phuc-an.html'){
  html=responsiveClinicImages(html);
  schema['@id']=clinic+'#clinic';
  schema.image=[origin+'/images/bs-dang-tien-long.jpeg',origin+'/images/phong-kham-phuc-an.jpeg'];
  schema.openingHoursSpecification=[
   {'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday'],opens:'17:00',closes:'20:00'},
   {'@type':'OpeningHoursSpecification',dayOfWeek:['Saturday','Sunday'],opens:'07:00',closes:'12:00'}
  ];
  // Google hiểu mở 00:00 và đóng 00:00 là nghỉ cả ngày.
  schema.specialOpeningHoursSpecification=[{'@type':'OpeningHoursSpecification',validFrom:holiday.date,validThrough:holiday.date,opens:'00:00',closes:'00:00'}];
  delete schema.founder;
  html=html.replace(/<img\b[^>]*\bsrc="\.\/images\/bs-dang-tien-long\.jpeg"[^>]*>/,tag=>{
   const base=tag.replace(/\s+(?:srcset|sizes|fetchpriority|loading)="[^"]*"/g,'');
   return base.replace(/>$/,' srcset="./images/bs-dang-tien-long-520.jpg 520w, ./images/bs-dang-tien-long-860.jpg 860w, ./images/bs-dang-tien-long.jpeg 1280w" sizes="(max-width: 620px) 260px, 430px" fetchpriority="high" loading="eager">');
  });
 }
 if(file==='kien-thuc.html'){
  html=html.replace(/<style data-render-performance>[\s\S]*?<\/style>/g,'').replace('</head>',libraryStyle+'</head>');
 }
 return html.replace(schemaTag,'<script type="application/ld+json" data-site-seo>'+json(schema)+'</script>');
}
export function optimizeSitemap(s){
 return s.replace(/(<loc>https:\/\/dangtienlong\.vn\/(?:kien-thuc\.html)?<\/loc><lastmod>)[^<]+(<\/lastmod>)/g,(_,start,end)=>start+'2026-12-24'+end);
}
export function applySeoPerformance(){
 for(const file of Object.keys(metadata)){
  const url=new URL(file,dist);
  writeFileSync(url,optimizePage(readFileSync(url,'utf8'),file));
 }
 const map=new URL('sitemap.xml',dist);
 writeFileSync(map,optimizeSitemap(readFileSync(map,'utf8')));
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1])applySeoPerformance();
