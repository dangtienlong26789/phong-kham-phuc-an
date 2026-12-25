// Khối dịch vụ và chi phí trên trang chủ. Giá lấy từ content/prices.mjs nên chỉ cần sửa một nơi.
import {readFileSync,writeFileSync} from 'node:fs';
import {price} from '../content/prices.mjs';
const page=new URL('../dist/index.html',import.meta.url);
export const homeServices=[
 ['./dich-vu/kham-va-theo-doi-thai.html','Khám thai','Khám và tư vấn miễn phí'],
 ['./dich-vu/sieu-am-san-phu-khoa.html','Siêu âm thai','Từ '+price.early],
 ['./dich-vu/sang-loc-truoc-sinh.html','Xét nghiệm NIPT',price.nipt],
 ['./dich-vu/nghiem-phap-duong-huyet.html','Xét nghiệm tiểu đường thai kỳ',price.glucose],
 ['./dich-vu/tu-van-hiem-muon.html','Khám hiếm muộn','Khám và tư vấn miễn phí'],
 ['./dich-vu/kham-phu-khoa.html','Khám phụ khoa','Từ '+price.gynExam],
 ['./dich-vu/lam-ho-so-sinh.html','Hồ sơ sinh Bệnh viện Phụ Sản Hà Nội',price.birthFile],
 ['./phong-kham-phuc-an.html#bang-gia','Bảng giá đầy đủ','Siêu âm, xét nghiệm, dịch vụ']
];
const markup='<section class="section home-services" id="dich-vu" aria-labelledby="services-title"><div class="section-head"><h2 id="services-title">Dịch vụ tại Phúc An</h2><p>Khám thai và tư vấn miễn phí. Mẹ chỉ trả chi phí siêu âm, xét nghiệm và dịch vụ được thực hiện.</p></div><ul class="service-tiles">'+homeServices.map(([href,name,note])=>'<li><a href="'+href+'"><strong>'+name+'</strong><span>'+note+'</span></a></li>').join('')+'</ul></section>\n  ';
export function applyHomeServices(){
 let home=readFileSync(page,'utf8').replace(/<section class="section home-services"[\s\S]*?<\/section>\s*/g,'');
 const anchor='<section id="thai-ky"';
 if(!home.includes(anchor))throw new Error('Không thấy chỗ đặt khối dịch vụ trên trang chủ');
 writeFileSync(page,home.replace(anchor,()=>markup+anchor));
}
