// Các bài về tình huống cần đi viện ngay (té ngã, vàng da), bài tăng cân thai kỳ, bé khóc đêm, bé nấc trong bụng và thai to. Dùng chung khuôn với cụm mùa đông (content/winter.mjs).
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
 yellowCarotene:s('DermNet · Carotenoderma','https://dermnetnz.org/topics/carotenoderma'),
 gainVN:s('Bệnh viện Nguyễn Tri Phương · Hướng dẫn quốc gia về dinh dưỡng cho phụ nữ có thai (Bộ Y tế 2017), phần 2','https://bvnguyentriphuong.com.vn/san-phu-khoa/huong-dan-quoc-gia-ve-dinh-duong-cho-phu-nu-co-thai-va-ba-me-cho-con-bu-phan-2'),
 gainCDC:s('CDC · Weight gain during pregnancy','https://www.cdc.gov/maternal-infant-health/pregnancy-weight/index.html'),
 gainMSD:s('MSD Manual · Guidelines for weight gain during pregnancy','https://www.msdmanuals.com/professional/multimedia/table/guidelines-for-weight-gain-during-pregnancy'),
 gainMayo:s('Mayo Clinic · Pregnancy weight gain: What’s healthy?','https://www.mayoclinic.org/health/pregnancy-weight-gain/pr00111'),
 gainObesity:s('AAFP · Obesity in pregnancy (tóm tắt khuyến cáo ACOG)','https://www.aafp.org/pubs/afp/issues/2013/0501/p606.html'),
 gainAsian:s('Nghiên cứu Đông Nam Á · Áp dụng mức tăng cân IOM và ngưỡng BMI châu Á','https://pmc.ncbi.nlm.nih.gov/articles/PMC11703048/'),
 gainPre:s('Kaiser Permanente · Preeclampsia','https://healthy.kaiserpermanente.org/health-wellness/health-encyclopedia/he.preeclampsia.hw2834'),
 cryNHS:s('NHS · Dỗ bé khóc','https://www.nhs.uk/baby/caring-for-a-newborn/soothing-a-crying-baby/'),
 cryColic:s('NHS · Colic (khóc dạ đề)','https://www.nhs.uk/conditions/colic/'),
 cryAAP:s('AAP · Calming a fussy baby','https://www.healthychildren.org/English/ages-stages/baby/crying-colic/Pages/Calming-A-Fussy-Baby.aspx'),
 cryICON:s('NHS Gloucestershire · Tờ rơi ICON: bé khóc, bố mẹ có thể vượt qua','https://www.gloshospitals.nhs.uk/documents/9716/Gloucestershire_ICON_Leaflet.pdf'),
 cryMSD:s('MSD Manual · Colic','https://www.msdmanuals.com/home/children-s-health-issues/symptoms-in-infants-and-children/colic'),
 cryGripe:s('Cleveland Clinic · Gripe water for babies','https://health.clevelandclinic.org/gripe-water-for-babies'),
 crySleep:s('AAP · Giấc ngủ an toàn','https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx'),
 hicUTSW:s('UT Southwestern · Fetal hiccups in pregnancy','https://utswmed.org/medblog/fetal-hiccups-pregnancy/'),
 hicKick:s('Cleveland Clinic · Đếm cử động thai','https://my.clevelandclinic.org/health/articles/23497-kick-counts'),
 hicStudy:s('Heazell và cộng sự, 2018 · Cử động thai mẹ cảm nhận và thai lưu muộn (nghiên cứu MiNESS)','https://pmc.ncbi.nlm.nih.gov/articles/PMC6042603'),
 hicRFM:s('NHS Cambridge · Bé cử động ít','https://cuh.nhs.uk/patient-information/reduced-fetal-movements'),
 hicTommy:s('Tommy’s · Cử động của bé trong thai kỳ','https://www.tommys.org/pregnancy/symptom-checker/baby-fetal-movements'),
 bigVN:s('Bệnh viện Nguyễn Tri Phương · Quan điểm về thai to theo ACOG 2020','https://bvnguyentriphuong.com.vn/nghien-cuu-duoc-dang-tai-tren-tap-chi-quoc-te/quan-diem-ve-thai-to-theo-acog-2020'),
 bigCRICO:s('CRICO/Harvard · Hướng dẫn về thai to','https://www.rmf.harvard.edu/clinician-resources/guidelines-algorithms/2022/ob-guideline-files/guideline23-macrosomia'),
 bigQN:s('Bệnh viện Đa khoa Quảng Nam · Chẩn đoán và xử trí thai to','https://bvdkquangnam.vn/index.php/ao-to-nckh/ao-to-nhan-vien-bv/5514-2025-01-19-01-33-43'),
 bigTG:s('Bệnh viện Phụ Sản Tiền Giang · Thai to: nguy cơ cho mẹ và bé','https://bvphusantiengiang.vn/chuyen-de-thai-to-fetal-macrosomia-nguy-co-gi-cho-me-va-be/'),
 bigTrial:s('Đại học Warwick · Nghiên cứu Big Baby (Lancet, 2025)','https://warwick.ac.uk/fac/med/research/ctu/trials/bigbaby/')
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
   ['Mẹ nhóm máu Rh âm cần lưu ý gì?','Va đập bụng có thể làm một ít máu của bé sang máu mẹ. Mẹ Rh âm có thể cần tiêm anti-D, tốt nhất trong 72 giờ, để bảo vệ bé này và những lần mang thai sau. Mẹ báo nhóm máu ngay khi đến viện, kể cả khi đã tiêm anti-D trước đó. Quá 72 giờ, mẹ vẫn nên đến viện, vì tiêm trong 10 ngày đầu vẫn có thể có ích. Áp dụng cả khi thai mới từ 12 tuần.']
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
   ['Chưa vàng da, nhưng ở nửa sau thai kỳ hoặc mới sinh mà có một trong các dấu hiệu: nôn nhiều, đau bụng trên hoặc dưới sườn phải, mệt lả, đau đầu nặng, nhìn mờ, chảy máu khó cầm','Đến khoa sản ngay'],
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
  questions:[['Vàng da nhưng không đau, không mệt, đợi sáng mai được không?','Không nên đợi. Lúc đầu mẹ có thể vẫn thấy khỏe, trong khi xét nghiệm máu đã bất thường.'],['Sau khi sinh, gan có hồi phục không?','Với gan nhiễm mỡ cấp và HELLP, gan thường bắt đầu hồi phục sau khi sinh. Mẹ vẫn cần nằm viện theo dõi và tái khám đúng hẹn.'],['Lần mang thai sau có bị lại không?','Có thể, tùy nguyên nhân. Mẹ nên khám trước khi mang thai lại và mang theo giấy ra viện.'],['Mẹ vàng da thì bé có bị vàng da không?','Vàng da ở trẻ sơ sinh rất hay gặp và thường do nguyên nhân khác. Nhưng mẹ bị viêm gan B có thể lây cho bé. Bé cần tiêm vắc xin càng sớm càng tốt trong 24 giờ đầu. Mẹ có HBsAg dương tính cần báo trước khi sinh để bé được tiêm thêm HBIG, tốt nhất trong 12 giờ đầu.']],
  prompts:['Tôi bị vàng da, có cần đi viện ngay không?','Tôi bị vàng da do nguyên nhân gì?','Tôi có cần nhập viện hoặc sinh sớm không?','Thuốc nào tôi phải ngừng hoặc tránh?'],
  related:['u-mat-thai-ky','tien-san-giat','viem-gan-b-thai-ky','viem-gan-c-thai-ky','thai-may']
 }),
 F({
  id:'tang-can-khi-mang-thai',cat:'dinh-duong',sourceDate:'25/12/2026',
  title:'Mẹ bầu nên tăng bao nhiêu cân?',
  summary:'Bảng mức tăng cân theo BMI trước khi mang thai, tăng quá nhanh hoặc quá ít thì làm gì và khi nào cần đi khám.',
  refs:['gainVN','gainCDC','gainMSD','gainMayo','gainObesity','gainAsian','gainPre'],
  keywords:'tăng cân mẹ bầu tăng bao nhiêu cân cân nặng mẹ bầu tăng mấy ký tăng mấy cân không tăng cân sụt cân giảm cân BMI thừa cân béo phì gầy thiếu cân ăn kiêng tăng cân nhanh',
  quick:['BMI trước khi mang thai bình thường: Bộ Y tế khuyên tăng khoảng 10–12 kg cả thai kỳ.','3 tháng đầu tăng khoảng 1 kg là đủ. Phần lớn cân tăng từ tháng thứ tư trở đi.','Đau đầu nặng không đỡ, nhìn mờ hoặc thấy chớp sáng, đau bụng trên, nôn nhiều, phù mặt hoặc phù tay đột ngột: chỉ một dấu hiệu cũng đến khoa sản ngay, dù cân không tăng.'],
  table:{title:'Cả thai kỳ nên tăng bao nhiêu?',headers:['BMI trước khi mang thai','Bộ Y tế Việt Nam (2017)','Khuyến nghị của Mỹ (IOM)'],rows:[
   ['BMI dưới 18,5 (gầy)','Khoảng 25% cân nặng trước khi mang thai','12,5–18 kg'],
   ['BMI 18,5–24,9 (bình thường)','10–12 kg','11,5–16 kg'],
   ['BMI 25–29,9 (thừa cân)','Khoảng 15% cân nặng trước khi mang thai','7–11,5 kg'],
   ['BMI từ 30 (béo phì)','Khoảng 15% cân nặng trước khi mang thai','5–9 kg']
  ],note:'Bảng dành cho mẹ mang một bé. Số của hai khuyến nghị không giống nhau, nên mẹ hỏi bác sĩ mức nào hợp với mình.'},
  guideTitle:'Hiểu đúng về tăng cân khi mang thai',
  faq:[
   ['Tính BMI thế nào?','Lấy cân nặng trước khi mang thai (kg) chia cho chiều cao (m) hai lần. Ví dụ mẹ nặng 50 kg, cao 1,55 m: 50 : 1,55 : 1,55 = 20,8, thuộc nhóm bình thường. Không nhớ cân nặng cũ, mẹ dùng số cân ở lần khám thai đầu tiên.'],
   ['Từng giai đoạn nên tăng bao nhiêu?','Với mẹ có BMI bình thường, Bộ Y tế khuyên tăng khoảng 1 kg trong 3 tháng đầu, 4–5 kg trong 3 tháng giữa và 5–6 kg trong 3 tháng cuối. Mỗi tuần một khác là chuyện thường. Mẹ nhìn xu hướng qua vài tuần, không lo vì một lần cân.'],
   ['Tăng quá ít có sao không?','Mẹ tăng quá ít, nhất là mẹ gầy từ trước, dễ sinh non hoặc sinh bé nhẹ cân hơn. Trong 3 tháng đầu, mẹ nghén có thể chưa tăng hoặc giảm nhẹ. Nếu từ tháng thứ tư mà vài tuần liền không tăng, mẹ báo bác sĩ để tìm nguyên nhân và kiểm tra bé.'],
   ['Tăng quá nhiều có sao không?','Tăng quá nhiều làm bé dễ to, mẹ dễ phải mổ lấy thai và khó về cân cũ sau sinh. Mẹ cũng nên hỏi bác sĩ về xét nghiệm đái tháo đường thai kỳ, nếu chưa làm.'],
   ['Thừa cân từ trước thì có nên giảm cân không?','Không nên cố giảm cân khi đang mang thai. Mẹ chỉ cần tăng ít hơn, ăn đủ nhóm chất và vận động vừa sức. Người châu Á có thể gặp rối loạn chuyển hóa ở mức BMI thấp hơn, nên từ BMI 23 mẹ đã nên hỏi bác sĩ mức tăng phù hợp.'],
   ['Mang thai đôi thì sao?','Mẹ mang thai đôi cần tăng nhiều hơn. Khuyến nghị của Mỹ là khoảng 17–25 kg nếu BMI trước đó bình thường. Thai đôi cần kế hoạch riêng, nên mẹ thống nhất mức tăng với bác sĩ.']
  ],
  actions:['Ghi lại cân nặng và chiều cao trước khi mang thai để tính BMI.','Cân mỗi tuần một lần, cùng một chiếc cân, vào buổi sáng, mặc đồ nhẹ.','Tăng nhanh: bớt nước ngọt, trà sữa, bánh kẹo và đồ chiên. Vẫn ăn đủ bữa, đủ đạm và rau.','Tăng chậm: chia 3 bữa chính và 2–3 bữa phụ. Thêm trứng chín, sữa tiệt trùng, đậu phụ hoặc các loại hạt.','Đi bộ hoặc vận động vừa sức nếu bác sĩ không dặn phải hạn chế.','Mang số cân đã ghi đến mỗi lần khám. Không uống thuốc hoặc trà giảm cân.'],
  attention:'Đau đầu nặng không đỡ, nhìn mờ hoặc thấy chớp sáng, đau bụng trên, nôn nhiều, phù mặt hoặc phù tay đột ngột: chỉ một dấu hiệu cũng đến khoa sản ngay, dù cân không tăng, cả trong vài tuần sau sinh. Tăng hơn 1 kg trong một tuần: đo huyết áp trong ngày. Nôn không giữ được nước, tiểu rất ít hoặc sụt cân nhanh: đi khám ngay. Co giật, ngất hoặc khó thở rõ: gọi 115.',
  myth:'Mẹ tăng càng nhiều cân thì bé càng khỏe?',
  answer:'Không. Mẹ tăng quá nhiều không làm bé khỏe hơn, mà làm tăng nguy cơ bé quá to và phải mổ lấy thai. Bé lớn tốt hay không được theo dõi bằng khám thai và siêu âm.',
  questions:[['Một tuần tăng 1 kg có đáng lo không?','Mẹ nên đo huyết áp trong ngày hoặc gọi nơi khám thai, dù vẫn thấy khỏe, nhất là khi thai từ 20 tuần. Huyết áp từ 140/90, hoặc có đau đầu, nhìn mờ, đau bụng trên, nôn nhiều, phù mặt hay phù tay: đến khoa sản ngay.'],['Mẹ không tăng cân nhưng bé vẫn lớn thì sao?','Nếu bé phát triển tốt và mẹ ăn uống được, bác sĩ có thể chỉ cần theo dõi thêm. Mẹ vẫn nên báo để được kiểm tra.'],['Ăn Tết xong tăng 2–3 kg thì làm gì?','Mẹ không nhịn ăn để bù lại. Quay về bữa ăn thường ngày, bớt bánh kẹo, nước ngọt và báo bác sĩ ở lần khám tới. Tăng hơn 1 kg trong một tuần: đo huyết áp trong ngày. Đau đầu nặng không đỡ, nhìn mờ hoặc thấy chớp sáng, đau bụng trên, nôn nhiều, phù mặt hoặc phù tay đột ngột: chỉ một dấu hiệu cũng đến khoa sản ngay.']],
  prompts:['Cả thai kỳ mẹ nên tăng bao nhiêu cân?','Theo BMI của tôi, mức tăng nào là phù hợp?','Tôi đang tăng nhanh hay chậm so với tuổi thai này?','Tôi có cần gặp chuyên gia dinh dưỡng không?'],
  related:['an-uong','van-dong','dai-thao-duong','thai-nho','tien-san-giat','an-tet-khi-mang-thai']
 }),
 F({
  id:'be-khoc-dem',cat:'so-sinh',stages:['post'],sourceDate:'27/12/2026',
  title:'Bé khóc đêm: vì sao và dỗ bé thế nào?',
  summary:'Các lý do bé hay khóc, cách dỗ từng bước, khóc kiểu nào phải đi khám ngay và làm gì khi bố mẹ quá mệt.',
  refs:['cryNHS','cryColic','cryAAP','cryICON','cryMSD','cryGripe','crySleep'],
  keywords:'bé khóc đêm quấy khóc khóc dạ đề colic khóc không nín khóc thét dỗ bé bé không chịu ngủ con quấy đêm đầy hơi rung lắc bé',
  quick:['Xem lần lượt: bé đói, tã bẩn, nóng hoặc lạnh, cần ợ hơi, hay chỉ muốn được bế.','Khóc kèm sốt, bỏ bú, lừ đừ, nôn xanh hoặc tiếng khóc khác hẳn mọi khi: đưa bé đi cấp cứu ngay.','Quá mệt thì đặt bé nằm ngửa trong nôi trống rồi ra ngoài vài phút. Không bao giờ rung lắc bé.'],
  table:{title:'Bé khóc, bố mẹ kiểm tra gì trước?',headers:['Lý do hay gặp','Dấu hiệu','Bố mẹ làm gì'],rows:[
   ['Đói','Quay đầu tìm vú, mút tay','Cho bú, kể cả khi vừa bú cách đó không lâu'],
   ['Tã ướt hoặc bẩn','Tã nặng, da mông đỏ','Thay tã, lau sạch và để da khô'],
   ['Nóng hoặc lạnh','Sờ ngực hoặc gáy thấy nóng, đổ mồ hôi hoặc thấy lạnh','Bớt hoặc thêm một lớp áo. Thấy bé nóng hoặc lạnh khác thường thì đo nhiệt độ'],
   ['Đầy hơi','Vặn mình, co chân sau bú','Bế thẳng, vỗ lưng nhẹ cho bé ợ'],
   ['Mệt hoặc bị kích thích nhiều','Ngáp, quay mặt đi','Tắt bớt đèn, giảm tiếng ồn, ôm bé yên tĩnh'],
   ['Muốn được bế','Nín khi được ôm','Ôm bé. Bế nhiều không làm hư bé']
  ],note:'Có lúc bé khóc mà không tìm ra lý do. Nếu bé vẫn bú tốt, không sốt và tỉnh táo giữa các cơn khóc, thường không phải do bố mẹ làm sai.'},
  guideTitle:'Hiểu tiếng khóc của bé',
  faq:[
   ['Bé khóc bao nhiêu là bình thường?','Bé nào cũng khóc, có bé khóc nhiều hơn hẳn. Bé thường khóc tăng dần từ khoảng 2 tuần tuổi, nhiều nhất lúc 6–8 tuần, rồi giảm dần. Cơn khóc hay đến vào chiều tối và ban đêm.'],
   ['Khóc dạ đề là gì?','Đó là khi bé khỏe mạnh nhưng khóc nhiều, khó dỗ mà không rõ lý do. Bác sĩ hay nghĩ đến khi bé khóc hơn 3 giờ mỗi ngày, hơn 3 ngày mỗi tuần. Phần lớn bé đỡ khi được 3–4 tháng. Trước khi gọi là khóc dạ đề, bé cần được khám để loại trừ bệnh.'],
   ['Có nên cho bé uống men, thuốc đầy hơi hoặc nước lá không?','Không tự cho bé uống. Chưa có bằng chứng tốt rằng thuốc đầy hơi hoặc siro thảo dược làm bé bớt khóc. Nước lá, nước đường và mật ong không an toàn cho bé sơ sinh.'],
   ['Dỗ bé ngủ thế nào cho an toàn?','Khi bé ngủ, đặt bé nằm ngửa trong nôi riêng, nệm phẳng, không gối, chăn lỏng hay thú bông. Nếu quấn bé, quấn vừa phải và ngừng khi bé có dấu hiệu tập lẫy. Không nằm ôm bé ngủ trên ghế sofa, vì rất dễ ngủ quên.'],
   ['Bố mẹ quá mệt, muốn nổi cáu thì sao?','Nhiều bố mẹ từng thấy như vậy. Đặt bé nằm ngửa trong nôi trống, đóng cửa và ra ngoài vài phút để thở. Gọi người thân đến giúp. Khi đã bình tĩnh, quay lại xem bé. Để bé khóc vài phút trong nôi an toàn không làm hại bé.'],
   ['Vì sao không được rung lắc bé?','Đầu bé nặng và cổ còn yếu. Rung lắc mạnh, dù chỉ vài giây, có thể gây chảy máu não, mù hoặc tử vong. Dặn cả ông bà và người trông bé điều này.']
  ],
  actions:['Nhìn bé trước: màu môi, nhịp thở, bé có tỉnh táo không. Có dấu hiệu lạ thì đi khám, không dỗ tiếp.','Cho bú, thay tã và xem bé nóng hay lạnh.','Bế thẳng, vỗ lưng nhẹ cho bé ợ hơi.','Tìm sợi tóc hoặc chỉ quấn ở ngón tay, ngón chân bé. Nới quần áo chật.','Ôm bé sát người, đi lại chậm, hát nhỏ hoặc bật tiếng ồn đều đều, để nhỏ và xa bé.','Thử mỗi cách khoảng 5 phút rồi mới đổi. Đổi liên tục dễ làm bé khó chịu hơn.','Thay phiên nhau trông bé để ai cũng được ngủ.'],
  attention:'Bé khóc kèm một trong các dấu hiệu sau thì đưa bé đi cấp cứu ngay: sốt từ 38°C, dưới 36°C hoặc lạnh bất thường, bỏ bú, lừ đừ, nôn xanh, nôn vọt lặp lại, thóp phồng, tã ướt ít hẳn đi hoặc 12 giờ không ướt tã, bụng chướng, máu trong phân, sưng ở bẹn hoặc bìu. Khóc thét the thé, khóc yếu ớt, khóc liên tục dỗ cách nào cũng không nín, hoặc khóc sau khi bị ngã, bị rung lắc: cũng đi cấp cứu ngay. Ban ấn không mất màu: gọi 115 hoặc đi cấp cứu ngay. Môi hoặc da tím, xám tái; ngừng thở, khó thở hoặc thở rất nhanh; co giật; mềm nhũn, khó đánh thức hoặc không đáp ứng: gọi 115.',
  myth:'Bé khóc là bế ngay thì sẽ quen hơi, hư bé?',
  answer:'Không. Bé sơ sinh chưa biết “làm nũng”. Được bế và vỗ về giúp bé thấy an toàn. Bố mẹ cứ ôm bé khi bé cần.',
  questions:[['Bé khóc đêm có phải do thiếu canxi không?','Khóc đêm không đủ để nói bé thiếu canxi. Không tự cho bé uống canxi. Bé cần vitamin D hay không thì hỏi bác sĩ Nhi.'],['Mẹ kiêng ăn thì bé có bớt khóc không?','Phần lớn mẹ cho bú không cần kiêng. Nếu bé khóc nhiều kèm nôn, tiêu chảy, máu trong phân hoặc nổi ban, đưa bé đi khám Nhi. Bác sĩ sẽ xem có phải dị ứng đạm sữa bò không.'],['Mẹ cũng khóc và kiệt sức thì sao?','Mẹ nói với người thân và nhờ trông bé để được ngủ. Nếu buồn bã kéo dài hơn 2 tuần, mẹ đi khám. Nếu mẹ có ý nghĩ làm hại mình hoặc bé, đừng ở một mình với bé, tìm giúp đỡ y tế ngay hoặc gọi 115.']],
  prompts:['Bé khóc nhiều như vậy có phải do bệnh không?','Bé bú và tăng cân như thế này đã đủ chưa?','Bé có cần kiểm tra dị ứng đạm sữa bò không?','Tôi quá mệt, ai có thể giúp tôi?'],
  related:['giac-ngu-an-toan-so-sinh','dau-hieu-nguy-hiem-so-sinh','be-bu-du','non-tro-so-sinh','tram-cam-sau-sinh']
 }),
 F({
  id:'be-nac-trong-bung',cat:'hoi-dap',stages:['q2','q3'],sourceDate:'27/12/2026',
  title:'Em bé nấc trong bụng có sao không?',
  summary:'Nấc cảm thấy thế nào, khác thai máy ra sao, có tính vào số lần đếm cử động không và khi nào phải đi khám ngay.',
  refs:['hicUTSW','hicKick','hicStudy','hicRFM','hicTommy'],
  keywords:'em bé nấc trong bụng thai nhi nấc cụt bé nấc nhiều bụng giật giật đều từng nhịp thai nấc nấc có phải thai máy không dây rốn',
  quick:['Bé nấc trong bụng thường là bình thường. Mẹ thấy bụng giật nhẹ, đều từng nhịp ở một chỗ.','Không tính cơn nấc vào số lần đếm cử động thai.','Bé cử động ít hơn hoặc khác hẳn mọi ngày: đến khoa sản ngay, dù mẹ vẫn thấy bé nấc.'],
  table:{title:'Bé đang nấc hay đang máy?',headers:['So sánh','Bé nấc','Bé máy (đạp, xoay, trườn)'],rows:[
   ['Nhịp','Đều, lặp lại như nhịp gõ','Không đều, lúc mạnh lúc nhẹ'],
   ['Vị trí','Thường ở một chỗ','Đổi chỗ, có thể khắp bụng'],
   ['Cảm giác','Giật nhẹ, nảy nhẹ','Đạp, huých, xoay hoặc trườn'],
   ['Có đếm vào cử động thai không?','Không','Có']
  ],note:'Nhịp đập đều, trùng với nhịp mạch ở cổ tay mẹ, có thể là mạch máu trong bụng mẹ chứ không phải bé nấc.'},
  guideTitle:'Hiểu về cơn nấc của bé',
  faq:[
   ['Vì sao bé nấc trong bụng?','Nấc là khi cơ hoành của bé co lại từng nhịp. Cơ hoành là cơ giúp bé thở sau này. Bé không chủ động làm việc đó, và cơn nấc thường tự hết.'],
   ['Từ tháng mấy mẹ cảm nhận được?','Nhiều mẹ nhận ra trong 3 tháng giữa hoặc 3 tháng cuối, khi đã quen với thai máy. Có mẹ không bao giờ cảm thấy bé nấc. Điều đó không có nghĩa là bé có vấn đề.'],
   ['Bé nấc bao nhiêu lần một ngày là bình thường?','Không có con số chuẩn cho mọi bé. Có bé nấc hằng ngày, có bé thỉnh thoảng mới nấc. Mẹ để ý thói quen riêng của bé mình.'],
   ['Bé nấc nhiều có phải do dây rốn quấn cổ không?','Chỉ dựa vào cơn nấc thì không kết luận được như vậy. Một nghiên cứu lớn ở Anh thấy nhóm mẹ cảm nhận bé nấc hằng ngày ở cuối thai kỳ có tỷ lệ thai lưu thấp hơn. Nhưng nghiên cứu này không chứng minh nấc bảo vệ bé, nên mẹ không dùng cơn nấc để yên tâm rằng bé khỏe.'],
   ['Vì sao không đếm cơn nấc?','Nấc là phản xạ, không phải bé chủ động cử động. Nếu đếm cả cơn nấc, mẹ có thể tưởng bé máy đủ trong khi bé đang cử động ít đi.']
  ],
  actions:['Ngồi hoặc nằm nghiêng nghỉ vài phút, đặt tay lên bụng để cảm nhận nhịp.','Phân biệt nấc với thai máy theo bảng trên.','Để ý bé có vẫn đạp, xoay như mọi ngày không. Đây mới là điều quan trọng.','Không cần làm gì để bé hết nấc. Không lắc hoặc ấn mạnh vào bụng.','Không dùng máy nghe tim thai tại nhà để tự trấn an.','Kể với bác sĩ ở lần khám tới nếu mẹ còn băn khoăn.'],
  attention:'Bé cử động ít hơn, ngừng cử động hoặc khác hẳn mọi ngày: đến khoa sản ngay, kể cả ban đêm. Không chờ đến hôm sau, không chờ đếm đủ số lần, dù mẹ vẫn thấy bé nấc. Cơn nấc bỗng dài hoặc nhiều hơn hẳn mọi ngày làm mẹ lo: liên hệ khoa sản trong ngày để được kiểm tra. Ra máu, rỉ ối hoặc đau bụng nhiều: đến khoa sản ngay. Ra máu ồ ạt, ngất hoặc co giật: gọi 115.',
  myth:'Bé còn nấc nghĩa là bé vẫn khỏe?',
  answer:'Chưa chắc. Cơn nấc không cho biết chắc bé có khỏe hay không. Nếu bé đạp, xoay ít hơn mọi ngày, mẹ vẫn phải đến khoa sản ngay.',
  questions:[['Bé nấc có khó chịu hay thiếu oxy không?','Bé chưa thở bằng phổi trong bụng mẹ, mà nhận oxy qua dây rốn. Cơn nấc thông thường không làm bé ngạt.'],['Mẹ ăn cay hoặc uống nước lạnh có làm bé nấc không?','Chưa có bằng chứng rõ. Mẹ không cần kiêng món nào chỉ vì bé nấc.'],['Bé nấc trong bụng thì sinh ra có hay nấc không?','Trẻ sơ sinh nào cũng có thể nấc, nhất là sau bú. Nấc trong bụng không cho biết trước điều gì.']],
  prompts:['Bé nấc nhiều như vậy có cần siêu âm không?','Bé của tôi cử động thế nào là bình thường?','Tôi có cần đếm cử động thai hằng ngày không?','Khi thấy bé máy ít, tôi gọi hoặc đến đâu?'],
  related:['thai-may','day-ron-quan-co','phan-biet-be-truon-con-go','non-tro-so-sinh']
 }),
 F({
  id:'thai-to',cat:'benh-ly',stages:['q3'],sourceDate:'27/12/2026',
  title:'Thai to: mẹ cần biết gì và có phải sinh mổ không?',
  summary:'Thế nào là thai to, vì sao số cân trên siêu âm chỉ là ước tính, khi nào bác sĩ bàn chuyện sinh mổ và mẹ nên làm gì.',
  refs:['bigVN','bigCRICO','bigQN','bigTG','bigTrial'],
  keywords:'thai to thai nhi to con to bé to quá thai lớn thai 4kg thai 4000g thai nặng cân có phải mổ không macrosomia kẹt vai',
  quick:['Thai to thường được hiểu là bé nặng từ khoảng 4 kg trở lên. Phần lớn các bé này vẫn khỏe.','Số cân trên siêu âm chỉ là ước tính, có thể lệch vài trăm gam.','Thai to không có nghĩa là chắc chắn phải mổ. Mẹ không nhịn ăn để bé nhỏ lại.'],
  table:{title:'Khi nào bác sĩ bàn đến sinh mổ vì thai to?',headers:['Tình huống','Cân nặng ước tính','Ý nghĩa'],rows:[
   ['Mẹ không bị đái tháo đường (ACOG, Mỹ)','Từ 5 kg','Có thể cân nhắc mổ chủ động'],
   ['Mẹ bị đái tháo đường (ACOG, Mỹ)','Từ 4,5 kg','Có thể cân nhắc mổ chủ động'],
   ['Một số bệnh viện ở Việt Nam','Từ khoảng 4 kg','Bàn cách sinh sớm hơn, tùy khung chậu và sức khỏe của mẹ']
  ],note:'Đây là mốc để bác sĩ và mẹ cùng bàn, không phải mốc bắt buộc phải mổ. Mỗi bệnh viện có quy trình riêng.'},
  guideTitle:'Hiểu về thai to',
  faq:[
   ['Vì sao số cân trên siêu âm có thể sai?','Máy không cân được bé. Máy đo đầu, bụng và xương đùi rồi tính ra cân nặng. Sai số thường khoảng 10–15%, và bé càng to thì càng dễ sai. Ví dụ siêu âm báo 4 kg, khi sinh bé có thể nặng từ khoảng 3,4 đến 4,6 kg.'],
   ['Vì sao bé to?','Lý do hay gặp là đái tháo đường khi mang thai, mẹ thừa cân từ trước, tăng cân nhiều, từng sinh bé to hoặc thai quá ngày dự sinh. Có bé to chỉ vì bố mẹ cao lớn.'],
   ['Bé to có nguy cơ gì khi sinh?','Mẹ có thể chuyển dạ lâu, rách tầng sinh môn, chảy máu nhiều sau sinh hoặc phải mổ. Bé có thể bị kẹt vai khi sinh, hoặc hạ đường huyết sau sinh. Những việc này không xảy ra với mọi bé to, và ê-kíp đỡ sinh được tập huấn để xử trí.'],
   ['Có nên gây chuyển dạ sớm cho bé đỡ to không?','Không tự xin sinh sớm. Hướng dẫn của Mỹ không khuyên gây chuyển dạ trước 39 tuần chỉ vì nghi thai to. Một nghiên cứu lớn ở Anh năm 2025 thử gây chuyển dạ từ 38 tuần, và kết quả chưa thật rõ ràng. Mẹ có đái tháo đường hoặc bệnh khác thì thời điểm sinh do bác sĩ quyết định riêng.'],
   ['Từng mổ lấy thai, lần này thai to thì sao?','Nghi thai to không có nghĩa là mẹ chắc chắn không được sinh thường. Bác sĩ sẽ xem vết mổ cũ, cân nặng bé và nơi sinh có mổ cấp cứu ngay được không.']
  ],
  actions:['Chưa làm nghiệm pháp đường huyết thì hỏi bác sĩ để làm. Đã làm rồi thì hỏi có cần kiểm tra lại không.','Ăn đủ bữa, đủ đạm và rau. Bớt nước ngọt, trà sữa, bánh kẹo. Không nhịn ăn và không cắt hết tinh bột.','Đi bộ hoặc vận động vừa sức nếu bác sĩ không dặn hạn chế.','Đang điều trị đái tháo đường thì đo đường huyết và dùng thuốc đúng lời dặn.','Đi khám đúng hẹn, nhất là khi gần hoặc quá ngày dự sinh.','Chọn nơi sinh có thể mổ cấp cứu và có bác sĩ sơ sinh. Bàn trước kế hoạch sinh thường và kế hoạch dự phòng.'],
  attention:'Bé cử động ít hơn hoặc khác hẳn mọi ngày, vỡ ối, ra máu, đau bụng nhiều hoặc cơn gò đều và mạnh dần: đến khoa sản ngay, không chờ lịch hẹn. Mẹ khát nhiều, tiểu nhiều kèm nôn hoặc rất mệt: đi khám ngay, nhất là khi có đái tháo đường. Ra máu ồ ạt, ngất, co giật hoặc thấy dây rốn thò ra ngoài: gọi 115.',
  myth:'Thai to là bé khỏe, càng to càng tốt?',
  answer:'Không hẳn. Bé quá to có thể khó sinh hơn, và đôi khi là dấu hiệu đường huyết của mẹ cao. Bé có cân nặng phù hợp và mẹ khỏe mới là tốt nhất.',
  questions:[['Siêu âm báo bé to hơn tuổi thai 1–2 tuần có phải thai to không?','Chưa chắc. Máy so số đo của bé với mức trung bình. Bác sĩ cần xem bách phân vị, ngày dự sinh đã tính đúng chưa và đà lớn qua nhiều lần siêu âm.'],['Nước ối nhiều kèm bé to thì sao?','Mẹ nên hỏi bác sĩ về đường huyết. Hai dấu hiệu này có thể đi cùng nhau khi mẹ bị đái tháo đường, nhưng cũng có lý do khác.'],['Sau sinh, bé to cần theo dõi gì?','Bé có thể cần cho bú sớm và kiểm tra đường huyết, nhất là khi mẹ bị đái tháo đường. Nhân viên y tế cũng xem tay và vai bé cử động đều không.']],
  prompts:['Bé của tôi có to thật không, sai số khoảng bao nhiêu?','Tôi có thể sinh thường không, vì sao?','Tôi có cần kiểm tra lại đường huyết không?','Nếu quá ngày dự sinh thì kế hoạch là gì?'],
  related:['sai-so-can-nang-thai','dai-thao-duong','danh-gia-sinh-thuong-hay-mo','tang-can-khi-mang-thai','thai-qua-ngay-du-sinh']
 })
];
