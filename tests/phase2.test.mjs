import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {articles,categories} from '../content/knowledge-data.mjs';
const dist=new URL('../dist/',import.meta.url);
const read=path=>readFileSync(new URL(path,dist),'utf8');
assert.equal(readdirSync(new URL('bai-viet/',dist)).filter(x=>x.endsWith('.html')).length,articles.length);
assert.equal(readdirSync(new URL('chu-de/',dist)).filter(x=>x.endsWith('.html')).length,categories.length);
assert.equal(readdirSync(new URL('dich-vu/',dist)).filter(x=>x.endsWith('.html')).length,4);
for(const a of articles){
 const path='bai-viet/'+a.id+'.html';assert.ok(existsSync(new URL(path,dist)),path);
 const html=read(path);
 assert.ok(html.includes('<h1>'+a.title+'</h1>'),path);
 assert.ok(html.includes('rel="canonical" href="https://dong-hanh-cung-me-va-be.frozengrape33.chatgpt.site/bai-viet/'+a.id+'"'),path);
 assert.ok(html.includes('class="article-related"'),path);
 assert.ok(html.includes('class="button primary booking-cta"'),path);
 assert.ok(html.includes('"@type":"MedicalWebPage"'),path);
 assert.equal((html.match(/data-site-events/g)||[]).length,1,path);
}
for(const c of categories){
 const html=read('chu-de/'+c.id+'.html');
 assert.ok(html.includes('"@type":"CollectionPage"'),c.id);
 assert.equal((html.match(/class="content-card"/g)||[]).length,articles.filter(a=>a.cat===c.id).length,c.id);
}
const library=read('kien-thuc.html');
assert.equal((library.match(/class="knowledge-article\b/g)||[]).length,articles.length);
assert.ok(articles.every(a=>library.includes('./bai-viet/'+a.id+'.html')));
assert.equal((library.match(/class="cluster-card"/g)||[]).length,categories.length);
const clinic=read('phong-kham-phuc-an.html');
assert.ok(clinic.includes('id="dich-vu"'));
assert.equal((clinic.match(/\.\/dich-vu\//g)||[]).length,4);
const clinicCss=read('clinic.css');
assert.match(clinicCss,/\.service-links\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(clinicCss,/@media\(max-width:620px\)\{[^}]*\.service-links\{grid-template-columns:1fr\}/);
console.log('PASS: '+articles.length+' individual article URLs, 9 topic clusters, related content, booking CTAs and 4 clinic service pages.');
