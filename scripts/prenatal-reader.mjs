export function enrichPage(body,a,esc){
 const {quick,caption,url,source,myth,answer,questions}=a.extra;
 const intro='<aside class="read30"><h2>Mẹ đọc nhanh trong 30 giây</h2><ul>'+quick.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></aside>';
 const figure='<aside class="scan-guide"><strong>Đọc hình cùng bác sĩ</strong><p>'+esc(caption)+'</p><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Xem hình minh họa tại '+source+' ↗</a></aside>';
 const faq='<section class="scan-faq"><h2>Điều mẹ dễ hiểu lầm</h2><h3>'+esc(myth)+'</h3><p>'+esc(answer)+'</p><h2>Mẹ thường hỏi</h2>'+questions.map(([q,x])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(x)+'</p></details>').join('')+'</section>';
 return intro+body.replace('</p>','</p>'+figure).replace('<div class="article-sources">',faq+'<div class="article-sources">');
}
export const scanStyle='<style>.article-page .read30,.article-page .scan-guide{padding:1.15rem 1.3rem;border-radius:18px;background:#e9f6f0;color:#164a42;margin:1.35rem 0}.article-page .read30 h2{margin:0;font-size:1.25rem}.article-page .read30 ul{margin-bottom:0;padding-left:1.15rem}.article-page .scan-guide{background:#f5f6fa}.scan-guide a{text-decoration:underline;text-underline-offset:3px}.scan-faq details{border-top:1px solid #c8ded6;padding:.2rem 0}.scan-faq summary{display:list-item;padding:.9rem .25rem;cursor:pointer;color:#16594e;font-weight:700;line-height:1.55}.scan-faq details[open] summary{color:#873848}.scan-faq summary:focus-visible{outline:2px solid #17695b}.scan-faq details p{margin-top:0}</style>';
