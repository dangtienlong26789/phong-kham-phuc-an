import {articles} from '../content/knowledge-data.mjs';
import {doctorQuestions} from '../content/doctor-questions.mjs';
// Đoạn cảnh báo có lời khuyên đi khám hay chỉ là lưu ý chung?
export const mustSee=x=>/115|cấp cứu|đánh giá (ngay|khẩn|sớm)|(khám|viện|khoa|y tế|bác sĩ|điều trị|115) (ngay|sớm|trong ngày)|cần (được )?(đánh giá|khám|liên hệ|đi khám)/i.test(x);
const prompts={
 'nghet-mui-viem-mui-khi-mang-thai':['Nghẹt mũi, hắt hơi: do dị ứng, cảm lạnh hay do mang thai?','Nguyên nhân nghẹt mũi của tôi là gì?','Tôi có thể dùng loại thuốc xịt mũi nào, trong mấy ngày?','Khi nào tôi cần khám tai mũi họng?'],
 'do-mo-da-gay-tang':['NIPT nguy cơ thấp nhưng độ mờ da gáy tăng, mẹ cần hỏi gì?','Số đo này được đánh giá thế nào theo chiều dài đầu mông?','Ở tuổi thai hiện tại, gia đình còn những lựa chọn xét nghiệm nào?','Khi nào cần kiểm tra hình thái và tim thai?'],
 'xuong-mui-ngan':['Chưa thấy rõ xương mũi, mẹ cần xem thêm thông tin nào trên phiếu?','Tuổi thai và góc quan sát có ảnh hưởng đến kết quả không?','Bác sĩ có thấy dấu hiệu nào khác không?','Kết quả sàng lọc của mẹ ảnh hưởng thế nào đến bước tiếp theo?'],
 'not-tang-am-trong-tim-thai':['Chấm sáng trong tim có ảnh hưởng đến hoạt động của tim bé không?','Các cấu trúc tim đã được quan sát đầy đủ chưa?','Chấm sáng có phải là dấu hiệu duy nhất không?','Với kết quả sàng lọc của mẹ, có cần kiểm tra thêm không?'],
 'ruot-tang-am-vang':['Ruột bé sáng trên siêu âm, vì sao cần xem cả quá trình thai kỳ?','Ngoài ruột sáng, bé có dấu hiệu nào khác không?','Bác sĩ cần biết gì về những lần ra máu và xét nghiệm trước đây?','Lần tới cần đánh giá sự tăng trưởng của bé khi nào?'],
 'gian-be-than-thai-nhi':['Bể thận giãn bao nhiêu và ở tuần thai nào?','Bể thận bên nào giãn và mỗi bên đo được bao nhiêu?','Nhu mô thận, bàng quang và lượng nước ối thế nào?','Khi nào siêu âm lại và sau sinh bé có cần kiểm tra không?'],
 'nang-dam-roi-mach-mac':['Nang đám rối mạch mạc có ảnh hưởng đến sự phát triển của bé không?','Bác sĩ đã khảo sát đủ các cơ quan của bé chưa?','Nang có đi kèm dấu hiệu nào khác không?','Với kết quả sàng lọc hiện tại, mẹ cần làm gì tiếp?'],
 'gian-nao-that-ben-thai-nhi':['Não thất bên giãn nhẹ, mẹ cần so sánh điều gì giữa hai lần khám?','Mỗi bên đo được bao nhiêu và có thay đổi so với lần trước không?','Cần khảo sát thêm gì để tìm nguyên nhân?','Khi nào tái khám và cần chuyển kết quả nào cho bác sĩ nhi?']
};
export const ninth=Object.fromEntries(articles.filter(a=>a.extra).map(a=>{
 const own=doctorQuestions[a.id];
 const [intro,...end]=own?[own[0]??a.extra.prompts[0],...own.slice(1)]:prompts[a.id]??a.extra.prompts;
 const {quick,myth,answer,questions}=a.extra;
 return [a.id,{intro,end,quick,myth,truth:answer,heading:a.extra.heading||(mustSee(a.attention)?'Khi nào cần đi khám?':'Lưu ý khi theo dõi'),faq:questions}];
}));
