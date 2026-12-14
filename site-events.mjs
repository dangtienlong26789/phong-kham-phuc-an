// Google Analytics 4 with basic consent mode: the Google tag is not loaded
// until the visitor explicitly allows anonymous usage statistics.
const MEASUREMENT_ID='G-9JJ1HLQTGR';
const CONSENT_KEY='phuc_an_analytics_consent_v1';
const CONSENT_GRANTED='granted';
const CONSENT_DENIED='denied';

const safePath=()=>location.pathname||'/';
const readConsent=()=>{try{return localStorage.getItem(CONSENT_KEY)}catch{return null}};
const writeConsent=value=>{try{localStorage.setItem(CONSENT_KEY,value)}catch{}};

const classify=link=>{
 const href=link.href||'';
 if(link.classList.contains('booking-cta')||/phong-kham-phuc-an(?:\.html)?#dat-lich/.test(href))return 'booking_click';
 if(/calendar\.(app\.)?google|calendar\.google\.com/.test(href))return 'booking_click';
 if(href.includes('zalo.me'))return 'zalo_click';
 if(href.startsWith('tel:'))return 'phone_click';
 if(/maps|google\.com\/maps/.test(href))return 'directions_click';
 if(link.classList.contains('permalink'))return 'article_permalink';
 if(link.closest('.knowledge-article'))return 'article_link';
 return null;
};

window.siteEventQueue=window.siteEventQueue||[];
let analyticsReady=false;
const sendEvent=detail=>{
 if(!analyticsReady||typeof window.gtag!=='function')return;
 const params={page_path:detail.path};
 if(detail.contentId)params.content_id=detail.contentId;
 window.gtag('event',detail.name,params);
};

const loadAnalytics=()=>{
 if(analyticsReady)return;
 analyticsReady=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
 window.gtag('consent','default',{
  analytics_storage:'granted',
  ad_storage:'denied',
  ad_user_data:'denied',
  ad_personalization:'denied'
 });
 window.gtag('js',new Date());
 window.gtag('config',MEASUREMENT_ID,{
  page_location:`${location.origin}${safePath()}`,
  page_title:document.title,
  allow_google_signals:false,
  allow_ad_personalization_signals:false
 });
 const script=document.createElement('script');
 script.async=true;
 script.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
 script.dataset.ga4='true';
 document.head.append(script);
 window.siteEventQueue.splice(0).forEach(sendEvent);
};

const ensureConsentStyles=()=>{
 if(document.querySelector('[data-analytics-consent-style]'))return;
 const style=document.createElement('style');
 style.dataset.analyticsConsentStyle='true';
 style.textContent=`
  .analytics-consent{position:fixed;z-index:9999;left:50%;bottom:16px;transform:translateX(-50%);width:min(720px,calc(100% - 24px));background:#fff;color:#173b32;border:1px solid #b7d4c7;border-radius:18px;box-shadow:0 16px 48px rgba(25,65,54,.2);padding:18px 20px;font:500 16px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
  .analytics-consent[hidden]{display:none}.analytics-consent strong{display:block;font-size:18px;margin-bottom:4px}.analytics-consent p{margin:0}.analytics-consent-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.analytics-consent button{min-height:44px;border-radius:999px;padding:9px 17px;font:700 15px/1.2 inherit;cursor:pointer}.analytics-consent-accept{border:1px solid #276f5d;background:#276f5d;color:#fff}.analytics-consent-decline{border:1px solid #7fa89a;background:#fff;color:#27584b}.analytics-settings{border:0;background:transparent;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer;font:inherit;padding:6px}
  @media(max-width:520px){.analytics-consent{bottom:8px;padding:16px}.analytics-consent-actions button{width:100%}}
 `;
 document.head.append(style);
};

let consentBox;
const chooseConsent=value=>{
 const previous=readConsent();
 writeConsent(value);
 if(consentBox)consentBox.hidden=true;
 if(previous&&previous!==value){location.reload();return}
 if(value===CONSENT_GRANTED)loadAnalytics();
};

const showConsent=()=>{
 ensureConsentStyles();
 if(!consentBox){
  consentBox=document.createElement('section');
  consentBox.className='analytics-consent';
  consentBox.setAttribute('role','dialog');
  consentBox.setAttribute('aria-label','Lựa chọn thống kê website');
  consentBox.innerHTML='<strong>Quyền riêng tư và thống kê</strong><p>Website sử dụng Google Analytics để đo lượt xem và các thao tác như đặt lịch, Zalo hoặc gọi điện. Không gửi họ tên, số điện thoại, ngày sinh hay dữ liệu trong biểu mẫu đặt lịch.</p><div class="analytics-consent-actions"><button class="analytics-consent-accept" type="button">Cho phép thống kê</button><button class="analytics-consent-decline" type="button">Không đồng ý</button></div>';
  document.body.append(consentBox);
  consentBox.querySelector('.analytics-consent-accept').addEventListener('click',()=>chooseConsent(CONSENT_GRANTED));
  consentBox.querySelector('.analytics-consent-decline').addEventListener('click',()=>chooseConsent(CONSENT_DENIED));
 }
 consentBox.hidden=false;
 consentBox.querySelector('button')?.focus();
};

const addSettingsButton=()=>{
 ensureConsentStyles();
 const host=document.querySelector('.footer-in')||document.querySelector('footer')||document.body;
 if(host.querySelector?.('[data-analytics-settings]'))return;
 const button=document.createElement('button');
 button.type='button';
 button.className='analytics-settings';
 button.dataset.analyticsSettings='true';
 button.textContent='Quyền riêng tư & thống kê';
 button.addEventListener('click',showConsent);
 host.append(button);
};

document.addEventListener('click',event=>{
 const link=event.target.closest?.('a'); if(!link)return;
 const name=classify(link); if(!name)return;
 const hash=link.hash?.replace(/^#/,'').slice(0,80)||'';
 const detail={name,path:safePath(),contentId:hash};
 window.siteEventQueue.push(detail);
 sendEvent(detail);
 window.dispatchEvent(new CustomEvent('site:engagement',{detail}));
});

addSettingsButton();
const consent=readConsent();
if(consent===CONSENT_GRANTED)loadAnalytics();
else if(consent!==CONSENT_DENIED)showConsent();
