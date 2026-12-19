import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../dist/site-events.mjs',import.meta.url),'utf8');
function run(consent, search){
 const handlers={},node={dataset:{},append(){},setAttribute(){},addEventListener(){},querySelector(){return null}};
 const document={...node,title:'clinic',referrer:'https://example.com/?private',head:node,body:node,createElement:()=>node,addEventListener:(k,h)=>handlers[k]=h};
 const window={dispatchEvent(){}};
 vm.runInNewContext(src,{URL,URLSearchParams,location:new URL('https://dangtienlong.vn/'+search),window,document,localStorage:{getItem:()=>consent},CustomEvent:class{}});
 for(const href of ['tel:115','tel:0942396669','https://calendar.app.google/example','https://zalo.me/0942396669','https://www.google.com/maps/search/','#dat-lich']){
  handlers.click({target:{closest:()=>({href,classList:{contains:()=>false},closest:()=>null})}});
 }
 return Array.from(window.dataLayer||[],a=>Array.from(a));
}
assert.equal(run('denied','').length,0);
const data=run('granted','?utm_source=zalo&utm_medium=social&utm_campaign=dat_lich&utm_content=private&q=private#private');
assert.deepEqual(data.filter(a=>a[0]==='event').map(a=>a[1]),['phone_click','calendar_click','zalo_click','directions_click','booking_click']);
assert.equal(data[2][2].campaign_name,'dat_lich');
assert.equal(data[2][2].campaign_source,'zalo');
assert.equal(data[2][2].campaign_medium,'social');
assert.doesNotMatch(JSON.stringify(data.filter(a=>a[0]!=='js')),/private|0942396669|115/);
assert.doesNotMatch(JSON.stringify(run('granted','?utm_source=private')),/private/);
assert.doesNotMatch(JSON.stringify(run('granted','?utm_source=zalo&utm_source=facebook')),/campaign_source/);
