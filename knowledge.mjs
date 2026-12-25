import {loadDue,readingFor,STORE_KEY} from './pregnancy-journey.mjs?v=4c';
import {localToday} from './pregnancy-core.mjs';
import {articleMatches,textScore,normalizeText} from './knowledge-core.mjs?v=32';
import {pinnedUrls,alertFor,alertNode} from './search-intents.mjs?v=10';
const $=id=>document.getElementById(id);
const all=[...document.querySelectorAll('.knowledge-article')].map(el=>({el,id:el.id,category:el.dataset.category,stages:el.dataset.stages.split(' '),title:el.querySelector('h2').textContent,summary:el.querySelector('p').textContent,search:el.dataset.search}));
const controls=[...document.querySelectorAll('.knowledge-filter')];
const validCategories=new Set(controls.map(x=>x.dataset.cat));
const validStages=new Set(['all','pre','post','q1','q2','q3']);
const bookmarkKey='dong-hanh-bookmarks-v1';
const readingKey='dong-hanh-reading-v1';
function readBookmarks(){
 try{const value=JSON.parse(localStorage.getItem(bookmarkKey)||'[]');return new Set(Array.isArray(value)?value.filter(x=>typeof x==='string').slice(0,100):[])}
 catch{return new Set()}
}
function readReading(){
 try{const x=JSON.parse(localStorage.getItem(readingKey)||'null');return x&&typeof x.id==='string'&&typeof x.title==='string'&&typeof x.path==='string'&&x.progress>=.04&&x.progress<.95?x:null}
 catch{return null}
}
function renderReading(){
 const card=$('continue-reading'),record=readReading();
 card.hidden=!record;if(!record)return;
 $('continue-title').textContent=record.title;
 $('continue-progress').textContent='Đã đọc khoảng '+Math.round(record.progress*100)+'% trên trình duyệt này.';
 $('continue-link').href=record.path+'?tiep-tuc=1';
}
const params=new URLSearchParams(location.search);
let category=validCategories.has(params.get('chu-de'))?params.get('chu-de'):'all';
$('stage-filter').value=validStages.has(params.get('giai-doan'))?params.get('giai-doan'):'all';
const pageSize=24;
let limit=pageSize, previousOrder='', indexReady=false, indexPromise, indexFailed=false;
const more=document.createElement('button');
more.type='button';more.className='button secondary';more.style.cssText='display:block;margin:1.25rem auto;';more.hidden=true;
const list=$('knowledge-articles');
const resultSection=$('thu-vien-ket-qua');
const allPanel=$('all-articles-panel');
const filterPanel=$('library-filter-panel');
const originalPosition=document.createComment('library result position');
resultSection.before(originalPosition);
list.after(more);
more.addEventListener('click',()=>{clearTimeout(inputTimer);const before=limit;limit+=pageSize;render(false);const next=matches[before]?.el;next?.scrollIntoView({block:'start'});next?.querySelector('h2 a')?.focus({preventScroll:true});});
let matches=[],alertBox=null,alertShown;
function loadIndex(){
 if(indexPromise)return indexPromise;
 const version=document.querySelector('main').dataset.searchVersion||'1';
 indexPromise=fetch('./article-search-index.json?v='+encodeURIComponent(version)).then(r=>{if(!r.ok)throw Error('Index unavailable');return r.json();}).then(records=>{
  const lookup=new Map(records.map(r=>[r.id,r.text]));
  for(const a of all)if(lookup.has(a.id))a.search=lookup.get(a.id);
  indexReady=true;if(normalizeText($('knowledge-search').value))render(); 
 }).catch(()=>{indexFailed=true;if(normalizeText($('knowledge-search').value))render();});
 return indexPromise;
}
function render(resetLimit=true){
 if(resetLimit)limit=pageSize;
 const f={category,stage:$('stage-filter').value,query:$('knowledge-search').value};
 const q=normalizeText(f.query),saved=readBookmarks();
 const active=q||category!=='all'||f.stage!=='all';
 if(active&&$('thu-vien').nextElementSibling!==resultSection)$('thu-vien').after(resultSection);
 else if(!active&&originalPosition.nextSibling!==resultSection)originalPosition.after(resultSection);
 if(allPanel)allPanel.hidden=Boolean(active);
 if(filterPanel&&category!=='all'&&category!=='saved')filterPanel.open=true;
 if(q&&!indexReady&&!indexFailed)loadIndex();
 const candidates=all.filter(a=>category==='saved'?saved.has(a.id):articleMatches(a,{...f,query:''}));
 const pins=q?pinnedUrls(f.query):[],pinOf=a=>pins.indexOf('./bai-viet/'+a.id+'.html');
 const scored=q?candidates.map(a=>{const pin=pinOf(a),boost=normalizeText(a.title)===q?5000:pin>=0?Math.max(1000,4000-pin*300):0;return {a,score:textScore(a,q)+boost,strict:textScore(a,q,{strict:true})+boost};}).filter(x=>x.score>0):[];
 const alert=q?alertFor(f.query):null;
 if(alert?.title!==alertShown){alertBox?.remove();alertBox=null;alertShown=alert?.title;if(alert){alertBox=alertNode(document,alert);resultSection.prepend(alertBox);}}
 const strict=scored.some(x=>x.strict>0);
 matches=q?scored.filter(x=>!strict||x.strict>0).sort((a,b)=>b.score-a.score).map(x=>x.a):candidates;
 const shown=matches.slice(0,limit), visible=new Set(shown);
 const order=shown.map(x=>x.id).join(' ');
 if(order!==previousOrder){const frag=document.createDocumentFragment();for(const a of shown)frag.append(a.el);list.prepend(frag);previousOrder=order;}
 for(const a of all)a.el.hidden=!visible.has(a);
 for(const b of controls)b.setAttribute('aria-pressed',String(b.dataset.cat===category));
 const count=matches.length;
 $('knowledge-count').textContent=(!active&&allPanel&&!allPanel.open?count+' bài trong thư viện':'Hiển thị '+shown.length+' / '+count+' bài phù hợp')+(q&&!indexReady?(indexFailed?' · Đang dùng tìm kiếm theo tiêu đề, từ khóa':' · Đang tìm thêm trong nội dung…'):'');
 $('saved-count').textContent=String(saved.size);
 $('no-articles').hidden=count!==0||Boolean(q&&!indexReady&&!indexFailed);
 more.hidden=count<=limit;more.style.display=more.hidden?'none':'block';more.textContent='Xem thêm '+Math.min(pageSize,Math.max(0,count-limit))+' bài viết';
 if(category==='saved'&&count===0)$('no-articles').querySelector('p').textContent='Chưa có bài đã lưu trên trình duyệt này. Mở một bài và chọn “Lưu bài”.';
 else $('no-articles').querySelector('p').textContent='Thử một từ khóa ngắn hơn hoặc chọn lại chủ đề.';
}
function reset(){clearTimeout(inputTimer);category='all';$('stage-filter').value='all';$('knowledge-search').value='';render();}
function showHash(){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const article=all.find(x=>x.id===id);
 if(article&&article.el.hidden){reset();limit=Math.max(pageSize,all.indexOf(article)+1);render(false);}
 const target=article?.el||$(id);if(!target)return;
 for(let parent=target.parentElement;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
 target.scrollIntoView({block:'start'});
}
for(const b of controls)b.addEventListener('click',()=>{clearTimeout(inputTimer);category=b.dataset.cat;render();showResults();});
allPanel?.addEventListener('toggle',()=>{if(!category||category==='all'){if(!normalizeText($('knowledge-search').value)&&$('stage-filter').value==='all')$('knowledge-count').textContent=allPanel.open?'Hiển thị '+Math.min(limit,matches.length)+' / '+matches.length+' bài phù hợp':matches.length+' bài trong thư viện';}});
let composing=false;
let inputTimer;
function searchInput(immediate=false){if(composing)return;clearTimeout(inputTimer);if(normalizeText($('knowledge-search').value)){category='all';$('stage-filter').value='all';loadIndex();}if(immediate===true)render();else inputTimer=setTimeout(render,120);}
$('knowledge-search').addEventListener('compositionstart',()=>{composing=true;});
$('knowledge-search').addEventListener('compositionend',()=>{composing=false;searchInput();});
$('knowledge-search').addEventListener('input',searchInput);
$('knowledge-search').addEventListener('search',searchInput);
function showResults(){$('thu-vien-ket-qua').scrollIntoView({block:'start'});}
$('knowledge-search-button').addEventListener('click',()=>{searchInput(true);showResults();});
$('knowledge-search').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&!composing){e.preventDefault();searchInput(true);showResults();}});
$('stage-filter').addEventListener('change',()=>{clearTimeout(inputTimer);render();showResults();});
$('clear-filters').addEventListener('click',reset);
$('empty-clear').addEventListener('click',()=>{reset();$('knowledge-search').focus();});
$('clear-reading').addEventListener('click',()=>{try{localStorage.removeItem(readingKey)}catch{}renderReading();});
window.addEventListener('hashchange',showHash);
window.addEventListener('storage',()=>{render();renderReading();});
document.querySelector('.library-jump')?.addEventListener('click',e=>{e.preventDefault();reset();if(allPanel)allPanel.open=true;if(location.hash!=='#thu-vien-ket-qua')history.pushState(null,'','#thu-vien-ket-qua');showHash();});
document.querySelectorAll('a[href^="#"]').forEach(l=>l.addEventListener('click',()=>{if(l.hash===location.hash)showHash();}));
render();
renderReading();
showHash();

// Personal reading suggestions are computed locally from the one shared due date.
const personalReading=document.createElement('section');
personalReading.id='personal-week-reading';personalReading.className='section';personalReading.hidden=true;
const personalHeading=document.createElement('h2');personalHeading.id='personal-week-title';
const personalBody=document.createElement('div');personalBody.className='card';
const personalNote=document.createElement('p');personalNote.className='hint';personalNote.textContent='Gợi ý theo ngày dự sinh đã ghi nhớ trên trình duyệt. Không thay thế lịch theo dõi riêng.';
const personalLinks=document.createElement('div');personalLinks.className='journey-links';
const settingsLink=document.createElement('a');settingsLink.href='./index.html#thai-ky';settingsLink.textContent='Xem hoặc cập nhật thai kỳ của tôi';
personalBody.append(personalHeading,personalNote,personalLinks,settingsLink);
personalReading.append(personalBody);
$('goi-y-giai-doan')?.before(personalReading);
function renderPersonalWeek(){
 const saved=loadDue({getItem:k=>localStorage.getItem(k),removeItem:k=>localStorage.removeItem(k)},localToday());
 personalReading.hidden=saved.status!=='saved';personalLinks.replaceChildren();
 if(saved.status!=='saved')return;
 personalHeading.textContent='Bài đọc phù hợp tuần '+saved.result.week;
 for(const item of readingFor(saved.result.age)){const a=document.createElement('a');a.href='./bai-viet/'+item.id+'.html';a.textContent=item.title;personalLinks.append(a);}
}
renderPersonalWeek();
window.addEventListener('pageshow',renderPersonalWeek);
window.addEventListener('storage',e=>{if(e.key===STORE_KEY||e.key===null)renderPersonalWeek();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderPersonalWeek();});
