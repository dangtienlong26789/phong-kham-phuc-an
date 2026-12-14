import {articleMatches,textScore,normalizeText} from './knowledge-core.mjs?v=31';
const $=id=>document.getElementById(id);
const all=[...document.querySelectorAll('.knowledge-article')].map(el=>({el,id:el.id,category:el.dataset.category,stages:el.dataset.stages.split(' '),title:el.querySelector('summary h2').textContent,summary:el.querySelector('summary p').textContent,search:el.dataset.search}));
const controls=[...document.querySelectorAll('.knowledge-filter')];
const validCategories=new Set(controls.map(x=>x.dataset.cat));
const validStages=new Set(['all','pre','post','q1','q2','q3']);
const params=new URLSearchParams(location.search);
let category=validCategories.has(params.get('chu-de'))?params.get('chu-de'):'all';
$('stage-filter').value=validStages.has(params.get('giai-doan'))?params.get('giai-doan'):'all';
function render(){
 const f={category,stage:$('stage-filter').value,query:$('knowledge-search').value};
 let count=0;
 const strict=normalizeText(f.query)&&all.some(a=>articleMatches(a,f)&&textScore(a,f.query,{strict:true})>0);
 const sorted=normalizeText(f.query)?[...all].sort((a,b)=>textScore(b,f.query)-textScore(a,f.query)):all;
 for(const item of sorted)$('knowledge-articles').append(item.el);
 for(const item of all){const matched=articleMatches(item,f)&&(!strict||textScore(item,f.query,{strict:true})>0);item.el.hidden=!matched;if(matched)count++;}
 for(const b of controls)b.setAttribute('aria-pressed',String(b.dataset.cat===category));
 $('knowledge-count').textContent='Hiển thị '+count+' / '+all.length+' bài viết';
 $('no-articles').hidden=count!==0;
}
function reset(){category='all';$('stage-filter').value='all';$('knowledge-search').value='';render();}
function showHash(){
 let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
 const article=all.find(x=>x.id===id);if(!article)return;
 if(article.el.hidden)reset();
 article.el.querySelector('details').open=true;
 article.el.scrollIntoView({block:'start'});
}
for(const b of controls)b.addEventListener('click',()=>{category=b.dataset.cat;render();});
let composing=false;
function searchInput(){if(composing)return; if(normalizeText($('knowledge-search').value)){category='all';$('stage-filter').value='all';}render();}
$('knowledge-search').addEventListener('compositionstart',()=>{composing=true;});
$('knowledge-search').addEventListener('compositionend',()=>{composing=false;searchInput();});
$('knowledge-search').addEventListener('input',searchInput);
$('knowledge-search').addEventListener('search',searchInput);
function showResults(){const first=all.find(x=>!x.el.hidden);(first?.el||$('knowledge-count')).scrollIntoView({block:'start'});}
$('knowledge-search-button').addEventListener('click',()=>{searchInput();showResults();});
$('knowledge-search').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&!composing){e.preventDefault();searchInput();showResults();}});
$('stage-filter').addEventListener('change',render);
$('clear-filters').addEventListener('click',reset);
$('empty-clear').addEventListener('click',()=>{reset();$('knowledge-search').focus();});
window.addEventListener('hashchange',showHash);
document.querySelectorAll('a[href^="#"]').forEach(l=>l.addEventListener('click',()=>{if(l.hash===location.hash)showHash();}));
render();
showHash();
