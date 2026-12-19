import {articles,categories} from '../content/knowledge-data.mjs';
import {writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export function buildSearchIndex(){
 const records=articles.map(a=>({id:a.id,title:a.title,summary:a.summary,text:[a.title,a.summary,a.know.join(' '),a.actions.join(' '),a.attention,a.keywords,categories.find(c=>c.id===a.cat).name].join(' '),category:'Thư viện kiến thức',url:'./bai-viet/'+a.id+'.html'}));
 const data=JSON.stringify(records);
 writeFileSync(new URL('../dist/article-search-index.json',import.meta.url),data);
 return createHash('sha256').update(data).digest('hex').slice(0,12);
}
