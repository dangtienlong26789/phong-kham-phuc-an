// Thống kê bằng GoatCounter: không cookie, không mã nhận dạng, không tải mã của bên thứ ba.
// Trang chỉ gửi một yêu cầu đếm cho mỗi lượt xem và mỗi lượt nhấn nút liên hệ.
// Không gửi họ tên, số điện thoại, ngày sinh, từ khóa tìm kiếm hay dữ liệu trong sổ theo dõi.
const ENDPOINT='https://phucan.goatcounter.com/count';
const OFF_KEY='phuc_an_analytics_consent_v1';
const HOSTS=['dangtienlong.vn','www.dangtienlong.vn'];

// Người đã chọn "Không" ở ô hỏi trước đây vẫn được giữ nguyên lựa chọn.
const isOff=()=>{try{return localStorage.getItem(OFF_KEY)==='denied'}catch{return false}};
const setOff=off=>{try{off?localStorage.setItem(OFF_KEY,'denied'):localStorage.removeItem(OFF_KEY)}catch{}};

// Only approved, non-patient campaign labels may enter Analytics.
const labels={
 source:['zalo','facebook','messenger','instagram','tiktok','youtube','google','qr','clinic','newsletter'],
 medium:['social','organic','referral','chat','message','messaging','qr','offline','email','cpc','paid_social','sms'],
 campaign:['dat_lich','dat-lich','booking','phong_kham','phuc_an','website','thu_vien','kien_thuc','gioi_thieu','clinic','homepage','clinic_booking'],
 content:['bio','post','story','button','profile','poster','flyer','menu','signature','qr','link','banner']
};
const campaign=()=>{
 const query=new URLSearchParams(location.search), out=new URLSearchParams();
 for(const [key,allowed] of Object.entries(labels)){
  const values=query.getAll('utm_'+key);
  if(values.length===1&&allowed.includes(values[0].toLowerCase()))out.set('utm_'+key,values[0].toLowerCase());
 }
 return out.has('utm_source')?'?'+out:'';
};
const pagePath=()=>{
 try{
  const url=new URL(document.querySelector('link[rel="canonical"]').href);
  if(HOSTS.includes(url.hostname))return url.pathname;
 }catch{}
 return location.pathname||'/';
};
const referrer=()=>{try{const url=new URL(document.referrer);return HOSTS.includes(url.hostname)?'':url.origin}catch{return ''}};
const classify=link=>{
 const url=new URL(link.href||location.href,location.href);
 if(url.protocol==='tel:')return /^tel:(0942396669|[+]84942396669)$/.test(url.href)?'phone_click':null;
 if(['cal.com','calendar.app.google','calendar.google.com'].includes(url.hostname))return 'calendar_click';
 if(url.hostname==='zalo.me')return 'zalo_click';
 if(url.hostname==='maps.app.goo.gl'||(url.hostname==='www.google.com'&&url.pathname.startsWith('/maps')))return 'directions_click';
 if(url.origin!==location.origin)return null;
 if(url.hash==='#dat-lich'||link.classList.contains('booking-cta'))return 'booking_click';
 return null;
};

const send=data=>{
 if(isOff()||!HOSTS.includes(location.hostname))return;
 const params=new URLSearchParams(data);
 params.set('rnd',Math.random().toString(36).slice(2,7));
 if(navigator.webdriver)params.set('b','153');
 const url=ENDPOINT+'?'+params;
 try{if(navigator.sendBeacon&&navigator.sendBeacon(url))return}catch{}
 new Image().src=url;
};
const countPage=()=>{
 const data={p:pagePath(),t:document.title,s:String(screen.width)};
 if(referrer())data.r=referrer();
 if(campaign())data.q=campaign();
 send(data);
};

document.addEventListener('click',event=>{
 const link=event.target.closest?.('a[href]'); if(!link)return;
 const name=classify(link); if(!name)return;
 // Tên sự kiện kèm trang, để biết bài nào dẫn tới đặt lịch.
 send({p:name+' '+pagePath(),t:name,e:'true'});
});

// Cookie của Google Analytics từ trước không còn dùng nữa.
for(const item of (document.cookie||'').split(';')){
 const name=item.split('=')[0].trim();
 if(/^_ga(_|$)/.test(name))for(const domain of ['','; domain=.dangtienlong.vn'])document.cookie=name+'=; max-age=0; path=/'+domain;
}

const addSwitch=()=>{
 const host=document.querySelector('.footer-in')||document.querySelector('footer')||document.body;
 const button=document.createElement('button');
 const label=()=>{button.textContent=isOff()?'Bật lại thống kê ẩn danh trên máy này':'Tắt thống kê ẩn danh trên máy này'};
 button.type='button';
 button.className='analytics-settings';
 label();
 button.addEventListener('click',()=>{setOff(!isOff());label()});
 host.append(button);
};
addSwitch();

if(document.visibilityState==='hidden'||document.prerendering){
 const wait=()=>{if(document.visibilityState!=='visible')return;document.removeEventListener('visibilitychange',wait);countPage()};
 document.addEventListener('visibilitychange',wait);
}else countPage();
