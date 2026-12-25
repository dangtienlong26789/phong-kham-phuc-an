import assert from 'node:assert/strict';
import {articles,categories,sources,guides} from '../content/knowledge-data.mjs';
import {normalizeText,articleMatches} from '../dist/knowledge-core.mjs';
import {readFileSync} from 'node:fs';
const ids=new Set(articles.map(a=>a.id));
assert.equal(ids.size,articles.length);
assert.equal(categories.length,14);
assert.equal(articles.length,302);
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
assert.deepEqual(match('all','pre'),['lich-tiem-truoc-mang-thai','kham-tien-hon-nhan',...articles.filter(a=>['preconception8','infertility8','art8','followup8'].includes(a.batch)||a.batch==='dec25'&&a.stages.includes('pre')).map(a=>a.id)]);
assert.equal(match('tien-hon-nhan','pre').length,9);
assert.ok(match('tien-hon-nhan','pre','amh').includes('amh-du-tru-buong-trung'));
assert.ok(match('tien-hon-nhan','pre','que thu rung trung').includes('que-thu-rung-trung'));
assert.ok(!match('all','q1').includes('kham-tien-hon-nhan'));
for(const [id,g] of Object.entries(guides)){assert.ok(ids.has(id));assert.ok(g.rows.length>=3);assert.ok(g.rows.every(row=>row.length===g.headers.length));}
assert.ok(match('hoi-dap','q3','be truon').includes('phan-biet-be-truon-con-go'));
assert.ok(match('xet-nghiem','q1','nipt').includes('nipt'));
assert.equal(match('all','all','double test').length,0);
assert.deepEqual(match('tranh-thai','post'),['tranh-thai-dai-han','thuoc-uong-va-tiem-tranh-thai','tranh-thai-khan-cap']);
assert.equal(match('tranh-thai','q1').length,0);
assert.ok(match('vi-chat','q2','lich uong vi chat').includes('lich-uong-vi-chat'));
assert.ok(match('benh-ly','q2','ngo doc thuc pham').includes('ngo-doc-thuc-pham'));
const html=readFileSync(new URL('../dist/kien-thuc.html',import.meta.url),'utf8');
assert.ok(html.includes('data-cat="saved"')&&html.includes('id="saved-count"')&&html.includes('Bài đã lưu'));
assert.ok(html.includes('id="continue-reading"')&&html.includes('id="continue-link"')&&html.includes('Xóa lịch sử đọc'));
const knowledgeJs=readFileSync(new URL('../dist/knowledge.mjs',import.meta.url),'utf8');
assert.ok(knowledgeJs.includes('dong-hanh-bookmarks-v1')&&knowledgeJs.includes("category==='saved'"));
assert.ok(knowledgeJs.includes('dong-hanh-reading-v1')&&knowledgeJs.includes('renderReading'));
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

assert.deepEqual(match('hau-san','post'),['tram-cam-sau-sinh','ran-da-thai-ky-sau-sinh','giam-seo-loi-sau-sinh','cuong-sua-tac-tia-sua-viem-vu','tach-co-thang-bung-sau-sinh','cham-soc-sau-sinh-thuong','cham-soc-sau-sinh-mo','san-dich-sau-sinh','dau-vet-khau-tang-sinh-mon','tao-bon-tri-sau-sinh','rung-toc-sau-sinh','kinh-nguyet-tro-lai-sau-sinh','bi-tieu-sau-sinh','dau-dau-tang-huyet-ap-sau-sinh','sot-sau-sinh']);
assert.deepEqual(match('hau-san','q3'),['ran-da-thai-ky-sau-sinh']);
assert.ok(match('all','all','cham soc sau sinh mo').includes('cham-soc-sau-sinh-mo'));

assert.ok(match('hoi-dap','q3','lach oi').includes('loc-oi'));
assert.ok(match('hoi-dap','q3','loc oi').includes('loc-oi'));
assert.ok(readFileSync(new URL('../dist/chuan-bi-sinh.html',import.meta.url),'utf8').includes('bai-viet/loc-oi.html'));

assert.ok(match('benh-ly','q3','phu chan').includes('phu-chan-cuoi-thai-ky'));
assert.ok(html.includes('href="./bai-viet/phu-chan-cuoi-thai-ky.html"'));

assert.ok(match('hau-san','post','xo bung').includes('tach-co-thang-bung-sau-sinh'));
assert.ok(html.includes('href="./bai-viet/tach-co-thang-bung-sau-sinh.html"'));

assert.ok(match('so-sinh','post','cham soc ron').includes('cham-soc-ron-tre-so-sinh'));
assert.ok(match('so-sinh','post','tac le dao').includes('tre-so-sinh-nhieu-ri-mat'));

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

for(const [i,q] of ['do mo da gay','xuong mui','EIF','ruot tang am','UTD','CPC'].entries()){
 const a=articles.filter(a=>a.faq)[i];
 assert.ok(match('xet-nghiem','all',q).includes(a.id));
 const html=readFileSync('dist/bai-viet/'+a.id+'.html','utf8');
 assert.ok(html.includes('#sieu-am-truoc-sinh')&&html.includes(a.faq[0][0]));
}
for(const a of articles.filter(x=>x.extra)){
 const html=readFileSync('dist/bai-viet/'+a.id+'.html','utf8');
 const extra=a.extra.questions.filter(([q])=>!a.faq.some(x=>x[0]===q));
 for(const token of ['Mẹ đọc nhanh trong 30 giây',a.extra.url,a.extra.myth,...extra.flat()])assert.ok(html.includes(token),a.id+' '+token);
 // Câu trả lời chính hiện sẵn, mỗi câu hỏi chỉ xuất hiện một lần, đủ ba câu hỏi bác sĩ.
 assert.equal(html.match(/<summary>/g).length,1+extra.length,a.id);
 for(const [q] of a.faq)assert.equal(html.split('<h3>'+q+'</h3>').length,2,a.id+' '+q);
 assert.equal(html.split('id="ghi-nho"')[1].split('</section>')[0].match(/<li>/g).length,3,a.id);
 for(const id of ['buoc-tiep','doc-phieu','ghi-nho',...(extra.length?['hoi-dap']:[])])assert.ok(html.includes('href="#'+id+'"')&&html.includes('id="'+id+'"'));
 assert.equal(html.split('Mẹ đọc nhanh trong 30 giây').length,2);
 assert.ok(html.includes(a.extra.caption));
}

const infertility=articles.filter(a=>a.batch==='infertility8');
assert.equal(infertility.length,8);
const art=articles.filter(a=>a.batch==='art8');
assert.equal(art.length,8);
assert.deepEqual(match('hiem-muon','pre'),[...infertility,...art,...articles.filter(a=>a.batch==='followup8')].map(a=>a.id));
for(const [query,id] of [['tinh dich do','doc-tinh-dich-do'],['PCOS','buong-trung-da-nang-va-hiem-muon'],['HSG','tac-voi-tu-cung-va-chup-hsg'],['lac noi mac','lac-noi-mac-tu-cung-va-hiem-muon'],['say thai lien tiep','say-thai-thai-luu-lien-tiep'],['IUI','hiem-muon-chua-ro-nguyen-nhan']])assert.ok(match('hiem-muon','pre',query).includes(id),query);
for(const [query,id] of [['kich trung','kich-thich-rung-trung-theo-doi-nang'],['bom tinh trung','bom-tinh-trung-iui'],['IVF','thu-tinh-trong-ong-nghiem-ivf'],['ICSI','ivf-va-icsi-khac-nhau'],['phoi ngay 5','phoi-ngay-3-va-phoi-nang-ngay-5'],['chuyen phoi dong lanh','chuyen-phoi-tuoi-va-dong-lanh'],['PGT-A','xet-nghiem-di-truyen-tien-lam-to-pgt'],['dong lanh trung','dong-lanh-trung-bao-ton-sinh-san']])assert.ok(match('hiem-muon','pre',query).includes(id),query);

const followup=articles.filter(a=>a.batch==='followup8');
assert.equal(followup.length,8);
for(const a of followup)assert.ok(match('hiem-muon','pre',a.title).includes(a.id),a.id);

const gyn=articles.filter(a=>a.batch==='gyn8');
assert.equal(gyn.length,8);
assert.deepEqual(match('phu-khoa','post'),articles.filter(a=>a.cat==='phu-khoa').map(a=>a.id));
for(const a of gyn)assert.ok(match('phu-khoa','post',a.title).includes(a.id),a.id);

const gynFollowup=articles.filter(a=>a.batch==='gynFollowup8');
assert.equal(gynFollowup.length,8);
for(const a of gynFollowup)assert.ok(match('phu-khoa','post',a.title).includes(a.id),a.id);
for(const [q,id] of [['adenomyosis','lac-noi-mac-trong-co-tu-cung'],['tien man kinh','tien-man-kinh-va-man-kinh'],['ra mau sau man kinh','ra-mau-sau-man-kinh'],['son tieu','tieu-khong-tu-chu-o-phu-nu'],['sa tu cung','sa-tang-co-quan-vung-chau'],['Bartholin','nang-va-ap-xe-tuyen-bartholin'],['lichen','lichen-xo-hoa-am-ho'],['khoi vu','phat-hien-khoi-o-vu']])assert.ok(match('phu-khoa','post',q).includes(id),q);

const gynCancer=articles.filter(a=>a.batch==='gynCancer8');
assert.equal(gynCancer.length,8);
for(const a of gynCancer)assert.ok(match('phu-khoa','post',a.title).includes(a.id),a.id);
for(const [q,id] of [['soi co tu cung','soi-va-sinh-thiet-co-tu-cung'],['CIN 3','cin-ton-thuong-tien-ung-thu-co-tu-cung'],['LEEP','cham-soc-sau-leep-khoet-chop'],['CA125','ung-thu-buong-trung-dau-hieu'],['ung thu noi mac','ung-thu-noi-mac-tu-cung'],['ung thu am ho','ung-thu-am-ho-am-dao'],['nhu anh','sang-loc-ung-thu-vu'],['BRCA','brca-nguy-co-ung-thu-di-truyen']])assert.ok(match('phu-khoa','post',q).includes(id),q);

const common=articles.filter(a=>a.batch==='common8');
assert.equal(common.length,8);
for(const a of common)assert.ok(match(a.cat,a.stages[0],a.title).includes(a.id),a.id);
for(const [q,id] of [['dau bung lam ram','dau-bung-lam-ram-khi-mang-thai'],['dau xuong mu','dau-lung-dau-khung-chau-thai-ky'],['tao bon','tao-bon-va-tri-khi-mang-thai'],['dau dau','dau-dau-khi-mang-thai'],['chuot rut','chuot-rut-bap-chan-khi-mang-thai'],['nghet mui','nghet-mui-viem-mui-khi-mang-thai'],['cham kinh','cham-kinh-mat-kinh-que-thu-am-tinh'],['tranh thai khan cap','tranh-thai-khan-cap']])assert.ok(match('all','all',q).includes(id),q);

const lifestyle=articles.filter(a=>a.batch==='commonLifestyle8');
assert.equal(lifestyle.length,8);
for(const a of lifestyle)assert.ok(match('hoi-dap',a.stages[0],a.title).includes(a.id),a.id);
for(const [q,id] of [['nam nghieng phai','tu-the-ngu-khi-mang-thai'],['mat ngu','mat-ngu-khi-mang-thai'],['kho tho','kho-tho-khi-mang-thai'],['tim dap nhanh','hoi-hop-tim-dap-nhanh-khi-mang-thai'],['chong mat','chong-mat-choang-khi-mang-thai'],['di may bay','di-may-bay-khi-mang-thai'],['that day an toan','di-o-to-thai-ky'],['dau rang','cham-soc-rang-mieng-khi-mang-thai']])assert.ok(match('all','all',q).includes(id),q);

const personalCare=articles.filter(a=>a.batch==='commonPersonalCare8');
assert.equal(personalCare.length,8);
for(const a of personalCare)assert.ok(match('hoi-dap',a.stages[0],a.title).includes(a.id),a.id);
for(const [q,id] of [['retinol','my-pham-cham-soc-da-thai-ky'],['mun trung ca','mun-trung-ca-thai-ky'],['nam da','nam-da-sam-da-thai-ky'],['nhuom toc','nhuom-toc-uon-toc-thai-ky'],['son mong tay','lam-mong-tay-thai-ky'],['xong hoi','tam-nuoc-nong-xong-hoi-thai-ky'],['chong muoi','chong-muoi-khi-mang-thai'],['hoa chat tay rua','hoa-chat-tay-rua-thai-ky']])assert.ok(match('all','all',q).includes(id),q);

const postRecovery=articles.filter(a=>a.batch==='postRecovery8');
assert.equal(postRecovery.length,8);
for(const a of postRecovery)assert.ok(match('hau-san','post',a.title).includes(a.id),a.id);
for(const [q,id] of [['san dich','san-dich-sau-sinh'],['vet khau tang sinh mon','dau-vet-khau-tang-sinh-mon'],['tao bon tri sau sinh','tao-bon-tri-sau-sinh'],['rung toc','rung-toc-sau-sinh'],['kinh nguyet tro lai','kinh-nguyet-tro-lai-sau-sinh'],['bi tieu','bi-tieu-sau-sinh'],['tang huyet ap sau sinh','dau-dau-tang-huyet-ap-sau-sinh'],['sot hau san','sot-sau-sinh']])assert.ok(match('all','all',q).includes(id),q);

const foodDrink=articles.filter(a=>a.batch==='foodDrink8');
assert.equal(foodDrink.length,8);
for(const a of foodDrink)assert.ok(match('dinh-duong','q1',a.title).includes(a.id),a.id);
for(const [q,id] of [['ca phe','ca-phe-tra-caffeine-thai-ky'],['tra sua','tra-sua-thai-ky'],['nuoc dua','nuoc-dua-thai-ky'],['nuoc mia','nuoc-mia-nuoc-ep-thai-ky'],['an cay','an-cay-thai-ky'],['hai san','hai-san-thai-ky'],['dua muoi','do-len-men-thai-ky'],['tra thao duoc','tra-thao-duoc-thai-ky']])assert.ok(match('all','all',q).includes(id),q);

const pregInfection=articles.filter(a=>a.batch==='pregInfection8');
assert.equal(pregInfection.length,8);
for(const a of pregInfection)assert.ok(match('benh-ly','q1',a.title).includes(a.id),a.id);
for(const [q,id] of [['sot xuat huyet','sot-xuat-huyet-thai-ky'],['thuy dau','thuy-dau-thai-ky'],['rubella','rubella-thai-ky'],['herpes sinh duc','herpes-sinh-duc-thai-ky'],['giang mai','giang-mai-thai-ky'],['HIV','hiv-thai-ky'],['viem gan c','viem-gan-c-thai-ky'],['covid-19','covid-19-thai-ky']])assert.ok(match('all','all',q).includes(id),q);
// Bài viết ngày 25/12/2026 phải gửi đúng ngày cho Google.
for(const a of articles.filter(a=>a.batch==='dec25'))assert.ok(readFileSync(new URL('../dist/bai-viet/'+a.id+'.html',import.meta.url),'utf8').includes('"dateModified":"2026-12-25"'),a.id+' sai ngày cập nhật');
