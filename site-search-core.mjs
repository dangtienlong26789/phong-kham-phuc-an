import {normalizeText,textScore} from './knowledge-core.mjs?v=32';
import {pinnedUrls,canonical} from './search-intents.mjs?v=10';
// Từ đệm khi mẹ gõ cả câu hỏi; chỉ bỏ khi còn lại ít nhất một từ có nghĩa.
const FILLER=/(?:^| )(?:me bau|ba bau|bau|me|em be|co duoc khong|duoc khong|co sao khong|co nguy hiem khong|co an toan khong|la gi|nhu the nao|the nao|phai lam sao|lam sao|lam gi|tai sao|vi sao|khi mang thai|mang thai|khi co thai|toi|em|minh|bi|thi|khong|co)(?= |$)/g;
const core=q=>q.replace(FILLER,' ').replace(FILLER,' ').replace(/\s+/g,' ').trim();
export function rankResults(records,input){
 const query=canonical(input);
 const q=normalizeText(query);
 if(!q)return [];
 const short=core(q),pins=pinnedUrls(query);
 const text=(record,options)=>Math.max(textScore(record,q,options),short&&short!==q?textScore(record,short,options)*.9:0);
 const terms=(short||q).split(' ');
 const rows=records.map((record,index)=>{
  const url=String(record.url||''),title=normalizeText(record.title),base=text(record),words=new Set(title.split(' '));
  const slug=url.split('#')[0].split('/').pop().replace(/\.html$/,'');
  const extra=(title===q?5000:0)+(normalizeText(slug)===q?350:0)+(terms.every(t=>words.has(t))?60:0);
  return {record,index,url,base,exact:base>0&&text(record,{strict:true})>0,score:base?base+extra:0};
 });
 // Bài đúng ý mẹ hỏi lên đầu; một trang có nhiều mục thì chỉ đưa lên mục khớp nhất.
 pins.forEach((url,n)=>{
  const best=rows.filter(r=>r.url===url).sort((a,b)=>b.score-a.score||a.index-b.index)[0];
  if(best){best.score+=Math.max(1000,4000-n*300);best.exact=true;}
 });
 const sorted=rows.filter(r=>r.score>0).sort((a,b)=>b.score-a.score||a.index-b.index);
 // Có bài chứa đúng cụm từ thì bỏ bớt bài chỉ trùng một phần chữ (ngã – ngày), nhưng luôn giữ ít nhất 10 kết quả.
 const exact=sorted.filter(r=>r.exact);
 const list=exact.length?exact.concat(sorted.filter(r=>!r.exact).slice(0,Math.max(0,10-exact.length))):sorted;
 return list.map(({record,score,index})=>({...record,score,index}));
}
export function excerpt(record,query){
 const body=String(record.text||record.summary||'').replace(/\s+/g,' ').trim();
 const words=body.split(' '), terms=normalizeText(query).split(' ').filter(Boolean);
 const at=words.findIndex((word,i)=>normalizeText(words.slice(i,i+terms.length).join(' ')).includes(normalizeText(query)));
 const start=at>=0?Math.max(0,at-8):0;
 return (start?'… ':'')+words.slice(start,start+38).join(' ')+(words.length>start+38?' …':'');
}
