// Privacy-first event layer. No data leaves the browser until an analytics
// provider and measurement ID are explicitly configured.
const classify=link=>{
 const href=link.href||'';
 if(href.includes('calendar.app.google'))return 'booking_click';
 if(href.includes('zalo.me'))return 'zalo_click';
 if(href.startsWith('tel:'))return 'phone_click';
 if(/maps|google\.com\/maps/.test(href))return 'directions_click';
 if(link.classList.contains('permalink'))return 'article_permalink';
 if(link.closest('.knowledge-article'))return 'article_link';
 return null;
};
window.siteEventQueue=window.siteEventQueue||[];
document.addEventListener('click',event=>{
 const link=event.target.closest?.('a'); if(!link)return;
 const name=classify(link); if(!name)return;
 const detail={name,path:location.pathname,label:(link.textContent||'').trim().slice(0,120)};
 window.siteEventQueue.push(detail);
 window.dispatchEvent(new CustomEvent('site:engagement',{detail}));
});
