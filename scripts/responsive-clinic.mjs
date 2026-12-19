import {existsSync,statSync} from 'node:fs';
const dist=new URL('../dist/',import.meta.url);
export function responsiveClinicImages(html){
 return html.replace(/<img\b[^>]*\bsrc="\.\/images\/(hanh-trinh-goc\/[^"]+\.webp|phong-kham-phuc-an\.jpeg)"[^>]*>/g,(tag,source)=>{
  const width=Number(tag.match(/\bwidth="(\d+)"/)?.[1]);if(!width)return tag;
  const ns=source.split('/').pop().replace(/\.[^.]+$/,'');
  const original=new URL('images/'+source,dist),bytes=statSync(original).size;
  const variants=(source.endsWith('.jpeg')?[640,960]:[720,1080]).filter(w=>w<width).map(w=>({w,path:'images/responsive/'+ns+'-'+w+'.webp'})).filter(x=>existsSync(new URL(x.path,dist))&&statSync(new URL(x.path,dist)).size<bytes);
  if(!variants.length)return tag;
  const srcset=variants.map(x=>'./'+x.path+' '+x.w+'w').concat('./images/'+source+' '+width+'w').join(', ');
  const sizes='(max-width: 620px) calc(100vw - 48px), (max-width: 880px) 45vw, 560px';
  return tag.replace(/\s+(?:srcset|sizes)="[^"]*"/g,'').replace(/>$/,' srcset="'+srcset+'" sizes="'+sizes+'">');
 });
}
