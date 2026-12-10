// The sticky header can wrap differently on tablets. Measure its actual size.
const header=document.querySelector('.header');
const root=document.documentElement;
function updateOffset(){
 const sticky=getComputedStyle(header).position==='sticky';
 root.style.setProperty('--clinic-anchor-offset',((sticky?header.getBoundingClientRect().height:0)+12)+'px');
}
function goBooking(){
 if(location.hash!=='#dat-lich')return;
 updateOffset();
 document.getElementById('dat-lich')?.scrollIntoView({block:'start',behavior:'instant'});
}
updateOffset();
if(typeof ResizeObserver!=='undefined')new ResizeObserver(updateOffset).observe(header);
window.addEventListener('resize',updateOffset);
window.addEventListener('hashchange',goBooking);
document.querySelectorAll('a[href$="#dat-lich"]').forEach(a=>a.addEventListener('click',()=>{
 if(location.hash==='#dat-lich')requestAnimationFrame(goBooking);
}));
if(location.hash==='#dat-lich')requestAnimationFrame(goBooking);
