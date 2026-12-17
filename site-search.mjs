import {rankResults,excerpt} from './site-search-core.mjs';
import {STAGES,MILESTONES,WARNINGS} from './pregnancy-data.mjs';
import {CHECKLIST} from './journal-core.mjs';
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
const dynamic=[
 ...MILESTONES.map(m=>({title:m.title+' · '+m.range,summary:m.desc,text:m.action,category:'Lịch khám thai',url:'./index.html#lich-kham'})),
 ...STAGES.map(s=>({title:'Tuần '+s.from+'–'+s.to+' · '+s.title,summary:s.mother,text:[s.baby,s.mother,...s.tasks,s.common,s.watch].join(' '),category:'Thai kỳ theo tuần',url:'./index.html?week='+s.from+'#thai-ky'})),
 ...WARNINGS.map(w=>({title:w.title,summary:w.desc,text:w.desc,category:'Dấu hiệu cảnh báo',url:'./index.html#canh-bao'})),
 {title:'Checklist chuẩn bị đồ đi sinh',summary:'Danh sách đồ dùng của mẹ và bé',text:JSON.stringify(CHECKLIST),category:'Sổ theo dõi',url:'./so-theo-doi.html#do-di-sinh'}
];
function render(records,failed){
 const ranked=rankResults(records,query);
 status.textContent=ranked.length?'Tìm thấy '+ranked.length+' kết quả cho “'+query+'”.':'Không tìm thấy kết quả cho “'+query+'”. Hãy thử từ khóa ngắn hơn hoặc cách viết khác.';
 if(failed)status.textContent+=' Một số trang chưa tải được; kết quả có thể chưa đầy đủ.';
 for(const item of ranked){
  const a=document.createElement('a');a.className='search-result';a.href=item.url;
  const label=document.createElement('small');label.textContent=item.category;
  const title=document.createElement('h2');title.textContent=item.title;
  const p=document.createElement('p');p.textContent=excerpt(item,query)||item.summary;
  a.append(label,title,p);results.append(a);
 }
}
if(!query){status.textContent='Nhập từ khóa vào thanh tìm kiếm để tìm bài viết, công cụ hoặc thông tin cần thiết.';}
else{
 status.textContent='Đang tìm kiếm trong toàn bộ website…';
 Promise.allSettled(pages.map(async ([file,category])=>{
  const response=await fetch('./'+file,{cache:'no-cache'});if(!response.ok)throw Error('Không tải được trang');
  return staticRecords(new DOMParser().parseFromString(await response.text(),'text/html'),file,category);
 })).then(values=>render([...values.flatMap(v=>v.status==='fulfilled'?v.value:[]),...dynamic],values.some(v=>v.status==='rejected')));
}
