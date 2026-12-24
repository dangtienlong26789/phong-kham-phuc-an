import {articles,guides} from '../content/knowledge-data.mjs';
import {pilot} from '../scripts/pilot.mjs';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const selected=articles.filter(a=>pilot(a.id));
assert.equal(selected.length,269);
for(const a of selected){
 const html=readFileSync(new URL('../dist/bai-viet/'+a.id+'.html',import.meta.url),'utf8');
 const plain=html.replace(/<[^>]+>/g,' ').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replace(/\s+/g,' ').replace(/ +([.,;:])/g,'$1');
 for(const x of [...a.know,...a.actions,...a.attention.split(/ (?=Nếu phù tay)/),...(guides[a.id]?.rows.flat()||[])])assert.ok(plain.replaceAll(' ','').includes(x.replace(/\s/g,'')),x);
 assert.ok(html.includes('id="di-kham">')&&html.includes('data-share')&&html.includes('data-copy'));
 assert.ok(html.includes('data-save')&&html.includes('data-article-id="'+a.id+'"'));
 assert.ok(html.includes('dong-hanh-reading-v1')&&html.includes("get('tiep-tuc')==='1'"));
 assert.ok(html.includes("event.target.closest('[data-share]')")&&html.includes("event.target.closest('[data-copy]')"));
}

import {third} from '../scripts/reading-third.mjs';
assert.equal(Object.keys(third).length,11);
for(const [id,t] of Object.entries(third)){
 const html=readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url),'utf8');
 assert.ok(html.includes('class="level urgent"')&&html.indexOf('class="level urgent"')<html.indexOf('id="hoi-dap"'));
 assert.equal(html.includes('class="level home"'),!!t.home);
 assert.ok(!html.includes('undefined</p>'));
 if(['thai-nho','dai-thao-duong'].includes(id))assert.ok(html.includes('secondary article-action'));
}

import {fourth} from '../scripts/reading-fourth.mjs';
assert.equal(Object.keys(fourth).length,8);
for(const [id,t] of Object.entries(fourth)){
 const html=readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url),'utf8');
 assert.equal(html.split('id="hoi-dap"')[1].split('</section>')[0].match(/<summary>/g).length,t.faq.length);
 if(id==='thai-may')assert.ok(html.includes('href="../dem-cu-dong-thai.html"'));
 if(id.startsWith('chuan-bi-do'))assert.equal(html.match(/type="checkbox"/g).length,27);
}
import {fifth} from '../scripts/reading-fifth.mjs';
assert.equal(Object.keys(fifth).length,10);
for(const [id,t] of Object.entries(fifth)){
 const html=readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url),'utf8');
 assert.equal(html.split('id="hoi-dap"')[1].split('</section>')[0].match(/<summary>/g).length,t.faq.length);
 if(t.heading)assert.ok(html.includes('<h2>'+t.heading+'</h2>')&&html.includes('href="#di-kham">'+t.heading));
 if(['hieu-sieu-am','nghiem-phap-duong-huyet'].includes(id))assert.ok(html.includes('secondary article-action'));
}
import {sixth} from '../scripts/reading-sixth.mjs';
assert.equal(Object.keys(sixth).length,10);
for(const [id,t] of Object.entries(sixth)){
 const html=readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url),'utf8');
 assert.equal(html.split('id="hoi-dap"')[1].split('</section>')[0].match(/<summary>/g).length,t.faq.length);
 if(id==='lich-uong-vi-chat'){
  assert.equal(html.split('id="tra-vien"')[1].split('</section>')[0].match(/<summary>/g).length,6);
  assert.ok(html.includes('06:00')&&html.includes('07:30'));
 }
}
import {seventh} from '../scripts/reading-seventh.mjs';
assert.equal(Object.keys(seventh).length,6);
for(const [id,t] of Object.entries(seventh)){
 const html=readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url),'utf8');
 assert.equal(html.split('id="hoi-dap"')[1].split('</section>')[0].match(/<summary>/g).length,t.faq.length);
 if(t.groups)assert.equal(html.split('id="tra-0"')[1].split('</section>')[0].match(/<summary>/g).length,6);
 if(t.steps)assert.ok(html.indexOf('id="thao-tac"')>html.indexOf('id="di-kham"')&&html.includes(t.steps[2]));
 if(id.startsWith('cham-soc-'))assert.ok(html.includes('href="tel:115"'));
}
import {eighth} from '../scripts/reading-eighth.mjs';
assert.equal(Object.keys(eighth).length,7);
for(const [id,t] of Object.entries(eighth)){
 const html=readFileSync(new URL('../dist/bai-viet/'+id+'.html',import.meta.url),'utf8');
 assert.equal(html.split('id="hoi-dap"')[1].split('</section>')[0].match(/<summary>/g).length,t.faq.length);
 if(t.groups)assert.equal(html.split('id="tra-0"')[1].split('</section>')[0].match(/<summary>/g).length,guides[id].rows.length);
}
