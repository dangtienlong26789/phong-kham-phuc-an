import {normalizeText,textScore} from './knowledge-core.mjs?v=32';
export function rankResults(records,query){
 const q=normalizeText(query);
 if(!q)return [];
 return records.map((record,index)=>{
  const score=textScore(record,q);
  if(!score)return null;
  const slug=String(record.url||'').split('#')[0].split('/').pop().replace(/\.html$/,'');
  return {...record,score:score+(normalizeText(record.title)===q?500:0)+(normalizeText(slug)===q?350:0),index};
 }).filter(Boolean).sort((a,b)=>b.score-a.score||a.index-b.index);
}
export function excerpt(record,query){
 const body=String(record.text||record.summary||'').replace(/\s+/g,' ').trim();
 const words=body.split(' '), terms=normalizeText(query).split(' ').filter(Boolean);
 const at=words.findIndex((word,i)=>normalizeText(words.slice(i,i+terms.length).join(' ')).includes(normalizeText(query)));
 const start=at>=0?Math.max(0,at-8):0;
 return (start?'… ':'')+words.slice(start,start+38).join(' ')+(words.length>start+38?' …':'');
}
