export function normalizeText(value) {
 return String(value??'').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
}
export function articleMatches(article, filters) {
 const {category='all',stage='all',query=''}=filters;
 const categoriesOk=category==='all'||article.category===category;
 const stagesOk=stage==='all'||article.stages.includes(stage)||(stage!=='pre'&&stage!=='post'&&article.stages.includes('all'));
 const haystack=normalizeText(article.search);
 const terms=normalizeText(query).split(' ').filter(Boolean);
 return categoriesOk&&stagesOk&&terms.every(term=>haystack.includes(term));
}
