// Đầu trang trên điện thoại: nút Tìm và Menu mở/đóng từng phần. Không có JavaScript thì mọi mục vẫn hiện sẵn.
const header=document.querySelector('.header');
const buttons=header?[...header.querySelectorAll('[data-head]')]:[];
const set=(button,open)=>{
 button.setAttribute('aria-expanded',String(open));
 header.toggleAttribute('data-'+button.dataset.head,open);
};
for(const button of buttons)button.addEventListener('click',()=>{
 const open=button.getAttribute('aria-expanded')!=='true';
 for(const other of buttons)set(other,other===button&&open);
 if(open&&button.dataset.head==='tim')document.getElementById('site-query')?.focus();
});
header?.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return;
 const opened=buttons.find(b=>b.getAttribute('aria-expanded')==='true');
 if(opened){set(opened,false);opened.focus();}
});
// Chọn một mục trong cùng trang thì thu menu lại.
header?.querySelector('nav')?.addEventListener('click',event=>{if(event.target.closest('a'))for(const b of buttons)set(b,false);});

// Nút Tìm ở thanh dưới: mở ô tìm kiếm ngay trên trang đang đọc, đóng lại thì vẫn ở chỗ cũ.
// Không có JavaScript hoặc trình duyệt cũ thì nút dẫn thẳng đến trang tìm kiếm.
const quick=document.querySelector('[data-tim-nhanh]');
const suggestions=['ra máu','bé ít đạp','rỉ ối','đau bụng','đau đầu','sốt'];
let panel;
function buildPanel(target){
 const box=document.createElement('dialog');
 box.className='tim-nhanh';
 box.setAttribute('aria-labelledby','tim-nhanh-ten');
 box.innerHTML='<div class="tim-nhanh-dau"><h2 id="tim-nhanh-ten">Mẹ muốn tìm gì?</h2><button type="button" data-dong>Đóng</button></div><form role="search" method="get"><input name="q" type="search" aria-labelledby="tim-nhanh-ten" placeholder="Ví dụ: cúm, NIPT" maxlength="150" required autocomplete="off" enterkeyhint="search"><button type="submit">Tìm</button></form><p>Triệu chứng cần xem ngay</p><ul></ul>';
 box.querySelector('form').action=target;
 for(const text of suggestions){
  const item=document.createElement('li'),link=document.createElement('a'),url=new URL(target);
  url.searchParams.set('q',text);link.href=url.href;link.textContent=text[0].toUpperCase()+text.slice(1);
  item.append(link);box.querySelector('ul').append(item);
 }
 box.querySelector('[data-dong]').addEventListener('click',()=>box.close());
 box.addEventListener('click',event=>{if(event.target===box)box.close();});
 document.body.append(box);
 return box;
}
if(quick&&typeof HTMLDialogElement==='function'&&HTMLDialogElement.prototype.showModal){
 quick.setAttribute('aria-haspopup','dialog');
 quick.addEventListener('click',event=>{
  if(event.ctrlKey||event.metaKey||event.shiftKey)return;
  event.preventDefault();
  panel??=buildPanel(quick.href);
  panel.showModal();
  panel.querySelector('input').focus();
 });
}
