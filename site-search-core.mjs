import {normalizeText} from './knowledge-core.mjs';
export function rankResults(records,query){
 const q=normalizeText(query), terms=[...new Set(q.split(' ').filter(Boolean))];
 if(!terms.length)return [];
 return records.map((record,index)=>{
  const title=normalizeText(record.title), summary=normalizeText(record.summary), body=normalizeText(record.text);
  const all=title+' '+summary+' '+body;
  if(!terms.every(t=>all.includes(t)))return null;
  const score=(title.includes(q)?100:0)+(summary.includes(q)?22:0)+(body.includes(q)?8:0)+terms.reduce((n,t)=>n+(title.split(' ').includes(t)?12:title.includes(t)?5:0)+(summary.includes(t)?2:0),0);
  return {...record,score,index};
 }).filter(Boolean).sort((a,b)=>b.score-a.score||a.index-b.index);
}
export function excerpt(record,query){
 const body=String(record.text||record.summary||'').replace(/\s+/g,' ').trim();
 const words=body.split(' '), terms=normalizeText(query).split(' ').filter(Boolean);
 const at=words.findIndex((word,i)=>normalizeText(words.slice(i,i+terms.length).join(' ')).includes(normalizeText(query)));
 const start=at>=0?Math.max(0,at-8):0;
 return (start?'… ':'')+words.slice(start,start+38).join(' ')+(words.length>start+38?' …':'');
}
