// Trang chủ trên điện thoại: mở, đóng các phần thu gọn và tự mở phần được liên kết tới.
import {loadDue} from './pregnancy-journey.mjs?v=4c';
import {localToday} from './pregnancy-core.mjs';
const folds=[...document.querySelectorAll('.home-fold')];
const small=matchMedia('(max-width:650px)');
function set(fold,open){
 fold.toggleAttribute('data-mo',open);
 const button=fold.querySelector('.fold-button');
 button.textContent=open?'Thu gọn':'Mở';
 button.setAttribute('aria-expanded',String(open));
 button.setAttribute('aria-label',(open?'Thu gọn: ':'Mở: ')+fold.querySelector('h2').textContent);
}
for(const fold of folds)fold.querySelector('.section-head').addEventListener('click',event=>{
 if(small.matches&&!event.target.closest('a'))set(fold,!fold.hasAttribute('data-mo'));
});
function reveal(hash,scroll){
 let target=null;
 try{target=document.getElementById(decodeURIComponent(hash.slice(1)));}catch{return;}
 const fold=target?.closest('.home-fold');
 if(!fold)return;
 set(fold,true);
 if(scroll&&small.matches)target.scrollIntoView();
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(link)reveal(link.getAttribute('href'),false);
},true);
window.addEventListener('hashchange',()=>reveal(location.hash,true));
const week=document.getElementById('thai-ky');
if(new URLSearchParams(location.search).has('week'))set(week,true);
if(location.hash)reveal(location.hash,true);
let saved=false;
try{saved=loadDue(localStorage,localToday()).status==='saved';}catch{}
if(saved){
 week.toggleAttribute('data-co-tuoi',true);
 document.getElementById('age-form').addEventListener('submit',()=>{
  if(small.matches&&document.getElementById('age-error').hidden)document.getElementById('age-result').scrollIntoView();
 });
}
