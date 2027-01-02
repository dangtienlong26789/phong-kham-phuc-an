import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src=readFileSync(new URL('../dist/site-events.mjs',import.meta.url),'utf8');
function run({choice=null,search='',host='dangtienlong.vn',ref='https://www.google.com/search?q=private'}={}){
 const handlers={},sent=[],cookies=[],buttons=[];
 const store=new Map(choice?[['phuc_an_analytics_consent_v1',choice]]:[]);
 const node=()=>({append(...x){buttons.push(...x)},addEventListener(k,h){this[k]=h}});
 const document={title:'Bài thử',referrer:ref,visibilityState:'visible',body:node(),
  querySelector:q=>q.includes('canonical')?{href:'https://dangtienlong.vn/bai-viet/nipt.html'}:null,
  createElement:node,addEventListener:(k,h)=>handlers[k]=h,get cookie(){return '_ga=1; _ga_9JJ1=2; khac=3'},set cookie(v){cookies.push(v)}};
 const click=()=>{for(const href of ['tel:115','tel:0942396669','https://cal.com/phongkhamphucan/dat-lich-kham','https://zalo.me/0942396669','https://www.google.com/maps/search/','#dat-lich'])
  handlers.click({target:{closest:()=>({href,classList:{contains:()=>false},closest:()=>null})}})};
 vm.runInNewContext(src,{URL,URLSearchParams,location:new URL('https://'+host+'/bai-viet/nipt.html'+search),document,screen:{width:390},
  navigator:{sendBeacon:u=>sent.push(new URL(u))},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}});
 click();
 return {sent,cookies,button:buttons[0],click};
}
const {sent,cookies}=run({search:'?utm_source=zalo&utm_medium=social&utm_content=private&q=private#private'});
assert.ok(sent.every(u=>u.origin+u.pathname==='https://phucan.goatcounter.com/count'));
assert.equal(sent[0].searchParams.get('p'),'/bai-viet/nipt.html');
assert.equal(sent[0].searchParams.get('r'),'https://www.google.com');
assert.equal(sent[0].searchParams.get('q'),'?utm_source=zalo&utm_medium=social');
assert.deepEqual(sent.slice(1).map(u=>u.searchParams.get('p')),['phone_click','calendar_click','zalo_click','directions_click','booking_click'].map(x=>x+' /bai-viet/nipt.html'));
assert.ok(sent.slice(1).every(u=>u.searchParams.get('e')==='true'));
assert.doesNotMatch(sent.join(),/private|0942396669|115/);
assert.ok(cookies.length===4&&cookies.every(c=>/^_ga/.test(c)&&c.includes('max-age=0')));
assert.equal(run({search:'?utm_source=private'}).sent[0].searchParams.get('q'),null);
assert.equal(run({search:'?utm_source=zalo&utm_source=facebook'}).sent[0].searchParams.get('q'),null);
assert.equal(run({choice:'denied'}).sent.length,0);
assert.equal(run({host:'localhost'}).sent.length,0);
assert.equal(run({ref:'https://dangtienlong.vn/x'}).sent[0].searchParams.get('r'),null);
const on=run();on.button.click();const n=on.sent.length;on.click();
assert.equal(on.sent.length,n);assert.match(on.button.textContent,/Bật lại/);
console.log('PASS: thống kê GoatCounter không cookie, không gửi dữ liệu riêng, tắt được.');
