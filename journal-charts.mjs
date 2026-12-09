import {reference,standards} from './models.mjs';
import {growthAssessment,fmtNum} from './journal-core.mjs';
import {parseDate,formDate} from './pregnancy-core.mjs';
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const W=700,H=300,L=65,R=23,T=20,B=48,CW=W-L-R,CH=H-T-B;
const palette={green:'#17685b',muted:'#607a6d',low:'#8b6836',high:'#567ba2',axis:'#567165',grid:'#dce9df',bp:'#a12c37',weight:'#397d71'};
function chartMarkup({xMin,xMax,yMin,yMax,ys,xs,series,title,desc,yUnit='',xLabel='',zero=false}){
 const x=v=>L+(v-xMin)/(xMax-xMin)*CW, y=v=>T+(yMax-v)/(yMax-yMin)*CH;
 const axes=ys.map(n=>'<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(n)+'" y2="'+y(n)+'" stroke="'+palette.grid+'"/><text x="'+(L-9)+'" y="'+(y(n)+4)+'" text-anchor="end">'+esc(fmtNum(n,1))+'</text>').join('');
 const xt=xs.map(t=>'<line x1="'+x(t.value)+'" x2="'+x(t.value)+'" y1="'+(H-B)+'" y2="'+(H-B+5)+'" stroke="'+palette.axis+'"/><text x="'+x(t.value)+'" y="'+(H-B+20)+'" text-anchor="middle">'+esc(t.label)+'</text>').join('');
 const draw=series.map(s=>{
  let paths=[],seg=[];for(const p of s.points){if(!p||p.x===null||p.y===null||!Number.isFinite(p.x)||!Number.isFinite(p.y)){if(seg.length>1)paths.push(seg);seg=[];continue;}seg.push(p);}if(seg.length>1)paths.push(seg);
  const lines=s.connect===false?'':paths.map(ps=>'<path d="'+ps.map((p,i)=>(i?'L':'M')+x(p.x).toFixed(2)+','+y(p.y).toFixed(2)).join(' ')+'" fill="none" stroke="'+s.color+'" stroke-width="'+(s.dash?1.9:2.7)+'" '+(s.dash?'stroke-dasharray="5 5"':'')+' stroke-linecap="round" stroke-linejoin="round"/>').join('');
  const pts=s.dots?s.points.filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y)).map(p=>'<circle cx="'+x(p.x)+'" cy="'+y(p.y)+'" r="'+(s.hollow?6:4.7)+'" fill="'+(s.hollow?'white':s.color)+'" stroke="'+s.color+'" stroke-width="2"><title>'+esc(p.label??fmtNum(p.y))+'</title></circle>').join(''):'';
  return lines+pts;
 }).join('');
 const legend=series.filter(s=>s.legend).map(s=>'<span><i style="background:'+s.color+';'+(s.hollow?'background:white;border:2px solid '+s.color:'')+'"></i>'+esc(s.legend)+'</span>').join('');
 return '<div class="chart-scroller"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(title)+': '+esc(desc)+'" class="journal-svg"><title>'+esc(title)+'</title><desc>'+esc(desc)+'</desc><g font-size="13" fill="'+palette.axis+'" font-family="system-ui,sans-serif">'+axes+xt+'<text x="'+L+'" y="13" font-weight="600">'+esc(yUnit)+'</text><text x="'+((L+W-R)/2)+'" y="'+(H-6)+'" text-anchor="middle" font-weight="600">'+esc(xLabel)+'</text></g><line x1="'+L+'" x2="'+(W-R)+'" y1="'+(H-B)+'" y2="'+(H-B)+'" stroke="'+palette.axis+'"/>'+draw+'</svg></div><div class="journal-legend">'+legend+'</div>';
}
function nice(max,step){return Math.max(step,Math.ceil(max/step)*step);}
export function growthChart(items,standard){
 const data=items.filter(r=>r.age!==null&&r.efw!==null).sort((a,b)=>a.age-b.age);
 if(!data.length)return '<div class="journal-empty">Chưa có số đo EFW. Nhập cân nặng thai và tuổi thai từ phiếu siêu âm để xem biểu đồ.</div>';
 const ageMin=data[0].age,ageMax=data.at(-1).age;let min=Math.max(70,Math.floor(ageMin/7-2)*7),max=Math.min(294,Math.ceil(ageMax/7+2)*7);if(max-min<21)min=Math.max(70,max-21);
 const values=[];const colors={10:palette.low,50:palette.green,90:palette.high};const refSeries=[10,50,90].map(p=>{
  const points=[];for(let day=min;day<=max;day++){const f=reference(standard,'EFW',Math.floor(day/7),day%7),v=f.cutoffs?.[p];if(!Number.isFinite(v)){points.push(null);continue;}values.push(v);points.push({x:day,y:v});}
  return {color:colors[p],dash:p!==50,points,legend:'P'+p+' tham chiếu'};
 });
 const ok=[],other=[];for(const r of data){const a=growthAssessment(r,standard),p={x:r.age,y:r.efw,label:Math.floor(r.age/7)+'+'+r.age%7+' tuần: '+r.efw+' g'};if(a.rank){ok.push(p);values.push(r.efw);}else {other.push(p);ok.push(null);values.push(r.efw);}}
 const yMax=nice(Math.max(...values),Math.max(250,Math.ceil(Math.max(...values)/5/250)*250)),ys=Array.from({length:5},(_,i)=>yMax*i/4);
 const xs=[];const step=Math.max(7,Math.ceil((max-min)/7/5)*7);for(let d=min;d<=max;d+=step)xs.push({value:d,label:String(Math.floor(d/7))});if(max-xs.at(-1).value>=step*.58)xs.push({value:max,label:String(Math.floor(max/7))});
 const anyRef=refSeries.some(s=>s.points.some(Boolean));const series=refSeries.filter(s=>s.points.some(Boolean));series.push({points:ok,color:'#12574e',dots:true,connect:true,legend:'EFW phù hợp công thức'});if(other.length)series.push({points:other,color:'#667a71',dots:true,hollow:true,connect:false,legend:'EFW chưa đối chiếu được'});
 const title=standards.find(s=>s.id===standard)?.name??'Đường chuẩn';
 return (anyRef?'':'<p class="hint">Các tuổi thai đang xem nằm ngoài phạm vi đường chuẩn này; chỉ hiển thị số đo mẹ ghi.</p>')+chartMarkup({xMin:min,xMax:max,yMin:0,yMax,ys,xs,series,title:'Biểu đồ EFW theo '+title,desc:'Các điểm cân nặng thai được nhập và mốc P10, P50, P90 nếu có dữ liệu tham chiếu. Bảng số liệu nằm bên dưới.',yUnit:'EFW (g)',xLabel:'Tuổi thai (tuần)'});
}
export function measurementChart(records,kind){
 const data=records.filter(r=>kind==='bp'?r.sys!==null&&r.dia!==null:r.weight!==null);
 if(!data.length)return '<div class="journal-empty">Chưa có '+(kind==='bp'?'số đo huyết áp':'cân nặng mẹ')+'.</div>';
 const sorted=[...data].sort((a,b)=>a.date.localeCompare(b.date));const x0=parseDate(sorted[0].date),x1=parseDate(sorted.at(-1).date);const min=x0===x1?x0-1:x0,max=x1===x0?x1+1:x1;
 const fields=kind==='bp'?[['sys','Tâm thu',palette.bp],['dia','Tâm trương',palette.high]]:[['weight','Cân nặng mẹ',palette.weight]];
 const series=fields.map(([key,legend,color])=>({color,legend,dots:true,points:sorted.map(r=>({x:parseDate(r.date),y:r[key],label:r.date+': '+fmtNum(r[key])}))}));
 const values=series.flatMap(s=>s.points.map(p=>p.y));
 const step=kind==='bp'?20:Math.max(2,Math.ceil((Math.max(...values)-Math.min(...values))/4/2)*2);
 const yMin=Math.max(0,Math.floor((Math.min(...values)-step/2)/step)*step),yMax=Math.max(yMin+step*3,nice(Math.max(...values)+step/2,step));
 const ystep=(yMax-yMin)/4,ys=Array.from({length:5},(_,i)=>yMin+i*ystep);
 const dates=x0===x1?[x0]:[x0,...(x1-x0>5?[Math.round((x0+x1)/2)]:[]),x1];
 const xs=dates.map(day=>({value:day,label:formDate(day)}));
 return chartMarkup({xMin:min,xMax:max,yMin,yMax,ys,xs,series,title:kind==='bp'?'Huyết áp mẹ':'Cân nặng mẹ',desc:'Biểu đồ số đo đã ghi theo ngày, xem cụ thể trong lịch sử ghi nhận.',yUnit:kind==='bp'?'mmHg':'kg',xLabel:'Ngày ghi nhận'});
}
