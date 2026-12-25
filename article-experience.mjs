// Native anchors work without JavaScript; expand any disclosure that contains the target.
function reveal(hash){
 let id;try{id=decodeURIComponent(hash.slice(1));}catch{return null}
 if(!id)return null;
 const element=document.getElementById(id);if(!element)return null;
 if(element.tagName==='DETAILS')element.open=true;
 for(let p=element.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
 return element;
}
for(const a of document.querySelectorAll('.article-quick-nav a,.article-toc a'))a.addEventListener('click',()=>reveal(a.hash));
window.addEventListener('hashchange',()=>reveal(location.hash)?.scrollIntoView({block:'start'}));
if(location.hash){const target=reveal(location.hash);if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}

// Cỡ chữ bài viết: mẹ chọn một lần, các bài sau giữ nguyên.
const sizeKey='dong-hanh-co-chu',root=document.documentElement;
const sizeButtons=[...document.querySelectorAll('.co-chu button')];
function showSize(){for(const b of sizeButtons)b.setAttribute('aria-pressed',String(b.dataset.co===(root.dataset.coChu||'vua')));}
for(const b of sizeButtons)b.addEventListener('click',()=>{
 const size=b.dataset.co;
 if(size==='vua')delete root.dataset.coChu;else root.dataset.coChu=size;
 try{if(size==='vua')localStorage.removeItem(sizeKey);else localStorage.setItem(sizeKey,size);}catch{}
 showSize();
});
showSize();
