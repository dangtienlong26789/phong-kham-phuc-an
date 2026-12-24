// Cụm bài “Mẹ bầu khỏe mùa đông”. Các bài hiện sẵn câu trả lời và có bảng tra nhanh (extra.open, extra.table).
const s=(title,url)=>({title,url});
export const winterSources={
 winterCold:s('NHS · Common cold','https://www.nhs.uk/conditions/common-cold/'),
 winterColdFlu:s('CDC · Is it a cold or flu?','https://www.cdc.gov/flu-resources/php/resources/cold-or-flu.html'),
 winterCompare:s('NIH · Is It Flu, COVID-19, Allergies, or a Cold?','https://newsinhealth.nih.gov/node/4671'),
 winterRTI:s('NHS · Respiratory tract infections','https://www.nhs.uk/conditions/respiratory-tract-infection/'),
 winterSoreThroat:s('CDC · Sore throat basics','https://www.cdc.gov/sore-throat/about/index.html'),
 winterStrep:s('CDC · Clinical guidance for group A streptococcal pharyngitis','https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html'),
 winterPertussis:s('CDC · Symptoms of whooping cough','https://www.cdc.gov/pertussis/signs-symptoms/index.html'),
 winterTB:s('Bộ Y tế Việt Nam · Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao','https://kcb.vn/upload/2005611/20210723//Huong-dan-chan-doan-dieu-tri-du-phong-benh-lao-ban-h%C3%A0nh-k%C3%A8m-Q-.pdf'),
 winterBumps:s('UKTIS/BUMPS · Treatment of colds and flu during pregnancy','https://www.medicinesinpregnancy.org/leaflets-a-z/colds-and-flu/'),
 winterMothersafe:s('MotherSafe (Úc) · The common cold in pregnancy and breastfeeding','https://www.seslhd.health.nsw.gov.au/sites/default/files/groups/Royal_Hospital_for_Women/Mothersafe/documents/Factsheets/Cold%20in%20Pregnancy%20and%20breastfeeding%20July12%202023%20(004).pdf'),
 winterPseudo:s('NHS · Pseudoephedrine and pregnancy','https://www.nhs.uk/medicines/pseudoephedrine/pregnancy-breastfeeding-and-fertility-while-taking-pseudoephedrine/'),
 winterDXM:s('MotherToBaby · Dextromethorphan','https://mothertobaby.org/fact-sheets/dextromethorphan/'),
 winterGuaifenesin:s('MotherToBaby · Guaifenesin','https://mothertobaby.org/fact-sheets/guaifenesin/'),
 winterFlurbiprofen:s('EMA · Flurbiprofen: product information changes','https://www.ema.europa.eu/en/documents/psusa/flurbiprofen-cmdh-scientific-conclusions-and-grounds-variation-amendments-product-information-and-timetable-implementation-psusa-00001450-202211_en.pdf'),
 winterLicorice:s('NCCIH · Licorice root','https://www.nccih.nih.gov/health/licorice-root'),
 winterGinger:s('NCCIH · Ginger','https://www.nccih.nih.gov/health/ginger')
};
export const WINTER_DATE='24/12/2026';
export const FEVER='Sốt từ 38°C: đi khám ngay trong ngày, kể cả khi uống thuốc đã hạ sốt.';
export const EMERGENCY='Khó thở, đau ngực, tím tái, lơ mơ hoặc ngất: gọi 115 hoặc đến cấp cứu ngay.';
export const OBSTETRIC='Ra máu, rỉ ối, đau bụng nhiều hoặc thai máy giảm: đến cơ sở sản khoa ngay.';
export const seasonal=(sources,base)=>({table,open=true,quick,myth,answer,questions,prompts,guideTitle,...a})=>({
 urgent:true,sourceDate:WINTER_DATE,...base,...a,
 know:a.faq.map(x=>x[1]),
 extra:{quick,myth,answer,questions,prompts,table,open,guideTitle,heading:'Khi nào cần đi khám?',caption:'',
  url:sources[a.refs[0]].url,source:sources[a.refs[0]].title.split(' · ')[0],resourceLabel:'Đọc tài liệu gốc tại'}
});
const W=seasonal(winterSources,{cat:'benh-ly',stages:['q1','q2','q3'],batch:'winter3'});
export const winterArticles=[
 W({
  id:'cam-lanh-khi-mang-thai',
  title:'Mẹ bầu bị cảm lạnh: phân biệt với cúm, COVID-19',
  summary:'So sánh nhanh ba bệnh hay gặp mùa đông, cách chăm sóc tại nhà và dấu hiệu cần đi khám.',
  refs:['winterCold','winterColdFlu','winterCompare','winterBumps','winterMothersafe','fluTreatmentCDC'],
  keywords:'cảm lạnh cảm cúm cảm mạo sổ mũi hắt hơi nghẹt mũi đau họng mùa đông trời lạnh nhiễm lạnh phân biệt cúm covid',
  quick:['Cảm lạnh thường đến từ từ, chủ yếu là hắt hơi, sổ mũi, đau họng và hiếm khi sốt.','Sốt, đau mỏi người đến đột ngột: nghĩ tới cúm và gọi bác sĩ ngay, không đợi nặng lên.','Cảm lạnh thường tự khỏi sau 1–2 tuần và không cần kháng sinh.'],
  table:{title:'Cảm lạnh, cúm và COVID-19 khác nhau thế nào?',headers:['Dấu hiệu','Cảm lạnh','Cúm','COVID-19'],rows:[
   ['Khởi phát','Từ từ','Đột ngột','Thay đổi'],
   ['Sốt','Hiếm','Thường gặp','Có thể có'],
   ['Đau mỏi người','Nhẹ','Thường gặp, hay nặng','Có thể có'],
   ['Hắt hơi, sổ mũi','Thường gặp','Đôi khi','Có thể có'],
   ['Mất mùi, mất vị','Ít gặp','Ít gặp','Gặp nhiều hơn'],
   ['Mẹ nên làm','Nghỉ ngơi, theo dõi','Gọi bác sĩ ngay','Xét nghiệm, liên hệ bác sĩ trong ngày']
  ],note:'Bảng chỉ giúp định hướng. Triệu chứng của ba bệnh trùng nhau nhiều, chỉ xét nghiệm mới phân biệt chắc chắn. Mẹ còn phân vân thì gọi bác sĩ.'},
  guideTitle:'Hiểu đúng về cảm lạnh khi mang thai',
  faq:[
   ['Cảm lạnh có ảnh hưởng đến bé không?','Cảm lạnh thông thường hiếm khi gây hại cho thai. Điều cần để ý là sốt và khó thở, vì đó có thể là cúm, COVID-19 hoặc viêm phổi, những bệnh dễ nặng hơn ở mẹ bầu.'],
   ['Vì sao nghi cúm phải gọi bác sĩ sớm?','Thuốc kháng virus trị cúm có lợi nhất khi dùng trong 48 giờ đầu và dùng được ở mọi quý thai theo đơn bác sĩ. Bác sĩ có thể kê thuốc ngay khi nghi ngờ, không cần chờ kết quả xét nghiệm.'],
   ['Bao lâu thì khỏi?','Triệu chứng thường tăng trong 2–3 ngày đầu rồi giảm dần, phần lớn hết sau 1–2 tuần. Ho có thể kéo dài hơn một chút. Nếu đang đỡ mà sốt hoặc mệt trở lại, mẹ cần đi khám.'],
   ['Có cần uống kháng sinh không?','Không. Cảm lạnh do virus, kháng sinh không có tác dụng và có thể gây tác dụng phụ. Bác sĩ chỉ kê kháng sinh khi có dấu hiệu nhiễm vi khuẩn.']
  ],
  actions:['Nghỉ ngơi, giữ ấm vừa đủ và uống nước đều trong ngày.','Nghẹt mũi: xịt hoặc rửa mũi bằng nước muối sinh lý.','Đau đầu, đau họng: có thể dùng paracetamol đơn chất đúng liều trên nhãn, trong thời gian ngắn nhất.','Đo nhiệt độ khi thấy người nóng, ớn lạnh; ghi lại giờ đo.','Đeo khẩu trang, rửa tay và mở cửa thông khí để không lây cho người nhà.'],
  attention:FEVER+' Nghi cúm: gọi bác sĩ ngay, kể cả khi chưa sốt. '+EMERGENCY+' '+OBSTETRIC+' Mẹ có hen, bệnh tim, đái tháo đường hoặc suy giảm miễn dịch nên hỏi bác sĩ ngay từ đầu.',
  myth:'Ra gió hay tắm muộn là nguyên nhân gây cảm lạnh?',
  answer:'Cảm lạnh do virus lây từ người sang người. Rửa tay và tránh tiếp xúc gần với người đang ho, sổ mũi giúp phòng bệnh tốt hơn việc kiêng gió, kiêng tắm.',
  questions:[['Có nên tiêm vaccine cúm khi đang bị cảm nhẹ?','Nếu chỉ sổ mũi nhẹ, không sốt, mẹ thường vẫn tiêm được. Nếu đang sốt, báo nơi tiêm để đánh giá và hẹn lại.'],['Đang cho con bú mà bị cảm thì sao?','Mẹ vẫn cho bú bình thường vì virus cảm lạnh không truyền qua sữa. Mẹ rửa tay và đeo khẩu trang khi bế bé.']],
  prompts:['Mẹ hắt hơi, sổ mũi: cảm lạnh hay cúm?','Triệu chứng của tôi có cần xét nghiệm cúm hoặc COVID-19 không?','Tôi có cần thuốc kháng virus không?','Thuốc nào ở nhà tôi có thể dùng tiếp, thuốc nào nên dừng?'],
  related:['cum-va-sot-thai-ky','thuoc-cam-thuoc-ho-khi-mang-thai','nghet-mui-viem-mui-khi-mang-thai','covid-19-thai-ky']
 }),
 W({
  id:'ho-dau-hong-khi-mang-thai',
  title:'Mẹ bầu bị ho, đau họng: chăm sóc và khi nào cần khám',
  summary:'Cách làm dịu cơn ho tại nhà, các nguyên nhân thường gặp và mốc thời gian không nên chờ thêm.',
  refs:['winterRTI','winterSoreThroat','winterStrep','winterPertussis','winterTB','winterMothersafe','winterFlurbiprofen'],
  keywords:'ho ho khan ho có đờm ho kéo dài ho về đêm đau họng viêm họng rát họng khản tiếng viên ngậm mật ong chanh súc họng ho gà lao',
  quick:['Phần lớn ho và đau họng do virus, tự đỡ dần mà không cần kháng sinh.','Mật ong chanh ấm và súc họng nước muối giúp dễ chịu hơn.','Ho trên 2 tuần thì đi khám, dù mẹ không sốt.'],
  table:{title:'Ho, đau họng: mẹ nên làm gì?',headers:['Mẹ đang thấy','Việc nên làm'],rows:[
   ['Ho nhẹ, sổ mũi, rát họng, không sốt','Chăm sóc tại nhà và theo dõi'],
   ['Đau họng đột ngột, nuốt đau, có sốt, không ho','Khám trong ngày để kiểm tra liên cầu'],
   ['Ho kèm sốt từ 38°C, đau mỏi người','Khám ngay trong ngày, nghĩ tới cúm hoặc COVID-19'],
   ['Ho từng cơn dài, ho đến nôn, hoặc nhà có người ho gà','Gọi bác sĩ sớm, nhất là khi gần sinh'],
   ['Ho trên 2 tuần, hoặc kèm sụt cân, ra mồ hôi đêm','Đi khám tìm nguyên nhân, gồm cả lao'],
   ['Ho ra máu, khó thở, đau ngực','Đến cấp cứu ngay']
  ]},
  guideTitle:'Hiểu nguyên nhân để xử trí đúng',
  faq:[
   ['Ho nhiều có làm động thai không?','Cơn ho làm bụng mẹ căng và tức, nhưng ho đơn thuần không làm bong nhau hay gây sảy thai. Bé được nước ối che chở. Nếu bụng gò đều, đau tăng hoặc ra máu thì mẹ cần đi khám, vì đó không còn là đau do ho.'],
   ['Vì sao hết cảm rồi mà vẫn ho?','Đường thở còn nhạy cảm sau nhiễm virus nên ho có thể kéo dài thêm một thời gian. Trào ngược dạ dày, hen và chảy dịch mũi xuống họng cũng hay gây ho ở mẹ bầu, thường rõ hơn về đêm. Mỗi nguyên nhân có cách điều trị riêng.'],
   ['Khi nào đau họng cần kháng sinh?','Khi xét nghiệm xác định viêm họng do liên cầu. Ở người lớn, chỉ khoảng 1 trong 10 trường hợp đau họng là do liên cầu. Ho, sổ mũi và khản tiếng gợi ý do virus. Mẹ không dùng lại đơn kháng sinh cũ.'],
   ['Vì sao ho gà đáng lo với mẹ sắp sinh?','Ho gà ở người lớn dễ nhầm với cảm, sau đó ho thành cơn trong nhiều tuần. Trẻ sơ sinh mắc bệnh có thể rất nặng. Tiêm Tdap trong thai kỳ giúp truyền kháng thể cho bé.']
  ],
  actions:['Uống nước ấm từng ngụm; có thể pha mật ong với chanh. Mẹ có đái tháo đường thai kỳ cần tính lượng đường trong mật ong.','Súc họng bằng nửa thìa cà phê muối pha trong một cốc nước ấm, rồi nhổ ra, không nuốt.','Kê cao đầu khi ngủ, tránh khói thuốc và không khí quá khô.','Chọn viên ngậm làm dịu thông thường; đọc nhãn để tránh loại chứa thuốc chống viêm như flurbiprofen, benzydamine.','Ghi lại ngày bắt đầu ho, màu đờm và nhiệt độ để kể với bác sĩ.'],
  attention:FEVER+' Ho trên 2 tuần, ho ra máu dù ít, hoặc đau họng đến mức không nuốt được nước: đi khám sớm. '+EMERGENCY+' '+OBSTETRIC,
  myth:'Đờm xanh, đờm vàng là phải uống kháng sinh?',
  answer:'Màu đờm không đủ để kết luận nhiễm vi khuẩn. Đờm có thể đổi màu khi cơ thể chống lại virus. Bác sĩ dựa vào sốt, nhịp thở, nghe phổi và xét nghiệm khi cần.',
  questions:[['Ho làm són tiểu, có bình thường không?','Hay gặp khi mang thai, do áp lực lên bàng quang và sàn chậu. Tập cơ sàn chậu giúp cải thiện. Nếu dịch chảy liên tục, không kiểm soát được, mẹ cần khám để loại trừ rỉ ối.'],['Mật ong dùng cho bé được không?','Không cho trẻ dưới 1 tuổi dùng mật ong, dù chỉ một ít để rơ lưỡi hay trị ho.'],['Chụp X-quang phổi khi mang thai có được không?','Được, khi bác sĩ thấy cần thiết. Liều tia đến thai rất thấp. Mẹ báo rõ mình đang mang thai và tuổi thai.']],
  prompts:['Ho mấy ngày rồi, có cần đi khám?','Nguyên nhân ho của tôi có thể là gì?','Tôi có cần xét nghiệm liên cầu, cúm hoặc chụp phổi không?','Tôi đã tiêm Tdap trong thai kỳ này chưa?'],
  related:['cam-lanh-khi-mang-thai','thuoc-cam-thuoc-ho-khi-mang-thai','vaccine-tdap','trao-nguoc-da-day']
 }),
 W({
  id:'thuoc-cam-thuoc-ho-khi-mang-thai',
  title:'Thuốc cảm, thuốc ho khi mang thai: loại nào cần tránh?',
  summary:'Cách đọc thành phần trên vỏ thuốc, những hoạt chất không nên tự dùng và mẹo dân gian cần thận trọng.',
  refs:['winterBumps','winterMothersafe','winterPseudo','winterDXM','winterGuaifenesin','winterFlurbiprofen','nsaidFDA','paracetamolNHS','winterLicorice','winterGinger'],
  keywords:'thuốc cảm cúm thuốc ho siro ho thuốc xịt mũi pseudoephedrine phenylephrine dextromethorphan guaifenesin codeine ibuprofen cam thảo gừng tỏi tía tô xông hơi viên ngậm paracetamol',
  quick:['Mẹ không tự mua thuốc cảm “nhiều trong một”. Mỗi viên có thể chứa 3–4 hoạt chất.','Paracetamol đơn chất là lựa chọn đầu tiên khi cần giảm đau, hạ sốt.','Tránh thuốc co mạch chống nghẹt mũi và ibuprofen nếu bác sĩ không kê.'],
  table:{title:'Tra thành phần trên vỏ thuốc',headers:['Hoạt chất','Thường có trong','Khi mang thai'],rows:[
   ['Paracetamol (acetaminophen)','Thuốc hạ sốt, hầu hết thuốc cảm','Dùng được khi cần, đúng liều. Cộng tất cả các thuốc để không trùng'],
   ['Ibuprofen, diclofenac, naproxen, aspirin liều hạ sốt','Thuốc giảm đau, hạ sốt','Không tự dùng, nhất là từ tuần 20'],
   ['Pseudoephedrine, phenylephrine dạng uống','Thuốc cảm, thuốc nghẹt mũi','Tránh. Có thể co mạch và làm tăng huyết áp'],
   ['Oxymetazoline, xylometazoline, naphazoline','Thuốc xịt, nhỏ mũi','Không tự dùng, hỏi bác sĩ trước'],
   ['Dextromethorphan','Thuốc ho khan','Dữ liệu khá yên tâm. Hỏi bác sĩ, chọn loại không cồn'],
   ['Guaifenesin','Thuốc long đờm','Dữ liệu còn ít. Hỏi bác sĩ, chọn loại không cồn'],
   ['Codeine','Thuốc ho, giảm đau','Chỉ dùng khi bác sĩ kê'],
   ['Flurbiprofen, benzydamine','Viên ngậm, xịt họng','Tránh tự dùng'],
   ['Povidone-iod','Nước súc họng','Không dùng kéo dài, có thể ảnh hưởng tuyến giáp của bé']
  ],note:'Tên thương mại giống nhau vẫn có thể khác thành phần. Hãy đọc dòng “Thành phần” hoặc chụp vỏ thuốc gửi bác sĩ.'},
  guideTitle:'Những điều mẹ hay băn khoăn',
  faq:[
   ['Thuốc xịt mũi có an toàn hơn thuốc uống không?','Các nước khuyên khác nhau. Tài liệu của Anh khuyên tránh thuốc co mạch ở mọi giai đoạn, kể cả dạng xịt. Tài liệu của Úc chấp nhận dạng xịt trong vài ngày vì ít hấp thu vào máu. Vì vậy mẹ nên dùng nước muối trước và chỉ dùng thuốc xịt co mạch khi bác sĩ đồng ý. Xịt nhiều ngày còn làm mũi nghẹt nặng hơn.'],
   ['Đang uống aspirin liều thấp thì sao?','Aspirin liều thấp do bác sĩ kê để dự phòng tiền sản giật là chuyện khác. Mẹ tiếp tục uống theo đơn, không tự ngừng vì đọc thấy cần tránh aspirin hạ sốt.'],
   ['Lỡ uống một viên thuốc cảm rồi có sao không?','Một liều hiếm khi gây hại, mẹ đừng quá lo. Mẹ ngừng thuốc, giữ lại vỏ và gọi bác sĩ, nói rõ tuổi thai, số viên và giờ uống. Nếu uống quá liều paracetamol, cần đến viện ngay dù thấy khỏe.'],
   ['Gừng, tỏi, tía tô có dùng được không?','Dùng như gia vị trong cháo, canh hoặc trà gừng loãng thì được. Không nên dùng cao, viên hoặc nước cốt đậm đặc, vì liều cao chưa đủ dữ liệu an toàn.'],
   ['Cam thảo trong thuốc ho thảo dược có đáng lo không?','Có. Dùng nhiều cam thảo có thể gây giữ nước, tăng huyết áp và liên quan đến sinh sớm hơn. Nhiều siro và viên ngậm thảo dược có cam thảo, mẹ đọc kỹ thành phần và tránh dùng thường xuyên.'],
   ['Có nên xông hơi giải cảm không?','Mẹ không trùm chăn xông kín. Cách này dễ gây bỏng, chóng mặt và làm thân nhiệt tăng, nhất là khi đang sốt. Tắm nước ấm vừa trong phòng thoáng cũng giúp dễ thở.']
  ],
  actions:['Đọc dòng “Thành phần”, không chỉ đọc tên thuốc.','Ưu tiên thuốc chỉ có một hoạt chất, đúng với triệu chứng đang khó chịu nhất.','Nói ngay “tôi đang mang thai” và tuần thai khi mua thuốc.','Ghi tên, liều và giờ uống để tránh trùng paracetamol.','Không dùng lại đơn cũ và không uống thuốc của người khác.'],
  attention:FEVER+' Uống quá liều paracetamol hoặc uống nhầm thuốc: đến bệnh viện ngay, mang theo vỏ thuốc. Nổi mề đay, sưng môi, sưng mặt hoặc khó thở sau uống thuốc: gọi 115. Đau đầu dữ dội, nhìn mờ hoặc huyết áp tăng: đến cơ sở sản khoa ngay.',
  myth:'Thuốc thảo dược thì mẹ bầu dùng thoải mái?',
  answer:'Không. Thảo dược cũng có hoạt chất, và nhiều loại chưa được nghiên cứu ở mẹ bầu. Một số siro còn chứa cồn hoặc cam thảo.',
  questions:[['Paracetamol dùng bao nhiêu là đủ?','Dùng liều thấp nhất có hiệu quả, trong thời gian ngắn nhất và không vượt liều trên nhãn. Cách tính liều có trong bài về cúm và sốt.'],['Có nên uống vitamin C liều cao để nhanh khỏi?','Không cần. Mẹ ăn trái cây, rau xanh và uống vitamin bầu theo hướng dẫn là đủ.'],['Đang uống thuốc hen có phải ngừng không?','Không tự ngừng. Kiểm soát hen tốt giúp bảo vệ cả mẹ và bé.']],
  prompts:['Trên vỏ thuốc có hoạt chất nào cần tránh?','Triệu chứng của tôi có thật sự cần thuốc không?','Thuốc này có trùng với thuốc tôi đang uống không?','Tôi nên dùng tối đa mấy ngày rồi khám lại?'],
  related:['cum-va-sot-thai-ky','ho-dau-hong-khi-mang-thai','cam-lanh-khi-mang-thai','thuoc']
 })
];
