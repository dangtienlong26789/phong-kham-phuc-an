const s=(title,url)=>({title,url});
export const faqConditionSources={
 safety:s('AIUM · An toàn siêu âm chẩn đoán thai kỳ','https://www.aium.org/resources/official-statements/view/prudent-use-and-safety-of-diagnostic-ultrasound-in-pregnancy'),
 biometry:s('ISUOG · Sinh trắc và tăng trưởng thai','https://www.isuog.org/static/d0d105b5-65b1-47f1-b4aa8b5e99afa1a6/ISUOG-Practice-Guidelines-ultrasound-fetal-biometry-growth.pdf'),
 third:s('ISUOG · Siêu âm quý III','https://www.isuog.org/resource/isuog-practice-guidelines-performance-of-third-trimester-obstetric.html'),
 breech:s('RCOG · Ngôi mông cuối thai kỳ','https://www.rcog.org.uk/for-the-public/browse-our-patient-information/breech-baby-at-the-end-of-pregnancy'),
 cord:s('ISUOG · Thông tin bệnh nhân','https://www.isuog.org/clinical-resources/patient-information-series/chu-i-th-ng-tin-b-nh-n.html'),
 micro:s('ISUOG · Đầu nhỏ','https://www.isuog.org/clinical-resources/patient-information-series/patient-information-pregnancy-conditions/brain/microcephaly.html'),
 thyroid:s('NHS · Bệnh tuyến giáp thai kỳ','https://www.england.nhs.uk/north-west/wp-content/uploads/sites/48/2026/04/MMN-Thyroid-Disease-in-Pregnancy-Guideline-003.pdf'),
 chol:s('RCOG · Ứ mật trong thai kỳ','https://www.rcog.org.uk/for-the-public/browse-our-patient-information/intrahepatic-cholestasis-of-pregnancy/'),
 uti:s('ACOG · Nhiễm khuẩn tiết niệu thai kỳ','https://www.guidelinecentral.com/guideline/3193775/'),
 fibroid:s('NHS · U xơ tử cung','https://www.nhs.uk/conditions/fibroids/'),
 ovary:s('NHS · Nang buồng trứng','https://www.nhs.uk/conditions/ovarian-cyst/'),
 pprom:s('RCOG · Vỡ ối non trước 37 tuần','https://www.rcog.org.uk/for-the-public/browse-our-patient-information/when-your-waters-break-prematurely/'),
 postdate:s('NICE NG207 · Khởi phát chuyển dạ','https://www.nice.org.uk/guidance/NG207/chapter/recommendations'),
 platelets:s('NHS · Giảm tiểu cầu trong thai kỳ','https://yourhealth.leicestershospitals.nhs.uk/library/women-s-children-s/obstetrics/4480-234-062018-low-platelets-in-pregnancy-2/file'),
 asthma:s('NHS · Hen và thai kỳ','https://www.nhs.uk/pregnancy/existing-health-conditions/asthma/'),
 hbv:s('CDC · Chăm sóc viêm gan B','https://www.cdc.gov/hepatitis-b/hcp/clinical-care/'),
 gbs:s('RCOG · Liên cầu nhóm B ở mẹ và trẻ sơ sinh','https://www.rcog.org.uk/for-the-public/browse-our-patient-information/group-b-streptococcus-gbs-in-pregnancy-and-newborn-babies'),
 stone:s('NHS · Sỏi thận','https://www.nhs.uk/conditions/Kidney-stones/'),
 vte:s('RCOG · Huyết khối trong thai kỳ và sau sinh','https://www.rcog.org.uk/for-the-public/browse-our-patient-information/diagnosis-and-treatment-of-venous-thrombosis-in-pregnancy-and-after-birth/'),
 anemiaUpdate:s('WHO · Sắt và acid folic thai kỳ','https://www.who.int/tools/elena/interventions/daily-iron-pregnancy'),
 pretermUpdate:s('NICE NG25 · Chuyển dạ và sinh non','https://www.nice.org.uk/guidance/ng25')
};
const danger='Nếu ra máu, nghi rỉ ối, đau bụng dữ dội hoặc thai máy giảm so với thường ngày, đến cơ sở sản khoa ngay.';
function article(cat,id,title,summary,refs,keywords,faq,actions,attention=danger,stages=['q1','q2','q3']){
 const isUS=cat==='xet-nghiem';
 return {id,title,summary,faq,know:faq.map(x=>x[1]),actions,attention,keywords,refs,related:[],stages,cat,urgent:false,sourceDate:'18/12/2026',batch:isUS?'faq10':'pregnancy13',organGroup:isUS?'Giải đáp thắc mắc khi siêu âm':'Bệnh lý và biến chứng thai kỳ',extra:{quick:[summary,actions[0],actions[1]],myth:faq[1][0],answer:faq[1][1],questions:faq.slice(2),caption:'Mang kết quả khám, xét nghiệm hoặc siêu âm trước đó để bác sĩ đối chiếu.',url:faqConditionSources[refs[0]].url,source:faqConditionSources[refs[0]].title.split(' · ')[0],resourceLabel:'Đọc tài liệu gốc tại',prompts:['Kết quả của tôi có ý nghĩa gì?','Tôi cần làm xét nghiệm hoặc khám lại khi nào?','Dấu hiệu nào cần đến viện ngay?']}};
}
const u=(...args)=>article('xet-nghiem',...args);
const p=(...args)=>article('benh-ly',...args);
export const faqConditionArticles=[
u('sieu-am-nhieu-co-hai','Siêu âm thai nhiều lần có hại không?','Siêu âm chẩn đoán không dùng tia X; chỉ thực hiện khi có mục đích y khoa.',['safety'],'siêu âm nhiều lần an toàn ảnh hưởng thai nhi Doppler',[
['Siêu âm có gây hại cho bé?','Chưa có bằng chứng xác nhận tác hại của siêu âm chẩn đoán được sử dụng đúng cách. Sóng siêu âm truyền năng lượng vào mô, vì vậy người thực hiện dùng mức năng lượng thấp và thời gian ngắn đủ đạt mục tiêu.'],
['Càng siêu âm nhiều càng an tâm?','Không. Lịch khám và siêu âm tùy tuổi thai, nguy cơ và chỉ định. Không nên kéo dài buổi siêu âm chỉ để quay video lưu niệm.'],
['Doppler đầu thai kỳ có khác không?','Doppler có thể sử dụng năng lượng cao hơn B-mode; bác sĩ cân nhắc chỉ định, đặc biệt trong quý I.']
],['Giữ lịch siêu âm được bác sĩ chỉ định.','Hỏi lý do nếu cần kiểm tra thêm; không tự hẹn siêu âm hàng tuần chỉ để trấn an.']),
u('sieu-am-2d-3d-4d-5d','Siêu âm 2D, 3D, 4D, 5D khác nhau thế nào?','Hình ảnh đẹp không đồng nghĩa với khả năng chẩn đoán tốt hơn.',['safety','third'],'2D 3D 4D 5D siêu âm hình ảnh gương mặt',[
['Mỗi chế độ có vai trò gì?','2D tạo mặt cắt giải phẫu; 3D dựng thể tích, 4D cho thấy thể tích chuyển động; 5D thường là tên thương mại của kỹ thuật dựng hình. Doppler khảo sát dòng máu khi có chỉ định.'],
['5D tốt hơn 2D để tìm dị tật?','Không. Khảo sát hình thái tiêu chuẩn chủ yếu dựa trên mặt cắt 2D và các kỹ thuật bổ sung phù hợp. 3D/4D có thể hữu ích ở một số bất thường nhưng không thay thế khám chuyên môn.'],
['Vì sao không chụp được mặt bé?','Tư thế, bánh rau, tay che mặt, lượng ối và tuổi thai ảnh hưởng hình ảnh. Không nhìn rõ mặt bằng 3D không đồng nghĩa bé có bệnh.']
],['Ưu tiên các mốc khảo sát hình thái.','Không kéo dài siêu âm chỉ để có ảnh lưu niệm.']),
u('sai-so-can-nang-thai','Cân nặng thai trên siêu âm có chính xác không?','Cân nặng là ước tính từ các số đo; cần xem xu hướng thay vì một con số.',['biometry','third'],'EFW sai số cân nặng thai ước lượng bách phân vị',[
['Máy siêu âm cân bé bằng cách nào?','Cân nặng ước tính (EFW) được tính từ các số đo như vòng đầu, vòng bụng và chiều dài xương đùi. Không phải cân nặng thực tế.'],
['Chênh vài trăm gam có bất thường?','Sai số thường khoảng 10–15%, có thể lớn hơn tùy hình ảnh, kích thước và công thức. Không kết luận tăng hay giảm cân từ hai lần đo quá sát nhau.'],
['Nên đọc thêm gì?','Tuổi thai đã xác định, bách phân vị, vòng bụng, diễn tiến tăng trưởng, ối và Doppler khi có chỉ định.']
],['Mang kết quả các lần đo trước.','Hỏi ngày siêu âm cân nặng lần tới. Hai lần đo quá gần nhau dễ sai lệch, nên không tự đi đo thêm vài ngày sau.']),
u('ngoi-mong','Thai ngôi mông: có tự quay đầu được không?','Ngôi mông thường gặp ở thai nhỏ; cuối thai kỳ cần tư vấn kế hoạch sinh.',['breech'],'ngôi mông ngôi ngược quay đầu ngoại xoay thai',[
['Ngôi mông là gì?','Mông hoặc chân bé hướng về phía cổ tử cung. Nhiều bé tự đổi ngôi khi thai chưa đủ tháng.'],
['Ngôi mông có bắt buộc mổ đẻ?','Không tự động ở mọi tuổi thai. Nếu còn ngôi mông khoảng 36–37 tuần, bác sĩ đánh giá khả năng ngoại xoay thai, sinh mổ hoặc sinh đường âm đạo chọn lọc tại cơ sở đủ điều kiện.'],
['Mẹ có thể tự xoay bé tại nhà?','Không tự nắn bụng hay thực hiện thủ thuật. Ngoại xoay là thủ thuật tại cơ sở sản khoa có theo dõi và khả năng cấp cứu.']
],['Kiểm tra lại ngôi thai theo lịch.','Trao đổi kế hoạch sinh nếu còn ngôi mông gần đủ tháng.'],danger,['q2','q3']),
u('ngoi-ngang','Thai ngôi ngang: khi nào cần lo lắng?','Thai có thể đổi tư thế khi còn nhỏ; ngôi ngang cuối thai kỳ cần kế hoạch an toàn.',['third','breech'],'ngôi ngang ngôi xiên thai nằm ngang sa dây rốn',[
['Ngôi ngang là gì?','Trục cơ thể bé nằm ngang so với tử cung. Trước đủ tháng, tư thế có thể thay đổi.'],
['Có thể sinh thường nếu vẫn ngôi ngang?','Ngôi ngang dai dẳng khi chuyển dạ thường không sinh đường âm đạo an toàn ở thai đơn; bác sĩ sẽ tư vấn phương án sinh và đánh giá khả năng xoay phù hợp.'],
['Rỉ ối khi ngôi ngang thì sao?','Nguy cơ sa dây rốn cao hơn khi phần trình diện không áp sát cổ tử cung. Cần đi viện ngay, không chờ cơn gò.']
],['Hẹn kiểm tra lại ngôi ở cuối thai kỳ.','Thống nhất thời điểm nhập viện và phương án sinh.'],'Nếu vỡ ối hoặc chuyển dạ khi biết thai ngôi ngang, đến viện ngay; nếu thấy dây rốn ở âm đạo, gọi 115.',['q2','q3']),
u('rau-voi-hoa-do-3','Bánh rau vôi hóa độ III có nguy hiểm không?','Độ trưởng thành rau đơn độc không đủ để xác định suy rau.',['third','biometry'],'rau vôi hóa độ 3 độ III canxi hóa nhau thai già',[
['Vôi hóa rau là gì?','Các điểm tăng âm do thay đổi mô rau có thể xuất hiện khi thai lớn. Mức độ vôi hóa không trực tiếp đo khả năng trao đổi oxy.'],
['Rau độ III phải sinh ngay?','Không chỉ vì độ vôi hóa. Tuổi thai, tăng trưởng, thai máy, lượng ối, huyết áp mẹ và Doppler khi cần có ý nghĩa hơn trong quyết định.'],
['Nếu xuất hiện sớm thì làm gì?','Bác sĩ xem lại tuổi thai và đánh giá các yếu tố nguy cơ, tăng trưởng và tình trạng mẹ–thai; chỉ định theo dõi tùy kết quả.']
],['Không tự kết luận rau đã hết chức năng.','Giữ lịch kiểm tra tăng trưởng và nhận biết thai máy giảm.'],danger,['q2','q3']),
u('nang-day-ron','Nang dây rốn trên siêu âm có ý nghĩa gì?','Cần phân biệt nang thực hoặc giả, thời điểm xuất hiện và bất thường phối hợp.',['cord','third'],'nang dây rốn umbilical cord cyst nang cuống rốn',[
['Nang dây rốn là gì?','Một vùng chứa dịch trong hoặc gần dây rốn. Siêu âm chi tiết giúp đánh giá vị trí, kích thước và mạch máu liên quan.'],
['Có phải cứ nang dây rốn là dị tật?','Không. Một số nang nhỏ đơn độc ở đầu thai kỳ có thể biến mất. Nang tồn tại, nhiều nang hoặc có dấu hiệu phối hợp cần đánh giá kỹ hơn.'],
['Khi nào cần khám chuyên sâu?','Khi nang kéo dài, lớn lên hoặc có bất thường hình thái khác, bác sĩ đánh giá toàn thân thai, dây rốn, dòng máu và tư vấn xét nghiệm phù hợp.']
],['Mang phiếu có mô tả kích thước và vị trí nang.','Khám lại theo lịch khảo sát chuyên sâu, không tự kết luận bệnh di truyền.']),
u('vong-dau-thai-nho','Vòng đầu thai nhỏ hơn tuổi thai: có phải đầu nhỏ bệnh lý?','Một số đo thấp cần được xác nhận và diễn giải cùng hình thái não.',['micro','biometry'],'HC vòng đầu nhỏ microcephaly đầu nhỏ thai',[
['Vòng đầu nhỏ nói lên điều gì?','HC thấp so với tuổi thai có thể do biến thiên cá thể, sai số đo, thai nhỏ toàn thân hoặc bất thường phát triển đầu não. Không thể chẩn đoán chỉ từ một số đo.'],
['Có phải bé sẽ chậm phát triển trí tuệ?','Không thể dự đoán từ HC đơn độc. Cần xu hướng tăng trưởng, mức độ sai lệch, cấu trúc não, tiền sử và nguyên nhân nếu có.'],
['Cần khám gì tiếp?','Đo lại chuẩn, xác nhận tuổi thai; siêu âm thần kinh chuyên sâu và xét nghiệm nhiễm trùng, di truyền hoặc MRI chỉ khi có chỉ định.']
],['Mang số đo HC và biểu đồ tăng trưởng các lần trước.','Hỏi bác sĩ mức độ sai lệch và kế hoạch theo dõi.'],danger,['q2','q3']),
u('vong-dau-thai-lon','Vòng đầu thai lớn: có phải não úng thủy?','Vòng đầu lớn và giãn não thất là hai phát hiện khác nhau.',['biometry','third'],'HC BPD vòng đầu to đầu lớn macrocephaly não úng thủy',[
['Vòng đầu lớn nghĩa là gì?','HC cao so với tuổi thai có thể là đặc điểm gia đình, sai số đo hoặc liên quan bất thường não và xương sọ. BPD còn chịu ảnh hưởng hình dạng đầu.'],
['HC lớn chắc chắn là não úng thủy?','Không. Bác sĩ khảo sát não thất, cấu trúc não và diễn tiến kích thước; giãn não thất có thể gặp cả khi HC chưa lớn.'],
['Có phải mổ lấy thai vì đầu lớn?','Không chỉ dựa trên một chỉ số. Bác sĩ xem mức độ, nguyên nhân, ngôi thai, tình trạng mẹ và tiến triển chuyển dạ để tư vấn.']
],['Đối chiếu tuổi thai và số đo cũ.','Nếu nghi bất thường não, khám chẩn đoán trước sinh chuyên sâu.'],danger,['q2','q3']),
u('hen-sieu-am-lai','Vì sao bác sĩ hẹn siêu âm lại sau vài ngày hoặc vài tuần?','Hẹn lại có thể do hình ảnh chưa đủ hoặc cần theo dõi diễn tiến; không đồng nghĩa có bệnh.',['third','biometry'],'hẹn siêu âm lại chưa nhìn rõ tư thế kiểm tra lại',[
['Tại sao chưa kết luận ngay?','Một số mặt cắt chưa rõ do tư thế, tuổi thai hoặc điều kiện khảo sát. Một số phát hiện cần thời gian để đánh giá diễn tiến.'],
['Hẹn lại tức là bé bất thường?','Không nhất thiết. Cần hỏi rõ mục đích: hoàn tất hình thái, kiểm tra lại một dấu hiệu hay theo dõi tăng trưởng, ối và Doppler.'],
['Có thể chờ đến lần hẹn nếu có dấu hiệu bất thường?','Không. Ra máu, rỉ ối, đau nhiều hoặc thai máy giảm cần đến viện ngay thay vì chờ.']
],['Ghi lại cấu trúc hoặc chỉ số cần kiểm tra lại.','Giữ đúng lịch và mang ảnh, phiếu siêu âm trước.']),
p('tuyen-giap-thai-ky','Rối loạn tuyến giáp trong thai kỳ','Cả suy giáp và cường giáp cần được đánh giá theo tuổi thai, bệnh nền và thuốc.',['thyroid'],'TSH FT4 suy giáp cường giáp Basedow tuyến giáp',[
['Vì sao cần theo dõi tuyến giáp?','Hormon tuyến giáp cần cho sức khỏe mẹ và thai. Bệnh chưa kiểm soát có thể tăng nguy cơ biến chứng thai kỳ.'],
['TSH bất thường là phải dùng thuốc?','Chưa chắc. Mức TSH bình thường khi mang thai khác với lúc chưa có thai. Bác sĩ xem TSH cùng FT4, tuổi thai và tiền sử bệnh, đôi khi thử thêm kháng thể tuyến giáp, rồi mới quyết định có cần thuốc không.'],
['Đang uống thuốc tuyến giáp có cần dừng không?','Không tự dừng hoặc đổi liều. Liều và loại thuốc có thể cần điều chỉnh trong thai kỳ và sau sinh.']
],['Đang uống levothyroxine: gọi bác sĩ ngay khi que thử hai vạch, không đợi lần khám thai đầu. Nhu cầu thuốc thường tăng từ rất sớm nên liều có thể phải tăng.','Giữ lịch xét nghiệm và phối hợp nội tiết–sản khoa.']),
p('u-mat-thai-ky','Ngứa lòng bàn tay, bàn chân: ứ mật thai kỳ','Ngứa không nổi ban, đặc biệt về đêm, cần đánh giá acid mật và chức năng gan.',['chol'],'ứ mật thai kỳ ICP ngứa lòng bàn tay bàn chân acid mật',[
['Ngứa do ứ mật là gì?','Ứ mật thai kỳ có thể gây ngứa nhiều, thường không có ban nguyên phát; lòng bàn tay và chân có thể bị ảnh hưởng.'],
['Men gan bình thường có loại trừ không?','Không. Acid mật và xét nghiệm gan giúp đánh giá; nếu vẫn ngứa, bác sĩ có thể hẹn xét nghiệm lại vì triệu chứng có thể xuất hiện trước bất thường xét nghiệm.'],
['Bé có nguy cơ gì?','Nguy cơ phụ thuộc vào mức acid mật. Dưới 40 µmol/L, nguy cơ cho bé gần như bình thường và thường có thể sinh vào khoảng 40 tuần. Từ 40 đến 99, thường tính sinh ở tuần 38–39. Từ 100 trở lên, nguy cơ thai lưu tăng rõ nên thường tính sinh sớm hơn, khoảng tuần 35–36. Đa thai, tiền sản giật hoặc đái tháo đường có thể làm mốc này sớm hơn.']
],['Ngứa mà da không nổi ban, nhất là ngứa lòng bàn tay, bàn chân hoặc tăng về đêm: đi khám trong ngày để thử acid mật và men gan.','Không tự dùng thuốc hoặc thảo dược giải độc gan.'],'Thai máy giảm, vàng da rõ, đau bụng dữ dội hoặc rất mệt: đến viện ngay.',['q2','q3']),
p('nhiem-khuan-tiet-nieu-thai-ky','Nhiễm khuẩn tiết niệu trong thai kỳ','Có thể không thấy gì hoặc chỉ tiểu buốt. Cần cấy nước tiểu để biết vi khuẩn và uống kháng sinh bác sĩ kê cho thai phụ.',['uti'],'UTI viêm bàng quang viêm thận bể thận cấy nước tiểu',[
['Có thể nhiễm khuẩn dù không tiểu buốt?','Có. Cấy nước tiểu giúp phát hiện vi khuẩn niệu không triệu chứng; thai phụ có thể cần điều trị để giảm nguy cơ viêm thận.'],
['Chỉ uống nhiều nước có khỏi không?','Không thay thế kháng sinh khi có chỉ định. Bác sĩ lựa chọn thuốc dựa trên cấy, mức độ bệnh, tuổi thai và dị ứng.'],
['Dấu hiệu viêm thận là gì?','Sốt, rét run, đau hông lưng, nôn hoặc mệt rõ có thể gợi ý viêm thận bể thận và cần khám khẩn.']
],['Tiểu buốt, tiểu rắt: đi khám trong ngày để thử nước tiểu. Uống hết liệu trình dù đã đỡ, rồi cấy lại nước tiểu sau điều trị để chắc đã hết vi khuẩn.','Dùng thuốc đúng đơn, hỏi lịch kiểm tra lại.'],'Sốt, đau hông lưng, nôn nhiều hoặc choáng: đến viện ngay.'),
p('u-xo-tu-cung-thai-ky','U xơ tử cung khi mang thai','Ảnh hưởng tùy kích thước, vị trí u và liên quan bánh rau, cổ tử cung.',['fibroid'],'u xơ tử cung thai kỳ nhân xơ đau u xơ',[
['U xơ có ảnh hưởng thai không?','Nhiều thai phụ có u xơ vẫn mang thai thuận lợi. Một số vị trí hoặc kích thước có thể liên quan đau, ngôi bất thường hay khó khăn khi sinh.'],
['Có phải mổ lấy u khi có thai?','Hầu như không. Mổ bóc u khi đang mang thai dễ chảy máu nhiều. Bác sĩ chỉ tính đến khi có biến chứng nặng mà thuốc và nghỉ ngơi không giải quyết được. Phần lớn mẹ chỉ cần theo dõi và xử lý u sau sinh nếu còn triệu chứng.'],
['Đau có chắc do u xơ?','Không. Đau bụng có nhiều nguyên nhân sản khoa và ngoại khoa; không tự quy mọi cơn đau cho u.']
],['Theo dõi kích thước và vị trí u khi khám.','Trao đổi kế hoạch sinh dựa trên vị trí u và tình trạng mẹ–thai.']),
p('nang-buong-trung-thai-ky','Nang buồng trứng trong thai kỳ','Đa số nang đơn giản có thể theo dõi; nguy cơ phụ thuộc hình thái, kích thước và triệu chứng.',['ovary'],'u nang buồng trứng nang hoàng thể xoắn phần phụ',[
['Nang ở đầu thai kỳ có phải bệnh?','Một số là nang hoàng thể sinh lý và có thể nhỏ dần. Bác sĩ đánh giá nang đơn giản hay phức tạp, kích thước và dấu hiệu nghi ngờ.'],
['Phát hiện nang có phải phẫu thuật ngay?','Không. Nang không triệu chứng, hình thái lành tính có thể được theo dõi; nang nghi xoắn, vỡ hoặc nghi ác tính cần xử trí chuyên khoa.'],
['Khi nào nghi xoắn nang?','Đau bụng một bên đột ngột, có thể kèm nôn, cần đến viện ngay để loại trừ xoắn và nguyên nhân cấp cứu khác.']
],['Mang mô tả hình thái và kích thước nang.','Hỏi rõ ngày siêu âm lại và ghi kích thước nang mỗi lần khám. Không tự uống thuốc làm tan nang.'],'Đau bụng đột ngột dữ dội, nôn, choáng hoặc ra máu: đi cấp cứu.'),
p('vo-oi-non-pprom','Vỡ ối non trước 37 tuần (PPROM)','Rỉ hoặc vỡ ối trước chuyển dạ và trước 37 tuần cần đánh giá ngay tại viện.',['pprom'],'PPROM vỡ ối non rỉ ối sinh non nhiễm trùng ối',[
['PPROM khác rỉ ối nghi ngờ thế nào?','PPROM là vỡ màng ối trước chuyển dạ và trước 37 tuần. Dịch âm đạo có thể do nước tiểu hoặc dịch tiết; cần khám xác định.'],
['Ối vỡ có phải sinh ngay?','Không phải lúc nào cũng vậy. Nếu mẹ không nhiễm trùng, bé ổn và chưa chuyển dạ, bác sĩ thường theo dõi tại viện để bé lớn thêm, có thể tới tuần 37. Mẹ được dùng kháng sinh khoảng 10 ngày để giảm nhiễm trùng và, khi thai còn non, tiêm thuốc giúp phổi bé trưởng thành. Có nhiễm trùng hoặc bé không ổn thì cần sinh sớm.'],
['Dấu hiệu nhiễm trùng?','Sốt, rét run, đau tử cung, dịch có mùi hôi hoặc thai máy giảm cần báo ngay với đội chăm sóc.']
],['Đến cơ sở sản khoa ngay khi nghi rỉ ối.','Dùng băng sạch, ghi nhận màu dịch; không thụt rửa, không đặt vật vào âm đạo.'],'Nghi vỡ ối dù không có cơn gò: đến viện ngay.',['q2','q3']),
p('thai-qua-ngay-du-sinh','Thai quá ngày dự sinh: khi nào cần sinh?','Ngày dự sinh không phải hạn tuyệt đối, nhưng nguy cơ tăng dần khi thai kéo dài.',['postdate'],'thai quá ngày 40 41 42 tuần khởi phát chuyển dạ',[
['Qua 40 tuần có phải bất thường?','Không nhất thiết. Ngày dự sinh là ước tính, ưu tiên tuổi thai xác định sớm. Nếu đến 41 tuần chưa chuyển dạ, mẹ cần đi khám để chốt ngày sinh, không chờ thêm ở nhà.'],
['Có thể chờ tùy ý đến 42 tuần?','Không nên. Với thai kỳ khỏe mạnh, hướng dẫn NICE của Anh khuyên bàn việc khởi phát chuyển dạ từ 41 tuần, vì chờ lâu hơn làm nguy cơ cho bé tăng dần. Mẹ có tăng huyết áp, đái tháo đường, ít ối hoặc bé chậm lớn thường cần sinh sớm hơn mốc này.'],
['Theo dõi tim thai bình thường có bảo đảm an toàn?','Không tuyệt đối. Theo dõi chỉ phản ánh thời điểm khảo sát; cần tiếp tục chú ý thai máy, cơn gò, rỉ ối.']
],['Xác nhận tuổi thai và lịch khám sau ngày dự sinh.','Cùng bác sĩ thống nhất kế hoạch khởi phát hoặc theo dõi.'],danger,['q3']),
p('giam-tieu-cau-thai-ky','Giảm tiểu cầu trong thai kỳ','Cần phân biệt giảm nhẹ sinh lý với tiền sản giật, bệnh miễn dịch và nguyên nhân khác.',['platelets'],'tiểu cầu thấp thrombocytopenia ITP HELLP',[
['Tiểu cầu thấp có nguy hiểm?','Giảm nhẹ cuối thai kỳ có thể là lành tính, nhưng mức độ, xu hướng và triệu chứng quyết định nguy cơ chảy máu và nguyên nhân.'],
['Chỉ uống thuốc bổ có tăng tiểu cầu không?','Không. Thuốc bổ không làm tăng tiểu cầu nếu nguyên nhân là tiền sản giật hay bệnh miễn dịch. Mẹ cần đo huyết áp, thử lại công thức máu và men gan để tìm nguyên nhân trước.'],
['Có ảnh hưởng gây tê khi sinh?','Có thể. Nếu tiểu cầu từ 70 G/L (70.000/mm³) trở lên, ổn định và không có rối loạn đông máu, gây tê thường vẫn làm được. Từ 50 đến dưới 70, bác sĩ gây mê cân nhắc từng người. Dưới 50 thường tránh gây tê. Mẹ nên gặp bác sĩ gây mê trước ngày sinh.']
],['Mang kết quả công thức máu các lần trước.','Báo tiền sử xuất huyết, bầm tím và thuốc đang dùng.'],'Đau đầu dữ dội, nhìn mờ, đau thượng vị, chảy máu bất thường: đến viện ngay.'),
p('hen-phe-quan-thai-ky','Hen phế quản khi mang thai','Kiểm soát hen tốt giúp bảo vệ mẹ và thai; không tự ngừng thuốc.',['asthma'],'hen suyễn khó thở thuốc hít thai kỳ',[
['Hen có nặng hơn khi mang thai?','Có thể cải thiện, không đổi hoặc nặng hơn. Cơn hen không kiểm soát có thể làm giảm oxy và ảnh hưởng mẹ–thai.'],
['Có cần dừng thuốc hít để bảo vệ thai?','Không tự ngừng thuốc. Nhiều thuốc kiểm soát hen có thể tiếp tục; bác sĩ điều chỉnh theo mức độ bệnh và thai kỳ.'],
['Khi nào cần cấp cứu?','Khó thở tăng, nói không thành câu, tím tái hoặc thuốc cắt cơn không hiệu quả là dấu hiệu cần cấp cứu.']
],['Cùng bác sĩ lập kế hoạch kiểm soát hen và kỹ thuật dùng thuốc hít.','Báo tăng triệu chứng hoặc nhu cầu thuốc cắt cơn.'],'Khó thở dữ dội, tím tái hoặc không đáp ứng thuốc cắt cơn: gọi 115.'),
p('viem-gan-b-thai-ky','Viêm gan B khi mang thai: bảo vệ bé từ lúc sinh','Xác định tình trạng chức năng gan và tải lượng virus để lập kế hoạch dự phòng lây truyền.',['hbv'],'HBsAg HBV DNA viêm gan B thai kỳ HBIG vaccine sơ sinh',[
['HBsAg dương tính có nghĩa gì?','Nghĩa là mẹ đang mang virus viêm gan B. Mẹ cần thử men gan và đo lượng virus trong máu (HBV DNA). Nếu mẹ có HBsAg dương tính, bác sĩ thường cho uống tenofovir từ quý II đến 3 tháng sau sinh, nhất là khi HBV DNA từ 200.000 IU/mL trở lên hoặc HBeAg dương tính.'],
['Mẹ có chắc chắn lây cho con?','Không. Dự phòng đúng giúp giảm nguy cơ. Một số mẹ có tải lượng cao cần thuốc kháng virus theo bác sĩ.'],
['Trẻ cần làm gì sau sinh?','Bé cần hai mũi càng sớm càng tốt, tốt nhất trong 12 giờ đầu: vaccine viêm gan B và globulin miễn dịch (HBIG). Trước ngày sinh, mẹ hỏi bệnh viện có sẵn HBIG không. Sau đó bé tiêm đủ các mũi còn lại và xét nghiệm máu theo lịch bác sĩ nhi hẹn để biết đã được bảo vệ chưa.']
],['Mang kết quả HBsAg và HBV DNA khi khám.','Thông báo cơ sở sinh trước để bảo đảm dự phòng cho trẻ, không tự dừng thuốc.']),
p('lien-cau-nhom-b-gbs','Liên cầu nhóm B (GBS) và dự phòng cho trẻ sơ sinh','GBS có thể cư trú không triệu chứng; kết quả xét nghiệm hỗ trợ quyết định kháng sinh lúc chuyển dạ.',['gbs'],'GBS liên cầu nhóm B cấy âm đạo trực tràng kháng sinh chuyển dạ',[
['GBS dương tính có phải bệnh lây qua đường tình dục?','Không. GBS thường cư trú ở đường tiêu hóa hoặc sinh dục và không nhất thiết gây bệnh cho mẹ. Một số trẻ có thể nhiễm khuẩn quanh lúc sinh.'],
['Có phải uống kháng sinh ngay khi cấy dương tính?','Không thường quy chỉ để loại bỏ tình trạng cư trú; trường hợp nhiễm khuẩn tiết niệu cần xử trí riêng. Bác sĩ chỉ định kháng sinh dự phòng trong chuyển dạ theo kết quả, tiền sử và quy trình địa phương.'],
['Khi nào cần xét nghiệm?','Nhiều chương trình sàng lọc cuối thai kỳ; thời điểm, đối tượng và cách dự phòng theo khuyến cáo tại cơ sở.']
],['Hỏi bác sĩ lịch sàng lọc GBS tại nơi dự sinh.','Mang kết quả khi nhập viện và báo dị ứng kháng sinh.'],danger,['q3']),
p('soi-tiet-nieu-thai-ky','Sỏi đường tiết niệu khi mang thai','Đau hông lưng có thể do sỏi hoặc bệnh khác; cần đánh giá tắc nghẽn và nhiễm khuẩn.',['stone','uti'],'sỏi thận sỏi niệu quản đau quặn thận thai kỳ',[
['Sỏi có biểu hiện gì?','Đau hông lưng lan xuống bẹn, tiểu máu, buồn nôn có thể gặp. Thai kỳ cũng có giãn đường tiết niệu sinh lý, không phải lúc nào giãn là sỏi.'],
['Có tự uống thuốc giảm đau hoặc thuốc tống sỏi được không?','Không. Nhiều thuốc giảm đau như ibuprofen, diclofenac không nên tự dùng khi mang thai, và thuốc tống sỏi chưa chắc an toàn. Mẹ đi khám để siêu âm trước, vì siêu âm không có tia X.'],
['Khi nào cần can thiệp?','Tắc nghẽn kèm nhiễm khuẩn, đau không kiểm soát hoặc ảnh hưởng chức năng thận cần đánh giá chuyên khoa khẩn.']
],['Khám sản và tiết niệu khi đau hông lưng.','Không tự dùng thuốc giảm đau hoặc thuốc nam.'],'Sốt rét run, đau dữ dội, nôn liên tục hoặc tiểu rất ít: đến viện ngay.'),
p('huyet-khoi-thai-ky','Huyết khối tĩnh mạch trong thai kỳ và sau sinh','Đau sưng một chân, khó thở hoặc đau ngực bất thường cần đánh giá khẩn.',['vte'],'DVT VTE thuyên tắc phổi huyết khối chân sau sinh',[
['Vì sao mang thai tăng nguy cơ huyết khối?','Thai kỳ và hậu sản làm tăng xu hướng đông máu, giảm hồi lưu tĩnh mạch; nguy cơ cao hơn ở một số người có bệnh nền, bất động hoặc tiền sử huyết khối.'],
['Sưng chân nào cũng là huyết khối?','Không. Phù hai chân có thể gặp trong thai kỳ; sưng đau rõ một bên, nóng đỏ hoặc khó thở cần đánh giá để loại trừ huyết khối.'],
['Có thể tự uống aspirin dự phòng?','Không. Dự phòng tùy đánh giá nguy cơ; thuốc chống đông đặc hiệu có chỉ định riêng, aspirin không thay thế điều trị huyết khối.']
],['Báo tiền sử huyết khối, bệnh đông máu và bất động.','Trao đổi dự phòng khi nhập viện hoặc sau sinh.'],'Khó thở đột ngột, đau ngực, ho ra máu hoặc ngất: gọi 115. Sưng đau một chân rõ: khám khẩn.'),
];
