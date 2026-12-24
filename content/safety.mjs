// Bài về té ngã, va đập khi mang thai. Dùng chung khuôn với cụm mùa đông (content/winter.mjs).
import {seasonal} from './winter.mjs';
const s=(title,url)=>({title,url});
export const safetySources={
 fallInjury:s('Pregnancy, Birth and Baby (Úc) · Injuries during pregnancy','https://www.pregnancybirthbaby.org.au/injuries-during-pregnancy'),
 fallMayo:s('Mayo Clinic · Falling during pregnancy','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/expert-answers/fall-during-pregnancy/faq-20119023'),
 fallGGC:s('NHS Greater Glasgow and Clyde · Abdominal trauma/fall in pregnancy','https://www.rightdecisions.scot.nhs.uk/ggc-primary-care/maternity/maternity-clinical-guidelines/abdominal-trauma-fall-in-pregnancy-321/'),
 fallAbruption:s('Mayo Clinic · Placental abruption','https://www.mayoclinic.org/diseases-conditions/placental-abruption/symptoms-causes/syc-20376458'),
 fallAntiD:s('NHS Milton Keynes · Anti-D immunoglobulin','https://www.mkuh.nhs.uk/patient-information-leaflet/protecting-women-and-babies-with-anti-d-immunoglobulin'),
 fallImaging:s('ACOG · Diagnostic imaging during pregnancy and lactation','https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/10/guidelines-for-diagnostic-imaging-during-pregnancy-and-lactation'),
 fallHotline:s('Bộ Văn hóa, Thể thao và Du lịch · Tổng đài 117 về phòng, chống bạo lực gia đình','https://bvhttdl.gov.vn/cong-bo-tong-dai-dien-thoai-quoc-gia-ve-phong-chong-bao-luc-gia-dinh.htm')
};
const F=seasonal(safetySources,{batch:'safety1',stages:['q1','q2','q3']});
export const safetyArticles=[
 F({
  id:'nga-va-dap-bung-khi-mang-thai',cat:'hoi-dap',
  title:'Mẹ bầu bị ngã, va đập bụng: khi nào cần đi khám?',
  summary:'Việc cần làm ngay sau khi ngã, bảng tra theo tuổi thai và dấu hiệu phải đến viện dù mẹ chỉ ngã nhẹ.',
  refs:['fallInjury','fallMayo','fallGGC','dxTrauma','fallAbruption','fallAntiD','fallImaging','fallHotline'],
  keywords:'ngã té ngã bị ngã trượt chân vấp ngã cầu thang ngã xe máy tai nạn va đập bụng đập bụng đụng bụng ngã ngồi ngã đập mông bong rau bong nhau rau bong non bị đánh bạo lực',
  quick:['Va đập vào bụng, tai nạn xe, hoặc ngã khi thai từ 20 tuần: đi khám ngay, dù chưa thấy đau.','Ra máu, rỉ ối, đau bụng, bụng gò cứng hoặc bé ít đạp: đến khoa sản ngay.','Mẹ nhóm máu Rh âm cần báo ngay, vì có thể phải tiêm anti-D trong 72 giờ.'],
  table:{title:'Mẹ bị ngã: nên làm gì?',headers:['Tình huống','Việc nên làm'],rows:[
   ['Ngất, khó thở, chảy máu nhiều, đau bụng dữ dội','Gọi 115'],
   ['Ra máu, rỉ ối, đau bụng, gò cứng, bé ít đạp','Đến khoa sản ngay, ở bất kỳ tuổi thai nào'],
   ['Va đập thẳng vào bụng, tai nạn xe, ngã từ cao hoặc ngã cầu thang','Đến bệnh viện ngay, dù chưa thấy đau'],
   ['Thai từ 20 tuần, bị ngã','Đến khoa sản ngay để theo dõi cơn gò và tim thai'],
   ['Thai dưới 20 tuần, ngã nhẹ, không đập bụng, không có triệu chứng','Gọi nơi khám thai trong ngày để được hướng dẫn']
  ],note:'Mẹ không chắc mình có bị đập bụng hay không thì cứ đi khám.'},
  guideTitle:'Hiểu đúng về ngã khi mang thai',
  faq:[
   ['Ngã có làm bé bị sao không?','Phần lớn lần ngã nhẹ không gây hại cho bé. Trong 3 tháng đầu, tử cung còn nằm thấp và được khung xương chậu che chở. Thai càng lớn, bụng càng nhô ra và dễ chịu lực trực tiếp hơn. Vì vậy cùng một cú ngã, thai lớn cần đi khám sớm hơn.'],
   ['Vì sao chưa đau vẫn phải đi khám?','Điều bác sĩ lo nhất là rau bong non, tức là bánh rau tách khỏi tử cung trước khi sinh. Rau có thể bong sau một va chạm tưởng là nhẹ. Máu có thể đọng lại bên trong nên mẹ không thấy ra máu. Dấu hiệu thường xuất hiện trong 24 giờ đầu, đôi khi muộn hơn.'],
   ['Đến viện sẽ được kiểm tra những gì?','Bác sĩ hỏi mẹ ngã thế nào, khám bụng, nghe tim thai và siêu âm. Thai từ 20 tuần thường được theo dõi cơn gò ít nhất 4 giờ. Nếu có cơn gò, ra máu, đau bụng hoặc va chạm mạnh, mẹ có thể cần ở lại 24 giờ.'],
   ['Siêu âm bình thường là yên tâm chưa?','Chưa hẳn. Siêu âm có thể bỏ sót rau bong, nên kết quả bình thường không thay được thời gian theo dõi. Về nhà mà thấy dấu hiệu bất thường, mẹ quay lại viện ngay.'],
   ['Mẹ nhóm máu Rh âm cần lưu ý gì?','Va đập bụng có thể làm một ít máu của bé sang máu mẹ. Mẹ Rh âm có thể cần tiêm anti-D, tốt nhất trong 72 giờ, để bảo vệ bé này và những lần mang thai sau. Mẹ báo nhóm máu ngay khi đến viện, kể cả khi đã tiêm anti-D trước đó.']
  ],
  actions:['Ngồi hoặc nằm nghiêng nghỉ ở chỗ an toàn, đừng vội đứng dậy. Nếu đau cổ, đau lưng nhiều hoặc không cử động được, nằm yên và gọi 115.','Kiểm tra: có ra máu, ra nước, đau bụng, gò cứng không; bé có đạp như thường ngày không.','Ghi lại giờ ngã, tư thế ngã, chỗ bị đập và tuổi thai.','Nhờ người khác đưa đi khám. Mang sổ khám thai và giấy ghi nhóm máu.','Không xoa dầu, bóp bụng hay tự uống thuốc giảm đau, thuốc giảm co để chờ xem sao.','Để tránh ngã: đi giày thấp chống trơn, lau khô sàn nhà tắm, bám tay vịn cầu thang, bật đèn khi dậy đêm.'],
  attention:'Ra máu, ra nước âm đạo, đau bụng hoặc đau lưng, bụng gò cứng, bé ít đạp hơn: đến khoa sản ngay, kể cả khi đã được khám và cho về. Bụng cứng như gỗ, đau dữ dội, choáng, ngất, khó thở hoặc ra máu nhiều: gọi 115.',
  myth:'Bé nằm trong nước ối nên mẹ ngã không sao?',
  answer:'Nước ối giúp giảm va chạm cho bé, nhưng không ngăn được rau bong khỏi tử cung. Vì vậy va đập vào bụng vẫn cần đi khám, dù bé vẫn đạp.',
  questions:[['Bị ngã có được chụp X-quang không?','Được, khi bác sĩ thấy cần. Liều tia của hầu hết các lần chụp thấp hơn nhiều so với mức gây hại cho thai. Mẹ báo rõ mình đang mang thai và tuổi thai.'],['Ngã ngồi, đập mông thì sao?','Nếu thai từ 20 tuần, mẹ vẫn nên đến khoa sản kiểm tra. Thai nhỏ hơn mà không đau, không ra máu thì gọi nơi khám thai để được hướng dẫn.'],['Bé lớn đạp hoặc va vào bụng mẹ có sao không?','Chạm nhẹ khi chơi đùa thường không đáng lo. Nếu va mạnh, bụng đau, gò cứng hoặc ra máu thì mẹ đi khám ngay.'],['Bị đánh hoặc bị xô ngã thì nên làm gì?','Mẹ cần đi khám như mọi trường hợp va đập bụng, và có quyền nói riêng với bác sĩ. Đang nguy hiểm: gọi công an 113. Cần tư vấn và hỗ trợ: gọi 117, tổng đài quốc gia về phòng, chống bạo lực gia đình, hoạt động 24/7.']],
  prompts:['Tôi vừa bị ngã, có cần đi khám ngay không?','Tôi cần được theo dõi trong bao lâu?','Tôi nhóm máu Rh âm, có cần tiêm anti-D không?','Về nhà, dấu hiệu nào thì tôi phải quay lại ngay?'],
  related:['thai-may','ra-mau','nhom-mau-rh','di-o-to-thai-ky','chong-mat-choang-khi-mang-thai']
 })
];
