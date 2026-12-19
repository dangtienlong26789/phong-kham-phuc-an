import {faqConditionSources,faqConditionArticles} from "./prenatal-faq-conditions.mjs";
import {diagnosticSources,diagnosticPrenatal} from "./prenatal-diagnostics.mjs";
import {nextSources,nextPrenatal} from "./prenatal-placenta-infection-twins.mjs";
import {thoracoSources,thoracoPrenatal} from "./prenatal-thoracoabdominal.mjs";
import {organSources,organPrenatal} from "./prenatal-organs.mjs";
import {prioritySources,priorityPrenatal} from './prenatal-priority.mjs';
export const prenatalSources={
 ntGuide:{title:'ISUOG · Độ mờ da gáy',url:'https://www.isuog.org/clinical-resources/patient-information-series/patient-information-pregnancy-conditions/early-pregnancy/nuchal-translucency-nt.html'},
 bowelGuide:{title:'ISUOG · Ruột tăng âm',url:'https://www.isuog.org/clinical-resources/patient-information-series/patient-information-pregnancy-conditions/abdomen/echogenic-bowel.html'},
 softGuide:{title:'SMFM · Hướng dẫn số 57 về các dấu hiệu đơn độc ở quý II',url:'https://publications.smfm.org/publications/394-society-for-maternal-fetal-medicine-consult-series-57/'}
};
const single='Bác sĩ chỉ gọi là “đơn độc” khi đã khảo sát kỹ hình thái, không thấy dị tật, dấu hiệu khác hoặc thai chậm tăng trưởng.';
const caution='Nếu có thêm bất thường hoặc sàng lọc nguy cơ cao, mẹ nên gặp bác sĩ chẩn đoán trước sinh sớm để được tư vấn về xét nghiệm chẩn đoán. NIPT là xét nghiệm sàng lọc, không khẳng định bệnh.';
function guide(id,title,summary,faq,actions,attention,keywords,refs=['softGuide'],stages=['q2']){
 return {id,title,summary,faq,know:faq.map(x=>x[1]),actions,attention,keywords,refs,stages,cat:'xet-nghiem',urgent:false,related:['sieu-am-hinh-thai','nipt'],sourceDate:'16/12/2026'};
}
export const prenatal=[
guide('do-mo-da-gay-tang','Độ mờ da gáy tăng, mẹ nên làm gì?','Vì sao mẹ vẫn nên đi tư vấn sớm dù NIPT báo nguy cơ thấp?',[
['Số đo này cho biết điều gì?','Ở tuần 11–14, bác sĩ đo lớp dịch dưới da phía sau gáy thai. Cùng một số đo có thể mang ý nghĩa khác nhau tùy chiều dài đầu mông. Mẹ nên nhờ bác sĩ giải thích kết quả theo kích thước của bé.'],
['Liệu em bé có mắc bệnh?','Nhiều bé vẫn phát triển khỏe mạnh. Tuy vậy, độ mờ da gáy tăng có thể liên quan đến bất thường nhiễm sắc thể, một số bệnh di truyền hoặc dị tật tim. Mức tăng và các dấu hiệu đi kèm giúp bác sĩ đánh giá nguy cơ riêng cho bé.'],
['NIPT nguy cơ thấp đã đủ chưa?','NIPT giúp giảm lo ngại về những bất thường được xét nghiệm nhưng không khảo sát hết các bệnh di truyền hay cấu trúc tim. Ngay cả khi siêu âm chưa thấy dấu hiệu nào khác, mẹ vẫn nên được tư vấn di truyền.']],
['Mang phiếu siêu âm có số đo độ mờ da gáy, chiều dài đầu mông và kết quả sàng lọc đến cơ sở chẩn đoán trước sinh trong vài ngày tới.','Hỏi về sinh thiết gai nhau hoặc chọc ối tùy tuổi thai, phạm vi xét nghiệm trên mẫu, lợi ích và rủi ro trước khi quyết định.','Hẹn siêu âm hình thái chi tiết khoảng tuần 18–22 và hỏi bác sĩ khi nào cần siêu âm tim thai chuyên sâu.'],
'Dù lớp dịch giảm ở lần khám sau, mẹ vẫn nên giữ lịch khảo sát hình thái và tim thai đã thống nhất với bác sĩ.','NT tăng khoảng sáng sau gáy dày da gáy',['ntGuide'],['q1']),
guide('xuong-mui-ngan','Xương mũi ngắn hoặc bất sản trên siêu âm','Chưa nhìn rõ xương mũi có khác với xương mũi ngắn không?',[
['Chưa thấy xương mũi có nghĩa là bé không có mũi?','Bác sĩ đang quan sát phần xương của sống mũi. Tư thế bé, mặt cắt và tuổi thai có thể khiến hình ảnh chưa rõ. Xương mũi ngắn nghĩa là đo được nhưng ngắn hơn mức tham chiếu. Bất sản là không thấy phần xương trên mặt cắt đạt yêu cầu.'],
['Vì sao bác sĩ hỏi kết quả sàng lọc?','Đặc điểm này có thể là biến thể ở bé khỏe mạnh, cũng có thể liên quan hội chứng Down. '+single],
['Nếu phát hiện ở quý I thì sao?','Bác sĩ sẽ xem lại tuổi thai, độ mờ da gáy và các dấu hiệu khác. Nếu tư thế chưa thuận lợi, mẹ có thể được hẹn kiểm tra lại. Các lựa chọn dưới đây dành cho dấu hiệu đơn độc ở quý II.']],
['Nếu chưa sàng lọc, trao đổi về NIPT hoặc chọc ối để chẩn đoán tùy mức nguy cơ và mong muốn của gia đình.','Nếu sàng lọc huyết thanh nguy cơ thấp, mẹ có thể chọn dừng đánh giá thêm, làm NIPT hoặc chọc ối sau tư vấn.','Nếu NIPT nguy cơ thấp và dấu hiệu đơn độc, thường không cần xét nghiệm thêm về lệch bội chỉ vì xương mũi.'],
caution,'thiểu sản xương mũi không thấy xương mũi bất sản xương mũi T21',['softGuide'],['q1','q2']),
guide('not-tang-am-trong-tim-thai','Nốt tăng âm trong tim thai có ảnh hưởng đến tim bé?','Một chấm sáng trong buồng tim thường không ảnh hưởng đến hoạt động của tim.',[
['Chấm trắng đó là gì?','Đây là vùng nhỏ phản hồi sóng siêu âm mạnh, thường ở cơ nhú trong tâm thất. Hình ảnh này tự nó không có nghĩa là tim bé bị thủng hay van tim hoạt động bất thường.'],
['Có liên quan đến hội chứng Down không?','Đây là một dấu hiệu được cân nhắc khi đánh giá nguy cơ hội chứng Down ở quý II. '+single],
['Có cần chờ chấm sáng biến mất?','Nếu dấu hiệu đơn độc và sàng lọc huyết thanh hoặc NIPT nguy cơ thấp, đây được coi là biến thể bình thường. Chấm sáng còn thấy ở lần siêu âm sau cũng không làm thay đổi cách xử trí trong tình huống này.']],
['Hỏi bác sĩ đã khảo sát đủ các mặt cắt tim và hình thái toàn thân của bé chưa.','Nếu chưa sàng lọc, trao đổi về nguy cơ hội chứng Down và lựa chọn NIPT hoặc sàng lọc huyết thanh phù hợp tuổi thai.','Nếu đơn độc và sàng lọc nguy cơ thấp, tiếp tục khám thường quy. Không cần siêu âm tim chuyên sâu, siêu âm lại hay kiểm tra sau sinh chỉ vì nốt này.'],
caution,'EIF điểm sáng trong tim nốt sáng thất trái focus tăng âm'),
guide('ruot-tang-am-vang','Ruột tăng âm vang, mẹ cần kiểm tra những gì?','Ngay cả khi NIPT nguy cơ thấp, bác sĩ vẫn cần tìm nguyên nhân khác và theo dõi bé lớn lên.',[
['Vì sao ruột bé sáng trên siêu âm?','Ruột bé có độ sáng tương đương hoặc hơn xương trên hình ảnh đã chỉnh máy phù hợp. Đôi khi đây là hiện tượng thoáng qua. Bác sĩ sẽ kiểm tra lại hình ảnh, các quai ruột và sự phát triển của bé.'],
['Mẹ từng ra máu thì có liên quan không?','Nếu có máu trong buồng ối, bé có thể nuốt máu cùng nước ối khiến ruột trông sáng hơn. Riêng việc mẹ từng ra máu âm đạo chưa đủ để xác định nguyên nhân này.'],
['Vì sao cần kiểm tra thêm sau NIPT?','Khi dấu hiệu đơn độc và sàng lọc nguy cơ thấp, thường không cần đánh giá thêm về lệch bội chỉ vì ruột sáng. Tuy nhiên, NIPT thông thường không loại trừ nhiễm virus CMV, bệnh xơ nang hay vấn đề ở đường tiêu hóa.']],
['Mang các phiếu siêu âm cũ và cho bác sĩ biết nếu mẹ từng ra máu. Nếu chưa sàng lọc, hỏi về đánh giá nguy cơ hội chứng Down.','Trao đổi về đánh giá nhiễm cytomegalovirus (CMV) ở thai và bệnh xơ nang, bao gồm xét nghiệm người mang gen ở bố mẹ khi phù hợp.','Hẹn siêu âm quý III để xem lại ruột và đánh giá tăng trưởng của bé, kể cả khi các xét nghiệm ban đầu thuận lợi.'],
'Nếu kèm giãn quai ruột, dịch trong bụng hoặc bé tăng trưởng chậm, mẹ nên được đánh giá chuyên sâu sớm thay vì chờ tới lịch siêu âm quý III.','ruột tăng âm ruột sáng echogenic bowel CMV CF',['softGuide','bowelGuide']),
guide('gian-be-than-thai-nhi','Giãn bể thận thai nhi, khi nào cần siêu âm lại?','Lịch theo dõi tùy tuổi thai, số đo từng bên và hình ảnh của cả hệ tiết niệu.',[
['Giãn bể thận có phải là suy thận?','Bể thận là nơi nước tiểu tập trung trước khi xuống niệu quản. Bể thận rộng hơn dự kiến không đủ để kết luận suy thận. Nhiều trường hợp nhẹ tự cải thiện, một số liên quan đến cản trở dòng tiểu hoặc trào ngược nước tiểu.'],
['Đọc số đo trên phiếu thế nào?','Mẹ hãy xem số đo đường kính trước sau của từng bể thận cùng tuổi thai lúc đo. Bác sĩ còn xem đài thận, nhu mô thận, niệu quản, bàng quang và lượng nước ối. Hai bé có cùng số đo vẫn có thể cần lịch khám khác nhau.'],
['Có cần chọc ối không?','Nếu giãn đường tiết niệu đơn độc và sàng lọc nguy cơ thấp, thường không cần chọc ối chỉ vì dấu hiệu này. Nếu chưa sàng lọc, mẹ nên hỏi về nguy cơ hội chứng Down và các lựa chọn sàng lọc.']],
['Hỏi bác sĩ bé thuộc nhóm nguy cơ thấp UTD A1 hay nhóm nguy cơ cao hơn UTD A2–3.','Với UTD A1 đơn độc, siêu âm lại từ 32 tuần để quyết định bé có cần theo dõi thận và đường tiểu sau sinh hay không.','Với UTD A2–3, thống nhất lịch siêu âm riêng và kế hoạch khám nhi sau sinh. Mang kết quả siêu âm cuối thai kỳ đến nơi sinh.'],
'Nếu phiếu ghi thiểu ối, bàng quang to bất thường hoặc nhu mô thận bất thường, hãy liên hệ bác sĩ sớm. Không tự chờ đến tuần 32.','ứ nước thận giãn đài bể thận UTD APD hydronephrosis',['softGuide'],['q2','q3']),
guide('nang-dam-roi-mach-mac','Nang đám rối mạch mạc thai nhi có đáng lo?','Điều quan trọng là kết quả khảo sát hình thái và sàng lọc, kể cả khi nang xuất hiện ở cả hai bên.',[
['Nang nằm ở đâu?','Đám rối mạch mạc là mô tạo dịch não tủy trong não thất. Một ít dịch có thể tạo thành túi nhỏ trong mô này. Nang thường tự mất khi thai lớn dần và khác với giãn não thất.'],
['Tại sao bác sĩ nhắc đến hội chứng Edwards?','Nang có thể gặp ở thai có thêm một nhiễm sắc thể số 18, thường kèm bất thường khác. Chỉ thấy nang không đủ để chẩn đoán hội chứng Edwards. '+single],
['Nang có ảnh hưởng đến sự phát triển trí não?','Khi nang đơn độc và sàng lọc nguy cơ thấp, đây là biến thể bình thường. Chưa có bằng chứng cho thấy nang đơn độc ở trẻ có bộ nhiễm sắc thể bình thường gây chậm phát triển trí tuệ.']],
['Hỏi bác sĩ đã khảo sát đủ hình thái của bé chưa. Nếu còn thiếu mặt cắt, quay lại theo hẹn để hoàn tất.','Nếu chưa sàng lọc, trao đổi về nguy cơ trisomy 18 và lựa chọn NIPT hoặc sàng lọc huyết thanh phù hợp tuổi thai.','Khi nang đơn độc và sàng lọc trisomy 18 nguy cơ thấp, không cần siêu âm lại để đợi nang mất hay kiểm tra sau sinh chỉ vì nang.'],
caution,'CPC choroid plexus cyst nang não T18',['softGuide','cpcISUOG'])
];

Object.assign(prenatalSources,{
 leedsNT:{title:'Leeds Teaching Hospitals · Cách đo và theo dõi độ mờ da gáy',url:'https://www.leedsth.nhs.uk/patients/resources/increased-nuchal-translucency-measurement/'},
 fmfNose:{title:'Fetal Medicine Foundation · Khảo sát xương mũi quý I',url:'https://old.fetalmedicine.org/fmf-certification-2/nasal-bone'},
 chopUTD:{title:'CHOP · Phân loại giãn đường tiết niệu',url:'https://www.chop.edu/clinical-pathway/perinatal-urinary-tract-dilation-clinical-pathway'},
 aapUTD:{title:'Hội Nhi khoa Hoa Kỳ · Theo dõi đường tiết niệu trước và sau sinh',url:'https://publications.aap.org/pediatrics/article/156/1/e2025071814/202166/Perinatal-Urinary-Tract-Dilation-Recommendations'}
});
function enrich(id,quick,caption,path,refs,myth,answer,questions){
 const a=prenatal.find(x=>x.id===id);
 a.extra={quick,caption,url:path?'https://www.perinatology.com/ultrasound/'+path:prenatalSources.leedsNT.url,source:path?'Perinatology.com':'Leeds Teaching Hospitals',myth,answer,questions};
 a.refs.push(...refs);
 a.keywords+=' '+[myth,answer,...questions.flat()].join(' ');
}
enrich('do-mo-da-gay-tang',[
 'Nhiều bé vẫn khỏe mạnh. Số đo càng lớn, bác sĩ càng cần tìm kỹ nguyên nhân.',
 'Mang phiếu đo và NIPT đi tư vấn sớm, kể cả khi NIPT nguy cơ thấp.',
 'Giữ lịch siêu âm hình thái và đánh giá tim thai dù lớp dịch đã giảm.'
],'Trên ảnh nghiêng, tìm ký hiệu NT ở khoảng dịch phía sau gáy. NB chỉ xương mũi ở phía trước.','',['leedsNT'],
'NIPT tốt rồi thì có thể bỏ qua độ mờ da gáy tăng?','NIPT chỉ khảo sát một số bất thường. Mẹ hãy hỏi bác sĩ xét nghiệm nào còn hữu ích cho bé và kết quả đó sẽ thay đổi kế hoạch theo dõi ra sao.',[
['3 mm, 3,5 mm và 5 mm khác nhau ra sao?','Ở cùng chiều dài đầu mông, 5 mm gợi ý nguy cơ cao hơn 3,5 mm. Nhiều cơ sở dùng mốc 3,5 mm để chuyển tư vấn chuyên sâu. Với 3 mm, vẫn cần xem số đo nằm ở đâu trên biểu đồ theo kích thước thai. Không thể dùng riêng một con số để dự đoán sức khỏe của bé.'],
['Có phải do mẹ ăn uống hoặc vận động sai?','Số đo này không cho thấy mẹ đã làm gì sai. Đôi khi dịch giảm tự nhiên và không tìm được nguyên nhân. Không có chế độ kiêng ăn nào được chứng minh làm giảm độ mờ da gáy.'],
['Nếu các kiểm tra tiếp theo đều thuận lợi, sau sinh bé sẽ thế nào?','Kết quả chẩn đoán di truyền, siêu âm hình thái và tim thai bình thường là những tín hiệu đáng mừng. Không xét nghiệm nào loại trừ mọi bệnh. Khi sinh, mẹ nên đưa kết quả cho bác sĩ nhi để thống nhất có cần kiểm tra thêm không.'],
['Lần mang thai sau có lặp lại không?','Điều này phụ thuộc nguyên nhân. Nếu đã xác định một bệnh di truyền, hãy mang kết quả đến buổi tư vấn trước lần mang thai tiếp theo để đánh giá nguy cơ riêng của gia đình.']]);
enrich('xuong-mui-ngan',[
 'Chưa thấy rõ xương mũi ở một lần siêu âm sớm chưa đủ để kết luận bất sản.',
 'Hỏi bác sĩ hình ảnh đã đủ rõ chưa và có dấu hiệu nào khác đi kèm không.',
 'Mang kết quả sàng lọc đến lần khám tiếp theo để tránh xét nghiệm không cần thiết.'
],'So sánh hai ảnh nghiêng khuôn mặt. Hãy nhìn đường sáng của xương nằm dưới đường da sống mũi.','hypoplastic-absent-nasal-bone-patient.html',['fmfNose'],
'Uống thêm canxi giúp xương mũi dài ra?','Chưa có bằng chứng bổ sung thêm canxi sẽ làm thay đổi dấu hiệu này. Mẹ tiếp tục dùng các chất bổ sung theo hướng dẫn, không tự tăng liều.',[
['Tuần 11–12 chưa thấy, lần sau có thể thấy không?','Có. Xương có thể hiện rõ hơn khi thai lớn lên. Nếu khám sớm, các dấu hiệu khác thuận lợi và hình ảnh chưa rõ, bác sĩ có thể hẹn khảo sát lại sau khoảng một tuần. Nếu độ mờ da gáy cũng tăng, hãy tư vấn sớm.'],
['Bố mẹ mũi thấp thì con có giống không?','Đặc điểm gia đình và nguồn gốc dân số có thể ảnh hưởng hình dáng mũi. Nhìn mũi bố mẹ không đủ để giải thích kết quả của bé. Bác sĩ cần đối chiếu tuổi thai và hình ảnh trên mặt cắt chuẩn.'],
['Có dự đoán được dáng mũi hoặc khả năng thở sau sinh?','Chiều dài phần xương trên một mặt cắt không dự đoán chính xác dáng mũi sau này. Nếu có nghi ngờ bất thường cấu trúc mặt hoặc đường thở, bác sĩ sẽ khảo sát riêng và lên kế hoạch khám sau sinh.']]);
enrich('not-tang-am-trong-tim-thai',[
 'Một chấm sáng đơn độc thường không ảnh hưởng đến chức năng tim.',
 'Kiểm tra xem bác sĩ đã nhìn đủ các cấu trúc tim và xem kết quả sàng lọc chưa.',
 'Khi đơn độc và sàng lọc nguy cơ thấp, không cần đợi chấm sáng biến mất.'
],'Tìm chấm trắng nhỏ trong buồng tim. Ảnh minh họa giúp mẹ nhận ra vị trí, còn cấu trúc tim cần được đánh giá trên nhiều mặt cắt.','EIF.htm',[],
'Có phải mẹ uống nhiều canxi làm tim con bị vôi hóa?','Chấm sáng có thể liên quan đến một lượng canxi rất nhỏ tại cơ nhú. Đây không phải bằng chứng mẹ thừa canxi hay toàn bộ tim bé bị vôi hóa. Mẹ không cần tự ngừng canxi vì kết quả này.',[
['Nằm ở thất trái, thất phải hay cả hai bên có khác nhau không?','Thường gặp nhất ở thất trái. Vị trí và số chấm không đủ để kết luận bệnh tim. Nếu có nhiều chấm hoặc hình ảnh khác thường, hãy hỏi bác sĩ đã xác nhận đây là nốt tăng âm điển hình và khảo sát đủ hai thất, các van và đường ra của tim chưa.'],
['Gần sinh vẫn còn chấm sáng thì sao?','Nốt có thể mờ dần hoặc còn thấy tới cuối thai kỳ. Nếu đó là nốt điển hình đơn độc và sàng lọc nguy cơ thấp, bé vẫn khám sơ sinh thường quy. Chỉ riêng chấm sáng tồn tại không phải lý do để hẹn khám tim chuyên sâu.'],
['Khi nào cần hỏi thêm về siêu âm tim thai?','Nếu phiếu ghi nghi ngờ dị tật tim hoặc bác sĩ chưa quan sát rõ cấu trúc tim, mẹ cần hỏi lịch kiểm tra bổ sung. Mục tiêu là làm rõ cấu trúc còn nghi ngờ.']]);
enrich('ruot-tang-am-vang',[
 'Ruột sáng có thể chỉ xuất hiện tạm thời. Một ảnh siêu âm chưa cho biết nguyên nhân.',
 'Hỏi về CMV, bệnh xơ nang và kết quả sàng lọc di truyền.',
 'Giữ lịch kiểm tra tăng trưởng quý III kể cả khi ruột bớt sáng.'
],'Vùng được đánh dấu nằm trong bụng bé. Độ sáng thay đổi theo cài đặt máy nên mẹ không cần tự so ảnh chụp điện thoại.','echogenic-bowel-patient-handout.html',[],
'Có phải mẹ ăn món gì làm ruột con sáng lên?','Không có cơ sở để quy kết cho một món ăn. Mẹ không cần kiêng sữa, đổi thực đơn hay dùng thuốc làm sạch ruột vì dấu hiệu này.',[
['Tụ dịch dưới màng đệm có nghĩa là con đã nuốt máu?','Không nhất thiết. Máu tụ dưới màng đệm có thể nằm ngoài buồng ối. Nếu máu thực sự vào nước ối, bé nuốt phải có thể khiến ruột sáng tạm thời. Bác sĩ vẫn cần đánh giá nguyên nhân chảy máu và các khả năng khác.'],
['Ruột sáng có phải tắc ruột?','Chỉ riêng độ sáng chưa chứng minh tắc ruột. Nếu các quai ruột giãn dần, có dịch trong ổ bụng hay bất thường khác, bác sĩ có thể hẹn siêu âm chuyên sâu và trao đổi với bác sĩ nhi trước sinh.'],
['Nếu ruột đã hết sáng, bé còn cần theo dõi không?','Hết tăng âm là tín hiệu thuận lợi. Mẹ vẫn nên cùng bác sĩ xem lại kết quả tìm nguyên nhân và kiểm tra tăng trưởng quý III vì một số bé có thể tăng cân chậm.'],
['Sau sinh có cần xét nghiệm thêm?','Nếu tăng trưởng tốt, các kiểm tra đều thuận lợi và hình ảnh đã trở về bình thường, tiên lượng thường tốt. Nếu còn nghi nhiễm CMV, xơ nang hoặc bất thường đường ruột, hãy báo đội sơ sinh ngay khi nhập viện sinh để lên kế hoạch kiểm tra sớm.']]);
enrich('gian-be-than-thai-nhi',[
 'Nhiều trường hợp nhẹ tự cải thiện. Giãn bể thận không đồng nghĩa với suy thận.',
 'Ghi lại tuổi thai, số đo hai bên, lượng ối và nhóm UTD trên phiếu.',
 'Hỏi lịch khám lại và có cần siêu âm thận cho bé sau sinh không.'
],'Theo đường đi của nước tiểu từ bể thận xuống niệu quản và bàng quang. Phần rộng ở giữa thận là nơi bác sĩ đo.','isolated-pyelectasis.html',['chopUTD','aapUTD'],
'Mẹ uống ít nước đi thì bể thận bé sẽ nhỏ lại?','Không nên tự hạn chế nước hoặc cố uống thật nhiều để thay đổi số đo. Hãy duy trì lượng nước phù hợp theo hướng dẫn chăm sóc thai của mẹ.',[
['Cùng là 6 mm, vì sao tuần 22 và tuần 32 lại khác nhau?','Từ tuần 16 đến hết tuần 27, đường kính từ 4 đến dưới 7 mm có thể thuộc nhóm nguy cơ thấp UTD A1. Từ 28 tuần, khoảng này là 7 đến dưới 10 mm. Vì vậy, 6 mm ở tuần 22 có thể là giãn nhẹ, còn ở tuần 32 thì dưới ngưỡng giãn nếu các cấu trúc khác bình thường.'],
['Bao nhiêu là vừa hoặc nặng?','Từ 7 mm ở tuần 16–27 hoặc từ 10 mm khi đã đủ 28 tuần, bé thuộc nhóm nguy cơ cao hơn UTD A2–3. Bất thường đài thận ngoại vi, nhu mô, niệu quản, bàng quang hoặc thiểu ối không giải thích được cũng có thể làm tăng mức nguy cơ dù số đo nhỏ hơn. Cần đọc cả phiếu để phân loại.'],
['Giãn cả hai bên ở bé trai có đáng lo hơn?','Giãn đường tiết niệu hay gặp ở bé trai. Một nguyên nhân cần loại trừ khi cả hai bên cùng giãn và bàng quang to là van niệu đạo sau gây cản trở dòng tiểu. Giới tính hay số bên giãn riêng lẻ không quyết định tiên lượng.'],
['Bé có cần phẫu thuật không?','Phần lớn trường hợp nhẹ không cần mổ. Nếu giãn tiến triển, bác sĩ nhi sẽ đánh giá đường thoát nước tiểu và chức năng thận trước khi quyết định can thiệp.'],
['Sau sinh bao lâu cần siêu âm thận?','Theo hướng dẫn của Hội Nhi khoa Hoa Kỳ, nếu A1 đã hết trên siêu âm từ 32 tuần và phân loại rõ, thường không cần kiểm tra thêm. Nếu A1 còn tồn tại, thường siêu âm sau 48 giờ và trong 6 tuần đầu. Nếu từng thuộc A2–3, nên kiểm tra trong đợt nằm viện sau sinh, lý tưởng sau 48 giờ. Nghi tắc đường tiểu cần đánh giá ngay, không chờ đủ 48 giờ.']]);
enrich('nang-dam-roi-mach-mac',[
 'Nang là một túi dịch nhỏ trong đám rối mạch mạc. Phần lớn biến mất trước hoặc vào khoảng tuần 28.',
 'Kiểm tra xem hình thái đã được khảo sát đầy đủ và có kết quả sàng lọc trisomy 18 chưa.',
 'Nếu nang đơn độc và sàng lọc nguy cơ thấp, mẹ tiếp tục khám thai thường quy.'
],'Tìm túi dịch nhỏ trong vùng đám rối mạch mạc. Vị trí này giúp phân biệt nang với tình trạng giãn não thất.','Choroid%20Plexus%20Cyst.htm',[],
'Có nang trong đầu nghĩa là bé bị u não?','Nang đám rối mạch mạc điển hình là túi dịch, không phải khối u phá hủy mô não. Mẹ không cần uống thuốc hay thay đổi chế độ ăn để làm nang tan.',[
['Vì sao có nang và khi nào nang hết?','Khi đám rối mạch mạc phát triển, một ít dịch có thể nằm giữa các nếp mô. Đa số nang tự biến mất vào khoảng tuần 28. Đây không phải thời hạn bắt buộc để kết luận bé khỏe hay có bệnh.'],
['Hai bên đều có nang hoặc có nhiều nang thì sao?','Nang có thể ở một hoặc cả hai bên. Số nang và kích thước riêng lẻ không chẩn đoán hội chứng Edwards. Nếu nang rất lớn, hình ảnh không điển hình hoặc kèm giãn não thất, cần bác sĩ xác định lại vị trí và cấu trúc xung quanh.'],
['Nang còn thấy cuối thai kỳ có làm con chậm phát triển?','Nếu bác sĩ xác nhận nang điển hình đơn độc và sàng lọc nguy cơ thấp, việc nang còn hiện diện không tự nó dự báo trí thông minh của bé. Bé vẫn được khám và theo dõi phát triển thường quy sau sinh.']]);

prenatalSources.vmCambridge={title:'Cambridge University Hospitals · Sơ đồ não thất và thông tin cho gia đình',url:'https://www.cuh.nhs.uk/patient-information/ventriculomegaly/'};
const vm=guide('gian-nao-that-ben-thai-nhi','Giãn não thất bên thai nhi có ảnh hưởng đến sự phát triển của bé?','Cách đọc số đo từng bên, những kiểm tra cần trao đổi và kế hoạch theo dõi bé trước và sau sinh.',[
['Bác sĩ đang đo gì trên siêu âm?','Não thất là những khoang chứa dịch não tủy trong não. Bác sĩ đo chiều rộng ở vùng ngã ba của mỗi não thất bên trên mặt cắt chuẩn. Bình thường số đo dưới 10 mm. Nếu một bên từ 10 mm trở lên, bác sĩ sẽ kiểm tra lại và tìm nguyên nhân.'],
['10 mm, 13 mm và 16 mm khác nhau thế nào?','Theo phân nhóm của Hội Y học Bà mẹ và Thai nhi Hoa Kỳ (SMFM), 10–12 mm là giãn nhẹ, 13–15 mm là giãn vừa và trên 15 mm là giãn nặng. Nếu kết quả sát ranh giới, mẹ hãy hỏi bác sĩ cách phân loại sau khi kiểm tra mặt cắt và vị trí đặt thước. Không nên tự làm tròn số đo.'],
['Vì sao não thất giãn?','Đôi khi dịch não tủy lưu thông khó khăn. Bác sĩ cũng tìm các thay đổi ở não hoặc cột sống, dấu hiệu xuất huyết, nhiễm trùng và nguyên nhân di truyền. Nhiều bé giãn nhẹ không tìm thấy nguyên nhân cụ thể.'],
['Con có thể phát triển bình thường không?','Khi đã đánh giá đầy đủ và không phát hiện bất thường khác, bác sĩ gọi là giãn đơn độc. Với giãn nhẹ đơn độc, hơn 90% trẻ sống và phát triển thần kinh bình thường. Với giãn vừa đơn độc, khoảng 75–93% trẻ phát triển thần kinh bình thường. Đây là số liệu theo nhóm. Nếu giãn nặng, tăng dần hoặc có bất thường khác, gia đình cần được tư vấn riêng.']],
['Đặt lịch sớm với đơn vị chẩn đoán trước sinh. Mang các phiếu và hình ảnh cũ để bác sĩ so sánh từng bên, siêu âm hình thái và khảo sát chuyên sâu não, cột sống của bé.',
'Trao đổi về xét nghiệm tìm nhiễm CMV và ký sinh trùng Toxoplasma ngay cả khi mẹ không có triệu chứng. Hỏi bác sĩ về lợi ích và rủi ro của chọc ối để xét nghiệm di truyền.',
'Trước khi về, ghi ngày siêu âm lại, số đo bên trái và bên phải. Lịch kiểm tra tùy tuổi thai, mức độ giãn và dấu hiệu đi kèm. Nếu chưa có lịch, liên hệ nơi khám để hẹn cụ thể.',
'Nếu giãn tăng, mức vừa hoặc nặng, hay có bất thường kèm theo, hãy bàn sớm về nơi sinh và kế hoạch khám sơ sinh.'],
'Mẹ không thể dựa vào cảm giác trong bụng để biết não thất có giãn thêm hay không. Nếu ra máu, rỉ ối, đau bụng tăng, sốt, đau đầu dữ dội, nhìn mờ hoặc thai máy giảm, hãy đến cơ sở sản khoa ngay, không chờ lịch siêu âm.',
'giãn não thất bên thai nhi ventriculomegaly não úng thủy hydrocephalus siêu âm thần kinh thai atrium 10 mm 12 mm 15 mm MRI não thai CMV toxoplasma chọc ối microarray tiên lượng',['vmSMFM','vmISUOG','vmISUOGGuideline','vmCambridge'],['q2','q3']);
vm.sourceDate='17/12/2026';
vm.related.push('nang-dam-roi-mach-mac');
prenatal.push(vm);
enrich(vm.id,[
 'Nếu phiếu ghi 11 mm, bé thuộc nhóm giãn nhẹ. Phần lớn bé phát triển bình thường khi đã kiểm tra đầy đủ và xác nhận giãn đơn độc.',
 'Hẹn siêu âm thần kinh thai chuyên sâu và hỏi về xét nghiệm tìm nguyên nhân, kể cả khi NIPT nguy cơ thấp.',
 'Ghi số đo từng bên và ngày tái khám để biết tình trạng giảm, ổn định hay tăng.'
],'Trên sơ đồ, mẹ tìm hai khoang chứa dịch bên trong não. Số đo ghi trên phiếu là chiều rộng một phần của mỗi khoang, không phải kích thước cả đầu bé.','',[],
'Có phải do mẹ uống nhiều nước? Kiêng nước có giúp con không?','Lượng nước mẹ uống không quyết định bề rộng não thất của bé. Chưa có chế độ ăn, tư thế nằm hay thực phẩm bổ sung nào được chứng minh làm nhỏ não thất. Mẹ không nên hạn chế nước hoặc tự dùng thuốc.',[
['Giãn não thất có phải là não úng thủy?','Không phải lúc nào cũng vậy. Giãn não thất mô tả hình ảnh khoang dịch rộng hơn bình thường. Não úng thủy liên quan đến tích tụ dịch não tủy bất thường. Bác sĩ cần xem cấu trúc não, vòng đầu và diễn biến qua nhiều lần khám để phân biệt.'],
['Một bên 11 mm, bên kia 8 mm có đáng lo hơn giãn cả hai bên không?','Trong ví dụ này, chỉ một bên giãn nhẹ. Một hay hai bên chưa đủ để dự báo sự phát triển của bé. Điều quan trọng là mức độ giãn, có tăng lên không và kết quả khảo sát các cấu trúc khác.'],
['Lần trước 10 mm, lần này 10,5 mm có phải nặng lên?','Chênh lệch nhỏ có thể do góc đo hoặc vị trí đặt thước. Hãy mang cả hai hình để bác sĩ so sánh cùng bên trên mặt cắt chuẩn. Nếu số đo tăng rõ qua các lần khám, bác sĩ có thể hẹn theo dõi sát hơn.'],
['Nếu lần sau dưới 10 mm, có thể dừng theo dõi chưa?','Giãn nhẹ có thể tự giảm. Số đo trở về bình thường là tín hiệu thuận lợi. Mẹ vẫn nên cùng bác sĩ xem lại kết quả tìm nguyên nhân và thống nhất lịch tiếp theo trước khi bỏ một lần hẹn.'],
['NIPT nguy cơ thấp rồi, vì sao vẫn được tư vấn chọc ối?','NIPT sàng lọc một số bất thường nhiễm sắc thể. Xét nghiệm microarray trên mẫu nước ối có thể tìm thêm những đoạn vật chất di truyền bị mất hoặc lặp mà NIPT thường quy không phát hiện. Bác sĩ sẽ giải thích giới hạn, rủi ro và ý nghĩa của từng kết quả để gia đình quyết định.'],
['Có cần chụp cộng hưởng từ não thai (MRI) không?','MRI có thể giúp xem thêm vỏ não hoặc vùng khó quan sát trên siêu âm. Nếu đã siêu âm thần kinh chuyên sâu đầy đủ, MRI có thể cung cấp ít thông tin bổ sung hơn. Mẹ nên hỏi bác sĩ còn điểm nào cần làm rõ và thời điểm chụp phù hợp.'],
['Có phải sinh sớm hoặc sinh mổ không?','Giãn nhẹ hoặc vừa đơn độc thường không làm thay đổi thời điểm và cách sinh. Bác sĩ sẽ dựa vào các chỉ định sản khoa. Nếu đầu bé to nhiều hoặc cần chăm sóc chuyên sâu ngay sau sinh, gia đình nên thống nhất kế hoạch với bác sĩ sản và nhi.'],
['Sau sinh cần theo dõi những gì?','Mang kết quả trước sinh cho bác sĩ nhi khi bé chào đời. Tùy diễn biến, bé có thể cần siêu âm qua thóp hoặc khám thần kinh. Khi tái khám, bác sĩ theo dõi vòng đầu, trương lực cơ, vận động, thính giác, thị giác và các mốc phát triển để hỗ trợ sớm nếu cần.']]);
vm.extra.url=prenatalSources.vmCambridge.url;
vm.extra.source='Cambridge University Hospitals';

Object.assign(prenatalSources,prioritySources);
prenatal.push(...priorityPrenatal);

Object.assign(prenatalSources,organSources);
prenatal.push(...organPrenatal);

Object.assign(prenatalSources,thoracoSources);
prenatal.push(...thoracoPrenatal);

Object.assign(prenatalSources,nextSources);
prenatal.push(...nextPrenatal);

Object.assign(prenatalSources,diagnosticSources);
prenatal.push(...diagnosticPrenatal);

Object.assign(prenatalSources,faqConditionSources);
prenatal.push(...faqConditionArticles);
