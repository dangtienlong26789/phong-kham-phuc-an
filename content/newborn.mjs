const s=(title,url)=>({title,url});
export const newbornSources={
 nbWHO:s('WHO · Chăm sóc trẻ sơ sinh','https://www.who.int/tools/your-life-your-health/life-phase/newborns-and-children-under-5-years/caring-for-newborns'),
 nbPNC:s('WHO · Chăm sóc sau sinh, hướng dẫn 2022','https://iris.who.int/bitstream/handle/10665/352658/9789240045989eng.pdf'),
 nbDanger:s('WHO · Essential Newborn Care: dấu hiệu nguy hiểm','https://cdn.who.int/media/docs/default-source/mca-documents/nbh/enc-course/provider-guides/who-enc-2-provider-guide-11.03.2022c.pdf'),
 nbMilk:s('AAP · Nhận biết bé bú đủ','https://www.healthychildren.org/English/ages-stages/baby/breastfeeding/Pages/How-to-Tell-if-Baby-is-Getting-Enough-Milk.aspx'),
 nbWeek:s('AAP · Tuần đầu của trẻ sơ sinh','https://www.healthychildren.org/English/ages-stages/prenatal/delivery-beyond/Pages/Bringing-Baby-Home.aspx'),
 nbJaundice:s('AAP · Vàng da sơ sinh','https://www.healthychildren.org/English/ages-stages/baby/Pages/Jaundice.aspx'),
 nbFever:s('AAP · Sốt ở trẻ nhỏ','https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/Fever-and-Your-Baby.aspx'),
 nbSleep:s('AAP · Giấc ngủ an toàn','https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx'),
 nbReflux:s('AAP · Ợ hơi, nấc và trớ sữa','https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/Baby-Burping-Hiccups-and-Spit-Up.aspx'),
 nbVomit:s('AAP · Trớ sữa và dấu hiệu cảnh báo','https://www.healthychildren.org/English/tips-tools/symptom-checker/Pages/symptomviewer.aspx?symptom=Spitting+Up+-+Reflux'),
 nbStool:s('NHS · Chăm sóc bé tại nhà sau sinh','https://www.worcsacute.nhs.uk/maternity-services/support-at-home/caring-for-your-baby-after-birth/'),
 nbNappy:s('NHS · Thay tã cho bé','https://www.nhs.uk/baby/caring-for-a-newborn/how-to-change-your-babys-nappy/'),
 nbCommon:s('AAP · Các tình trạng thường gặp ở trẻ sơ sinh','https://www.healthychildren.org/English/ages-stages/baby/pages/Common-Conditions-in-Newborns.aspx'),
 nbScreen:s('HRSA · Quy trình sàng lọc sơ sinh','https://newbornscreening.hrsa.gov/newborn-screening-process'),
 nbHeart:s('CDC · Sàng lọc bệnh tim bẩm sinh nặng','https://www.cdc.gov/heart-defects/hcp/screening/'),
 nbVN:s('Chương trình tiêm chủng Việt Nam · Tài liệu Bộ Y tế/Viện Vệ sinh dịch tễ Trung ương','https://vncdc.gov.vn/files/article_attachment/2019/6/truc-tuyen-ve-attc-va-gs-pustc-pgs-duong-thi-hong.pdf'),
 nbVisit:s('WHO · Chăm sóc sức khỏe sau sinh','https://www.who.int/tools/your-life-your-health/life-phase/pregnancy--birth-and-after-childbirth/getting-the-health-services-you-need')
};
const alert='Nếu bé tím môi/lưỡi, ngừng thở, khó thở rõ, co giật hoặc không đáp ứng, gọi 115. Bé sơ sinh sốt, lạnh bất thường, bỏ bú hoặc lừ đừ cần được khám cấp cứu ngay, không chờ lịch hẹn.';
const A=(id,title,summary,faq,actions,attention,refs,keywords,related,urgent=false)=>({id,cat:'so-sinh',stages:['post'],title,summary,faq,know:faq.map(x=>x[1]),actions,attention,refs,keywords,related,urgent,sourceDate:'18/12/2026',batch:'newborn12'});
export const newbornArticles=[
A('vang-da-so-sinh','Vàng da trẻ sơ sinh: khi nào cần đi khám?','Phân biệt vàng da thường gặp với dấu hiệu cần đo bilirubin và điều trị kịp thời.',[
['Vì sao bé vàng da?','Bilirubin tăng khi hồng cầu được phân hủy và gan non nớt chưa đào thải kịp. Vàng da thường xuất hiện sau ngày đầu; sinh non, bất đồng nhóm máu, bầm tím và bú không đủ làm nguy cơ tăng.'],
['Nhìn màu da có đủ không?','Không. Quan sát da và lòng trắng mắt dưới ánh sáng tự nhiên giúp phát hiện, nhưng không cho biết nồng độ bilirubin chính xác. Bác sĩ đo qua da hoặc xét nghiệm máu, căn cứ tuổi tính theo giờ, tuổi thai và yếu tố nguy cơ.'],
['Điều trị thế nào?','Chiếu đèn y khoa khi bilirubin vượt ngưỡng phù hợp; trường hợp rất nặng cần điều trị chuyên sâu. Không phơi nắng để thay chiếu đèn, không cho uống nước đường hay tự ngừng sữa mẹ.'],
['Vàng da kéo dài thì sao?','Nếu còn vàng da sau khoảng 2 tuần ở bé đủ tháng, cần liên hệ bác sĩ để đánh giá; phân trắng bạc màu hoặc nước tiểu sẫm bất thường cần khám ngay vì có thể liên quan ứ mật.']
],['Hỏi kết quả bilirubin trước ra viện và thời điểm đo lại.','Cho bú thường xuyên, theo dõi tã ướt và cân nặng.','Nếu vàng da mới xuất hiện hoặc tăng sau ra viện, liên hệ cơ sở Nhi trong ngày.'],'Vàng da trong 24 giờ đầu, vàng tới lòng bàn tay/bàn chân, bú kém, lừ đừ, khó đánh thức, tiếng khóc bất thường hoặc phân bạc màu: đi viện ngay. '+alert,['nbJaundice','nbPNC'],'vàng da vàng mắt bilirubin chiếu đèn phơi nắng',['be-bu-du','sut-can-so-sinh','dau-hieu-nguy-hiem-so-sinh'],true),
A('be-bu-du','Trẻ sơ sinh bú bao nhiêu là đủ?','Theo dõi khớp ngậm, số cữ bú, tã ướt và cân nặng thay vì chỉ nhìn lượng sữa.',[
['Bé bú mẹ bao nhiêu lần?','Thường khoảng 8–12 cữ mỗi 24 giờ, có thể bú dồn cữ. Đáp ứng dấu hiệu đói như quay đầu tìm vú, mút tay; không chờ khóc. Bé ngủ nhiều hoặc chưa tăng cân cần được hướng dẫn đánh thức bú.'],
['Làm sao biết bé nhận đủ sữa?','Bé ngậm sâu, có nhịp nuốt; vú mềm hơn sau bú, bé tỉnh táo phù hợp. Tã ướt tăng dần theo ngày, từ khoảng ngày 5 thường có ít nhất 6 tã ướt/24 giờ. Cân nặng và phân là những dữ kiện quan trọng.'],
['Có cần đo ml mỗi cữ không?','Bú trực tiếp không cần quy ra ml. Nếu dùng sữa vắt hoặc sữa công thức, lượng tùy tuổi theo ngày, cân nặng, sức khỏe và tín hiệu no; không ép hết bình, pha sữa đúng hướng dẫn.'],
['Khi nào cần hỗ trợ?','Đau núm vú kéo dài, bé ngậm khó, không nghe nuốt, bú quá yếu, tã ướt ít hoặc cân không tăng cần đánh giá cữ bú và sức khỏe của bé. Không dùng nước, mật ong hay nước đường.']
],['Ghi số cữ bú, tã ướt và phân trong những ngày đầu.','Da kề da khi người chăm sóc tỉnh táo; nhờ hộ sinh hoặc chuyên viên hỗ trợ khớp ngậm.','Nếu cần bổ sung sữa, trao đổi kế hoạch với nhân viên y tế.'],'Bé bỏ bú, khó đánh thức, tã ướt giảm rõ, miệng khô, vàng da tăng: khám ngay. '+alert,['nbMilk','nbWHO','nbJaundice'],'sữa mẹ bú đủ bú ít khớp ngậm tã ướt ml mỗi cữ',['sut-can-so-sinh','vang-da-so-sinh','cuong-sua-tac-tia-sua-viem-vu'],true),
A('sut-can-so-sinh','Trẻ sơ sinh sụt cân sau sinh: bao nhiêu là bình thường?','Theo dõi xu hướng cân nặng, khả năng bú và dấu hiệu mất nước trong hai tuần đầu.',[
['Vì sao bé giảm cân?','Những ngày đầu, bé mất dịch sinh lý và đang thích nghi với việc bú. Một mức giảm cân có thể gặp ở trẻ khỏe nhưng không nên nhìn con số đơn lẻ mà bỏ qua lượng bú, tã và tình trạng bé.'],
['Tính phần trăm sụt cân thế nào?','Lấy cân lúc sinh trừ cân hiện tại, chia cân lúc sinh rồi nhân 100. Ví dụ sinh 3.200 g, hôm nay 2.960 g: giảm 7,5%.'],
['Nếu giảm gần 10%?','Giảm khoảng 10% trở lên cần đánh giá y tế về bú, mất nước, vàng da và nguyên nhân khác; không đợi tới mốc này nếu bé có dấu hiệu bất thường.'],
['Khi nào lấy lại cân lúc sinh?','Nhiều trẻ đủ tháng lấy lại cân sinh trong khoảng 7–14 ngày; một số chậm hơn. Nếu chưa lấy lại cân, cần hẹn đánh giá thay vì tự tăng lượng sữa hoặc ép bú.']
],['Cân theo lịch của cơ sở Nhi, ưu tiên cùng cân và điều kiện tương tự.','Mang nhật ký bú và tã đến lần kiểm tra.','Trẻ sinh non hoặc nhẹ cân cần kế hoạch riêng.'],'Bú kém, ít tiểu, ngủ li bì, vàng da tăng hoặc sụt cân nhiều: khám ngay. '+alert,['nbMilk','nbWeek','nbPNC'],'sụt cân giảm cân mất nước cân nặng 10 phần trăm',['be-bu-du','vang-da-so-sinh','dau-hieu-nguy-hiem-so-sinh'],true),
A('sot-ha-than-nhiet-so-sinh','Trẻ sơ sinh sốt hoặc hạ thân nhiệt: xử trí thế nào?','Nhiệt độ bất thường ở trẻ sơ sinh có thể là dấu hiệu nhiễm trùng nặng.',[
['Đo nhiệt độ thế nào?','Dùng nhiệt kế điện tử theo hướng dẫn, đo nách khô, kẹp tay sát thân và ghi vị trí đo. Không chỉ sờ trán; không tự cộng trừ độ để suy ra nhiệt độ ở vị trí khác.'],
['Khi nào sốt là nguy hiểm?','Bé dưới 28 ngày có nhiệt độ từ 38°C trở lên cần khám cấp cứu ngay, kể cả vẫn bú. Đo nách trên 37,5°C cũng là dấu hiệu cảnh báo ở sơ sinh: liên hệ y tế ngay để xác định và đánh giá, không chờ sốt cao hơn.'],
['Thân nhiệt thấp có đáng lo?','Dưới 36,5°C là thấp; giữ ấm bằng quần áo khô và da kề da khi người lớn tỉnh táo. Nếu không ấm lên nhanh, dưới 35,5°C hoặc có bất kỳ dấu hiệu bệnh, đi viện ngay. Nhiễm trùng có thể biểu hiện lạnh thay vì sốt.'],
['Có được tự dùng thuốc?','Không tự dùng thuốc hạ sốt, kháng sinh, chườm lạnh, cồn hay nước lá cho sơ sinh. Không trì hoãn khám để chờ nhiệt độ giảm.']
],['Ghi nhiệt độ, thời điểm, cách đo và biểu hiện đi kèm.','Giữ bé ấm vừa phải trên đường đi viện.','Nếu bé có sốt hoặc thân nhiệt bất thường kèm bỏ bú, đi khám ngay.'],alert,['nbFever','nbDanger','nbPNC'],'sốt 38 độ hạ thân nhiệt nhiệt kế lạnh nhiễm trùng',['dau-hieu-nguy-hiem-so-sinh','tho-kho-khe-tho-nhanh-so-sinh'],true),
A('dau-hieu-nguy-hiem-so-sinh','Dấu hiệu nguy hiểm ở trẻ sơ sinh: khi nào cần cấp cứu?','Danh sách dễ nhớ dành cho gia đình trong 28 ngày đầu; không chờ bé có đủ các dấu hiệu.',[
['Hô hấp và màu da','Tím môi hoặc lưỡi, thở rên, lõm ngực rõ, thở nhanh kéo dài từ khoảng 60 lần/phút khi yên, ngừng thở hoặc khó thở đều là dấu hiệu cần xử trí ngay.'],
['Bú và tri giác','Bé đột ngột bỏ bú, bú rất yếu, khó đánh thức, mềm nhũn, ít cử động, co giật hoặc phản ứng khác thường cần khám cấp cứu.'],
['Nhiệt độ, vàng da và tiêu hóa','Sốt hoặc hạ thân nhiệt, vàng da trong 24 giờ đầu hoặc đến lòng bàn tay chân, nôn xanh, bụng chướng, máu trong phân, tiểu ít rõ đều đáng lo.'],
['Nhiễm trùng tại chỗ','Rốn đỏ lan, mủ rốn kèm bé mệt, mắt đỏ sưng có mủ hoặc tổn thương da lan rộng cần đánh giá nhanh. Trẻ sơ sinh có thể bệnh nặng dù chưa sốt.']
],['Nếu có dấu hiệu nguy hiểm, đến khoa Cấp cứu/Nhi/Sơ sinh ngay.','Nếu bé không thở bình thường, tím hoặc không đáp ứng, gọi 115 và làm theo hướng dẫn cấp cứu.','Mang giấy ra viện và thông tin bú, nhiệt độ, số tã nếu có; không trì hoãn để thu thập đủ.'],alert,['nbPNC','nbDanger','nbFever'],'cấp cứu sơ sinh bỏ bú tím tái lừ đừ co giật thở nhanh nôn xanh',['sot-ha-than-nhiet-so-sinh','tho-kho-khe-tho-nhanh-so-sinh','vang-da-so-sinh'],true),
A('non-tro-so-sinh','Nôn trớ, ọc sữa ở trẻ sơ sinh','Trớ nhẹ thường gặp, nhưng nôn xanh hoặc nôn mạnh cần khám ngay.',[
['Trớ khác nôn thế nào?','Trớ thường là một ít sữa chảy ra miệng, bé vẫn thoải mái và tăng cân. Nôn là tống dịch ra mạnh hơn, có thể kèm quấy khóc, mệt hoặc bụng chướng.'],
['Giảm trớ an toàn?','Cho bú theo tín hiệu đói no, không ép hết bình; giữ bé thẳng khi thức trong tay người lớn sau bú, vỗ ợ nhẹ nếu cần. Kiểm tra khớp ngậm và tốc độ núm bình.'],
['Nằm nghiêng hay kê gối có tốt không?','Không. Khi ngủ, đặt bé nằm ngửa trên mặt phẳng cứng, không kê dốc, không gối chống trào ngược. Đây vẫn là tư thế an toàn với bé trớ sữa.'],
['Bao giờ cần khám?','Trớ nhiều làm bé bú kém hoặc không tăng cân cần khám. Nôn màu xanh lá, có máu, nôn vọt lặp lại, bụng chướng hoặc mất nước là dấu hiệu cần đánh giá khẩn.']
],['Ghi tần suất, màu dịch nôn, cân nặng và số tã ướt.','Không tự dùng thuốc chống trào ngược hoặc làm đặc sữa.','Nếu nôn xanh hoặc đau bụng/chướng bụng, đi cấp cứu ngay.'],alert,['nbReflux','nbVomit','nbSleep'],'nôn trớ ọc sữa trào ngược nôn vọt nôn xanh ợ hơi',['giac-ngu-an-toan-so-sinh','be-bu-du','phan-tre-so-sinh'],true),
A('phan-tre-so-sinh','Phân su và màu phân trẻ sơ sinh: điều gì bình thường?','Hiểu chuyển tiếp từ phân su sang phân sữa và nhận diện phân bạc màu, máu hoặc tiêu chảy.',[
['Phân su là gì?','Phân đầu đời đen xanh, dính, sau đó chuyển xanh nâu rồi vàng khi bé bú tốt. Nếu chưa đi phân su trong 24 giờ, báo cơ sở chăm sóc; nếu kéo dài hoặc có nôn, bụng chướng cần khám ngay.'],
['Phân sữa mẹ và công thức khác nhau?','Phân sữa mẹ thường vàng, mềm hoặc lỏng có hạt; phân sữa công thức có thể vàng nâu, đặc hơn. Số lần khác nhau, cần xem cùng khả năng bú và cân nặng.'],
['Màu nào đáng lo?','Phân trắng, xám hoặc bạc màu cần khám ngay vì có thể gợi ý ứ mật. Phân có máu đỏ hoặc đen như hắc ín sau giai đoạn phân su cần đánh giá.'],
['Khi nào nghĩ tới tiêu chảy hoặc táo bón?','Phân đột ngột nhiều nước hơn bình thường, tăng số lần và tiểu ít có thể là tiêu chảy. Rặn đỏ mặt nhưng phân mềm không đồng nghĩa táo bón; phân cứng, đau hoặc bụng chướng cần tư vấn.']
],['Quan sát phân khi thay tã, có thể chụp ảnh màu phân để bác sĩ xem.','Không tự thụt hậu môn, dùng thuốc hoặc nước lá.','Theo dõi lượng bú và số tã ướt.'],'Phân bạc màu, máu trong phân, nôn xanh, bụng chướng, mất nước hoặc sốt: đi khám ngay. '+alert,['nbWeek','nbStool','nbNappy'],'phân su phân xanh vàng trắng bạc màu đi ngoài phân máu táo bón tiêu chảy',['vang-da-so-sinh','non-tro-so-sinh','be-bu-du'],true),
A('tho-kho-khe-tho-nhanh-so-sinh','Trẻ sơ sinh thở khò khè, thở nhanh: nhận biết khó thở','Phân biệt tiếng thở nhẹ ở mũi với dấu hiệu suy hô hấp cần đánh giá khẩn.',[
['Nhịp thở sơ sinh có đều không?','Có thể hơi không đều, nhất là khi ngủ. Nhìn bụng hoặc ngực nâng lên, đếm đủ 60 giây lúc bé yên; một lần nâng là một nhịp.'],
['Thở nhanh là bao nhiêu?','Khoảng 60 lần/phút trở lên khi yên, nhất là nếu kéo dài khi đếm lại, cần đánh giá ngay. Không chờ đếm lại nếu bé đã có khó thở, tím hoặc bỏ bú.'],
['Những dấu hiệu khó thở?','Lõm ngực rõ, phập phồng cánh mũi, rên khi thở ra, khó bú vì khó thở, tím môi/lưỡi hoặc ngừng thở đều đáng lo.'],
['Khò khè có phải do đờm?','Tiếng ở mũi có thể do dịch mũi, nhưng tiếng khò khè kéo dài hoặc kèm khó thở cần khám để phân biệt bệnh đường thở. Không tự hút sâu, nhỏ thuốc co mạch, tinh dầu hay xông nóng.']
],['Nếu bé ổn, quan sát khi yên và ghi hình ngắn cho bác sĩ nếu cần.','Tránh khói thuốc, không khí ô nhiễm và người có triệu chứng nhiễm trùng.','Đến cơ sở Nhi ngay khi thở nhanh kéo dài hoặc bú kém.'],alert,['nbDanger','nbPNC','nbCommon'],'thở nhanh khò khè khụt khịt lõm ngực tím tái ngừng thở',['dau-hieu-nguy-hiem-so-sinh','sot-ha-than-nhiet-so-sinh'],true),
A('giac-ngu-an-toan-so-sinh','Giấc ngủ an toàn cho trẻ sơ sinh','Tư thế ngủ ngửa, giường riêng, nệm phẳng và môi trường ngủ không có vật mềm.',[
['Tư thế ngủ nào an toàn?','Đặt bé nằm ngửa khi ngủ ngày lẫn đêm, kể cả khi hay trớ. Chỉ cho nằm sấp khi tỉnh và có người lớn giám sát trực tiếp.'],
['Chỗ ngủ nên như thế nào?','Nôi/cũi riêng, nệm phẳng chắc, ga vừa khít, không gối, chăn lỏng, thú bông, đệm quây, tổ nằm hoặc gối chống trào ngược. Nên cùng phòng với cha mẹ, không chung giường.'],
['Nếu bé ngủ trên tay, ghế xe hoặc võng?','Khi có thể, chuyển bé về bề mặt ngủ phẳng an toàn. Không để người lớn ngủ cùng bé trên sofa hay ghế. Da kề da chỉ khi người chăm sóc tỉnh táo.'],
['Mặc quần áo thế nào?','Giữ ấm vừa phải, không ủ quá nóng hoặc che đầu/mặt trong lúc ngủ trong nhà. Nếu quấn bé, đặt ngửa, không quá chặt và ngừng ngay khi có dấu hiệu tập lẫy.']
],['Kiểm tra nơi ngủ trước mỗi giấc.','Không hút thuốc hoặc để bé tiếp xúc khói thuốc.','Khi mệt, đặt bé vào cũi an toàn và nhờ người khác hỗ trợ.'],alert,['nbSleep','nbWHO'],'ngủ an toàn nằm ngửa nằm sấp SIDS võng gối chống trào ngược nằm chung',['non-tro-so-sinh','tam-va-cham-soc-da-so-sinh']),
A('tam-va-cham-soc-da-so-sinh','Tắm bé và chăm sóc da trẻ sơ sinh','Giữ ấm, vệ sinh nhẹ nhàng và phòng bỏng, đuối nước, hăm tã.',[
['Bao giờ tắm lần đầu?','WHO khuyến nghị trì hoãn tắm ít nhất 24 giờ sau sinh khi có thể. Không cần tắm hàng ngày nếu bé sạch; lau mặt, nếp gấp và vùng tã khi cần.'],
['Chuẩn bị và tắm ra sao?','Chuẩn bị khăn, quần áo, tã và nước ấm vừa phải trước khi cởi đồ. Phòng kín gió; kiểm tra nhiệt độ nước, luôn giữ một tay đỡ bé. Không bao giờ để bé một mình trong chậu, kể cả vài giây.'],
['Chăm sóc da và hăm tã?','Dùng nước sạch và sản phẩm dịu nhẹ không hương liệu nếu cần, lau khô nếp gấp. Thay tã khi bẩn, có thể dùng kem bảo vệ da phù hợp; không bôi phấn rôm, dầu nóng hoặc lá tắm không rõ thành phần.'],
['Da bong hoặc nổi hạt nhỏ?','Một số hiện tượng da lành tính tự hết, không cạy nặn. Nếu đỏ lan, phỏng nước, mủ hoặc bé mệt, cần bác sĩ đánh giá.']
],['Rửa tay trước khi chăm sóc, tắm nhanh rồi lau khô và giữ ấm.','Giữ rốn sạch, khô; không đắp lá hoặc bôi thuốc tùy tiện.','Không dùng nước nóng hay túi chườm trực tiếp lên da bé.'],'Mụn nước lan rộng, sưng nóng đỏ, mủ, sốt hoặc bú kém: đi viện ngay. '+alert,['nbWHO','nbNappy','nbCommon'],'tắm bé tắm lá chăm sóc da hăm tã mụn sữa bong da',['cham-soc-ron-tre-so-sinh','giac-ngu-an-toan-so-sinh']),
A('sang-loc-so-sinh','Sàng lọc sơ sinh: lấy máu gót chân, thính lực và tim bẩm sinh','Ba nhóm sàng lọc giúp phát hiện sớm một số bệnh chưa có biểu hiện rõ.',[
['Lấy máu gót chân để làm gì?','Một vài giọt máu giúp sàng lọc một số bệnh nội tiết, chuyển hóa hoặc di truyền như suy giáp bẩm sinh; danh mục tùy chương trình và gói xét nghiệm. Mốc lấy mẫu thường trong 24–48 giờ hoặc theo quy trình cơ sở; trẻ đặc biệt có thể cần lấy lại.'],
['Sàng lọc thính lực thế nào?','Dùng thiết bị đo đáp ứng âm thanh, không đau, nên thực hiện sớm, thường trước xuất viện nếu có điều kiện. Chưa đạt không đồng nghĩa điếc; cần hẹn đo lại hoặc chẩn đoán.'],
['Sàng lọc tim bẩm sinh?','Đo độ bão hòa oxy tại tay phải và chân theo quy trình, thường sau 24 giờ hoặc trước xuất viện nếu ra sớm. Kết quả bất thường cần đánh giá thêm; kết quả đạt không loại trừ mọi bệnh tim.'],
['Kết quả nguy cơ cao có phải bé mắc bệnh?','Không. Đây là sàng lọc, cần xét nghiệm xác nhận. Liên hệ khi có bất thường hoặc chưa nhận kết quả đúng hẹn; điều trị sớm có thể rất quan trọng.']
],['Hỏi danh mục bệnh, thời điểm lấy mẫu, chi phí và cách nhận kết quả tại nơi sinh.','Lưu kết quả và lịch hẹn kiểm tra lại, nếu có.','Tiếp tục khám bé dù sàng lọc bình thường.'],'Nếu bé tím, khó thở, bỏ bú hoặc lừ đừ, đi cấp cứu ngay dù kết quả sàng lọc trước đó bình thường. '+alert,['nbScreen','nbHeart','nbWHO'],'lấy máu gót chân thính lực tim bẩm sinh SpO2 sàng lọc sơ sinh',['lich-tiem-kham-tre-so-sinh','dau-hieu-nguy-hiem-so-sinh']),
A('lich-tiem-kham-tre-so-sinh','Tiêm chủng và lịch khám cho trẻ sơ sinh','Các việc nên trao đổi trước ra viện và hẹn khám lại trong tháng đầu.',[
['Hai vaccine đầu tiên tại Việt Nam?','Viêm gan B sơ sinh được khuyến nghị trong vòng 24 giờ, vaccine lao BCG sớm trong giai đoạn sơ sinh theo chương trình và điều kiện sức khỏe của bé. Cơ sở tiêm xác định thời điểm nếu bé non tháng, cân nặng thấp hoặc đang bệnh.'],
['Nếu mẹ mang virus viêm gan B?','Báo ngay kết quả HBsAg của mẹ cho nơi sinh; bé cần được đánh giá dự phòng lây truyền, gồm vaccine và globulin miễn dịch đặc hiệu khi có chỉ định, càng sớm càng tốt theo quy trình cơ sở.'],
['Khám lại khi nào?','WHO khuyến nghị liên hệ chăm sóc sau sinh trong 24 giờ, 48–72 giờ, ngày 7–14 và khoảng tuần 6. Với bé xuất viện sớm, vàng da, bú khó hoặc giảm cân, có thể cần khám sớm hơn theo hẹn.'],
['Những gì nên kiểm tra?','Cân nặng, bú, tã, vàng da, thân nhiệt, rốn, sàng lọc, lịch tiêm và các bất thường từ thai kỳ. Tiêm vitamin K sau sinh là dự phòng chảy máu, không phải vaccine; hỏi xác nhận đã được thực hiện.']
],['Mang giấy ra viện, sổ tiêm và kết quả xét nghiệm mẹ/bé.','Xác nhận lịch tiêm tiếp theo với trạm y tế hoặc cơ sở tiêm chủng; lịch có thể được cập nhật.','Đặt hẹn Nhi/Sơ sinh theo tình trạng bé và khuyến cáo nơi sinh.'],'Nếu có dấu hiệu nguy hiểm, không chờ ngày tái khám hoặc ngày tiêm. '+alert,['nbVN','nbPNC','nbVisit'],'tiêm chủng sơ sinh viêm gan B BCG lao vitamin K lịch khám tái khám',['sang-loc-so-sinh','vang-da-so-sinh','sut-can-so-sinh'])
];
