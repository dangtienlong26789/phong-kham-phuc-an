import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {early,earlySources} from '../content/early.mjs';
import {normalizeText} from '../dist/knowledge-core.mjs';
const read=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8');
const library=read('kien-thuc.html');
assert.equal(early.length,5);
assert.equal(library.match(/class="cluster-card early-card"/g).length,5);
for(const item of early){
 const path='bai-viet/'+item.id+'.html',s=read(path);
 assert.ok(s.includes('href="tel:115"')&&s.indexOf('href="tel:115"')<s.indexOf(item.questions[0][0]));
 assert.ok(s.includes('Nguồn tổng hợp ngày 16/12/2026')&&s.includes('href="../kien-thuc.html#thai-ky-som"'));
 assert.ok(read('sitemap.xml').includes('/'+path+'<'));
 assert.ok(read('chu-de/'+item.cat+'.html').includes(path));
 for(const ref of item.refs) assert.ok(s.includes(earlySources[ref].url));
 for(const [question] of item.questions)assert.ok(s.includes(question));
 const block=library.split('id="'+item.id+'"')[1].split('</article>')[0];
 assert.ok(normalizeText(block).includes(normalizeText(item.title)));
}
