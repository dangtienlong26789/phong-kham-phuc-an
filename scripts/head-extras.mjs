// Biểu tượng trang và lớp bảo vệ trình duyệt, chèn vào đầu mọi trang.
// Google Analytics (chỉ tải khi người xem đồng ý) là nguồn bên ngoài duy nhất được phép.
export const CSP=[
 "default-src 'self'",
 "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
 "style-src 'self' 'unsafe-inline'",
 "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
 "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
 "object-src 'none'",
 "base-uri 'self'",
 "form-action 'self'"
].join('; ');
export function headExtras(html,prefix){
 const viewport=/<meta name="viewport"[^>]*>/;
 if(!viewport.test(html))throw new Error('Missing viewport');
 html=html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/g,'').replace(/<meta name="referrer"[^>]*>/g,'').replace(/<link rel="(?:icon|apple-touch-icon)"[^>]*>/g,'');
 return html.replace(viewport,m=>m+'<meta http-equiv="Content-Security-Policy" content="'+CSP+'"><meta name="referrer" content="strict-origin-when-cross-origin">'+
  '<link rel="icon" href="'+prefix+'favicon.ico" sizes="48x48"><link rel="icon" href="'+prefix+'favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="'+prefix+'apple-touch-icon.png">');
}
