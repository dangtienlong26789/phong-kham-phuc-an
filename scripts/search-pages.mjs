import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {STAGES,MILESTONES,WARNINGS} from '../dist/pregnancy-data.mjs';
import {CHECKLIST} from '../dist/journal-core.mjs';
import {services} from '../content/service-pages.mjs';
const dist=new URL('../dist/',import.meta.url);
export const pages=[
 ['chinh-sach.html','Biên tập và quyền riêng tư'],['index.html','Theo dõi thai kỳ'],['mua-dong.html','Mẹ bầu khỏe mùa đông'],['tet.html','Mẹ bầu đón Tết'],['chuan-bi-sinh.html','Chuẩn bị đi sinh & sau sinh'],['dem-cu-dong-thai.html','Đếm cử động thai'],['duong-huyet-thai-ky.html','Đường huyết thai kỳ'],['so-theo-doi.html','Sổ theo dõi'],['bach-phan-vi.html','Công cụ bách phân vị thai'],['phong-kham-phuc-an.html','Phòng khám Phúc An']
];
const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
function decode(s){return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|ndash|mdash|hellip);/gi,(m,k)=>{if(k[0]==='#'){const n=k[1].toLowerCase()==='x'?parseInt(k.slice(2),16):Number(k.slice(1));return n>0&&n<=0x10ffff?String.fromCodePoint(n):m;}return ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—',hellip:'…'})[k.toLowerCase()]||m;});}
const voidTags=new Set('area base br col embed hr img input link meta param source track wbr'.split(' '));
const skipTags='script|style|svg|template|noscript';
// Parse generated public HTML only; no browser state, values entered by a visitor, or external pages.
function parseMain(html){
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
 if(!main)throw Error('Missing main content');
 // Thông báo ngày nghỉ chỉ dùng tạm nên không đưa vào tìm kiếm.
 const source=main.replace(/<aside class="holiday-notice"[\s\S]*?<\/aside>/g,'').replace(new RegExp('<('+skipTags+')\\b[^>]*>[\\s\\S]*?<\\/\\1>','gi'),'').replace(/<!--[\s\S]*?-->/g,'');
 const root={tag:'main',attrs:{},children:[]};const stack=[root];
 for(const m of source.matchAll(/<\/?[a-zA-Z](?:[^>"']|"[^"]*"|'[^']*')*>|[^<]+|</g)){
  const token=m[0],tag=token.match(/^<\/?([\w-]+)/)?.[1]?.toLowerCase();
  if(!tag){stack.at(-1).children.push(decode(token));continue;}
  if(token.startsWith('</')){const i=stack.findLastIndex(n=>n.tag===tag);if(i>0)stack.length=i;continue;}
  const attrs={};
  const attrText=token.slice(tag.length+1,-1);
  for(const a of attrText.matchAll(/([^\s=/"'<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))attrs[a[1].toLowerCase()]=decode(a[2]??a[3]??a[4]??'');
  const node={tag,attrs,children:[],parent:stack.at(-1)};stack.at(-1).children.push(node);
  if(!voidTags.has(tag)&&!token.endsWith('/>'))stack.push(node);
 }
 return root;
}
function* walk(node){for(const item of node.children)if(typeof item!=='string'){yield item;yield*walk(item);}}
function textParts(node,skip=()=>false){const parts=[];for(const item of node.children){if(typeof item==='string')parts.push(item);else if(!skip(item))parts.push(...textParts(item,skip));}return parts;}
const text=(node,skip)=>node?clean(textParts(node,skip).join(' ')):'';
const heading=node=>[...walk(node)].find(n=>['h1','h2','h3'].includes(n.tag));
const section=n=>['section','article'].includes(n.tag)&&Object.hasOwn(n.attrs,'id');
const hidden=n=>{for(let p=n;p;p=p.parent)if(Object.hasOwn(p.attrs,'hidden'))return true;return false;};
export function recordsFromPage(html,file,category){
 const main=parseMain(html);
 const records=[...walk(main)].filter(n=>section(n)&&heading(n)&&!hidden(n)).map(n=>({title:text(heading(n)),summary:text([...walk(n)].find(x=>x.tag==='p')),text:text(n),category,url:'./'+file+'#'+encodeURIComponent(n.attrs.id)}));
 records.push({title:category,summary:text([...walk(main)].find(n=>n.tag==='h1')),text:text(main,section),category,url:'./'+file});
 return records;
}
export function dynamicRecords(){return [
 ...MILESTONES.map(m=>({title:m.title+' · '+m.range,summary:m.desc,text:m.action,category:'Lịch khám thai',url:'./index.html#lich-kham'})),
 ...STAGES.map(s=>({title:'Tuần '+s.from+'–'+s.to+' · '+s.title,summary:s.mother,text:[s.baby,s.mother,...s.tasks,s.common,s.watch].join(' '),category:'Thai kỳ theo tuần',url:'./index.html?week='+s.from+'#thai-ky'})),
 ...WARNINGS.map(w=>({title:w.title,summary:w.desc,text:w.desc,category:'Dấu hiệu cảnh báo',url:'./index.html#canh-bao'})),
 ...services.map(s=>({title:s.title,summary:s.lead,text:[s.title,s.lead,...(s.facts||[]),...s.forWhom,...s.includes,...s.prepare,...(s.packages||[]),...s.guide,...(s.steps?.items||[]),...s.faq].flat().join(' '),category:'Dịch vụ phòng khám',url:'./dich-vu/'+s.id+'.html'})),
 {title:'Checklist chuẩn bị đồ đi sinh',summary:'Danh sách đồ dùng của mẹ và bé',text:JSON.stringify(CHECKLIST),category:'Sổ theo dõi',url:'./so-theo-doi.html#do-di-sinh'}
];}
export function buildPageSearchIndex(){
 const records=pages.filter(([file])=>existsSync(new URL(file,dist))).flatMap(([file,category])=>recordsFromPage(readFileSync(new URL(file,dist),'utf8'),file,category)).concat(dynamicRecords());
 const data=JSON.stringify(records),hash=s=>createHash('sha256').update(s).digest('hex').slice(0,12);
 const a=hash(readFileSync(new URL('article-search-index.json',dist)));
 writeFileSync(new URL('page-search-index.json',dist),data);
 const f=new URL('tim-kiem.html',dist);
 writeFileSync(f,readFileSync(f,'utf8').replace(/src="\.\/site-search\.mjs(?:\?[^"]*)?"/,'src="./site-search.mjs?v='+a+'&amp;p='+hash(data)+'&amp;c='+hash(['site-search.mjs','site-search-core.mjs','search-intents.mjs'].map(x=>readFileSync(new URL(x,dist),'utf8')).join(''))+'"'));
 return records.length;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1])console.log('Indexed '+buildPageSearchIndex()+' non-article records.');
