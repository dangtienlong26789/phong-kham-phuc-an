import {ninth} from './reading-ninth.mjs';
import {eighth} from './reading-eighth.mjs';
import {seventh} from './reading-seventh.mjs';
import {sixth} from './reading-sixth.mjs';
import {fifth} from './reading-fifth.mjs';
import {fourth} from './reading-fourth.mjs';
import {third} from './reading-third.mjs';
export const second={...third,...fourth,...fifth,...sixth,...seventh,...eighth,...ninth,
'tranh-thai-dai-han':{
 intro:'Que cấy, vòng đồng hay vòng nội tiết phù hợp với mẹ?',
 quick:['Muốn tránh thủ thuật trong buồng tử cung? Mẹ có thể hỏi về que cấy.','Muốn tránh hormone? Vòng đồng là một lựa chọn, nhưng có thể làm kinh nhiều hơn.','Nếu kinh vốn nhiều hoặc đau, hãy hỏi bác sĩ về vòng nội tiết.'],
 groups:['Chọn tiêu chí để so sánh ba phương pháp'],
 myth:'Phải chờ hết hạn mới được tháo?',truth:'Khi muốn có thai hoặc muốn đổi phương pháp, mẹ có thể hẹn tháo sớm. Nếu chưa muốn có thai, hãy bàn kế hoạch chuyển đổi trước ngày tháo.',
 faq:[['Ba phương pháp có hiệu quả ra sao?',4],['Que cấy phù hợp với ai?',0,1,'a0'],['Vòng đồng có ảnh hưởng đến kỳ kinh?',2],['Vòng nội tiết có ưu và nhược điểm gì?',3],['Đang cho bú có thể đặt vòng hoặc cấy que không?','a1'],['Cần kiểm tra gì trước thủ thuật?','a2'],['Khi nào cần dùng thêm bao cao su?','a3'],['Đặt, tháo và kiểm tra lại thế nào?','a4']],
 end:['Nói rõ mong muốn về kinh nguyệt và kế hoạch sinh con.','Mang danh sách thuốc đang dùng đi tư vấn.','Ghi lại tên sản phẩm, ngày đặt và hạn thay.']},
'tram-cam-sau-sinh':{
 intro:'Khi quá mệt để tự xoay xở, mẹ có thể nhờ ai?',
 quick:['Nếu mẹ hoặc bé có nguy cơ bị tổn hại ngay, hãy đến cấp cứu. Nhờ một người lớn ở cạnh mẹ và chăm bé.','Mẹ có thể nói “Em thấy quá sức. Anh ở cạnh em và cùng em đi khám nhé”.','Không cần đợi đủ hai tuần nếu cảm xúc xấu đi hoặc mẹ khó chăm sóc bản thân.'],
 groups:[],myth:'Mẹ chỉ cần cố gắng hơn là sẽ ổn?',truth:'Trầm cảm sau sinh có thể điều trị được. Lắng nghe và nhận giúp một việc cụ thể, như trông bé trong lúc mẹ đi khám, hữu ích hơn lời thúc giục mẹ phải vui lên.',
 faq:[['Buồn sau sinh và trầm cảm khác nhau thế nào?',0,1],['Dấu hiệu nào cho thấy mẹ nên tìm hỗ trợ?',2,4],['Vì sao lú lẫn hoặc nghe tiếng nói lạ cần cấp cứu?',3],['Nếu xuất hiện ý nghĩ đáng sợ, mẹ nên nói với ai?','a4'],['Gia đình có thể giúp ngay hôm nay bằng cách nào?','a0','a1'],['Bác sĩ đánh giá và điều trị ra sao?',5,'a3'],['Sau khi đi khám, mẹ cần theo dõi gì?','a2','a5']],
 end:['Nói với người mẹ tin tưởng ngay hôm nay.','Nhờ người thân cùng đi khám và chia sẻ việc chăm bé.','Khi không bảo đảm an toàn, cần cấp cứu ngay.']},
'tach-co-thang-bung-sau-sinh':{
 intro:'Bụng gồ lên khi ngồi dậy, mẹ có thể tập lại chưa?',
 quick:['Đường gồ giữa bụng có thể gợi ý tách cơ. Chỉ đo bằng ngón tay chưa cho biết mẹ đã sẵn sàng tập nặng hay chưa.','Khi thấy dễ chịu, bắt đầu nhẹ với nhịp thở và đi bộ ngắn.','Nếu đau tăng, bụng gồ rõ hoặc nặng vùng chậu, dừng bài tập và hỏi bác sĩ.'],
 groups:['Chọn mốc hồi phục sau sinh thường hoặc sinh mổ'],
 myth:'Qua sáu tuần là tập lại như trước được?',truth:'Mốc khám sau sinh giúp đánh giá mức hồi phục. Khả năng vận động còn tùy tình trạng vết thương, cơ bụng và sàn chậu của từng mẹ.',
 faq:[['Tách cơ bụng trông như thế nào?',0,1],['Tự kiểm tra tại nhà có giới hạn gì?',2],['Khe cơ có tự thu hẹp không?',3],['Sau sinh mổ cần lưu ý gì khi bắt đầu?',4,5],['Tập thở và đi bộ thế nào?','a0','a1'],['Khi nào có thể tăng độ khó?','a2'],['Ra khỏi giường hoặc bế bé thế nào?','a3'],['Có cần đeo đai bụng?','a4']],
 end:['Tăng mức vận động từ từ.','Chú ý cảm giác đau và sức chịu đựng khi tập.','Mang những khó khăn khi vận động đến buổi khám sau sinh.']},
'danh-gia-sinh-thuong-hay-mo':{
 intro:'Khi nào mẹ biết mình có thể sinh thường?',
 quick:['Khoảng tuần 36–37 là dịp trao đổi về ngôi thai, vị trí bánh nhau và dự kiến cách sinh.','Cân nặng ước tính trên siêu âm chỉ là một phần của đánh giá.','Kế hoạch có thể thay đổi khi chuyển dạ để bảo đảm an toàn cho mẹ và bé.'],
 groups:['Từng mốc bác sĩ đánh giá cách sinh'],
 myth:'Đã hẹn sinh mổ thì cứ chờ đúng ngày?',truth:'Nếu có dấu hiệu chuyển dạ, ra máu, rỉ ối hay thai máy giảm, mẹ cần đến viện ngay và báo cho kíp trực về kế hoạch sinh.',
 faq:[['Có thể dự đoán cách sinh từ đầu thai kỳ không?',0],['Tuần 36–37 nên hỏi bác sĩ những gì?',1,'a0'],['Khi nào có thể dự kiến sinh mổ sớm?',2],['Siêu âm cân nặng có quyết định cách sinh?',3],['Vì sao kế hoạch có thể thay đổi khi chuyển dạ?',4,'a3'],['Từng sinh mổ có thể sinh thường không?',5],['Gần ngày dự sinh mà chưa chuyển dạ thì làm gì?','a2'],['Khi đi sinh cần mang hồ sơ gì?','a1']],
 end:['Hỏi lý do của phương án sinh được đề xuất.','Chuẩn bị hồ sơ thai kỳ và giấy tờ lần mổ trước nếu có.','Biết lúc nào cần đến viện dù chưa tới ngày hẹn.']},
'nghen':{
 intro:'Hôm nay mẹ còn giữ được nước sau khi uống không?',
 quick:['Không giữ được nước hoặc thuốc, tiểu rất ít hay chóng mặt khi đứng? Đi khám ngay.','Nếu vẫn uống được, thử từng ngụm nhỏ và chia bữa ăn.','Ghi lại số lần nôn, lượng nước uống được và lần đi tiểu gần nhất.'],
 groups:['Chọn tình huống gần nhất với mẹ'],
 myth:'Phải nôn đủ một ngày mới cần đi khám?',truth:'Khả năng giữ nước và dấu hiệu mất nước quan trọng hơn việc đếm đủ số giờ. Khi không uống được, mẹ cần được đánh giá ngay.',
 faq:[['Nghén thường kéo dài bao lâu?',0],['Thế nào là nghén nặng?',1],['Vì sao mới nôn sau tuần 16 cần tìm nguyên nhân khác?',2],['Ăn uống thế nào để dễ chịu hơn?','a0','a1','a2'],['Uống sắt làm buồn nôn thì sao?','a3'],['Có thể dùng thuốc chống nôn khi mang thai không?',3],['Khi nào bác sĩ cân nhắc truyền dịch?',4],['Trước khi đi khám nên ghi lại gì?','a4']],
 end:['Uống từng ngụm nếu còn giữ được nước.','Theo dõi lượng nước tiểu và cân nặng.','Đi khám ngay khi có dấu hiệu mất nước.']},
'sang-loc-du-phong-tien-san-giat':{
 intro:'Từ lần khám đầu, mẹ cần hỏi gì về nguy cơ tiền sản giật?',
 quick:['Kể với bác sĩ về bệnh nền và các lần mang thai trước.','Hỏi lịch sàng lọc kết hợp từ 11 tuần đến 13 tuần 6 ngày nếu cơ sở có thực hiện.','Chỉ dùng aspirin dự phòng theo đơn. Dù kết quả nguy cơ thấp, mẹ vẫn cần theo dõi huyết áp.'],
 groups:[],myth:'Sàng lọc nguy cơ cao có nghĩa là đã mắc bệnh?',truth:'Kết quả giúp bác sĩ lên kế hoạch dự phòng và theo dõi. Chẩn đoán cần đánh giá huyết áp cùng triệu chứng và các kiểm tra phù hợp.',
 faq:[['Tiền sản giật ảnh hưởng tới mẹ và con thế nào?',0],['Ai nên được đánh giá nguy cơ ngay từ đầu?',1,'a0'],['Sàng lọc kết hợp quý I gồm những gì?',2],['Nếu đã qua mốc sàng lọc thì sao?',3],['Vì sao bác sĩ kê aspirin và khi nào ngừng?',4,'a1'],['Uống canxi thay aspirin được không?',5,'a3'],['Phù chân có đủ để kết luận tiền sản giật?','a4'],['Sau sàng lọc cần khám lại thế nào?','a2']],
 note:'Chỉ cần một trong hai số chạm ngưỡng. Ví dụ, 165/95 hoặc 145/112 mmHg đều cần cấp cứu ngay.',
 end:['Đánh giá nguy cơ từ lần khám đầu.','Không tự bắt đầu, tăng liều hoặc ngừng aspirin.','Ghi cả hai số huyết áp và mang theo khi khám.']},
'cum-va-sot-thai-ky':{
 intro:'Nghi cúm khi mang thai, mẹ nên làm gì ngay?',
 quick:['Liên hệ bác sĩ sớm khi nghi cúm, kể cả khi chưa sốt.','Đo nhiệt độ và ghi giờ đo. Nếu từ 38°C, đi khám ngay dù đã hạ sốt.','Mang theo vỏ các thuốc đã dùng để kiểm tra thành phần trùng nhau.'],
 groups:['Tra theo nhiệt độ và triệu chứng'],
 myth:'Hạ sốt rồi thì không cần tìm nguyên nhân?',truth:'Thuốc có thể hạ nhiệt độ tạm thời. Nếu đã sốt từ 38°C trong thai kỳ, mẹ vẫn cần đi khám ngay và báo nhiệt độ cao nhất đã đo.',
 faq:[['Những biểu hiện nào gợi ý cúm?',0],['Vì sao cần liên hệ bác sĩ sớm?',1],['Khi nào bác sĩ cân nhắc thuốc kháng virus?',2],['Cần làm gì trong lúc thu xếp đi khám?','a0','a1'],['Dùng thuốc hạ sốt thế nào để tránh trùng hoạt chất?','a2','a3'],['Những thuốc nào không nên tự dùng?','a4']],
 end:['Đo và ghi nhiệt độ cao nhất.','Báo tuổi thai, thời điểm bắt đầu triệu chứng và thuốc đã dùng.','Khó thở, đau ngực hoặc lơ mơ cần đến bệnh viện ngay.']}
};
