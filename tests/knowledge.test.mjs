import assert from 'node:assert/strict';
import {articles,categories,sources,guides} from '../content/knowledge-data.mjs';
import {normalizeText,articleMatches} from '../dist/knowledge-core.mjs';
import {readFileSync} from 'node:fs';
const ids=new Set(articles.map(a=>a.id));
assert.equal(ids.size,articles.length);
assert.equal(categories.length,9);
assert.equal(articles.length,59);
for(const a of articles){
 assert.match(a.id,/^[a-z0-9-]+$/);
 assert.ok(categories.some(c=>c.id===a.cat));
 assert.ok(a.stages.length&&a.stages.every(s=>['post','pre','q1','q2','q3','all'].includes(s)));
 assert.ok(a.know.length&&a.actions.length&&a.attention&&a.refs.length);
 for(const ref of a.refs)assert.ok(sources[ref]?.url.startsWith('https://'),a.id+' needs a source');
 for(const rel of a.related)assert.ok(ids.has(rel),a.id+' related link');
}
assert.equal(normalizeText('Đái tháo đường & SẮT'),'dai thao duong sat');
const records=articles.map(a=>({id:a.id,category:a.cat,stages:a.stages,search:[a.title,a.summary,...a.know,...a.actions,a.attention,a.keywords].join(' ')}));
const match=(category='all',stage='all',query='')=>records.filter(a=>articleMatches(a,{category,stage,query})).map(a=>a.id);
assert.equal(match('tiem-chung').length,6);
assert.deepEqual(match('tiem-chung','q1'),['lich-tiem-thai-ky','vaccine-cum','vaccine-khac']);
assert.deepEqual(match('tiem-chung','q3','tdap'),['lich-tiem-thai-ky','vaccine-tdap']);
assert.ok(match('all','q2','dai thao duong').includes('nghiem-phap-duong-huyet'));
assert.ok(match('all','q2','thai chậm tăng trưởng').includes('thai-nho'));
assert.equal(match('all','all','zzzzzz').length,0);
assert.deepEqual(match('all','pre'),['lich-tiem-truoc-mang-thai','kham-tien-hon-nhan']);
assert.ok(!match('all','q1').includes('kham-tien-hon-nhan'));
for(const [id,g] of Object.entries(guides)){assert.ok(ids.has(id));assert.ok(g.rows.length>=3);assert.ok(g.rows.every(row=>row.length===g.headers.length));}
assert.ok(match('hoi-dap','q3','be truon').includes('phan-biet-be-truon-con-go'));
assert.ok(match('xet-nghiem','q1','nipt').includes('nipt'));
assert.equal(match('all','all','double test').length,0);
assert.deepEqual(match('tranh-thai','post'),['tranh-thai-dai-han','thuoc-uong-va-tiem-tranh-thai']);
assert.equal(match('tranh-thai','q1').length,0);
assert.ok(match('vi-chat','q2','lich uong vi chat').includes('lich-uong-vi-chat'));
assert.ok(match('benh-ly','q2','ngo doc thuc pham').includes('ngo-doc-thuc-pham'));
const html=readFileSync(new URL('../dist/kien-thuc.html',import.meta.url),'utf8');
assert.equal((html.match(/class="knowledge-article\b/g)||[]).length,articles.length);
assert.ok(!/double[ -]?test/i.test(html));
assert.ok(articles.every(a=>html.includes('id="'+a.id+'"')));
assert.equal(articles.filter(a=>readFileSync(new URL('../dist/bai-viet/'+a.id+'.html',import.meta.url),'utf8').includes('class="schedule-guide"')).length,Object.keys(guides).length);
console.log('PASS: article integrity, medical references, direct links, Vietnamese accent-insensitive search, category and trimester filters.');

assert.ok(match('hoi-dap','q3','do di sinh').includes('chuan-bi-do-di-sinh-ha-noi'));
const hospitalBagHtml=readFileSync(new URL('../dist/bai-viet/chuan-bi-do-di-sinh-ha-noi.html',import.meta.url),'utf8');
for(const file of ['thuong','dich-vu']){assert.ok(hospitalBagHtml.includes('images/chuan-bi-do-di-sinh'+file+'.webp'));assert.ok(readFileSync(new URL('../dist/images/chuan-bi-do-di-sinh'+file+'.webp',import.meta.url)).length>0);}

assert.ok(match('dinh-duong','q1','kieng khem').includes('kieng-khem-dan-gian'));
assert.equal(guides['kieng-khem-dan-gian'].rows.length,20);

assert.ok(match('benh-ly','q1','cum va sot').includes('cum-va-sot-thai-ky'));
assert.equal(guides['cum-va-sot-thai-ky'].rows.length,7);

assert.ok(match('hoi-dap','q3','sinh thuong hay sinh mo').includes('danh-gia-sinh-thuong-hay-mo'));
assert.equal(guides['danh-gia-sinh-thuong-hay-mo'].rows.length,7);

assert.ok(match('hoi-dap','q1','non nghen nhieu').includes('nghen'));
assert.equal(guides.nghen.rows.length,7);

assert.ok(match('benh-ly','q2','trao nguoc da day').includes('trao-nguoc-da-day'));
assert.equal(guides['trao-nguoc-da-day'].rows.length,7);
const {textScore}=await import('../dist/knowledge-core.mjs');
const indexed=records.map((r,i)=>({...r,title:articles[i].title,summary:articles[i].summary}));
for(const [accented,plain,id] of [['trào ngược','trao nguoc','trao-nguoc-da-day'],['đái tháo đường','dai thao duong','dai-thao-duong'],['nôn nghén','non nghen','nghen'],['cấy que','cay que','tranh-thai-dai-han'],['tiểu đường','tieu duong','dai-thao-duong'],['ợ nóng','o nong','trao-nguoc-da-day'],['tiêm phòng','tiem phong','lich-tiem-thai-ky']]){
 const results=q=>indexed.filter(a=>textScore(a,q)>0).sort((a,b)=>textScore(b,q)-textScore(a,q)).map(a=>a.id);
 assert.deepEqual(results(accented),results(plain),plain);
 assert.ok(results(plain).includes(id),plain);
}
assert.equal(indexed.sort((a,b)=>textScore(b,'trao nguoc')-textScore(a,'trao nguoc'))[0].id,'trao-nguoc-da-day');
assert.equal(textScore({title:'Tiểu buốt',summary:'Đường tiết niệu',search:'Tiểu buốt và đường tiết niệu'},'tieu duong',{strict:true}),0);
assert.ok(textScore(indexed.find(a=>a.id==='dai-thao-duong'),'tieu duong',{strict:true})>0);

assert.deepEqual(match('hau-san','post'),['tram-cam-sau-sinh','ran-da-thai-ky-sau-sinh','giam-seo-loi-sau-sinh','cuong-sua-tac-tia-sua-viem-vu','cham-soc-ron-tre-so-sinh','tre-so-sinh-nhieu-ri-mat','tach-co-thang-bung-sau-sinh','cham-soc-sau-sinh-thuong','cham-soc-sau-sinh-mo']);
assert.deepEqual(match('hau-san','q3'),['ran-da-thai-ky-sau-sinh']);
assert.ok(match('all','all','cham soc sau sinh mo').includes('cham-soc-sau-sinh-mo'));

assert.ok(match('hoi-dap','q3','lach oi').includes('loc-oi'));
assert.ok(match('hoi-dap','q3','loc oi').includes('loc-oi'));
assert.ok(readFileSync(new URL('../dist/chuan-bi-sinh.html',import.meta.url),'utf8').includes('bai-viet/loc-oi.html'));

assert.ok(match('benh-ly','q3','phu chan').includes('phu-chan-cuoi-thai-ky'));
assert.ok(html.includes('href="./bai-viet/phu-chan-cuoi-thai-ky.html"'));

assert.ok(match('hau-san','post','xo bung').includes('tach-co-thang-bung-sau-sinh'));
assert.ok(html.includes('href="./bai-viet/tach-co-thang-bung-sau-sinh.html"'));

assert.ok(match('hau-san','post','cham soc ron').includes('cham-soc-ron-tre-so-sinh'));
assert.ok(match('hau-san','post','tac le dao').includes('tre-so-sinh-nhieu-ri-mat'));

for(const q of ['cuong sua','tac tia sua','nut co ga','viem tuyen vu','ap xe vu']) assert.ok(match('hau-san','post',q).includes('cuong-sua-tac-tia-sua-viem-vu'));

assert.ok(match('hau-san','post','seo loi').includes('giam-seo-loi-sau-sinh'));

assert.ok(match('all','post','ran da').includes('ran-da-thai-ky-sau-sinh'));
assert.ok(match('tranh-thai','post','thuoc tiem tranh thai').includes('thuoc-uong-va-tiem-tranh-thai'));
assert.ok(match('tranh-thai','post','desogestrel').includes('thuoc-uong-va-tiem-tranh-thai'));

const {emphasize}=await import('../content/knowledge-emphasis.mjs');
for(const a of articles){
 const rendered=readFileSync(new URL('../dist/bai-viet/'+a.id+'.html',import.meta.url),'utf8');
 assert.ok(rendered?.includes('class="clinical-'),a.id+' emphasis');
 for(const value of [...a.know,...a.actions,a.attention]){
  const marked=emphasize(value,a.id,s=>s,{lead:true,warning:value===a.attention});
  assert.equal(marked.replace(/<\/?(?:strong|mark)(?: [^>]+)?>/g,''),value);
 }
}
assert.ok(emphasize('Đi viện ngay nếu sốt từ 38°C.','cum-va-sot-thai-ky',s=>s,{warning:true}).includes('<mark class="clinical-alert">'));

assert.ok(match('benh-ly','q3','ong co tay').includes('hoi-chung-ong-co-tay'));

assert.ok(match('hoi-dap','post','quan he').includes('quan-he-khi-mang-thai-va-sau-sinh'));

assert.ok(match('benh-ly','q1','viem am dao').includes('viem-am-dao-thai-ky'));

assert.ok(match('hau-san','post','tram cam sau sinh').includes('tram-cam-sau-sinh'));
assert.ok(match('benh-ly','q1','sang loc tien san giat').includes('sang-loc-du-phong-tien-san-giat'));
assert.ok(match('xet-nghiem','q2','nang dam roi mach mac').includes('nang-dam-roi-mach-mac'));
assert.ok(match('xet-nghiem','q2','gian nao that ben').includes('gian-nao-that-ben-thai-nhi'));
