// Các bài về tình huống cần đi viện ngay: té ngã, vàng da. Dùng chung khuôn với cụm mùa đông (content/winter.mjs).
import {seasonal} from './winter.mjs';
const s=(title,url)=>({title,url});
export const safetySources={
 fallInjury:s('Pregnancy, Birth and Baby (Úc) · Injuries during pregnancy','https://www.pregnancybirthbaby.org.au/injuries-during-pregnancy'),
 fallMayo:s('Mayo Clinic · Falling during pregnancy','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/expert-answers/fall-during-pregnancy/faq-20119023'),
 fallGGC:s('NHS Greater Glasgow and Clyde · Abdominal trauma/fall in pregnancy','https://www.rightdecisions.scot.nhs.uk/ggc-primary-care/maternity/maternity-clinical-guidelines/abdominal-trauma-fall-in-pregnancy-321/'),
 fallAbruption:s('Mayo Clinic · Placental abruption','https://www.mayoclinic.org/diseases-conditions/placental-abruption/symptoms-causes/syc-20376458'),
 fallAntiD:s('NHS Milton Keynes · Anti-D immunoglobulin','https://www.mkuh.nhs.uk/patient-information-leaflet/protecting-women-and-babies-with-anti-d-immunoglobulin'),
 fallImaging:s('ACOG · Diagnostic imaging during pregnancy and lactation','https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/10/guidelines-for-diagnostic-imaging-during-pregnancy-and-lactation'),
 fallHotline:s('Bộ Văn hóa, Thể thao và Du lịch · Tổng đài 117 về phòng, chống bạo lực gia đình','https://bvhttdl.gov.vn/cong-bo-tong-dai-dien-thoai-quoc-gia-ve-phong-chong-bao-luc-gia-dinh.htm'),
 yellowAFLP:s('British Liver Trust · Symptoms and diagnosis of acute fatty liver of pregnancy','https://britishlivertrust.org.uk/information-and-support/liver-conditions/aflp/symptoms-and-diagnosis'),
 yellowAFLPRate:s('British Liver Trust · What is acute fatty liver of pregnancy?','https://britishlivertrust.org.uk/information-and-support/liver-conditions/aflp/what-is-aflp'),
 yellowCauses:s('MSD Manual · Hepatic disorders in pregnancy','https://www.msdmanuals.com/professional/gynecology-and-obstetrics/pregnancy-complicated-by-disease/hepatic-disorders-in-pregnancy'),
 yellowHELLP:s('March of Dimes · HELLP syndrome','https://www.marchofdimes.org/find-support/topics/planning-baby/hellp-syndrome'),
 yellowHELLPMed:s('MedlinePlus · HELLP syndrome','https://medlineplus.gov/ency/article/000890.htm'),
 yellowHepE:s('WHO · Hepatitis E','https://www.who.int/news-room/fact-sheets/detail/hepatitis-e'),
 yellowACG:s('ACG · Liver disease and pregnancy','https://www.guidelinecentral.com/guideline/13267/'),
 yellowCarotene:s('DermNet · Carotenoderma','https://dermnetnz.org/topics/carotenoderma')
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
 }),
 F({
  id:'vang-da-khi-mang-thai',cat:'benh-ly',sourceDate:'25/12/2026',
  title:'Vàng da khi mang thai: vì sao phải đi viện ngay?',
  summary:'Nhận biết vàng da, vàng mắt ở mẹ bầu, những bệnh gan có thể gặp và việc cần làm ngay.',
  refs:['yellowAFLP','yellowAFLPRate','yellowCauses','yellowHELLP','yellowHELLPMed','yellowHepE','chol','yellowACG','yellowCarotene'],
  keywords:'vàng da vàng mắt mẹ bầu bà bầu bệnh gan thai kỳ gan nhiễm mỡ cấp AFLP hội chứng HELLP viêm gan E viêm gan cấp suy gan sỏi mật nước tiểu sẫm nóng gan',
  quick:['Mẹ bầu hoặc mẹ mới sinh bị vàng da, vàng mắt: đến bệnh viện ngay, dù vẫn thấy khỏe.','Vàng da không phải thay đổi bình thường của thai kỳ. Một số bệnh gan có thể nặng lên rất nhanh.','Không uống thuốc nam, nước mát gan hay thuốc bổ gan để chờ xem sao.'],
  table:{title:'Mẹ thấy vàng da: nên làm gì?',headers:['Tình huống','Việc nên làm'],rows:[
   ['Vàng da kèm lơ mơ, lú lẫn, co giật, ngất hoặc chảy máu nhiều','Gọi 115'],
   ['Vàng da hoặc vàng lòng trắng mắt, dù không đau, không mệt','Đến bệnh viện có khoa sản và khoa cấp cứu ngay'],
   ['Mới sinh trong vài tuần mà vàng da','Đến bệnh viện ngay, báo rõ ngày sinh'],
   ['Chưa vàng da, nhưng nửa sau thai kỳ nôn nhiều, đau bụng trên hoặc dưới sườn phải, mệt lả','Đến khoa sản ngay'],
   ['Ngứa nhiều lòng bàn tay, bàn chân, chưa vàng da','Đi khám sản trong ngày'],
   ['Chỉ lòng bàn tay, bàn chân vàng cam, mắt vẫn trắng, gần đây ăn nhiều cà rốt, bí đỏ','Gọi nơi khám thai trong ngày để được hướng dẫn']
  ],note:'Xem lòng trắng mắt dưới ánh sáng ban ngày, vì đèn vàng dễ làm nhìn nhầm. Không chắc thì cứ đi khám.'},
  guideTitle:'Vàng da ở mẹ bầu có thể do bệnh gì?',
  faq:[
   ['Vì sao da và mắt bị vàng?','Khi gan bị bệnh, đường mật bị tắc hoặc hồng cầu vỡ nhiều, một chất màu vàng tên là bilirubin tăng lên trong máu. Chất này làm vàng lòng trắng mắt và da. Nước tiểu có thể sẫm màu, phân có thể nhạt màu.'],
   ['Gan nhiễm mỡ cấp thai kỳ là gì?','Đây là bệnh hiếm, khoảng 1 trên 10.000 thai kỳ, nhưng là cấp cứu. Bệnh khác với “gan nhiễm mỡ” hay gặp khi siêu âm sức khỏe. Bệnh thường xuất hiện trong 3 tháng cuối, đôi khi ngay sau sinh. Dấu hiệu gồm buồn nôn, nôn, đau bụng, mệt nhiều, rất khát và vàng da. Bệnh có thể dẫn đến suy gan, nên mẹ cần nhập viện và bác sĩ thường phải cho sinh sớm.'],
   ['Hội chứng HELLP là gì?','Đây là biến chứng nặng, thường đi cùng tiền sản giật: hồng cầu vỡ, gan bị tổn thương và tiểu cầu giảm. Mẹ có thể đau dưới sườn phải, buồn nôn, đau đầu, mệt; một số mẹ bị vàng da. Bệnh có thể xuất hiện trong tuần đầu sau sinh.'],
   ['Viêm gan virus có nguy hiểm không?','Viêm gan virus cấp là nguyên nhân vàng da hay gặp nhất khi mang thai. Đáng lo nhất là viêm gan E, lây qua nước và thức ăn bẩn. Theo WHO, mẹ mắc viêm gan E từ 3 tháng giữa trở đi dễ bị suy gan cấp và mất thai hơn, nguy hiểm nhất là 3 tháng cuối.'],
   ['Còn nguyên nhân nào khác?','Ứ mật thai kỳ thường gây ngứa trước, vàng da ít gặp hơn. Sỏi mật có thể gây đau dưới sườn phải và vàng da. Một số thuốc và thảo dược cũng gây hại gan. Chỉ nhìn màu da thì không phân biệt được các bệnh này.'],
   ['Đến viện sẽ được kiểm tra những gì?','Bác sĩ khám, đo huyết áp và lấy máu để xem chức năng gan, đông máu, tiểu cầu, đường huyết, chức năng thận và virus viêm gan. Siêu âm bụng an toàn cho thai. Bé cũng được theo dõi. Hướng điều trị tùy nguyên nhân và tuổi thai.']
  ],
  actions:['Đi viện ngay, kể cả buổi tối hoặc ngày nghỉ. Nhờ người khác đưa đi, không tự lái xe.','Mang sổ khám thai và kết quả xét nghiệm viêm gan B, viêm gan C nếu có.','Mang theo hoặc chụp ảnh mọi thuốc, thực phẩm chức năng, thuốc nam đang dùng.','Báo rõ tuổi thai hoặc ngày sinh, ngày bắt đầu vàng da và các dấu hiệu kèm theo.','Không tự uống thêm thuốc giảm đau, thuốc bổ gan hay thuốc nam trước khi khám. Thuốc bác sĩ đã kê thì hỏi lại, đừng tự bỏ.','Để phòng viêm gan E: uống nước đun sôi, ăn chín, rửa tay sau khi đi vệ sinh và trước khi ăn.'],
  attention:'Vàng da hoặc vàng mắt khi mang thai hay mới sinh: đến bệnh viện có khoa sản và khoa cấp cứu ngay, không chờ lịch hẹn. Bé ít đạp, ra máu hoặc đau bụng nhiều cũng cần đi ngay. Lơ mơ, lú lẫn, co giật, ngất hoặc chảy máu nhiều: gọi 115.',
  myth:'Vàng da là do nóng gan, uống nước mát là khỏi?',
  answer:'Không. Nước mát hay thuốc nam không chữa được các bệnh gan này, và có loại còn làm hại gan. Chờ đợi có thể làm mẹ lỡ thời điểm điều trị tốt nhất.',
  questions:[['Vàng da nhưng không đau, không mệt, đợi sáng mai được không?','Không nên đợi. Lúc đầu mẹ có thể vẫn thấy khỏe, trong khi xét nghiệm máu đã bất thường.'],['Sau khi sinh, gan có hồi phục không?','Với gan nhiễm mỡ cấp và HELLP, gan thường bắt đầu hồi phục sau khi sinh. Mẹ vẫn cần nằm viện theo dõi và tái khám đúng hẹn.'],['Lần mang thai sau có bị lại không?','Có thể, tùy nguyên nhân. Mẹ nên khám trước khi mang thai lại và mang theo giấy ra viện.'],['Mẹ vàng da thì bé có bị vàng da không?','Vàng da ở trẻ sơ sinh rất hay gặp và thường do nguyên nhân khác. Nhưng mẹ bị viêm gan B có thể lây cho bé, nên bé cần được tiêm phòng ngay sau sinh.']],
  prompts:['Tôi bị vàng da, có cần đi viện ngay không?','Tôi bị vàng da do nguyên nhân gì?','Tôi có cần nhập viện hoặc sinh sớm không?','Thuốc nào tôi phải ngừng hoặc tránh?'],
  related:['u-mat-thai-ky','tien-san-giat','viem-gan-b-thai-ky','viem-gan-c-thai-ky','thai-may']
 })
];
