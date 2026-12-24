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
