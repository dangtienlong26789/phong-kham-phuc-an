import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {alertFor} from '../dist/search-intents.mjs';
const dist=new URL('../dist/',import.meta.url),read=f=>readFileSync(new URL(f,dist),'utf8');
const files=[...readdirSync(dist).filter(f=>f.endsWith('.html')&&!f.startsWith('google')),...['bai-viet','chu-de','dich-vu'].flatMap(d=>readdirSync(new URL(d+'/',dist)).map(f=>d+'/'+f))];
for(const file of files){
 const s=read(file),one=x=>assert.equal(s.split(x).length,2,file+' '+x);
 for(const x of ['class="head-tools"','class="head-alert"','data-head="tim"','data-head="menu"','id="menu-chinh"','id="tim-toan-trang"','site-header.mjs?v=2','data-tim-nhanh','data-head-js'])one(x);
 assert.equal(s.includes(' data-tim-san>'),['index.html','tim-kiem.html','404.html'].includes(file),file);
 assert.ok(s.includes('Sổ theo dõi</a>')&&s.includes('class="nav-alert"'),file+' giữ đủ mục menu');
 // “Đọc nhanh” đứng trước hàng nút lưu và chia sẻ.
 if(file.startsWith('bai-viet/'))assert.ok(s.indexOf('id="doc-nhanh"')<s.indexOf('class="readTools"'),file);
}
// Mỗi gợi ý trong ô tìm nhanh phải mở ra trang kết quả có khung cảnh báo.
const list=readFileSync(new URL('site-header.mjs',dist),'utf8').match(/const suggestions=(\[[^\]]+\])/)[1];
for(const text of JSON.parse(list.replaceAll("'",'"')))assert.ok(alertFor(text),text);
console.log('PASS: đầu trang gọn trên '+files.length+' trang.');
