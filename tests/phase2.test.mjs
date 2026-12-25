import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {articles,categories} from '../content/knowledge-data.mjs';
import {relatedArticles} from '../scripts/related.mjs';
const dist=new URL('../dist/',import.meta.url);
const read=path=>readFileSync(new URL(path,dist),'utf8');
assert.equal(readdirSync(new URL('bai-viet/',dist)).filter(x=>x.endsWith('.html')).length,articles.length);
assert.equal(readdirSync(new URL('chu-de/',dist)).filter(x=>x.endsWith('.html')).length,categories.length);
assert.equal(readdirSync(new URL('dich-vu/',dist)).filter(x=>x.endsWith('.html')).length,9);
for(const a of articles){
 const path='bai-viet/'+a.id+'.html';assert.ok(existsSync(new URL(path,dist)),path);
 const html=read(path);
 assert.ok(html.includes('<h1>'+a.title+'</h1>'),path);
 assert.ok(html.includes('rel="canonical" href="https://dangtienlong.vn/bai-viet/'+a.id+'.html"'),path);
 assert.ok(html.includes('class="article-related"'),path);
 const related=relatedArticles(a,articles,3);
 assert.equal(related.length,3,path);
 assert.equal(new Set(related.map(x=>x.id)).size,3,path);
 assert.ok(!related.some(x=>x.id===a.id),path);
 assert.equal((html.match(/class="related-stage"/g)||[]).length,3,path);
 assert.equal((html.match(/class="related-read"/g)||[]).length,3,path);
 for(const item of related)assert.ok(html.includes('../bai-viet/'+item.id+'.html'),path+' '+item.id);
 assert.ok(html.includes('class="article-share"')&&html.includes('Gửi người cần đọc'),path);
 assert.ok((html.match(/data-share/g)||[]).length>=2,path);
 assert.ok((html.match(/data-copy/g)||[]).length>=2,path);
 assert.ok(html.includes('data-share-status')&&html.includes('Zalo, Messenger'),path);
 assert.ok(a.cat==='so-sinh'?html.includes('Đưa bé đến cơ sở Nhi/Sơ sinh khi cần'):html.includes('class="button primary booking-cta"'),path);
 assert.ok(html.includes('"@type":"MedicalWebPage"'),path);
 assert.equal((html.match(/data-site-events/g)||[]).length,1,path);
}
for(const c of categories){
 const html=read('chu-de/'+c.id+'.html');
 assert.ok(html.includes('"@type":"CollectionPage"'),c.id);
 assert.equal((html.match(html.includes('id="nhom-bai"')||['so-sinh','sua-me'].includes(c.id)?/class="prenatal-card"/g:/class="content-card"/g)||[]).length,articles.filter(a=>a.cat===c.id).length,c.id);
}
const library=read('kien-thuc.html');
assert.equal((library.match(/class="knowledge-article\b/g)||[]).length,articles.length);
assert.ok(articles.every(a=>library.includes('./bai-viet/'+a.id+'.html')));
const topicSection=library.match(/<section class="section mobile-topics"[\s\S]*?<\/section>/)?.[0];
assert.ok(topicSection);
assert.equal((topicSection.match(/href="\.\/chu-de\//g)||[]).length,categories.length);
for(const c of categories)assert.ok(topicSection.includes('href="./chu-de/'+c.id+'.html"'),c.id);
const clinic=read('phong-kham-phuc-an.html');
assert.ok(clinic.includes('id="dich-vu"'));
assert.equal((clinic.match(/<a class="card" href="\.\/dich-vu\//g)||[]).length,9);
const clinicCss=read('clinic.css');
assert.match(clinicCss,/\.service-links\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(clinicCss,/@media\(max-width:620px\)\{[^}]*\.service-links\{grid-template-columns:1fr\}/);
console.log('PASS: '+articles.length+' individual article URLs, '+categories.length+' topic clusters, related content, booking CTAs and 8 clinic service pages.');
