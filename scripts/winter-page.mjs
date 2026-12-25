// Trang tổng hợp "Mẹ bầu khỏe mùa đông" (mua-dong.html), dùng lại bảng và nội dung trong content/winter.mjs.
import {articles} from '../content/knowledge-data.mjs';
import {compareStyle,compareTable} from './pilot.mjs';
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const groups=[
 ['Mẹ đang có triệu chứng',['cam-lanh-khi-mang-thai','ho-dau-hong-khi-mang-thai','cum-va-sot-thai-ky','nghet-mui-viem-mui-khi-mang-thai','covid-19-thai-ky','thuoc-cam-thuoc-ho-khi-mang-thai']],
 ['Phòng bệnh cho mẹ và bé',['vaccine-cum','vaccine-tdap','vaccine-rsv']]
];
const get=id=>{const a=articles.find(x=>x.id===id);if(!a)throw Error('Thiếu bài '+id);return a;};
const card=a=>'<article class="content-card"><h3><a href="./bai-viet/'+a.id+'.html">'+esc(a.title)+'</a></h3><p>'+esc(a.summary)+'</p></article>';
export const cards=groups=>groups.map(([label,ids],i)=>'<section class="section" id="nhom-'+(i+1)+'"><h2>'+esc(label)+'</h2><div class="content-grid">'+ids.map(id=>card(get(id))).join('')+'</div></section>').join('');
export function seasonPage({crumb,h1,lead,title,description,body},rawHeader,rawFooter){
 const local=s=>s.replace(/href="#(thai-ky|lich-kham|canh-bao)"/g,'href="./index.html#$1"');
 return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="index, follow"><meta name="description" content="'+esc(description)+'"><meta name="theme-color" content="#edf5f2"><title>'+esc(title)+'</title><link rel="stylesheet" href="./pregnancy.css"><link rel="stylesheet" href="./knowledge.css?v=32"><link rel="stylesheet" href="./content-pages.css?v=4">'+compareStyle+'<style>.winter .section{margin:2rem 0}.winter .section h2{margin:0 0 .8rem;font-size:clamp(1.3rem,3vw,1.7rem);line-height:1.3}.winter .compare{background:#fff}.winter .content-card{padding:1.1rem 1.2rem;background:#fff;border:1px solid var(--line);border-radius:16px}.winter .attention ul{margin:.4rem 0 0;padding-left:1.2rem}.winter .content-card h3{margin:0 0 .4rem;font-size:1.12rem}</style></head><body><a class="skip" href="#noi-dung">Đến nội dung chính</a>'+local(rawHeader)+
 '<main class="shell content-page winter" id="noi-dung"><nav class="breadcrumbs" aria-label="Đường dẫn"><a href="./index.html">Trang chủ</a><span>›</span><a href="./kien-thuc.html">Thư viện</a><span>›</span><span>'+esc(crumb)+'</span></nav>'+
 '<section class="cluster-head"><h1>'+esc(h1)+'</h1><p>'+esc(lead)+'</p></section>'+body+
 '<aside class="article-booking"><div><h2>Đặt lịch khám thường quy tại Phúc An</h2><p>Có dấu hiệu cấp cứu, mẹ đến bệnh viện gần nhất, không chờ lịch hẹn.</p></div><a class="button primary booking-cta" href="./phong-kham-phuc-an.html#dat-lich">Đặt lịch khám</a></aside></main>'+local(rawFooter)+'</body></html>';
}
export function buildWinter(rawHeader,rawFooter){
 const table=get('cam-lanh-khi-mang-thai').extra.table;
 return seasonPage({crumb:'Mùa đông',h1:'Mẹ bầu khỏe mùa đông',lead:'Hắt hơi, sổ mũi, ho hay sốt: xem mẹ đang gặp tình huống nào và nên làm gì trước.',title:'Mẹ bầu khỏe mùa đông: cảm lạnh, cúm, ho và thuốc cảm',
  description:'Mẹ bầu bị cảm lạnh, cúm, ho, sổ mũi trong mùa đông: bảng phân biệt nhanh, dấu hiệu cần đi khám, thuốc cần tránh và vaccine nên hỏi.',
  body:'<section class="section" id="di-kham"><aside class="attention urgent-attention"><h2>Khi nào không nên chờ?</h2><ul><li><strong>Gọi <a href="tel:115">115</a> hoặc đến cấp cứu:</strong> khó thở, đau ngực, tím tái, lơ mơ, ngất, ho ra nhiều máu.</li><li><strong>Đến cơ sở sản khoa ngay:</strong> ra máu, rỉ ối, đau bụng nhiều, thai máy giảm.</li><li><strong>Đi khám ngay trong ngày:</strong> sốt từ 38°C, kể cả khi uống thuốc đã hạ sốt.</li><li><strong>Gọi bác sĩ ngay:</strong> nghi cúm, dù chưa sốt.</li></ul></aside></section>'+
  '<section class="section" id="phan-biet"><h2>'+esc(table.title)+'</h2>'+compareTable(table,esc)+'</section>'+
 cards(groups)+
  '<section class="section" id="phong-benh"><h2>Giảm nguy cơ mắc bệnh mỗi ngày</h2><ul><li>Rửa tay với xà phòng, nhất là khi vừa về nhà và trước khi ăn.</li><li>Đeo khẩu trang ở nơi đông người, bệnh viện và khi nhà có người ốm.</li><li>Mở cửa thông khí mỗi ngày, tránh khói thuốc và không đốt than sưởi trong phòng kín.</li><li>Mang sổ tiêm khi khám thai để kiểm tra vaccine cúm, Tdap và RSV.</li></ul></section>'},rawHeader,rawFooter);
}
