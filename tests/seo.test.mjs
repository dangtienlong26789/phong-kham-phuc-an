import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articles,categories} from '../content/knowledge-data.mjs';
const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
const publicPages=['chinh-sach.html','index.html','kien-thuc.html','phong-kham-phuc-an.html','bach-phan-vi.html','dem-cu-dong-thai.html','duong-huyet-thai-ky.html','chuan-bi-sinh.html','mua-dong.html','tet.html'];
for(const file of publicPages){
 const html=read(file);
 assert.match(html,/name="robots" content="index, follow, max-image-preview:large"/,file);
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1,file);
 assert.equal((html.match(/property="og:title"/g)||[]).length,1,file);
 assert.equal((html.match(/data-site-seo/g)||[]).length,1,file);
 assert.equal((html.match(/data-site-events/g)||[]).length,1,file);
}
for(const file of ['so-theo-doi.html','tim-kiem.html'])assert.match(read(file),/name="robots" content="noindex, follow"/,file);
assert.ok(read('robots.txt').includes('/sitemap.xml'));
assert.equal((read('sitemap.xml').match(/<url>/g)||[]).length,publicPages.length+articles.length+categories.length+7);
assert.ok(read('index.html').includes(articles.length+' bài hướng dẫn'));
const knowledge=read('kien-thuc.html');
assert.ok(knowledge.indexOf('id="search-controls"')<knowledge.indexOf('aria-labelledby="quick-title"'));
assert.equal((knowledge.match(/class="quick-card/g)||[]).length,11);
assert.ok(!/googletagmanager|google-analytics|plausible|umami/i.test(knowledge));
const analytics=read('site-events.mjs');
assert.match(analytics,/G-9JJ1HLQTGR/);
assert.match(analytics,/CONSENT_GRANTED/);
assert.match(analytics,/Không gửi họ tên, số điện thoại, ngày sinh/);
assert.match(analytics,/googletagmanager\.com\/gtag\/js/);
assert.ok(analytics.indexOf('if(consent===CONSENT_GRANTED)loadAnalytics()')>0);
console.log('PASS: SEO, sitemap, discovery and consent-gated GA4 analytics.');

const origin='https://dangtienlong.vn/';
const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size,urls.length);
assert.ok(read('robots.txt').includes('Sitemap: '+origin+'sitemap.xml'));
for(const url of urls){
 assert.ok(url.startsWith(origin));
 const file=url.slice(origin.length)||'index.html';
 assert.ok(file.endsWith('.html'));
 const page=read(file);
 assert.ok(page.includes('rel="canonical" href="'+url+'"'),file);
 assert.ok(page.includes('property="og:url" content="'+url+'"'),file);
 assert.ok(page.includes('property="og:image" content="'+origin+'images/bs-dang-tien-long.jpeg"'),file);
 assert.ok(!page.includes('.chatgpt.site'));
}
