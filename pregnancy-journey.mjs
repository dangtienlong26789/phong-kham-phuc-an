// Curated reading from the existing library; no diagnosis or new medical advice.
import {calculate,iso} from './pregnancy-core.mjs';
export const STORE_KEY='phuc-an:pregnancy-due:v1';
const ranges=[
 [0,3,[['chuan-bi-mang-thai','Chuẩn bị mang thai'],['folic','Bổ sung acid folic'],['thu-thai-hai-vach','Khi que thử thai hiện hai vạch']]],
 [4,8,[['thu-thai-hai-vach','Khi que thử thai hiện hai vạch'],['xet-nghiem-ban-dau','Xét nghiệm đầu thai kỳ'],['nghen','Buồn nôn và nghén'],['thai-chua-ro-vi-tri','Khi chưa xác định vị trí thai']]],
 [9,13,[['nipt','Hiểu xét nghiệm NIPT'],['do-mo-da-gay-tang','Khi độ mờ da gáy tăng'],['sang-loc-du-phong-tien-san-giat','Sàng lọc và dự phòng tiền sản giật'],['nghen','Buồn nôn và nghén']]],
 [14,17,[['sieu-am-hinh-thai','Chuẩn bị siêu âm hình thái'],['an-uong','Dinh dưỡng thai kỳ'],['sat','Bổ sung sắt'],['canxi','Bổ sung canxi']]],
 [18,23,[['sieu-am-hinh-thai','Hiểu siêu âm hình thái'],['hieu-sieu-am','Cách đọc phiếu siêu âm'],['thai-may','Hiểu về thai máy'],['lich-tiem-thai-ky','Lịch tiêm chủng thai kỳ']]],
 [24,27,[['nghiem-phap-duong-huyet','Nghiệm pháp dung nạp glucose'],['thai-may','Hiểu và theo dõi thai máy'],['lich-tiem-thai-ky','Lịch tiêm chủng thai kỳ'],['tien-san-giat','Hiểu về tiền sản giật']]],
 [28,32,[['hieu-sieu-am','Cách đọc phiếu siêu âm'],['thai-may','Hiểu và theo dõi thai máy'],['lich-tiem-thai-ky','Lịch tiêm chủng thai kỳ'],['chuan-bi-do-di-sinh-ha-noi','Chuẩn bị đồ đi sinh']]],
 [33,35,[['chuan-bi-do-di-sinh-ha-noi','Chuẩn bị đồ đi sinh'],['phan-biet-be-truon-con-go','Phân biệt bé trườn và cơn gò'],['chi-phi-di-sinh-ha-noi','Dự trù chi phí đi sinh'],['ri-oi','Nhận biết nghi rỉ ối']]],
 [36,37,[['lien-cau-nhom-b-gbs','Xét nghiệm liên cầu nhóm B'],['khi-nao-vao-vien-sinh','Khi nào cần vào viện sinh?'],['danh-gia-sinh-thuong-hay-mo','Sinh thường hay sinh mổ?'],['chuan-bi-do-di-sinh-ha-noi','Chuẩn bị đồ đi sinh']]],
 [38,39,[['khi-nao-vao-vien-sinh','Khi nào cần vào viện sinh?'],['thai-may','Hiểu và theo dõi thai máy'],['ri-oi','Nhận biết nghi rỉ ối'],['chi-phi-di-sinh-ha-noi','Dự trù chi phí đi sinh']]],
 [40,42,[['thai-qua-ngay-du-sinh','Thai qua ngày dự sinh'],['khi-nao-vao-vien-sinh','Khi nào cần vào viện sinh?'],['thai-may','Hiểu và theo dõi thai máy'],['ri-oi','Nhận biết nghi rỉ ối']]]
];
export function readingFor(age){
 if(!Number.isInteger(age)||age<0||age>300)return [];
 const week=Math.floor(age/7);
 return (ranges.find(([from,to])=>week>=from&&week<=to)?.[2]||[]).map(([id,title])=>({id,title}));
}
export function loadDue(storage,today){
 try{
  const due=storage.getItem(STORE_KEY);
  if(due===null)return {status:'empty'};
  const result=calculate({mode:'due',due,today});
  if(result.error){storage.removeItem(STORE_KEY);return {status:'expired'};}
  return {status:'saved',result};
 }catch{return {status:'unavailable'};}
}
export function saveDue(storage,result){
 try{storage.setItem(STORE_KEY,iso(result.dueDay));return true;}catch{return false;}
}
export function forgetDue(storage){
 try{storage.removeItem(STORE_KEY);return true;}catch{return false;}
}

// A saved journal with a different due date or existing history must never be silently re-dated.
export const hasJournalHistory=state=>['records','appointments','checks','careChecks'].some(k=>Array.isArray(state[k])&&state[k].length>0);
export function journalDueDecision(state,saved){
 if(saved.status!=='saved')return {kind:'none'};
 const due=iso(saved.result.dueDay);
 if(state.due===due)return {kind:'aligned',due};
 if(!state.due&&!hasJournalHistory(state))return {kind:'adopt',due};
 return {kind:'conflict',due};
}
