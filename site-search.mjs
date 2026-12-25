import {rankResults,excerpt} from './site-search-core.mjs?v=13';
import {alertFor,alertNode} from './search-intents.mjs?v=11';
const pages=[
 ['chinh-sach.html','Biên tập và quyền riêng tư'],
 ['kien-thuc.html','Thư viện kiến thức'],['index.html','Theo dõi thai kỳ'],['chuan-bi-sinh.html','Chuẩn bị đi sinh & sau sinh'],['dem-cu-dong-thai.html','Đếm cử động thai'],['duong-huyet-thai-ky.html','Đường huyết thai kỳ'],['so-theo-doi.html','Sổ theo dõi'],['bach-phan-vi.html','Công cụ bách phân vị thai'],['phong-kham-phuc-an.html','Phòng khám Phúc An']
];
const query=(new URLSearchParams(location.search).get('q')||'').trim().slice(0,150);
const status=document.getElementById('search-status'), results=document.getElementById('site-search-results');
document.getElementById('site-query').value=query;
const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
function textOf(el){const walker=el.ownerDocument.createTreeWalker(el,4);const items=[];while(walker.nextNode())items.push(walker.currentNode.nodeValue);return clean(items.join(' '));}
function staticRecords(doc,file,category){
 const main=doc.querySelector('main');if(!main)return [];
 if(file==='kien-thuc.html')return [...main.querySelectorAll('.knowledge-article[id]')].map(el=>({title:clean(el.querySelector('h2')?.textContent),summary:clean(el.querySelector('p')?.textContent),text:clean(el.dataset.search),category,url:el.querySelector('h2 a')?.getAttribute('href')||'./'+file+'#'+encodeURIComponent(el.id)}));
 // Do not index user-entered values, scripts, or hidden personal records. Only public HTML.
 main.querySelectorAll('script,style,svg,template,noscript').forEach(x=>x.remove());
 const sections=[...main.querySelectorAll('section[id],article[id]')].filter(x=>x.querySelector('h1,h2,h3')&&!x.closest('[hidden]'));
 const records=sections.map(el=>({title:clean(el.querySelector('h1,h2,h3').textContent),summary:clean(el.querySelector('p')?.textContent),text:textOf(el),category,url:'./'+file+'#'+encodeURIComponent(el.id)}));
 const copy=main.cloneNode(true);copy.querySelectorAll('section[id],article[id]').forEach(x=>x.remove());
 records.push({title:category,summary:clean(main.querySelector('h1')?.textContent),text:textOf(copy),category,url:'./'+file});
 return records;
}
async function fallbackDynamic(){
 const [{STAGES,MILESTONES,WARNINGS},{CHECKLIST}]=await Promise.all([import('./pregnancy-data.mjs'),import('./journal-core.mjs')]);
 return [
 ...MILESTONES.map(m=>({title:m.title+' · '+m.range,summary:m.desc,text:m.action,category:'Lịch khám thai',url:'./index.html#lich-kham'})),
 ...STAGES.map(s=>({title:'Tuần '+s.from+'–'+s.to+' · '+s.title,summary:s.mother,text:[s.baby,s.mother,...s.tasks,s.common,s.watch].join(' '),category:'Thai kỳ theo tuần',url:'./index.html?week='+s.from+'#thai-ky'})),
 ...WARNINGS.map(w=>({title:w.title,summary:w.desc,text:w.desc,category:'Dấu hiệu cảnh báo',url:'./index.html#canh-bao'})),
 {title:'Checklist chuẩn bị đồ đi sinh',summary:'Danh sách đồ dùng của mẹ và bé',text:JSON.stringify(CHECKLIST),category:'Sổ theo dõi',url:'./so-theo-doi.html#do-di-sinh'}
];
}
function render(records,failed){
 const ranked=rankResults(records,query);
 status.textContent=ranked.length?'Tìm thấy '+ranked.length+' kết quả cho “'+query+'”.':'Không tìm thấy kết quả cho “'+query+'”. Hãy thử từ khóa ngắn hơn hoặc cách viết khác.';
 if(failed)status.textContent+=' Một số trang chưa tải được; kết quả có thể chưa đầy đủ.';
 let cursor=0;
 const more=document.createElement('button');more.type='button';more.className='button secondary';more.style.cssText='display:block;margin:1rem auto';
 function appendBatch(){
  const end=Math.min(cursor+24,ranked.length),frag=document.createDocumentFragment();
  for(const item of ranked.slice(cursor,end)){
   const a=document.createElement('a');a.className='search-result';a.href=item.url;
   const label=document.createElement('small');label.textContent=item.category;
   const title=document.createElement('h2');title.textContent=item.title;
   const p=document.createElement('p');const near=excerpt(item,query);p.textContent=near.startsWith('…')?near:item.summary||near;
   a.append(label,title,p);frag.append(a);
  }
  const first=frag.firstElementChild;results.append(frag);const previous=cursor;cursor=end;
  more.hidden=cursor>=ranked.length;more.style.display=more.hidden?'none':'block';more.textContent='Xem thêm '+Math.min(24,ranked.length-cursor)+' kết quả';
  if(previous&&first){first.focus({preventScroll:true});first.scrollIntoView({block:'center'});}
 }
 results.after(more);more.addEventListener('click',appendBatch);appendBatch();
}
if(!query){status.textContent='Nhập từ khóa vào thanh tìm kiếm để tìm bài viết, công cụ hoặc thông tin cần thiết.';}
else{
 const alert=alertFor(query);if(alert)(document.querySelector('#search-main .sub')||status).before(alertNode(document,alert));
 status.textContent='Đang tìm kiếm trong toàn bộ website…';
 const versions=new URL(import.meta.url).searchParams;
 const getIndex=async(file,version)=>{
  const response=await fetch('./'+file+'?v='+encodeURIComponent(version||'1'));if(!response.ok)throw Error('Index unavailable');
  const data=await response.json();if(!Array.isArray(data))throw Error('Invalid index');return data;
 };
 const oldPage=async([file,category])=>{
  const response=await fetch('./'+file);if(!response.ok)throw Error('Không tải được trang');
  return staticRecords(new DOMParser().parseFromString(await response.text(),'text/html'),file,category);
 };
 const articles=getIndex('article-search-index.json',versions.get('v')).then(records=>({records,failed:false})).catch(async()=>{
  try{return {records:await oldPage(pages.find(x=>x[0]==='kien-thuc.html')),failed:true};}catch{return {records:[],failed:true};}
 });
 const tools=getIndex('page-search-index.json',versions.get('p')).then(records=>({records,failed:false})).catch(async()=>{
  const settled=await Promise.allSettled([...pages.filter(x=>x[0]!=='kien-thuc.html').map(oldPage),fallbackDynamic()]);
  return {records:settled.flatMap(v=>v.status==='fulfilled'?v.value:[]),failed:settled.some(v=>v.status==='rejected')};
 });
 Promise.all([articles,tools]).then(([a,t])=>{
  const policy=r=>r.category==='Biên tập và quyền riêng tư';
  render([...t.records.filter(policy),...a.records,...t.records.filter(r=>!policy(r))],a.failed||t.failed);
 });
}
