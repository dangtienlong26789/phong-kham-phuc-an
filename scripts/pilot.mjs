import {quickTables} from '../content/quick-tables.mjs';
import {birthCost} from './birth-cost.mjs';
import {extras} from './reading-sixth.mjs';
import {bag} from './birth-bag.mjs';
import {third} from './reading-third.mjs';
import {second} from './reading-second.mjs';
import {emphasize} from '../content/knowledge-emphasis.mjs';
import {articles,guides} from '../content/knowledge-data.mjs';
import {readFileSync} from 'node:fs';
const file=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const profiles={...second,
 'kieng-khem-dan-gian':{
 intro:'Lỡ ăn một món người nhà dặn kiêng, mẹ cần làm gì?',
 quick:['Xem lại món đó đã nấu chín chưa, lượng ăn bao nhiêu và mẹ có triệu chứng gì.','Một bữa ăn thông thường khác với dùng nước ép đặc hoặc cao thảo dược.','Chọn câu hỏi bên dưới để biết điều nào nên thận trọng.'],
 myth:'Càng kiêng nhiều, con càng an toàn?',truth:'Bỏ cả nhóm thực phẩm vì lời truyền miệng có thể khiến mẹ ăn thiếu chất. Hãy hỏi rõ nguy cơ nằm ở nguyên liệu, cách chế biến hay lượng dùng.',
 end:['Ăn đa dạng, chọn thực phẩm an toàn.','Hỏi bác sĩ trước khi dùng thảo dược liều cao.','Nếu có triệu chứng bất thường, đừng chờ xem có phải do món ăn.'],
 groups:['Rau, trái cây và nước dừa','Bữa ăn và chuyện dễ sinh','Vận động, giấc ngủ và sinh hoạt'],
 questions:['Ăn canh rau ngót có gây sảy thai?','Rau răm và ngải cứu có cần kiêng?','Dứa có gây sảy thai hay giúp sinh nhanh?','Đu đủ chín và đu đủ xanh khác nhau thế nào?','Uống nước dừa có làm con trắng da hoặc tăng ối?','Ăn cua, ốc hay mực có ảnh hưởng đến con?','Ăn trứng vịt lộn có làm thai quá to?','Có phải kiêng thịt bò, thịt dê?','Đồ cay, nước đá hay trái cây chua có gây động thai?','Mẹ nên ăn cho hai người hay ăn ít để dễ sinh?','Nước mía, vừng đen hay tía tô có giúp dễ sinh?','Ba tháng đầu có phải nằm nghỉ và tránh cầu thang?','Đi xe hoặc máy bay có làm tăng nguy cơ sảy thai?','Có phải kiêng quan hệ suốt thai kỳ?','Giơ tay phơi đồ có làm dây rốn quấn cổ?','Có bắt buộc nằm nghiêng trái?','Cắt tóc hay nhuộm tóc có ảnh hưởng đến thai?','Có phải tránh đám cưới, đám tang hay mua đồ sớm?','Có cần cho mèo đi khi mang thai?','Kiêng trứng, đậu phộng và hải sản có giúp con tránh dị ứng?'],
 faq:[['Vì sao lời khuyên của gia đình có thể khác bác sĩ?',0,1],['Có phải do mẹ lỡ ăn một món nên thai ngừng phát triển?',2],['Mỗi ngày mẹ nên ăn uống và sinh hoạt thế nào?','a0','a1'],['Khi nào cần hỏi bác sĩ trước khi áp dụng mẹo dân gian?','a2','a3']]},
 'cuong-sua-tac-tia-sua-viem-vu':{
 intro:'Đau cả hai bầu vú, đau một vùng hay chỉ đau khi bé ngậm?',
 quick:['Sốt từ 38°C, rét run hoặc vùng đỏ lan rộng cần được khám trong ngày.','Nếu ngực căng khiến bé khó ngậm, mẹ có thể vắt một ít cho mềm quầng vú.','Chườm lạnh để dễ chịu hơn. Tránh day mạnh hoặc cố hút kiệt sữa.'],
 myth:'Phải day thật mạnh cho tan cục cứng?',truth:'Day ép mạnh có thể làm mô vú tổn thương và sưng thêm. Khi có khối đau dai dẳng, mẹ cần đi khám để tìm nguyên nhân.',
 end:['Theo dõi thân nhiệt và vùng đỏ.','Cho bú theo nhu cầu nếu không có chỉ định khác.','Không trì hoãn khám để cố thông tắc.'],
 groups:['Chọn biểu hiện gần nhất với mẹ'],
 questions:['Hai vú căng đều khi sữa về','Một vùng cứng và đau','Núm vú nứt, đau khi bé ngậm','Một bên vú nóng đỏ, mẹ thấy mệt','Khối đau kéo dài hoặc nghi có mủ','Mẹ kiệt sức, khó thở hoặc lơ mơ'],
 faq:[['Trước khi đi khám cần ghi lại điều gì?',5],['Bé ngậm đau, mẹ chỉnh tư thế thế nào?','a2','a3'],['Viêm vú hoặc áp-xe có tiếp tục cho bú được không?','a6']]},
 'thuoc-uong-va-tiem-tranh-thai':{
 intro:'Mẹ đang cho bú, hay quên uống thuốc hay muốn sớm có thêm bé?',
 quick:['Viên phối hợp chứa estrogen. Cần kiểm tra huyết áp và thời gian sau sinh trước khi dùng.','Viên chỉ chứa progestin có nhiều loại. Xem tên hoạt chất để biết cách xử trí nếu quên.','Thuốc tiêm DMPA thường hẹn lại sau 13 tuần. Khả năng có thai có thể trở lại chậm hơn sau khi ngừng.'],
 myth:'Quên viên nào cũng xử trí giống nhau?',truth:'Cách xử trí phụ thuộc loại thuốc, thời gian trễ và số viên đã quên. Nếu vừa quan hệ không bảo vệ, hãy hỏi cơ sở y tế hoặc dược sĩ ngay về nhu cầu tránh thai khẩn cấp.',
 end:['Chụp lại tên và hoạt chất của thuốc.','Đặt nhắc giờ uống hoặc ngày tiêm lại.','Báo bác sĩ về thời gian sau sinh, việc cho bú và các thuốc đang dùng.'],
 groups:['So sánh ba phương pháp'],
 faq:[['Đâu là lựa chọn phù hợp với lịch sinh hoạt của mẹ?',0,'a0','a7'],['Sau sinh khi nào cân nhắc viên phối hợp?',1,2,'a6'],['Quên viên phối hợp thì làm gì?','a1'],['Trễ giờ uống viên chỉ chứa progestin thì sao?',3,'a2'],['Nôn, tiêu chảy hoặc đang dùng thuốc khác thì sao?','a3',7],['Trễ hẹn tiêm DMPA cần làm gì?',4,'a4'],['Ra máu lấm tấm hay mất kinh có đáng lo?',5,'a5'],['Ngừng thuốc bao lâu có thể mang thai lại?',6]]}
};
export const pilot=id=>profiles[id];
export const pilotAssets='<style>'+file('pilot.css')+'</style>';
// Trên điện thoại: bảng 2–3 cột xếp thành từng khối, bảng 4 cột giữ dạng bảng và cuộn ngang nếu thiếu chỗ.
export const compareStyle='<style>'+file('compare.css').trim()+'</style>';
export const compareTable=({headers,rows,note},e)=>'<div class="compare'+(headers.length<4?' compare-stack':'')+'" role="region" tabindex="0" aria-label="'+e(headers.join(', '))+'"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([h,...cells])=>'<tr><th scope="row">'+e(h)+'</th>'+cells.map((c,i)=>'<td data-label="'+e(headers[i+1])+'">'+e(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+(note?'<p class="compare-note">'+e(note)+'</p>':'');
export function reading(a,html,e){
 const t=pilot(a.id),g=guides[a.id]||{rows:[]},milk=a.id==='cuong-sua-tac-tia-sua-viem-vu',folk=a.id==='kieng-khem-dan-gian';
 const list=xs=>'<ul>'+xs.map(x=>'<li>'+e(x)+'</li>').join('')+'</ul>';
 const fold=(q,x)=>'<details><summary>'+e(q)+'</summary>'+x+'</details>';
 const p=x=>'<p>'+emphasize(x,a.id,e,{lead:true,warning:a.attention.includes(x)})+'</p>';
 const links=[];
 function section(id,name,body){links.push('<a href="#'+id+'">'+e(name)+'</a>');return '<section id="'+id+'"><h2>'+e(name)+'</h2>'+body+'</section>'}
 const table=a.extra?.table??quickTables[a.id];
 let content=g.rows.length?'<div class="schedule-guide">':'';
 const triage=third[a.id];
 const level=(cls,title,body)=>'<aside class="level '+cls+'"><h3>'+title+'</h3>'+body+'</aside>';
 const [early='',immediate=a.attention]=a.id==='hoi-chung-ong-co-tay'?a.attention.split(/ (?=Nếu phù tay)/):[];
 const warn=triage?'<section id="di-kham"><h2>Khi nào cần đi khám?</h2>'+level('urgent','Cần đánh giá ngay',(t.urgent?p(t.urgent):'')+p(immediate))+(t.soon?level('soon','Liên hệ sớm',p(early||t.soon)):'')+(t.home?level('home','Theo dõi tại nhà khi đủ điều kiện',p(t.home)):'')+'</section>':'<aside id="di-kham"><h2>Khi nào cần đi khám?</h2>'+a.attention.split(/(?<=\.) /).map(p).join('')+(t.note?p(t.note):'')+'</aside>';
 links.push('<a href="#di-kham">'+e(t.heading||'Khi nào cần đi khám?')+'</a>');
 const lookup=t.steps?section('thao-tac',t.stepTitle,'<ol>'+t.steps.map(x=>'<li>'+e(x)+'</li>').join('')+'</ol>'):extras(a.id,section,fold);
 const ranges=folk?[0,5,11,20]:[0,g.rows.length];
 t.groups?.forEach((name,k)=>{
  const cards=g.rows.slice(ranges[k],ranges[k+1]).map(([label,...cells],j)=>{
   const i=ranges[k]+j;
   const fields=cells.map((x,n)=>'<p><b>'+e(g.headers[n+1])+'</b> '+e(x)+'</p>').join('');
   if(second[a.id])return fold(label,fields);
   if(!t.questions)return '<section class="method"><h3>'+e(label)+'</h3>'+fields+'</section>';
   const more=milk&&i<5?p(a.know[i])+(i===2?'':p(a.actions[i===3?4:i===4?5:i])):'';
   return fold(t.questions[i],'<small>'+e(folk?'Lời truyền miệng':'Dấu hiệu gợi ý')+'</small><strong>'+e(label)+'</strong>'+fields+more);
  }).join('');
  content+=section('tra-'+k,name,t.questions||second[a.id]?cards:'<div class="methods">'+cards+'</div>');
 });
 if(g.rows.length)content+='</div>';
 if(a.id==='chuan-bi-do-di-sinh-ha-noi'){
  content+=section('tui-do','Tích chọn đồ đi sinh',bag());
  content+=html.match(/<section><h3>Ảnh hướng dẫn gốc[\s\S]*?<\/section>/)[0];
 }
 if(a.id==='chi-phi-di-sinh-ha-noi')content+=section('du-tru-chi-phi','Bảng dự kiến tổng chi phí đi sinh',birthCost());
 if(a.extra){
  const {caption,url,source,resourceLabel,open}=a.extra;
  if(table)content+=section('tra-nhanh',table.title,compareTable(table,e));
  content+=section('buoc-tiep','Mẹ nên làm gì tiếp theo?','<ol>'+a.actions.map(x=>'<li>'+e(x)+'</li>').join('')+'</ol>');
  const guideTitle=a.extra.guideTitle?a.extra.guideTitle:a.batch==='pregInfection8'?'Hiểu nguy cơ, xét nghiệm và chăm sóc':a.batch==='foodDrink8'?'Hiểu thực phẩm và lựa chọn phù hợp':['safety1','common8','commonLifestyle8','commonPersonalCare8','postRecovery8','foodDrink8','pregInfection8'].includes(a.batch)?'Hiểu triệu chứng và các lựa chọn xử trí':a.cat==='phu-khoa'?'Hiểu triệu chứng và kế hoạch khám phụ khoa':a.cat==='hiem-muon'?'Hiểu kết quả và kế hoạch sinh sản':a.cat==='tien-hon-nhan'?'Những điều cần hiểu trước khi mang thai':a.cat==='benh-ly'?'Hiểu bệnh và kế hoạch chăm sóc':a.cat==='chuyen-da'?'Hiểu chuyển dạ và lựa chọn khi sinh':'Đọc hình cùng bác sĩ';
  // Câu trả lời chính hiện sẵn. Câu đã nằm ở mục “Điều dễ hiểu lầm” thì không nhắc lại.
  const guide='<aside class="scan-guide"><p>'+e(caption)+'</p><a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(resourceLabel||'Xem hình minh họa tại')+' '+e(source)+' ↗</a></aside>';
  const specific=!open&&articles.filter(x=>x.extra?.caption===caption).length===1;
  content+=section('doc-phieu',guideTitle,(specific?guide:'')+a.faq.filter(([q])=>q!==t.myth).map(([q,x])=>'<h3>'+e(q)+'</h3>'+p(x)).join('')+(open||specific?'':guide));
 }
 content+=section('hieu-lam','Điều dễ hiểu lầm','<h3>'+e(t.myth)+'</h3>'+p(t.truth));
 const asked=a.extra?t.faq.filter(([q])=>!a.faq.some(x=>x[0]===q)):t.faq;
 if(asked.length)content+=section('hoi-dap','Mẹ thường hỏi',asked.map(([q,...ids])=>(a.extra?fold:(q,x)=>'<h3>'+e(q)+'</h3>'+x)(q,a.extra?'<p>'+e(ids[0])+'</p>':ids.map(i=>p(typeof i==='number'?a.know[i]:i.startsWith('x')?i.slice(1):a.actions[+i.slice(1)])).join(''))).join(''));
 content+=section('ghi-nho',a.extra?'Ba câu mẹ có thể hỏi bác sĩ':'Ba điều mẹ cần nhớ',list(t.end));
 const mins=Math.ceil([...(a.extra?[a.extra.caption,...a.extra.questions.map(x=>x[1]),...a.faq.map(x=>x[0]),t.truth,t.intro]:[]),...(t.steps||[]),...(triage?[t.urgent||'',t.home||'',t.soon||'',t.truth,t.intro]:[]),...a.know,...a.actions,a.attention,...(table?.rows.flat()||[]),...g.rows.flat(),...t.quick,...t.end,...(t.questions||[]),...t.faq.map(x=>x[0])].join(' ').split(/\s+/).length/230);
 const controls='<div class="readTools"><span>Đọc toàn bài khoảng '+mins+' phút</span><button type="button" data-save data-article-id="'+e(a.id)+'" aria-pressed="false">Lưu bài</button><button type="button" data-copy>Sao chép liên kết</button><button type="button" data-share>Chia sẻ</button></div><div role="status" aria-live="polite"></div><input aria-label="Liên kết bài viết" hidden readonly>';
 const start=html.indexOf('<div class="article-sources">');
 if(start<0)throw Error('Missing sources');
 const tool=html.match(/<a class="button secondary article-action"[^>]*>[^<]*<\/a>/)?.[0]||'';
 const earlyLinks=a.batch==='tet3'?'<p><a href="../tet.html">Xem trọn bộ Mẹ bầu đón Tết</a></p>':a.batch==='winter3'?'<p><a href="../mua-dong.html">Xem trọn bộ Mẹ bầu khỏe mùa đông</a></p>':a.extra&&['safety1','common8','commonLifestyle8','commonPersonalCare8','postRecovery8','foodDrink8','pregInfection8'].includes(a.batch)?'<p><a href="../chu-de/'+e(a.cat)+'.html">Đọc thêm các bài cùng chủ đề</a></p>':a.extra&&a.cat==='phu-khoa'?'<p><a href="../chu-de/phu-khoa.html">Xem trọn bộ Sức khỏe phụ khoa</a></p>':a.extra&&a.cat==='hiem-muon'?'<p><a href="../chu-de/hiem-muon.html">Xem trọn bộ Vô sinh hiếm muộn</a></p>':a.extra&&a.cat==='tien-hon-nhan'?'<p><a href="../chu-de/tien-hon-nhan.html">Xem trọn bộ chuẩn bị mang thai</a></p>':a.extra&&a.cat==='benh-ly'?'<p><a href="../chu-de/benh-ly.html">Xem các bài bệnh lý thai kỳ</a></p>':a.extra&&a.cat==='chuyen-da'?'<p><a href="../chu-de/chuyen-da.html">Xem trọn bộ Chuyển dạ và sinh con</a></p>':a.extra?'<p><a href="../kien-thuc.html#sieu-am-truoc-sinh">Xem các bài về siêu âm và chẩn đoán trước sinh</a></p>':a.questions?'<p><a href="../kien-thuc.html#thai-ky-som">Xem cả 5 bài về thai kỳ sớm</a></p>':'';
 const withPhone=a.id.startsWith('cham-soc-')?warn.replace('115','<a href="tel:115">115</a>'):warn;
 const warning=t.heading?withPhone.replace('Khi nào cần đi khám?',e(t.heading)):a.questions?warn.replace('</h2>','</h2><p>'+e(a.emergency).replace('115','<a href="tel:115">115</a>')+'</p>'):withPhone;
 const css=triage?'<style>.pilot .level{padding:1rem 1.2rem;border-radius:14px;margin:.8rem 0;border-left:5px solid var(--edge);background:var(--tint)}.pilot .level h3{margin:0 0 .45rem;color:var(--edge);font-size:1.12rem}.pilot .level p{margin:.45rem 0}.pilot .urgent{--edge:#962f2b;--tint:#fff0ed}.pilot .soon{--edge:#805200;--tint:#fff6df}.pilot .home{--edge:#126352;--tint:#e6f6ee}.pilot #di-kham{scroll-margin-top:9rem}</style>':'';
 return css+(table?compareStyle:'')+'<div class="pilot"><progress aria-label="Tiến độ đọc" max="1" value="0"></progress>'+controls+'<section class="instant"><b>Mẹ đọc nhanh trong 30 giây</b><h2>'+e(t.intro)+'</h2>'+list(t.quick)+'</section>'+fold('Mục lục bài viết','<nav>'+links.join('')+'<a href="#tai-lieu">Nguồn tham khảo</a></nav>')+warning+tool+lookup+content+earlyLinks+'</div>'+html.slice(start)+'<script>'+file('pilot-client.js')+'</script>';
}
