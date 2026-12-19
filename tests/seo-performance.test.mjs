import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {metadata,optimizePage,optimizeSitemap} from '../scripts/seo-performance.mjs';
import {articles} from '../content/knowledge-data.mjs';
const dist=new URL('../dist/',import.meta.url);
const read=f=>readFileSync(new URL(f,dist),'utf8');
const schema=h=>JSON.parse(h.match(/<script type="application\/ld\+json" data-site-seo>([\s\S]*?)<\/script>/)[1]);
for(const [file,m] of Object.entries(metadata)){
 const html=read(file);
 assert.ok(html.includes('<title>'+m.title+'</title>'),file);
 assert.ok(html.includes('name="description" content="'+m.description+'"'),file);
 assert.ok(html.includes('property="og:title" content="'+m.title+'"'),file);
 assert.ok(html.includes('name="twitter:description" content="'+m.description+'"'),file);
 assert.equal(schema(html).description,m.description,file);
 assert.equal(optimizePage(html,file),html,file+' idempotence');
 assert.ok(html.includes('Đặt lịch khám'),file);
}
const clinic=read('phong-kham-phuc-an.html'),s=schema(clinic);
assert.equal(s['@type'],'MedicalClinic');
assert.equal(s.address.streetAddress,'293 Quang Trung');
assert.equal(s.openingHoursSpecification[0].opens,'17:00');
assert.equal(s.openingHoursSpecification[1].closes,'12:00');
assert.ok(clinic.includes('fetchpriority="high" loading="eager"'));
assert.ok(clinic.includes('bs-dang-tien-long-520.jpg 520w'));
assert.ok(clinic.includes('bs-dang-tien-long-860.jpg 860w'));
assert.ok(clinic.includes('bs-dang-tien-long.jpeg 1280w'));
const original=new URL('images/bs-dang-tien-long.jpeg',dist);
assert.equal(createHash('sha256').update(readFileSync(original)).digest('hex'),'752df9c55dd78f7a685345f2cac210d554a99141fd7f1c058ca3be3517eaaf33');
for(const f of ['bs-dang-tien-long-520.jpg','bs-dang-tien-long-860.jpg'])assert.ok(statSync(new URL('images/'+f,dist)).size<statSync(original).size);
const library=read('kien-thuc.html');
assert.ok(library.includes('content-visibility:auto'));
assert.ok(library.includes('id="goi-y-giai-doan"'));
assert.equal((library.match(/class="knowledge-article content-card"/g)||[]).length,articles.length);
const map=read('sitemap.xml');
assert.equal(optimizeSitemap(map),map);
assert.ok(map.includes('<loc>https://dangtienlong.vn/kien-thuc.html</loc><lastmod>2026-12-19</lastmod>'));
const titles=[],descriptions=[];
for(const file of readdirSync(new URL('bai-viet/',dist)).filter(f=>f.endsWith('.html'))){
 const h=read('bai-viet/'+file);
 titles.push(h.match(/<title>([^<]+)<\/title>/)[1]);
 descriptions.push(h.match(/<meta name="description" content="([^"]+)"/)[1]);
}
assert.equal(titles.length,articles.length);
assert.equal(new Set(titles).size,articles.length);
assert.equal(new Set(descriptions).size,articles.length);
console.log('PASS: distinct '+articles.length+' article metadata, 3 page SEO, business schema, canonical sitemap, image integrity & responsive loading, library stage guide.');
