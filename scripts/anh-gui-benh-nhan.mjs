// Tạo các ảnh gửi bệnh nhân và lịch khám khổ A4 để in vào images/gui-benh-nhan/. Chạy một phần: thêm tên ảnh vào cuối lệnh. Giá lấy từ content/prices.mjs và content/service-pages.mjs.
// Các thư viện này không nằm trong kho. Chuẩn bị một thư mục riêng rồi chỉ đường dẫn tới đó:
//   mkdir /tmp/anh && cd /tmp/anh && npm init -y && npm i @fontsource/baloo-2 @fontsource/be-vietnam-pro qrcode
//   LIB=/tmp/anh node scripts/anh-gui-benh-nhan.mjs      (cần Playwright và Chromium)
import {readFileSync,mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {price} from '../content/prices.mjs';
import {services} from '../content/service-pages.mjs';
const lib=process.env.LIB;if(!lib)throw Error('Thiếu LIB: xem hướng dẫn ở đầu tệp.');
const QR=createRequire(lib+'/x.js')('qrcode'),{chromium}=createRequire('/')('playwright');
const root=new URL('../',import.meta.url),out=new URL('images/gui-benh-nhan/',root);mkdirSync(out,{recursive:true});
const p=price;
const b=f=>readFileSync(f).toString('base64');const F=lib+'/node_modules/@fontsource/';
const face=(n,d,w)=>['vietnamese','latin-ext','latin'].map(s=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/woff2;base64,${b(F+d+'/files/'+d+'-'+s+'-'+w+'-normal.woff2')});unicode-range:${s==='vietnamese'?'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB':s==='latin-ext'?'U+0100-0101,U+0104-010F,U+2C60-2C7F':'U+0000-00FF,U+2013-2014,U+2018-201D,U+2022,U+00B7'}}`).join('');
const fonts=face('Baloo','baloo-2',700)+face('Baloo','baloo-2',800)+face('BV','be-vietnam-pro',400)+face('BV','be-vietnam-pro',500)+face('BV','be-vietnam-pro',600)+face('BV','be-vietnam-pro',700);
const logo=b(fileURLToPath(new URL('logo.png',out)));
const style=height=>`
*{box-sizing:border-box;margin:0;padding:0}body{width:1080px;height:${height}px;font-family:BV;color:#173b3a;background:#e4f4f1;display:flex;flex-direction:column}
header{background:#fff;display:flex;align-items:center;gap:26px;padding:30px 52px 24px}header img{height:128px}.nm{font:800 46px/1.1 Baloo;color:#12807b}.nm b{color:#d93f87}.dr{font-size:26px;line-height:1.45;margin-top:4px}.dr b{font-weight:700}
.free{background:linear-gradient(110deg,#d93f87,#c22d74);color:#fff;padding:26px 52px 24px;display:flex;align-items:center;gap:34px}.big{font:800 104px/.95 Baloo;white-space:nowrap;padding-top:12px}.ft{font:700 50px/1.12 Baloo}.ft small{display:block;font:500 25px/1.4 BV;margin-top:6px}
main{flex:1;padding:24px 44px 20px;display:flex;flex-direction:column;justify-content:space-between}
.g{background:#fff;border-radius:26px;padding:16px 32px 10px}.g h2{font:700 36px/1.2 Baloo;color:#12807b}.r{display:flex;justify-content:space-between;align-items:center;gap:20px;border-top:2px solid #dceeeb;padding:9px 0;font-size:28px;line-height:1.35}.r b{font-weight:700;color:#c22d74;white-space:nowrap;font-size:30px}.r small{display:block;font-size:23px;color:#4a6765}
.n{font-size:23px;line-height:1.45;color:#3d5a58;padding:0 8px}
footer{background:#0f5f5a;color:#fff;padding:26px 52px 28px;display:flex;gap:34px;align-items:center}.i{flex:1}.i h3{font:700 38px/1.2 Baloo;margin-bottom:6px}.i p{font-size:27px;line-height:1.5}.i b{font-weight:700}.i .t{font:800 46px/1.2 Baloo;color:#ffd9e9}.q{text-align:center;font-size:23px;font-weight:600;line-height:1.35}.q div{background:#fff;border-radius:18px;padding:8px;width:206px;height:206px;margin:0 auto 8px}.q svg{width:190px;height:190px;display:block}`;
const row=(a,c,s='')=>`<div class="r"><span>${a}${s?`<small>${s}</small>`:''}</span><b>${c}</b></div>`;
const P=Object.fromEntries(services.find(x=>x.id==='sang-loc-truoc-sinh').packages.map(x=>[x[0],x[1]]));
const card=(n,t)=>{if(!P[n])throw n;return `<div class="k"><h2>${n}<span>${P[n]} đồng</span></h2><p>${t}</p></div>`};
const st=(n,h,t)=>`<div class="s"><i>${n}</i><div><h2>${h}</h2><p>${t}</p></div></div>`;
const header=`<header><img src="data:image/png;base64,${logo}"><div><div class="nm">Phòng khám <b>Sản phụ khoa</b> Phúc An</div><div class="dr"><b>ThS. BSCKII Đặng Tiến Long</b><br>Hiện công tác tại Bệnh viện Phụ Sản Hà Nội</div></div></header>`;
const photo=b(fileURLToPath(new URL('images/phong-kham-phuc-an.jpg',root)));
const BOOK='https://dangtienlong.vn/phong-kham-phuc-an.html#dat-lich';
const hours='<div class="h"><div><h2>Thứ 2 – Thứ 6</h2><b>17h – 20h</b></div><div><h2>Thứ 7, Chủ nhật</h2><b>7h – 12h</b></div></div>';
const hourCss=`.h{display:grid;grid-template-columns:1fr 1fr;gap:20px}.h div{background:#fff;border:4px solid #12807b;border-radius:26px;text-align:center;overflow:hidden}.h h2{background:#12807b;color:#fff;font:700 38px/1 Baloo;padding:15px 0 9px}.h b{display:block;font:800 76px/1 Baloo;color:#c22d74;padding:25px 0 13px;white-space:nowrap}.ph{background:url(data:image/jpeg;base64,${photo}) 40% 30%/cover;border-radius:26px}
footer .ad{font:700 36px/1.25 Baloo}footer .t.t{font-size:62px;line-height:1.15}`;
const images=[
 {name:'lich-kham',height:1080,url:BOOK,css:hourCss+`main{padding:22px 44px}.top{display:grid;grid-template-columns:470px 1fr;gap:20px;height:352px}.fr{background:linear-gradient(110deg,#d93f87,#c22d74);color:#fff;border-radius:26px;padding:0 30px;display:flex;flex-direction:column;justify-content:center;text-align:center}.fr i{font:800 92px/1 Baloo;white-space:nowrap;padding-top:14px}.fr span{font:700 46px/1.15 Baloo}footer{padding:20px 52px}.q div{margin-bottom:5px}`,body:`
<main><div class="top"><div class="ph"></div><div class="fr"><i>MIỄN PHÍ</i><span>Khám thai<br>và tư vấn</span></div></div>${hours}</main>
<footer><div class="i"><p>Hotline / Zalo</p><p class="t">0942 396 669</p><p class="ad">293 Quang Trung, Hà Đông, Hà Nội</p><p>dangtienlong.vn</p></div><div class="q"><div>@QR@</div>Đặt lịch, xem giá</div></footer>`},
 {name:'lich-kham-a4',height:1528,print:true,url:BOOK,css:hourCss+`main{padding:24px 44px 26px}h1{font:800 84px/1 Baloo;color:#12807b;text-align:center;padding-top:10px}.ph{height:352px;background-position:50% 30%}.h h2{font-size:44px}.h b{font-size:88px}.free{border-radius:26px;padding:20px 40px 16px}.free .big{font-size:96px}footer{padding:26px 52px}.q div{width:286px;height:286px}.q svg{width:270px;height:270px}.q{font-size:27px}footer .t.t{font-size:78px}.i p{font-size:32px}footer .i .ad{font-size:50px;line-height:1.15}`,body:`
<main><h1>Lịch khám</h1>${hours}<div class="ph"></div><section class="free"><div class="big">MIỄN PHÍ</div><div class="ft">Khám thai và tư vấn<small>Siêu âm, xét nghiệm và dịch vụ khác theo bảng giá.</small></div></section></main>
<footer><div class="i"><p>Hotline / Zalo</p><p class="t">0942 396 669</p><p class="ad">293 Quang Trung<br>Hà Đông, Hà Nội</p><p>dangtienlong.vn</p></div><div class="q"><div>@QR@</div>Quét mã để đặt lịch<br>và xem bảng giá</div></footer>`},
 {name:'bang-gia-phong-kham',height:2120,url:'https://dangtienlong.vn/phong-kham-phuc-an.html#dat-lich',css:``,body:`
<section class="free"><div class="big">MIỄN PHÍ</div><div class="ft">Khám thai và tư vấn<small>Mẹ chỉ trả chi phí siêu âm, xét nghiệm và dịch vụ được thực hiện.</small></div></section>
<main><div class="g"><h2>Siêu âm</h2>${row('Siêu âm thai dưới 11 tuần',p.early)}${row('Siêu âm thai từ 11 tuần',p.later)}${row('Siêu âm hình thái 4D',p.anatomy)}${row('Siêu âm phụ khoa',p.gynUltrasound)}${row('Siêu âm canh trứng',p.follicle)}</div>
<div class="g"><h2>Xét nghiệm và theo dõi thai</h2>${row('Nghiệm pháp đường huyết',p.glucose,'Đã gồm 3 lần lấy máu. Đến trước 9h sáng T7, CN')}${row('Monitoring sản khoa',p.ctg)}${row('Xét nghiệm NIPT','Từ 1.600.000 đồng','Không cần nhịn ăn. Hỏi phòng khám về ưu đãi hiện có')}</div>
<div class="g"><h2>Phụ khoa</h2>${row('Khám phụ khoa',p.gynExam)}${row('Khám phụ khoa và soi cổ tử cung',p.colposcopy)}${row('Soi dịch âm đạo',p.discharge)}${row('ThinPrep và HPV PCR (40 type)',p.cotest)}${row('PCR 12 bệnh lây qua đường tình dục',p.sti)}</div>
<div class="g"><h2>Hồ sơ sinh Bệnh viện Phụ Sản Hà Nội</h2>${row('Hồ sơ sinh, đã gồm xét nghiệm liên cầu B',p.birthFile)}<div class="r"><span style="font-size:24px;color:#3d5a58">Phòng khám làm hộ miễn phí, tiền hồ sơ gửi toàn bộ về bệnh viện. Chưa gồm siêu âm và monitoring.</span></div></div>
<p class="n">Giá tháng 12/2026, có thể thay đổi. Xét nghiệm khác: mẹ nhắn Zalo để hỏi giá.</p></main>
<footer><div class="i"><h3>Khám buổi tối và cuối tuần</h3><p>Thứ 2 – Thứ 6: <b>17:00 – 20:00</b><br>Thứ 7 – Chủ nhật: <b>07:00 – 12:00</b><br>293 Quang Trung, Hà Đông, Hà Nội</p><p class="t">Gọi / Zalo: 09423 96669</p></div><div class="q"><div>@QR@</div>Quét mã<br>đặt lịch khám</div></footer>`},
 {name:'bang-gia-nipt',height:1920,url:'https://dangtienlong.vn/dich-vu/sang-loc-truoc-sinh.html',css:`h1{font:800 44px/1.1 Baloo;color:#12807b;text-align:center}.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.facts div{background:#0f5f5a;color:#fff;border-radius:20px;padding:14px 18px;text-align:center;font-size:24px;line-height:1.35}.facts b{display:block;font:700 34px/1.25 Baloo}
.k{background:#fff;border-radius:22px;padding:13px 28px 14px;border-left:12px solid #12807b}.k h2{display:flex;justify-content:space-between;align-items:baseline;font:700 40px/1.15 Baloo;color:#12807b}.k h2 span{color:#c22d74;font:700 34px/1.2 BV}.k p{font-size:27px;line-height:1.4}.k p b{font-weight:700}`,body:`
<section class="free"><div class="big">MIỄN PHÍ</div><div class="ft">Khám thai và tư vấn<small>Bác sĩ giúp mẹ chọn gói phù hợp. Mẹ chỉ trả phí xét nghiệm và siêu âm nếu có.</small></div></section>
<main><div class="facts"><div><b>Từ 10 tuần</b>lấy máu mẹ</div><div><b>Không nhịn ăn</b>ăn uống bình thường</div><div><b>Mọi giờ khám</b>kể cả buổi tối</div></div><h1>Bảng giá các gói xét nghiệm NIPT</h1>
${card('triSure First','Hội chứng <b>Down, Edwards, Patau</b>')}${card('triSure 3','Down, Edwards, Patau và <b>Turner</b>')}${card('triSure Thalass','Như triSure 3, thêm <b>gen bệnh tan máu bẩm sinh</b> (Thalassemia) ở mẹ')}${card('triSure 9.5','Như triSure 3, thêm <b>4 hội chứng nhiễm sắc thể giới tính</b> và <b>18 bệnh di truyền lặn</b> ở mẹ')}${card('triSure','Như triSure 9.5, thêm <b>bất thường số lượng các nhiễm sắc thể còn lại</b>')}${card('triSure Procare','Như triSure, thêm <b>hội chứng DiGeorge</b> và <b>25 bệnh trội đơn gen</b>')}
<p class="n"><b>Có ưu đãi theo từng thời điểm</b>, mẹ hỏi khi đặt lịch. Đơn vị xét nghiệm: Gene Solutions. NIPT là xét nghiệm sàng lọc: kết quả nguy cơ cao cần xét nghiệm chẩn đoán, nguy cơ thấp vẫn cần siêu âm đúng mốc. Giá tháng 12/2026.</p></main>
<footer><div class="i"><h3>Khám buổi tối và cuối tuần</h3><p>Thứ 2 – Thứ 6: <b>17:00 – 20:00</b><br>Thứ 7 – Chủ nhật: <b>07:00 – 12:00</b><br>293 Quang Trung, Hà Đông, Hà Nội</p><p class="t">Gọi / Zalo: 09423 96669</p></div><div class="q"><div>@QR@</div>Quét mã xem gói<br>và đặt lịch</div></footer>`},
 {name:'huong-dan-tieu-duong-thai-ky',height:1920,url:'https://dangtienlong.vn/dich-vu/nghiem-phap-duong-huyet.html',css:`h1{font:800 50px/1.15 Baloo;color:#12807b;text-align:center}
.s{background:#fff;border-radius:22px;padding:16px 28px 16px 24px;display:flex;gap:24px;align-items:flex-start}.s>i{flex:none;width:58px;height:58px;border-radius:50%;background:#12807b;color:#fff;font:800 36px/64px Baloo;text-align:center;font-style:normal}.s h2{font:700 35px/1.2 Baloo;color:#12807b;margin-top:6px}.s p{font-size:28px;line-height:1.42}.s b{font-weight:700}
.pr{display:grid;grid-template-columns:1fr 1fr;gap:16px}.pr div{background:#fff;border-radius:20px;padding:14px 20px;text-align:center;font-size:27px;line-height:1.35;border:3px solid #f0bcd5}.pr b{display:block;font:800 46px/1.2 Baloo;color:#c22d74}.w{background:#fff1f1;border-left:10px solid #b3323f;border-radius:16px;padding:14px 24px;font-size:25px;line-height:1.42;color:#8c2432}.w b{font-weight:700}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.facts div{background:#0f5f5a;color:#fff;border-radius:20px;padding:14px 18px;text-align:center;font-size:24px;line-height:1.35}.facts b{display:block;font:700 34px/1.25 Baloo}
.k{background:#fff;border-radius:22px;padding:13px 28px 14px;border-left:12px solid #12807b}.k h2{display:flex;justify-content:space-between;align-items:baseline;font:700 40px/1.15 Baloo;color:#12807b}.k h2 span{color:#c22d74;font:700 34px/1.2 BV}.k p{font-size:27px;line-height:1.4}.k p b{font-weight:700}`,body:`
<section class="free"><div class="big"><span style="font-size:88px">200.000đ</span></div><div class="ft">Đã gồm 3 lần lấy máu<small>Miễn phí khám và tư vấn kết quả cùng bác sĩ.</small></div></section>
<main><h1>Hướng dẫn xét nghiệm<br>tiểu đường thai kỳ</h1><div class="facts"><div><b>Tuần 24–28</b>của thai kỳ</div><div><b>Thứ 7, Chủ nhật</b>có nhân viên từ 6h30</div><div><b>Trước 9h</b>giờ nên đến</div></div>
${st(1,'Những ngày trước','Ăn uống bình thường, không tự kiêng tinh bột. Đang dùng thuốc thì hỏi phòng khám trước, không tự bỏ thuốc.')}
${st(2,'Tối hôm trước','Ăn tối xong <b>trước 21h</b>. Sau đó <b>chỉ uống nước lọc</b>, không ăn uống gì khác.')}
${st(3,'Sáng hôm sau','Nhịn ăn sáng, đến phòng khám <b>trước 9h</b>. Nên đặt lịch giờ sớm; hết giờ sớm thì đến trước 9h lấy số chờ.')}
${st(4,'Tại phòng khám, khoảng 2,5–3 giờ','Lấy máu lúc đói, uống ly đường, lấy máu lại <b>sau 1 giờ và 2 giờ</b>. Trong lúc chờ: ngồi nghỉ, không ăn. Buồn nôn, mệt thì báo ngay.')}
${st(5,'Sau lần lấy máu cuối','Mẹ ăn uống lại bình thường, nên mang sẵn đồ ăn nhẹ.')}
</main><footer><div class="i"><h3>Đặt lịch trước 9h sáng T7, CN</h3><p>Phòng khám Sản phụ khoa Phúc An<br>293 Quang Trung, Hà Đông, Hà Nội</p><p class="t">Gọi / Zalo: 09423 96669</p></div><div class="q"><div>@QR@</div>Quét mã xem chi tiết<br>và đặt lịch</div></footer>`},
 {name:'huong-dan-ho-so-sinh',height:2080,url:'https://dangtienlong.vn/dich-vu/lam-ho-so-sinh.html',css:`h1{font:800 50px/1.15 Baloo;color:#12807b;text-align:center}
.s{background:#fff;border-radius:22px;padding:16px 28px 16px 24px;display:flex;gap:24px;align-items:flex-start}.s>i{flex:none;width:58px;height:58px;border-radius:50%;background:#12807b;color:#fff;font:800 36px/64px Baloo;text-align:center;font-style:normal}.s h2{font:700 35px/1.2 Baloo;color:#12807b;margin-top:6px}.s p{font-size:28px;line-height:1.42}.s b{font-weight:700}
.pr{display:grid;grid-template-columns:1fr 1fr;gap:16px}.pr div{background:#fff;border-radius:20px;padding:14px 20px;text-align:center;font-size:27px;line-height:1.35;border:3px solid #f0bcd5}.pr b{display:block;font:800 46px/1.2 Baloo;color:#c22d74}.w{background:#fff1f1;border-left:10px solid #b3323f;border-radius:16px;padding:14px 24px;font-size:25px;line-height:1.42;color:#8c2432}.w b{font-weight:700}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.facts div{background:#0f5f5a;color:#fff;border-radius:20px;padding:14px 18px;text-align:center;font-size:24px;line-height:1.35}.facts b{display:block;font:700 34px/1.25 Baloo}
.k{background:#fff;border-radius:22px;padding:13px 28px 14px;border-left:12px solid #12807b}.k h2{display:flex;justify-content:space-between;align-items:baseline;font:700 40px/1.15 Baloo;color:#12807b}.k h2 span{color:#c22d74;font:700 34px/1.2 BV}.k p{font-size:27px;line-height:1.4}.k p b{font-weight:700}`,body:`
<section class="free"><div class="big">MIỄN PHÍ</div><div class="ft" style="font-size:39px">Khám, tư vấn, làm hộ hồ sơ<small>Phòng khám không thu thêm phí.</small></div></section>
<main><h1>Làm hồ sơ sinh Bệnh viện<br>Phụ Sản Hà Nội tại phòng khám</h1><div class="facts"><div><b>Tuần 35–37</b>thời điểm làm</div><div><b>Không chờ</b>làm xong mẹ về luôn</div><div><b>Tra online</b>bệnh viện báo kết quả</div></div>
${st(1,'Mẹ chuẩn bị','<b>Photo CCCD gắn chip</b> hoặc <b>VNeID mức 2</b>: không cần thêm giấy.<br><b>CCCD không chip, CMND, hộ chiếu:</b> kèm giấy xác nhận cư trú, hoặc thông báo số định danh, hoặc sổ hộ khẩu công chứng.<br><b>BHYT</b> trên VssID, VNeID hoặc bản gốc: ngày đi sinh mới cần.<br><b>Giấy chuyển viện</b> nếu cần thiết.')}
${st(2,'Chọn giờ đến và nhịn ăn','<b>T7, CN có nhân viên từ 6h30:</b> nhịn ăn sáng, nên đến sớm.<br><b>T2 – T6, 16h30 đến trước 17h30:</b> ăn trưa xong thì không ăn gì nữa, nhịn ăn <b>ít nhất 4 tiếng</b>.')}
${st(3,'Làm tại phòng khám','<b>Lấy máu trước, ăn nhẹ,</b> rồi siêu âm, monitoring, kê khai.')}
${st(4,'Nhận kết quả','Mẹ về nhà, bệnh viện sẽ báo để mẹ tra kết quả online.')}
<div class="pr" style="gap:10px 16px"><div style="grid-column:1/-1">Tiền hồ sơ sinh, đã gồm xét nghiệm liên cầu B<b style="font-size:54px">${price.birthFile}</b></div><p style="grid-column:1/-1;font-size:26px;line-height:1.42;text-align:center">Tiền hồ sơ gửi toàn bộ về bệnh viện, <b style="display:inline;font:700 26px BV;color:inherit">chưa gồm</b> dịch vụ tại phòng khám:<br><b style="display:inline;font:700 28px BV">siêu âm ${price.later}, monitoring ${price.ctg}</b></p></div>
<p class="w"><b>Ra nước ối, ra máu, đau bụng từng cơn hoặc thai máy giảm:</b> đến viện ngay, không chờ làm hồ sơ.</p></main><footer><div class="i"><h3>Nhắn phòng khám để được hướng dẫn</h3><p>Tiền hồ sơ áp dụng từ 30/3/2026, có thể thay đổi.<br>293 Quang Trung, Hà Đông, Hà Nội</p><p class="t">Gọi / Zalo: 09423 96669</p></div><div class="q"><div>@QR@</div>Quét mã xem<br>hướng dẫn đầy đủ</div></footer>`},
];
const browser=await chromium.launch();
const only=process.argv.slice(2);
await Promise.all(images.filter(image=>!only.length||only.includes(image.name)).map(async image=>{
 const qr=await QR.toString(image.url,{type:'svg',margin:1,errorCorrectionLevel:'M',color:{dark:'#0f4f4a'}});
 const page=await browser.newPage({viewport:{width:1080,height:image.height},deviceScaleFactor:image.print?2480/1080:2});
 await page.setContent('<!doctype html><html lang="vi"><meta charset="utf-8"><style>'+fonts+style(image.height)+image.css+'</style>'+header+image.body.replace('@QR@',()=>qr));
 await page.evaluate(()=>document.fonts.ready);
 // Nội dung dài hơn khung thì báo lỗi thay vì cắt mất chữ.
 const fits=await page.evaluate(()=>{const m=document.querySelector('main');return document.documentElement.scrollHeight<=innerHeight&&m.scrollHeight<=m.clientHeight+1;});
 if(!fits)throw Error('Nội dung tràn khung, cần tăng chiều cao: '+image.name);
 await page.screenshot({path:fileURLToPath(new URL(image.name+'.png',out))});
 if(image.print)await page.pdf({path:fileURLToPath(new URL(image.name+'.pdf',out)),width:'210mm',height:'297mm',scale:793.8/1080,printBackground:true,pageRanges:'1'});
 console.log('Đã tạo '+image.name+'.png');
}));
await browser.close();
