import {articles} from '../content/knowledge-data.mjs';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const dist=new URL('../dist/',import.meta.url);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export const stages=[
 {id:'pre',title:'Chuẩn bị mang thai',subtitle:'Chuẩn bị sức khỏe, thụ thai và tiêm chủng',ids:['chuan-bi-mang-thai','xac-dinh-ngay-rung-trung','kham-tien-hon-nhan','lich-tiem-truoc-mang-thai','folic','khi-nao-kham-hiem-muon','bom-tinh-trung-iui','thu-tinh-trong-ong-nghiem-ivf']},
 {id:'q1',title:'Ba tháng đầu',subtitle:'Từ hai vạch đến sàng lọc đầu thai kỳ',ids:['thu-thai-hai-vach','xet-nghiem-ban-dau','folic','nipt','sang-loc-du-phong-tien-san-giat','nghen']},
 {id:'q2',title:'Ba tháng giữa',subtitle:'Siêu âm hình thái, xét nghiệm và theo dõi bé',ids:['sieu-am-hinh-thai','nghiem-phap-duong-huyet','thai-may','lich-tiem-thai-ky','hieu-sieu-am']},
 {id:'q3',title:'Ba tháng cuối',subtitle:'Theo dõi thai và chuẩn bị đón bé',ids:['thai-may','phan-biet-be-truon-con-go','ri-oi','tien-san-giat','chuan-bi-do-di-sinh-ha-noi','danh-gia-sinh-thuong-hay-mo']},
 {id:'labor',title:'Chuyển dạ và sinh con',subtitle:'Dấu hiệu chuyển dạ, vào viện và lựa chọn khi sinh',category:'chuyen-da',ids:['khi-nao-vao-vien-sinh','ba-giai-doan-chuyen-da','chuan-bi-do-di-sinh-ha-noi','chi-phi-di-sinh-ha-noi','giam-dau-chuyen-da-ngoai-mang-cung','mo-lay-thai-chu-dong-cap-cuu']},
 {id:'post',title:'Chăm sóc mẹ sau sinh',subtitle:'Hồi phục, cho con bú và sức khỏe tinh thần',ids:['cham-soc-sau-sinh-thuong','cham-soc-sau-sinh-mo','cuong-sua-tac-tia-sua-viem-vu','tram-cam-sau-sinh','tach-co-thang-bung-sau-sinh','tranh-thai-dai-han']},
 {id:'newborn',title:'Chăm sóc trẻ sơ sinh',subtitle:'Bú sữa, giấc ngủ, rốn và dấu hiệu bất thường',category:'so-sinh',ids:['cham-soc-ron-tre-so-sinh','tre-so-sinh-nhieu-ri-mat','be-bu-du','vang-da-so-sinh','giac-ngu-an-toan-so-sinh','dau-hieu-nguy-hiem-so-sinh']},
 {id:'gyn',title:'Sức khỏe phụ nữ và phụ khoa',subtitle:'Kinh nguyệt, khí hư, tầm soát và mãn kinh',category:'phu-khoa',ids:['khi-hu-ngua-am-dao','rong-kinh-ra-mau-bat-thuong','dau-bung-kinh','tam-soat-ung-thu-co-tu-cung','tien-man-kinh-va-man-kinh']}
];
export function stageMarkup(){
 return '<section class="section stage-guide" id="goi-y-giai-doan" aria-labelledby="stage-guide-title"><div class="section-head"><h2 id="stage-guide-title">Mẹ đang ở giai đoạn nào?</h2><p>Chọn giai đoạn của mẹ để xem những bài viết nên đọc trước.</p></div><div class="stage-guide-grid">'+stages.map(s=>{
  const cards=s.ids.map(id=>{
   const a=articles.find(x=>x.id===id);
   if(!a)throw new Error('Missing recommended article '+id);
   return '<li><a href="./bai-viet/'+esc(id)+'.html">'+esc(a.title)+'</a></li>';
  }).join('');
  const more=s.category?'<a class="stage-guide-all" href="./chu-de/'+esc(s.category)+'.html">Xem toàn bộ chuyên đề</a>':'<a class="stage-guide-all" href="./kien-thuc.html?giai-doan='+esc(s.id)+'#thu-vien-ket-qua">Xem tất cả bài phù hợp</a>';
  const schedule=['q1','q2','q3'].includes(s.id)?'<a class="stage-guide-all" href="./index.html#lich-kham">Tra cứu lịch khám theo tuổi thai</a>':'';
  return '<details class="stage-guide-card" name="stage-guide"><summary><span><strong>'+esc(s.title)+'</strong><span class="stage-guide-sub">'+esc(s.subtitle)+'</span></span></summary><div class="stage-guide-content"><h3>Bài nên đọc</h3><ul>'+cards+'</ul><div class="stage-guide-actions">'+more+schedule+'</div></div></details>';
 }).join('')+'</div><p class="stage-guide-note">Gợi ý để mẹ đọc thuận tiện hơn, không thay thế lịch theo dõi hay chỉ định riêng của bác sĩ.</p></section>';
}
export function applyStageGuide(){
 const libraryPath=new URL('kien-thuc.html',dist);
 const homePath=new URL('index.html',dist);
 if(!existsSync(libraryPath)||!existsSync(homePath))return;
 let library=readFileSync(libraryPath,'utf8');
 library=library.replace(/<section class="section stage-guide" id="goi-y-giai-doan"[\s\S]*?<\/section>/g,'').replace(/<link rel="stylesheet" href="\.\/stage-guide\.css\?v=1">/g,'');
 const anchor='<section class="section knowledge-search-top" id="thu-vien"';
 if(!library.includes(anchor))throw new Error('Missing library insertion point');
 library=library.replace(anchor,stageMarkup()+anchor).replace('</head>','<link rel="stylesheet" href="./stage-guide.css?v=1"></head>');
 writeFileSync(libraryPath,library);
 let home=readFileSync(homePath,'utf8').replace(/<p class="stage-guide-entry"[^>]*>[\s\S]*?<\/p>/g,'');
 const homeAnchor='<div class="home-knowledge-grid">';
 if(!home.includes(homeAnchor))throw new Error('Missing home knowledge insertion point');
 home=home.replace(homeAnchor,'<p class="stage-guide-entry" style="margin:0 0 1rem"><a class="button secondary" href="./kien-thuc.html#goi-y-giai-doan">Chọn giai đoạn của mẹ</a></p>'+homeAnchor);
 writeFileSync(homePath,home);
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1])applyStageGuide();
