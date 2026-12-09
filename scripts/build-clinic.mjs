import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const main=read('index.html');
const rewrite=s=>s.replace(/href="#(thai-ky|lich-kham|canh-bao)"/g,'href="./index.html#$1"');
const header=rewrite(main.match(/<header class="header">[\s\S]*?<\/header>/)[0]);
const footer=rewrite(main.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0]);
const img=existsSync(new URL('../images/phong-kham-phuc-an.jpg',import.meta.url))?'<section class="section"><div class="section-head"><p class="kicker">Không gian thăm khám</p><h2>Hình ảnh bác sĩ tại phòng siêu âm</h2></div><div class="card clinic-photo-panel"><img src="./images/phong-kham-phuc-an.jpg" alt="Bác sĩ Đặng Tiến Long tại phòng siêu âm, đã che nội dung màn hình" loading="lazy"><div><h3>Phòng siêu âm</h3><p>Hình ảnh bác sĩ tại nơi làm việc. Nội dung màn hình đã được che để bảo vệ riêng tư.</p></div></div></section>':'';
writeFileSync(new URL('../phong-kham-phuc-an.html',import.meta.url),read('content/clinic-template.html').replace('<!--HEADER-->',header.replace('href="./phong-kham-phuc-an.html#dat-lich"','href="./phong-kham-phuc-an.html#dat-lich" aria-current="page"')).replace('<!--FOOTER-->',footer).replace('<!--CLINIC-PHOTO-->',img));
