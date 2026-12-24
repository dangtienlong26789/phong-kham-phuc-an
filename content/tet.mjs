// Cụm bài “Mẹ bầu đón Tết”. Dùng chung khuôn với cụm mùa đông (content/winter.mjs).
import {seasonal,FEVER,EMERGENCY,OBSTETRIC} from './winter.mjs';
const s=(title,url)=>({title,url});
export const tetSources={
 tetChill:s('FDA · Tips to chill food (Food safety for moms-to-be)','https://www.fda.gov/food/people-risk-foodborne-illness/tips-chill-food-food-safety-moms-be'),
 tetHoliday:s('FDA · Food safety tips for healthy holidays','https://www.fda.gov/consumers/consumer-updates/food-safety-tips-healthy-holidays'),
 tetMold:s('Báo Nhân Dân · Bảo quản bánh chưng đúng cách (dẫn Cục An toàn thực phẩm)','https://nhandan.vn/ocop/bao-quan-banh-chung-dung-cach-post684146.html'),
 tetBanhChung:s('Nhà thuốc Long Châu · Năng lượng của bánh chưng (dẫn số liệu Viện Dinh dưỡng)','https://nhathuoclongchau.com.vn/bai-viet/giai-dap-thac-mac-banh-chung-bao-nhieu-calo-66585.html'),
 tetSalt:s('WHO · Salt reduction','https://www.who.int/news-room/fact-sheets/detail/salt-reduction'),
 tetGdmDiet:s('MedlinePlus · Gestational diabetes diet','https://medlineplus.gov/ency/article/007430.htm'),
 tetTravel:s('NHS 111 Wales · Travelling in pregnancy','https://111.wales.nhs.uk/livewell/pregnancy/HealthWellbeingTravelling?print=1'),
 tetNotes:s('Chelsea and Westminster NHS · Your pregnancy','https://www.chelwest.nhs.uk/services/maternity/ccg-booklets/your-pregnancy-en.pdf')
};
const T=seasonal(tetSources,{batch:'tet3',stages:['q1','q2','q3']});
export const tetArticles=[
 T({
  id:'an-tet-khi-mang-thai',cat:'dinh-duong',
  title:'Mẹ bầu ăn Tết: món nào ăn được, món nào nên tránh?',
  summary:'Bảng tra nhanh bánh chưng, giò chả, nem chua, dưa hành, mứt, rượu và cách giữ thức ăn thừa an toàn.',
  refs:['tetHoliday','tetChill','dietAvoid','dietSafer','dietAlcohol','tetMold','tetSalt'],
  keywords:'tết ăn tết bánh chưng bánh tét giò lụa chả nem chua thịt đông dưa hành củ kiệu mứt hạt dưa rượu bia cơm rượu tiết canh gỏi thức ăn thừa tủ lạnh',
  quick:['Món Tết nấu chín kỹ, còn nóng thì phần lớn mẹ ăn được.','Tránh nem chua, tiết canh, gỏi, thịt tái và mọi loại rượu bia.','Đồ thừa cất tủ lạnh trong 2 giờ, dùng trong 3–4 ngày và hâm nóng kỹ.'],
  table:{title:'Tra nhanh món ngày Tết',headers:['Món','Khi mang thai','Lưu ý'],rows:[
   ['Bánh chưng, bánh tét','Được','Ăn thay cơm, kèm rau. Có mốc thì bỏ cả chiếc'],
   ['Giò lụa, chả','Được khi hâm nóng kỹ','Không ăn nguội loại cắt sẵn hoặc để lâu'],
   ['Gà luộc, thịt kho','Được khi chín hẳn','Thịt không còn đỏ ở sát xương'],
   ['Thịt đông','Nên hạn chế','Món ăn lạnh, không hâm nóng. An toàn hơn là múc riêng một phần ăn nóng khi vừa nấu'],
   ['Dưa hành, củ kiệu','Ăn ít','Chọn loại đã chua, sạch; nhiều muối'],
   ['Gan, pa-tê gan','Nên tránh','Gan có nhiều vitamin A, không tốt cho thai nếu ăn nhiều'],
   ['Nem chua, tiết canh, gỏi, thịt tái','Không','Chưa chín, có thể mang vi khuẩn và ký sinh trùng'],
   ['Mứt, bánh kẹo, nước ngọt','Ăn ít','Nhiều đường, nhất là khi mẹ có đái tháo đường'],
   ['Rượu, bia, cơm rượu','Không','Không có mức cồn nào được chứng minh an toàn']
  ],note:'Mẹ có đái tháo đường, tăng huyết áp, bệnh thận hoặc dị ứng thức ăn cần theo hướng dẫn riêng của bác sĩ.'},
  guideTitle:'Giữ thức ăn ngày Tết an toàn',
  faq:[
   ['Thức ăn thừa để được bao lâu?','Cất tủ lạnh trong vòng 2 giờ sau khi nấu hoặc ăn xong. Chia vào hộp nông để nhanh lạnh, giữ ngăn mát từ 4°C trở xuống và dùng trong 3–4 ngày. Khi ăn, hâm đến khi bốc hơi nóng, canh phải sôi lại.'],
   ['Hâm nóng rồi thì đồ để lâu có ăn được không?','Không chắc an toàn. Hâm nóng diệt được nhiều vi khuẩn nhưng không phá hết độc tố đã sinh ra. Món để ngoài quá 2 giờ, có mùi lạ hoặc không nhớ nấu từ hôm nào thì nên bỏ.'],
   ['Bánh chưng mốc một góc, cắt bỏ rồi rán lại được không?','Không nên. Nấm mốc có thể sinh độc tố mà rán nóng không loại bỏ hết. Mẹ nên cắt bánh vừa đủ ăn, phần còn lại bọc kín và để ngăn mát.'],
   ['Vì sao mẹ bầu phải cẩn thận với đồ ăn nguội?','Vi khuẩn Listeria vẫn phát triển được trong tủ lạnh. Mẹ có thể chỉ sốt, mệt như cúm nhưng bé có thể bị ảnh hưởng nặng. Hâm nóng kỹ giúp giảm nguy cơ này.']
  ],
  actions:['Nấu hoặc mua vừa đủ ăn, không chất đầy tủ lạnh.','Để riêng dao, thớt và hộp đựng cho đồ sống và đồ chín.','Mỗi bữa có một đĩa rau và nước lọc, dù mâm cỗ nhiều món.','Ăn chậm, chia nhỏ bữa để đỡ đầy bụng, ợ nóng.','Khi được mời rượu, mẹ nói ngắn gọn: “Em đang có bầu, em xin uống nước lọc”.'],
  attention:FEVER+' Nôn liên tục không giữ được nước, tiểu rất ít, phân có máu: đến bệnh viện ngay. '+EMERGENCY+' '+OBSTETRIC+' Đau đầu dữ dội, nhìn mờ hoặc phù nhanh ở mặt, tay: đến cơ sở sản khoa ngay, không đợi hết Tết.',
  myth:'Uống một chén rượu nhỏ lấy may thì không sao?',
  answer:'Chưa có mức rượu nào được chứng minh an toàn khi mang thai, kể cả rượu nếp hay rượu trái cây tự ngâm. Mẹ có thể nâng ly bằng nước lọc hoặc nước hoa quả ít đường.',
  questions:[['Tôi lỡ uống một ngụm rượu trước khi biết có thai thì sao?','Mẹ đừng quá lo, nguy cơ do một lượng nhỏ thường thấp. Từ lúc biết có thai, mẹ ngừng hẳn và kể với bác sĩ ở lần khám tới.'],['Ăn nhiều đồ mặn ngày Tết có sao không?','Đồ mặn làm mẹ khát, dễ phù hơn. WHO khuyên người lớn dùng dưới 5 g muối mỗi ngày, khoảng một thìa cà phê gạt. Nếu phù nhanh ở mặt, tay kèm đau đầu, mẹ cần đo huyết áp và đi khám ngay, không mặc định là do ăn mặn.']],
  prompts:['Mâm cỗ Tết có gì mẹ bầu cần tránh?','Với tình trạng của tôi, có món Tết nào phải kiêng hẳn không?','Tôi có cần hạn chế muối hoặc đồ ngọt hơn người khác không?','Nếu bị tiêu chảy trong Tết, tôi gọi ai và đến đâu?'],
  related:['ngo-doc-thuc-pham','do-len-men-thai-ky','thuc-pham-an-toan','dai-thao-duong-thai-ky-ngay-tet']
 }),
 T({
  id:'dai-thao-duong-thai-ky-ngay-tet',cat:'benh-ly',stages:['q2','q3'],
  title:'Đái tháo đường thai kỳ: ăn Tết thế nào cho ổn đường huyết?',
  summary:'Cách ăn bánh chưng, xôi, mứt, trái cây; lịch đo đường huyết và chuẩn bị thuốc trước kỳ nghỉ Tết.',
  refs:['tetGdmDiet','gdm','diabetes','tetBanhChung','exercise'],
  keywords:'tết tiểu đường thai kỳ đái tháo đường đường huyết bánh chưng xôi mứt kẹo chè insulin que thử hạ đường huyết',
  quick:['Mẹ vẫn ăn được bánh chưng: ăn một miếng nhỏ thay cơm, không ăn thêm cơm.','Không bỏ bữa và không ngừng đo đường huyết trong Tết.','Chuẩn bị đủ que thử, kim, thuốc trước khi nghỉ.'],
  table:{title:'Đổi món thế nào trong ngày Tết?',headers:['Món Tết','Cách ăn hợp lý hơn'],rows:[
   ['Bánh chưng, bánh tét, xôi','Một miếng nhỏ thay toàn bộ cơm của bữa đó, ăn cùng rau và thịt nạc. Hạn chế bánh rán'],
   ['Miến, bún, măng miến','Cũng là tinh bột: đã ăn miến thì bớt cơm, bánh'],
   ['Mứt, kẹo, chè, bánh ngọt','Tốt nhất là không ăn. Nếu thèm, đổi sang vài hạt điều, hạnh nhân không tẩm đường'],
   ['Nước ngọt, nước ép','Đổi sang nước lọc hoặc trà loãng không đường'],
   ['Trái cây ngày Tết','Ăn cả quả, từng phần nhỏ, chia vào bữa phụ. Không ép lấy nước']
  ],note:'Lượng cụ thể phụ thuộc kế hoạch bác sĩ đã đưa. Kết quả đo sau ăn cho biết phần ăn đó có hợp với mẹ không.'},
  guideTitle:'Giữ đường huyết ổn định qua kỳ nghỉ',
  faq:[
   ['Một miếng bánh chưng có bao nhiêu tinh bột?','100 g bánh chưng có khoảng 32 g chất bột đường, tức hơn hai phần 15 g mà mẹ hay dùng để tính khẩu phần. Mẹ nên cân thử một miếng ở nhà để ước lượng, vì bánh to nhỏ rất khác nhau.'],
   ['Đường huyết sau bữa cỗ cần dưới bao nhiêu?','Mục tiêu thường dùng: lúc đói dưới 5,3 mmol/L, sau ăn 1 giờ dưới 7,8 mmol/L hoặc sau ăn 2 giờ dưới 6,7 mmol/L. Nếu bác sĩ đã đặt mục tiêu riêng, mẹ theo mục tiêu đó.'],
   ['Ăn quá tay một bữa thì làm gì?','Mẹ ghi lại món đã ăn và kết quả đo, đi bộ nhẹ nếu không bị bác sĩ hạn chế, rồi trở lại khẩu phần cũ ở bữa sau. Không nhịn bữa kế tiếp và không tự tăng insulin.'],
   ['Đi chúc Tết cả ngày, ăn uống ra sao?','Giữ ba bữa chính và các bữa phụ như thường ngày. Mẹ mang theo máy đo, nước lọc và một bữa phụ nhỏ. Người tiêm insulin mang thêm đường hoặc viên glucose để xử trí khi hạ đường huyết.']
  ],
  actions:['Khám hoặc gọi bác sĩ trước Tết để xem lại sổ đường huyết và đơn thuốc.','Mua đủ que thử, kim, insulin cho cả kỳ nghỉ và thêm vài ngày dự phòng.','Bảo quản insulin theo hướng dẫn trên nhãn, không để cốp xe hay sát ngăn đá.','Đi bộ nhẹ khoảng 10–20 phút sau bữa ăn nếu bác sĩ không hạn chế vận động.','Ghi số điện thoại cần gọi khi đường huyết bất thường và dặn người nhà.'],
  attention:'Lơ mơ, co giật hoặc ngất: gọi 115 ngay, không cho mẹ ăn uống qua miệng. Nôn nhiều, thở nhanh sâu, khát dữ dội hoặc máy báo HI: đến bệnh viện ngay. Đường huyết dưới 3,9 mmol/L khi còn tỉnh và nuốt được: dùng 15 g đường hấp thu nhanh, đo lại sau 15 phút. Nhiều lần vượt mục tiêu: gọi bác sĩ trong ngày, không đợi hết Tết. '+FEVER+' '+OBSTETRIC,
  myth:'Tết ăn thoải mái, ra Giêng kiêng bù là được?',
  answer:'Đường huyết cao từng ngày đều ảnh hưởng đến bé, kiêng bù sau đó không lấy lại được. Mẹ không cần kiêng hết, chỉ cần đổi món và giữ đúng phần tinh bột.',
  questions:[['Lịch làm nghiệm pháp đường huyết của tôi trùng Tết thì sao?','Nghiệm pháp thường làm ở tuần 24–28. Nếu mốc này rơi vào kỳ nghỉ, mẹ gọi nơi khám để xếp lịch trước hoặc ngay sau Tết, đừng bỏ qua.'],['Bánh kẹo ghi “không đường” có ăn thoải mái được không?','Không. Bánh vẫn có tinh bột từ bột mì, gạo. Mẹ xem dòng carbohydrate trên nhãn và tính vào khẩu phần.']],
  prompts:['Bị đái tháo đường thai kỳ, tôi có được ăn bánh chưng không?','Mỗi bữa Tết tôi được ăn bao nhiêu tinh bột?','Trong Tết tôi cần đo đường huyết mấy lần mỗi ngày?','Kết quả bao nhiêu thì tôi phải gọi bác sĩ ngay?'],
  related:['dai-thao-duong','an-tet-khi-mang-thai','nghiem-phap-duong-huyet','van-dong']
 }),
 T({
  id:'ve-que-du-xuan-khi-mang-thai',cat:'hoi-dap',
  title:'Mẹ bầu về quê ăn Tết, du xuân: chuẩn bị gì trước khi đi?',
  summary:'Tuổi thai nào cần hỏi bác sĩ trước, cách đi đường an toàn và túi giấy tờ nên mang theo.',
  refs:['tetTravel','commonTravel','commonFlight','tetNotes','commonWarning'],
  keywords:'tết về quê du xuân đi xa đi đường dài ô tô xe khách tàu hỏa máy bay xe máy lễ chùa chúc tết sinh non',
  quick:['Thai khỏe, không biến chứng: phần lớn mẹ vẫn về quê được.','Hỏi bác sĩ trước nếu ra máu, dọa sinh non, tăng huyết áp, rau tiền đạo hoặc mang đa thai.','Biết trước bệnh viện có khoa sản gần nơi đến và mang theo hồ sơ thai kỳ.'],
  table:{title:'Theo tuổi thai, mẹ lưu ý gì?',headers:['Tuổi thai','Điều cần lưu ý'],rows:[
   ['3 tháng đầu','Dễ nghén, mệt. Nên siêu âm xác định thai trong tử cung trước khi đi xa'],
   ['Tuần 14 đến 27','Thường dễ chịu nhất để đi. Vẫn nên nghỉ dọc đường'],
   ['Tuần 28 đến 36','Hỏi bác sĩ trước chuyến đi dài. Song thai không nên bay từ tuần 32'],
   ['Từ tuần 37','Nên ở gần nơi dự định sinh. Không đi máy bay'],
   ['Đang ra máu, đau bụng, rỉ ối hoặc có cơn gò đều','Không đi. Đến cơ sở sản khoa ngay']
  ],note:'Hãng bay và nhà xe có thể có quy định chặt hơn. Mẹ hỏi trước khi mua vé.'},
  guideTitle:'Đi đường và chơi Tết an toàn',
  faq:[
   ['Đi ô tô đường dài thế nào cho an toàn?','Dừng nghỉ đều, khoảng 2 giờ một lần, để đi lại và uống nước. Ngồi lâu trên 4 giờ làm tăng nhẹ nguy cơ cục máu đông ở chân. Dây an toàn: dải dưới nằm thấp dưới bụng, dải chéo đi giữa hai ngực.'],
   ['Có nên đi xe máy về quê không?','Quãng đường dài thì không nên, vì mẹ dễ mệt và nguy cơ tai nạn cao hơn. Mẹ ưu tiên ô tô hoặc tàu hỏa. Nếu bị ngã hoặc va đập vào bụng, đi khám ngay dù chưa thấy đau.'],
   ['Tết có bệnh viện nào trực không?','Khoa cấp cứu và phòng sinh của bệnh viện vẫn trực trong Tết. Trước khi đi, mẹ lưu tên, địa chỉ và số điện thoại bệnh viện có khoa sản gần nơi đến nhất.'],
   ['Lịch khám thai trùng ngày nghỉ thì sao?','Gọi nơi khám để dời sớm hơn hoặc ngay sau Tết. Đừng bỏ các mốc có thời hạn: siêu âm đo độ mờ da gáy lúc 11 tuần đến 13 tuần 6 ngày và nghiệm pháp đường huyết ở tuần 24–28.']
  ],
  actions:['Khám thai trước chuyến đi nếu có bệnh kèm theo hoặc đã ở ba tháng cuối.','Mang sổ khám thai, kết quả siêu âm, xét nghiệm, thẻ bảo hiểm và căn cước.','Mang đủ thuốc đang dùng cho cả chuyến và thêm vài ngày dự phòng.','Chọn giày thấp, mặc đủ ấm; đeo khẩu trang ở nơi đông người.','Từ khi bé máy đều, vẫn để ý cử động của bé mỗi ngày dù bận rộn.'],
  attention:OBSTETRIC+' Có cơn gò đều trước 37 tuần: đến cơ sở sản khoa ngay, không chờ về đến nhà. '+EMERGENCY+' Sưng đau một bên chân sau chuyến đi dài: đi khám ngay. Ngã, tai nạn hoặc va đập vào bụng: đi khám ngay, kể cả khi chưa đau. '+FEVER,
  myth:'Có bầu thì không được đi chùa, đi lễ đầu năm?',
  answer:'Về y khoa, không có lý do phải kiêng nếu thai khỏe. Điều cần tránh là chen lấn, leo bậc cao, đứng lâu và khói hương dày. Mẹ có thể chọn giờ vắng và đi cùng người nhà.',
  questions:[['Chúc Tết nhiều nhà, mệt quá thì sao?','Mẹ cứ xin phép nghỉ. Mỗi ngày đi ít nhà hơn, giữ giờ ngủ và có chỗ ngồi kê chân. Chóng mặt thì nằm nghiêng trái và uống nước; nếu không đỡ hoặc ngất, cần đi khám ngay.'],['Nhà đông khách, làm sao tránh lây bệnh?','Mẹ rửa tay thường xuyên, ngồi chỗ thoáng, tránh khói thuốc và người đang ho, sốt. Trước Tết, hỏi bác sĩ về vaccine cúm nếu chưa tiêm.']],
  prompts:['Tết này mẹ bầu có về quê được không?','Với thai kỳ của tôi, có lý do nào không nên đi xa không?','Tôi có cần vớ áp lực hoặc thuốc phòng cục máu đông khi đi đường dài không?','Nếu có dấu hiệu bất thường ở quê, tôi nên đến đâu?'],
  related:['di-o-to-thai-ky','di-may-bay-khi-mang-thai','khi-nao-vao-vien-sinh','an-tet-khi-mang-thai']
 })
];
