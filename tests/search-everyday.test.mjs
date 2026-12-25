import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {rankResults} from '../dist/site-search-core.mjs';
import {alertFor} from '../dist/search-intents.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
const records=[...JSON.parse(read('page-search-index.json')),...JSON.parse(read('article-search-index.json'))];
const urls=new Set(records.map(r=>r.url));
for(const [,list] of read('search-intents.mjs').matchAll(/,\[((?:'[^']+',?)+)\]\]/g))for(const [,id] of list.matchAll(/'([^']+)'/g)){
 const url=id.startsWith('./')?id:'./bai-viet/'+id+'.html';assert.ok(urls.has(url),'Không có trang '+url);
}
// Mẹ gõ thế nào → bài nào phải đứng đầu
for(const [q,want] of Object.entries({
 'em bé ít đạp':'thai-may','con không đạp':'thai-may','bé không máy':'thai-may','thai máy':'thai-may','ra huyết':'ra-mau','ra máu':'ra-mau',
 'ra máu sau sinh':'san-dich-sau-sinh','ra máu sau mãn kinh':'ra-mau-sau-man-kinh','ra nước':'ri-oi','vỡ ối':'ri-oi','bầu đau đầu':'dau-dau-khi-mang-thai',
 'huyết áp cao':'tien-san-giat','trĩ':'tao-bon-va-tri-khi-mang-thai','điều trị viêm âm đạo':'viem-am-dao-thai-ky','đau bụng':'dau-bung-lam-ram-khi-mang-thai','dau bung duoi':'dau-bung-lam-ram-khi-mang-thai',
 'đau bụng kinh':'dau-bung-kinh','bé bỏ bú':'dau-hieu-nguy-hiem-so-sinh','bé sốt':'sot-ha-than-nhiet-so-sinh','bé trớ sữa':'non-tro-so-sinh','bầu ăn dứa được không':'kieng-khem-dan-gian',
 'tiểu đường':'dai-thao-duong','tết ăn gì':'an-tet-khi-mang-thai','khó ngủ':'mat-ngu-khi-mang-thai','đau đẻ':'khi-nao-vao-vien-sinh','cân nặng thai 32 tuần':'bach-phan-vi',
 'giá khám':'phong-kham-phuc-an','địa chỉ':'phong-kham-phuc-an','mấy tuần siêu âm':'#lich-kham','bầu 12 tuần':'week=9','ngứa tay':'u-mat-thai-ky','mất sữa':'it-sua-me',
 'nghén':'nghen','uống cà phê':'ca-phe','độ mờ da gáy':'do-mo-da-gay-tang','nipt':'/nipt.html','bà bầu bị ngã':'nga-va-dap','bi nga':'nga-va-dap','trượt chân':'nga-va-dap','ngã xe máy':'nga-va-dap','đập bụng':'nga-va-dap','mang thai bị té':'nga-va-dap'
})){const top=rankResults(records,q)[0]?.url||'';assert.ok(top.includes(want),q+' → '+top);}
assert.equal(rankResults(records,'zzz').length,0);
// Khung cảnh báo: phải hiện khi có dấu hiệu nguy hiểm, không hiện khi hỏi thường
const alert=(q,part)=>assert.ok(alertFor(q)?.title.includes(part),q+' → '+alertFor(q)?.title);
for(const q of ['em bé ít đạp','be it dap','thai máy yếu','không thấy thai máy','thai máy giảm','con khong dap'])alert(q,'cử động');
for(const q of ['ra máu','ra huyết','ra dịch hồng','bầu ra máu nâu'])alert(q,'ra máu');
alert('ra máu sau sinh','sau sinh');alert('rỉ ối','ối');alert('ra nước','ối');alert('nhìn mờ','tiền sản giật');alert('huyết áp cao','tiền sản giật');
alert('co giật','115');alert('khó thở','115');alert('bé bỏ bú','Bé sơ sinh');alert('bé sốt','Bé sơ sinh');alert('vàng da','vàng da');
alert('đau bụng dữ dội','Đau bụng');alert('bầu sốt 39 độ','38°C');for(const q of ['bà bầu bị ngã','ngã cầu thang','nga xe may','va đập bụng','té ngồi','ngã có ảnh hưởng đến em bé không'])alert(q,'bị ngã');
alert('muốn tự tử','làm hại');alert('không muốn sống nữa','làm hại');
for(const q of ['ngứa','ngua','ngứa tay','ngứa lòng bàn chân','bầu bị ngứa','ngứa về đêm','ngứa khắp người','ngứa bụng','ngứa vàng da','ngứa có ảnh hưởng đến em bé không','bà bầu nổi mẩn ngứa','ứ mật thai kỳ','ngua long ban tay','da bị ngứa khi mang thai']){alert(q,'bị ngứa');assert.equal(alertFor(q).level,'soon');assert.ok(rankResults(records,q)[0].url.includes('u-mat'),q);}
alert('ngứa và ra máu','ra máu');alert('ngứa bé ít đạp','cử động');
for(const q of ['ngứa vùng kín','ngứa âm đạo','bé bị ngứa','trẻ sơ sinh nổi mẩn ngứa','ngứa mũi','ngứa họng','ngứa vết mổ','chích ngừa','chich ngua','phòng ngừa tiền sản giật','ngừa thai','nam ngua','nằm ngửa khi ngủ','ngứa sau sinh'])assert.equal(alertFor(q),null,q);
for(const q of ['thai máy','uống thuốc dùng mấy viên','giảm mấy cân','máy hút sữa','máy bay','từ từ','tư thế ngủ','trĩ','đau bụng kinh','chảy máu chân răng','ra máu sau mãn kinh','nghén','ăn dứa','mất sữa','sữa ra ít','cho con bú','dự phòng tiền sản giật','NIPT','đặt lịch','ngã ba Quang Trung','bé bị ngã','ngả lưng','bị tê tay','nằm ngửa','bệnh viện không đáp ứng',''])assert.equal(alertFor(q),null,q);
console.log('PASS: everyday wording, danger alerts without false alarms.');
