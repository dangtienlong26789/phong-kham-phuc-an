// Educational planning and discussion checklist, not a prescription or clinical schedule.
export const CARE_STAGES=[
 {id:'q1',title:'Ba tháng đầu',range:'0–13 tuần',items:[
  ['first-visit','Ghi lại lịch khám đầu và ngày dự sinh do bác sĩ xác lập','xet-nghiem-ban-dau'],
  ['medications','Chuẩn bị danh sách thuốc, vi chất và tiền sử để trao đổi với bác sĩ','folic'],
  ['screening','Trao đổi về lựa chọn sàng lọc và cách hiểu kết quả','nipt'],
  ['early-scan','Ghi lịch siêu âm quý I theo hẹn','sang-loc-du-phong-tien-san-giat'],
  ['early-warning','Đọc hướng dẫn nhận biết dấu hiệu bất thường khi thai còn nhỏ','thai-chua-ro-vi-tri']
 ]},
 {id:'q2',title:'Ba tháng giữa',range:'14–27 tuần',items:[
  ['anatomy','Ghi lịch siêu âm hình thái theo hẹn','sieu-am-hinh-thai'],
  ['nutrition','Trao đổi về dinh dưỡng và vi chất đang sử dụng','an-uong'],
  ['glucose','Hỏi bác sĩ về thời điểm và chuẩn bị cho xét nghiệm đường huyết','nghiem-phap-duong-huyet'],
  ['vaccines-mid','Kiểm tra lịch tiêm chủng cá nhân cùng bác sĩ','lich-tiem-thai-ky'],
  ['movement-mid','Tìm hiểu cách nhận biết cử động thường ngày của bé','thai-may']
 ]},
 {id:'q3',title:'Ba tháng cuối',range:'28–35 tuần',items:[
  ['growth','Ghi lịch tái khám và chuẩn bị phiếu siêu âm cũ','hieu-sieu-am'],
  ['vaccines-late','Hỏi bác sĩ về các vaccine phù hợp với thai kỳ hiện tại','lich-tiem-thai-ky'],
  ['movement-late','Ôn lại cách theo dõi thai máy và dấu hiệu cần đi khám','thai-may'],
  ['birth-plan','Trao đổi với bác sĩ về kế hoạch sinh và cơ sở sinh','danh-gia-sinh-thuong-hay-mo'],
  ['birth-budget','Tìm hiểu chi phí và giấy tờ cần chuẩn bị','chi-phi-di-sinh-ha-noi']
 ]},
 {id:'birth',title:'Chuẩn bị đi sinh',range:'Từ 36 tuần · tham khảo',items:[
  ['birth-bag','Kiểm tra danh sách đồ đi sinh cho mẹ và bé','chuan-bi-do-di-sinh-ha-noi'],
  ['gbs-discussion','Trao đổi về xét nghiệm liên cầu nhóm B nếu phù hợp','lien-cau-nhom-b-gbs'],
  ['labor-signs','Đọc dấu hiệu chuyển dạ và khi nào cần vào viện','khi-nao-vao-vien-sinh'],
  ['transport','Thống nhất người hỗ trợ, đường đi và số liên hệ khoa sản','khi-nao-vao-vien-sinh'],
  ['term-plan','Ghi lịch theo dõi cuối thai kỳ và kế hoạch nếu qua ngày dự sinh','thai-qua-ngay-du-sinh']
 ]},
 {id:'post',title:'Sau sinh và sơ sinh',range:'Mẹ tự chọn sau khi sinh',items:[
  ['post-visit','Ghi lịch tái khám sau sinh và hỏi về chăm sóc vết thương','cham-soc-sau-sinh-thuong'],
  ['feeding','Tìm hiểu cách cho bé bú và nơi hỗ trợ khi gặp khó khăn','bu-me-nhung-ngay-dau'],
  ['newborn-visit','Ghi lịch khám và tiêm chủng của bé theo hẹn','lich-tiem-kham-tre-so-sinh'],
  ['newborn-warning','Đọc dấu hiệu cảnh báo cần đưa bé đi khám ngay','dau-hieu-nguy-hiem-so-sinh'],
  ['post-support','Trao đổi với người thân về hỗ trợ hồi phục và sức khỏe tinh thần','tram-cam-sau-sinh']
 ]}
];
export const careIds=CARE_STAGES.flatMap(s=>s.items.map(([id])=>id));
export function stageForAge(age){
 if(!Number.isInteger(age)||age<0||age>300)return null;
 return age<98?'q1':age<196?'q2':age<252?'q3':'birth';
}
export function careProgress(stage,checks){
 const total=stage.items.length,done=stage.items.filter(([id])=>checks.includes(id)).length;
 return {done,total,percent:total?Math.round(done/total*100):0};
}
export function validateCareChecks(value){
 if(value===undefined)return [];
 if(!Array.isArray(value)||value.some(id=>!careIds.includes(id)))return null;
 return [...new Set(value)];
}
export function toggleCareCheck(checks,id,done){
 if(!careIds.includes(id))return [...checks];
 return done?[...new Set([...checks,id])]:checks.filter(x=>x!==id);
}
