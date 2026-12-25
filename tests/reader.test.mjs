import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
const base=new URL('../dist/',import.meta.url);
for(const file of readdirSync(base,{recursive:true}).filter(x=>x.endsWith('.html')&&!/(^|\/)(google[0-9a-f]+\.html$|content\/)|^dist\//.test(x))){
 const page=new URL(file,base),s=readFileSync(page,'utf8');
 for(const token of ['class="care-bar"','class="policy-links shell"','data-reader ','class="site-search shell"'])assert.equal(s.split(token).length,2,file+' '+token);
 for(const [,value] of s.matchAll(/(?:href|action|src)="([^"]+)"/g)){
  const url=new URL(value,page);if(url.protocol!=='file:')continue;
  const hash=url.hash;url.hash='';url.search='';
  assert.ok(existsSync(url),file+' '+value);
  if(hash)assert.ok(readFileSync(url,'utf8').includes('id="'+hash.slice(1)+'"'),file+' '+value);
 }
 if(file.startsWith('bai-viet/')){
  const date=s.match(/Ngày tổng hợp nguồn: ([0-9/]+)/)[1];
  assert.ok(s.includes('Nguồn tổng hợp ngày '+date)&&(s.includes('Tác giả ·')||s.includes('Thư viện · Đồng hành cùng mẹ và bé'))&&s.includes('class="editor-note"'),file);
 }
}

// The shared contact bar must not depend on consent visibility or input focus.
// Some privacy browsers hide consent UI without setting its HTML hidden attribute.
const css=readFileSync(new URL('reader.css',base),'utf8');
assert.match(css,/\.care-bar\{display:flex;position:fixed;[^}]*bottom:0/);
assert.doesNotMatch(css,/body:has\([^\n]*\)\s*\.care-bar\s*\{\s*display:none/);
assert.match(css,/body \.analytics-consent\{bottom:84px;bottom:calc\(84px \+ env\(safe-area-inset-bottom, 0px\)\)/);
for(const file of readdirSync(base,{recursive:true}).filter(x=>x.endsWith('.html')&&!/(^|\/)(google[0-9a-f]+\.html$|content\/)|^dist\//.test(x))){
 const html=readFileSync(new URL(file,base),'utf8');
 assert.match(html,/data-reader href="(?:\.\.\/|\.\/)reader\.css\?v=83"/,file);
 const nav=html.match(/<nav class="care-bar"[^>]*>[\s\S]*?<\/nav>/)?.[0];
 assert.ok(nav?.includes('https://zalo.me/0942396669')&&nav.includes('#dat-lich')&&nav.includes('tel:0942396669'),file);
}
