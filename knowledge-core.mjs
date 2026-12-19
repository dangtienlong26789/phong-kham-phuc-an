export function normalizeText(value) {
 return String(value??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
}
const synonyms=[
 ['tieu duong','dai thao duong','duong huyet'],
 ['tiem phong','tiem chung','vaccine','vac xin','vaccin'],
 ['ot nong','o nong','o chua','trao nguoc','gerd'],
 ['om nghen','non nghen','buon non'],
 ['thai may','cu dong thai','be dap'],
 ['sinh mo','mo de','de mo'],['sinh thuong','de thuong'],
 ['ri oi','ro oi','vo oi'],['cay que','que cay','implanon'],
 ['dat vong','vong tranh thai','dung cu tu cung'],
 ['axit folic','acid folic'],['can xi','canxi'],['tien san giat','tien san chat'],
 ['ngo doc thuc pham','ngo doc do an'],['con go','go tu cung','cung bung']
];
const phrase=(text,q)=>(' '+text+' ').includes(' '+q+' ');
export function queryVariants(query){
 const q=normalizeText(query);if(!q)return [];
 const variants=new Set([q]);
 for(const group of synonyms)for(const term of group)if(phrase(q,term))
  for(const alt of group)variants.add((' '+q+' ').replace(' '+term+' ',' '+alt+' ').trim());
 return [...variants];
}
const normalizedRecords=new WeakMap();
let lastQuery=null,lastTerms=[];
function prepared(record){
 const rawTitle=record.title,rawSummary=record.summary,rawBody=record.search??record.text;
 let p=normalizedRecords.get(record);
 if(!p||p.rawTitle!==rawTitle||p.rawSummary!==rawSummary||p.rawBody!==rawBody){
  const title=normalizeText(rawTitle),summary=normalizeText(rawSummary),body=normalizeText(rawBody);
  const words=new Set([title,summary,body].join(' ').split(' '));
  p={rawTitle,rawSummary,rawBody,title,summary,body,words,tokens:[...words]};normalizedRecords.set(record,p);
 }
 return p;
}
export function textScore(record,query,{strict=false}={}){
 if(query!==lastQuery){lastQuery=query;lastTerms=queryVariants(query).map(q=>({q,terms:[...new Set(q.split(' '))]}));}
 if(!lastTerms.length)return 0;
 const {title,summary,body,words,tokens}=prepared(record);
 let best=0;
 for(const [i,{q,terms}] of lastTerms.entries()){
  if(strict&&terms.length>1&&!phrase(title,q)&&!phrase(summary,q)&&!phrase(body,q))continue;
  if(!terms.every(t=>words.has(t)||(t.length>=3&&tokens.some(w=>w.startsWith(t)))))continue;
  const score=1+(phrase(title,q)?150:0)+(phrase(summary,q)?45:0)+(phrase(body,q)?20:0)+terms.reduce((n,t)=>n+(phrase(title,t)?15:0)+(phrase(summary,t)?5:0)+(words.has(t)?3:0),0)+(i===0?10:0);
  best=Math.max(best,score);
 }
 return best;
}
export function articleMatches(article, filters) {
 const {category='all',stage='all',query=''}=filters;
 const categoriesOk=category==='all'||article.category===category;
 const stagesOk=stage==='all'||article.stages.includes(stage)||(stage!=='pre'&&stage!=='post'&&article.stages.includes('all'));
 return categoriesOk&&stagesOk&&(!normalizeText(query)||textScore(article,query)>0);
}
