(()=>{
 const box=document.querySelector('.pilot'),bar=box.querySelector('progress');
 function update(){
 const end=box.getBoundingClientRect().bottom;
 bar.value=Math.max(0,Math.min(1,scrollY/Math.max(1,scrollY+end-innerHeight)));
 }
 for(const ev of ['scroll','resize','load'])window.addEventListener(ev,update,{passive:true});
 box.addEventListener('toggle',update,true);update();
 const url=document.querySelector('link[rel=canonical]').href;
 const status=box.querySelector('[role=status]'),input=box.querySelector('input');
 const announce=message=>{for(const el of [status,...document.querySelectorAll('[data-share-status]')])el.textContent=message};
 const saveButton=box.querySelector('[data-save]');
 const bookmarkKey='dong-hanh-bookmarks-v1';
 const readingKey='dong-hanh-reading-v1';
 function readBookmarks(){
  try{const value=JSON.parse(localStorage.getItem(bookmarkKey)||'[]');return Array.isArray(value)?value.filter(x=>typeof x==='string').slice(0,100):[]}
  catch{return []}
 }
 function showSaved(saved){
  if(!saveButton)return;
  saveButton.setAttribute('aria-pressed',String(saved));
  saveButton.textContent=saved?'Đã lưu':'Lưu bài';
 }
 if(saveButton){
  const id=saveButton.dataset.articleId;
  showSaved(readBookmarks().includes(id));
  saveButton.onclick=()=>{
   try{
    const current=readBookmarks(),saved=current.includes(id);
    const next=saved?current.filter(x=>x!==id):[id,...current.filter(x=>x!==id)].slice(0,100);
    localStorage.setItem(bookmarkKey,JSON.stringify(next));showSaved(!saved);
    announce(saved?'Đã bỏ bài khỏi danh sách lưu.':'Đã lưu bài trên trình duyệt này.');
   }catch{announce('Trình duyệt đang chặn lưu bài. Mẹ vẫn có thể sao chép liên kết.')}
  };
 }
 const articleId=saveButton?.dataset.articleId;
 const articleTitle=document.querySelector('h1')?.textContent.trim()||document.title.split('·')[0].trim();
 function readingProgress(){return Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))}
 function saveReading(){
  if(!articleId)return;
  const progress=readingProgress();
  try{
   if(progress>=.95){const old=JSON.parse(localStorage.getItem(readingKey)||'null');if(old?.id===articleId)localStorage.removeItem(readingKey);return}
   if(progress<.04)return;
   localStorage.setItem(readingKey,JSON.stringify({id:articleId,title:articleTitle,path:location.pathname,progress,updatedAt:Date.now()}));
  }catch{}
 }
 let readingTimer;
 window.addEventListener('scroll',()=>{clearTimeout(readingTimer);readingTimer=setTimeout(saveReading,250)},{passive:true});
 window.addEventListener('pagehide',saveReading);
 try{
  const resume=new URLSearchParams(location.search).get('tiep-tuc')==='1';
  const record=JSON.parse(localStorage.getItem(readingKey)||'null');
  if(resume&&record?.id===articleId&&record.progress>=.04&&record.progress<.95){
   history.replaceState(null,'',location.pathname+location.hash);
   addEventListener('load',()=>requestAnimationFrame(()=>scrollTo({top:record.progress*Math.max(1,document.documentElement.scrollHeight-innerHeight),behavior:'smooth'})),{once:true});
  }
 }catch{}
 async function copy(){
 try{await navigator.clipboard.writeText(url);announce('Đã sao chép liên kết.');input.hidden=true}
 catch{input.hidden=false;input.value=url;input.select();announce('Chọn Sao chép để lưu đường dẫn bên dưới.')}
 }
 document.addEventListener('click',async event=>{
  const copyButton=event.target.closest('[data-copy]');
  const shareButton=event.target.closest('[data-share]');
  if(copyButton){await copy();return}
  if(!shareButton)return;
  if(navigator.share){try{await navigator.share({title:document.title,url});announce('Đã mở bảng chia sẻ.');return}catch(err){if(err.name==='AbortError')return}}
  await copy();if(input.hidden)announce('Thiết bị không mở được bảng chia sẻ. Đã sao chép liên kết để mẹ dán vào Zalo hoặc Messenger.');
 });
})();
