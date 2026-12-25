const stop=new Set('va la cua cho khi voi mot nhung cac me thai bai dieu can nen trong duoc co ve tu theo sau truoc'.split(' '));
const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const tokens=a=>new Set(normalize([a.title,a.summary,a.keywords].join(' ')).split(' ').filter(x=>x.length>2&&!stop.has(x)));

const batchOrder=['priority12','organs12','thoraco10','placenta12','diagnostics8','faq10','pregnancy13','labor12','preconception8','infertility8','art8','followup8','gyn8','gynFollowup8','gynCancer8','common8','commonLifestyle8','commonPersonalCare8','postRecovery8','foodDrink8','pregInfection8','winter3','tet3','safety1','dec25'];
export function relatedArticles(current,articles,limit=3){
 const currentTokens=tokens(current);
 return articles.filter(x=>x.id!==current.id&&(!x.batch||(['winter3','tet3','safety1','dec25'].includes(x.batch)&&current.related?.includes(x.id))||current.batch===x.batch||current.batch&&batchOrder.indexOf(x.batch)<=batchOrder.indexOf(current.batch))).map((candidate,index)=>{
  const candidateTokens=tokens(candidate);
  let shared=0;for(const word of currentTokens)if(candidateTokens.has(word))shared++;
  const direct=current.related?.indexOf(candidate.id)??-1;
  const reverse=candidate.related?.indexOf(current.id)??-1;
  const stageOverlap=current.stages.filter(x=>candidate.stages.includes(x)||x==='all'||candidate.stages.includes('all')).length;
  let score=shared*3+stageOverlap*9+(candidate.cat===current.cat?32:0);
  if(direct>=0)score+=300-direct*4;
  if(reverse>=0)score+=55-reverse*2;
  if(Boolean(current.faq)===Boolean(candidate.faq)&&current.faq)score+=16;
  if(Boolean(current.questions)===Boolean(candidate.questions)&&current.questions)score+=16;
  if(current.id==='ra-mau'&&['thai-ngoai-tu-cung','tu-dich-duoi-mang-dem','thai-chua-ro-vi-tri'].includes(candidate.id))score+=150;
  return {article:candidate,score,index};
 }).sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,limit).map(x=>x.article);
}
