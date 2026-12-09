// Deterministic patient-education helpers. Not diagnostic or a substitute for a clinical plan.
export const GLUCOSE_TARGETS={
 mg:{fasting:95,one:140,two:120,low:70},
 mmol:{fasting:5.3,one:7.8,two:6.7,low:3.9}
};
export function parsePositive(raw){
 const val=String(raw??'').trim().replace(',','.');
 if(!val)return null;
 if(!/^\d+(\.\d+)?$/.test(val))return NaN;
 const n=Number(val);return Number.isFinite(n)&&n>0?n:NaN;
}
export function glucoseClass(raw,unit,timing){
 const val=parsePositive(raw),target=GLUCOSE_TARGETS[unit];
 if(!target||!['fasting','one','two'].includes(timing))return 'invalid';
 if(val===null)return 'empty';
 // Allow unusually low/high numeric readings, but reject gross input errors.
 if(!Number.isFinite(val)||val>(unit==='mg'?1000:55.5))return 'invalid';
 if(val<target.low)return 'low';
 if(val>=target[timing])return 'high';
 return 'good';
}
export function glucoseSummary(readings,unit,after){
 const stats={total:0,good:0,high:0,low:0,invalid:0,fastingHigh:0};
 for(const [i,r] of readings.entries()){
  const timing=r.timing==='fasting'?'fasting':after;
  const state=glucoseClass(r.value,unit,timing);
  if(state==='empty')continue;
  stats[state]++;if(state!=='invalid')stats.total++;
  if(state==='high'&&timing==='fasting')stats.fastingHigh++;
 }
 return stats;
}
export function movementAssessment(pattern,rawCount,rawMinutes){
 // Any concern overrides numerical assessment, irrespective of age or count.
 if(pattern==='changed')return 'urgent-change';
 if(pattern!=='usual')return 'unselected';
 const s=String(rawCount??'').trim(),m=String(rawMinutes??'').trim();
 if(!/^\d+$/.test(s)||!/^\d+$/.test(m))return 'invalid';
 const count=Number(s),minutes=Number(m);
 if(!Number.isSafeInteger(count)||!Number.isSafeInteger(minutes)||count>1000||minutes<1||minutes>1440)return 'invalid';
 if(count>=10 && minutes<=120)return 'recorded';
 if(minutes>=120)return count<10?'urgent-count':'late-count';
 return 'incomplete';
}
