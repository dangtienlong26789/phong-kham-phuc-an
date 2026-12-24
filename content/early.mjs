export const earlySources={
 earlyAsa:{title:'UCLH · Aspirin trong thai kỳ và lưu ý khi ra máu',url:'https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/aspirin-pregnancy'},
 earlyTest:{title:'NHS · Cách thử thai và đọc kết quả',url:'https://www.nhs.uk/pregnancy/trying-for-a-baby/doing-a-pregnancy-test/'},
 earlyScan:{title:'University Hospitals Birmingham · Siêu âm sớm sau điều trị hỗ trợ sinh sản',url:'https://www.uhb.nhs.uk/services/fertility/early-pregnancy/'},
 earlyVitamins:{title:'NHS · Acid folic và vitamin trong thai kỳ',url:'https://www.nhs.uk/pregnancy/keeping-well/pregnancy-vitamins-and-supplements/'},
 earlyPain:{title:'RCOG · Ra máu hoặc đau trong những tháng đầu thai kỳ',url:'https://www.rcog.org.uk/for-the-public/browse-our-patient-information/bleeding-andor-pain-in-early-pregnancy/'},
 earlyNice:{title:'NICE NG126 · Siêu âm và theo dõi hCG khi chưa xác định vị trí thai',url:'https://www.nice.org.uk/guidance/ng126/resources/ectopic-pregnancy-and-miscarriage-diagnosis-and-initial-management-pdf-66141662244037#page=21'},
 earlyEctopic:{title:'RCOG · Thai ngoài tử cung',url:'https://www.rcog.org.uk/for-the-public/browse-our-patient-information/ectopic-pregnancy/'},
 earlySigns:{title:'NHS · Triệu chứng thai ngoài tử cung',url:'https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/'},
 earlyCare:{title:'NHS · Các phương án xử trí thai ngoài tử cung',url:'https://www.nhs.uk/conditions/ectopic-pregnancy/treatment/'},
 earlySch:{title:'Chelsea and Westminster Hospital NHS · Tụ máu dưới màng đệm',url:'https://www.chelwest.nhs.uk/your-visit/patient-leaflets/womens-services/subchorionic-haematoma'}
};
const emergency='Nếu đau bụng dữ dội hoặc tăng nhanh, đau chóp vai, ra máu nhiều, choáng hoặc ngất, hãy gọi 115 hoặc đến khoa Cấp cứu ngay. Không tự lái xe và không chờ đến lịch hẹn.';
const article=(id,cat,title,summary,questions,actions,attention,refs,keywords,related)=>({
 id,cat,title,summary,stages:['q1'],questions,know:questions.map(pair=>pair[1]),actions,attention,refs,keywords,related,urgent:true,sourceDate:'16/12/2026',emergency
});
export const early=[
article('thu-thai-hai-vach','hoi-dap','Thử thai hai vạch, khi nào nên đi khám?',
'Khi que thử dương tính, mẹ có thể liên hệ cơ sở sản khoa ngay để đặt lịch. Thời điểm cần khám phụ thuộc vào triệu chứng, tiền sử và ngày kinh cuối.',
[
['Vạch thứ hai mờ có tính không?','Nếu vạch kiểm tra xuất hiện và vạch thứ hai có màu hiện trong khoảng thời gian hướng dẫn, kết quả thường là dương tính. Đừng đọc lại que đã để quá lâu. Nếu không có vạch kiểm tra, hãy thử lại bằng que mới. Độ đậm của vạch không cho biết thai nằm ở đâu hoặc phát triển ra sao.'],
['Vừa trễ kinh vài ngày, có cần siêu âm ngay?','Nếu mẹ khỏe, không đau, không ra máu và không có yếu tố nguy cơ, có thể trao đổi với bác sĩ về lần siêu âm sớm vào khoảng 6–7 tuần. Tuổi thai tính từ ngày đầu kỳ kinh cuối, không tính từ ngày thử que. Ví dụ, với vòng kinh đều 28 ngày, trễ kinh một tuần thường tương ứng khoảng 5 tuần thai. Nếu kinh không đều, mốc này có thể sai lệch.'],
['Ai nên liên hệ bác sĩ sớm hơn?','Nếu từng có thai ngoài tử cung, phẫu thuật vòi tử cung, đang đặt vòng mà thử thai dương tính hoặc vừa điều trị hiếm muộn, hãy liên hệ bác sĩ ngay khi biết có thai để lên lịch kiểm tra vị trí thai. Sau chuyển phôi hoặc tiêm thuốc chứa hCG, làm xét nghiệm đúng lịch của trung tâm hỗ trợ sinh sản.'],
['Lần khám đầu có nhất thiết thấy hoạt động tim thai?','Không. Siêu âm quá sớm có thể chưa thấy phôi hoặc hoạt động tim. Bác sĩ sẽ dựa vào hình ảnh, số đo và triệu chứng để hẹn siêu âm lại. Nếu còn chưa thấy thai trong buồng tử cung, cần có kế hoạch theo dõi riêng.']
],
['Ghi ngày đầu kỳ kinh cuối, độ dài chu kỳ, ngày thử que và triệu chứng. Mang theo danh sách thuốc, tiền sử thai nghén và giấy chuyển phôi nếu có.',
'Với người có nguy cơ thông thường, bổ sung acid folic 400 microgam mỗi ngày đến hết 12 tuần đầu. Kiểm tra hàm lượng trong vitamin đang dùng để tránh uống trùng. Hỏi bác sĩ nếu đã được chỉ định liều khác.',
'Trao đổi sớm về thuốc đang điều trị. Không tự ngừng thuốc kê đơn hoặc tự mua thuốc “giữ thai”.'],
'Đau bụng, nhất là đau lệch một bên, hoặc ra máu dù ít đều cần được tư vấn và đánh giá trong ngày. Đừng chờ đủ 6–7 tuần mới đi khám.',
['earlyTest','earlyScan','earlyPain','earlyEctopic','earlyVitamins'],'que thử 2 vạch chậm kinh trễ kinh khám thai lần đầu tim thai IVF',['beta-hcg','thai-chua-ro-vi-tri','folic','xet-nghiem-ban-dau']),
article('beta-hcg','xet-nghiem','Xét nghiệm Beta-hCG cho biết điều gì?',
'Một kết quả β-hCG cho biết nồng độ hormone tại thời điểm lấy máu. Muốn biết vị trí và diễn tiến của thai, bác sĩ cần đối chiếu với siêu âm và triệu chứng.',
[
['Que thử và xét nghiệm máu khác nhau thế nào?','Que thử nước tiểu thường trả lời có phát hiện hCG hay không. Xét nghiệm máu định lượng β-hCG cho biết một con số. Hormone này do mô sẽ phát triển thành nhau thai sản xuất. Nó có thể xuất hiện cả khi thai làm tổ ngoài tử cung.'],
['Có cần xét nghiệm liên tục sau hai vạch?','Không phải ai cũng cần. Bác sĩ có thể chỉ định khi mẹ đau bụng, ra máu, siêu âm chưa rõ vị trí thai hoặc đang theo dõi sau điều trị. Khi siêu âm đã xác định rõ thai trong tử cung và có hoạt động tim, thường không cần xét nghiệm lặp lại chỉ để kiểm tra thai có lớn không.'],
['Vì sao bác sĩ hẹn sau khoảng 48 giờ?','Khi chưa xác định được vị trí thai, hai mẫu máu cách nhau khoảng 48 giờ giúp bác sĩ chọn bước tiếp theo. Ví dụ, nếu lấy mẫu lúc 8 giờ sáng thứ Hai, mốc 48 giờ là khoảng 8 giờ sáng thứ Tư. Hãy giữ đúng giờ hẹn, không tự xét nghiệm hằng ngày.'],
['Có bắt buộc tăng gấp đôi?','Không có quy tắc mọi thai bình thường đều tăng gấp đôi sau 48 giờ. Tốc độ tăng còn phụ thuộc nồng độ ban đầu. Tăng tốt vẫn chưa loại trừ thai ngoài tử cung. Tăng chậm, gần như đứng yên hoặc giảm cần được bác sĩ đánh giá cùng hình ảnh siêu âm.'],
['Có thể tra bảng để biết tuổi thai hoặc song thai?','Khoảng hCG của các tuần thai chồng lấp rất rộng. Một trị số cao không đủ để kết luận song thai. Cũng không nên lấy một ngưỡng hCG cố định để tự kết luận thai ngoài tử cung khi chưa thấy túi thai.']
],
['Lưu phiếu có ngày giờ lấy mẫu, kết quả và đơn vị. Nếu thuận tiện, làm các lần xét nghiệm tại cùng một cơ sở để dễ so sánh.',
'Báo bác sĩ nếu vừa tiêm hCG trong điều trị hiếm muộn hoặc mới trải qua một lần mất thai. Những điều này có thể ảnh hưởng đến kết quả.',
'Hỏi rõ lịch siêu âm, nơi nhận kết quả và số liên hệ nếu có triệu chứng mới.'],
'Nếu mới đau bụng, đau tăng hoặc ra máu, hãy đi khám ngay cả khi lần xét nghiệm gần nhất cho thấy hCG tăng tốt hay đang giảm.',
['earlyNice','earlyPain','earlyTest','earlyEctopic'],'beta hcg bhcg βhCG xét nghiệm máu tăng chậm giảm gấp đôi 48 giờ',['thai-chua-ro-vi-tri','thai-ngoai-tu-cung','thu-thai-hai-vach']),
article('thai-chua-ro-vi-tri','xet-nghiem','“Thai chưa vào tử cung” nghĩa là gì?',
'Que thử dương tính nhưng siêu âm chưa thấy thai trong tử cung có thể do còn quá sớm. Điều cần làm là xác định lịch kiểm tra tiếp theo và biết khi nào phải trở lại bệnh viện ngay.',
[
['Có phải cứ chờ là thai sẽ vào tử cung?','Không thể khẳng định như vậy. Nếu thử thai dương tính mà siêu âm đầu dò chưa xác định được thai ở trong hay ngoài tử cung, bác sĩ gọi đây là thai chưa rõ vị trí (PUL). Đây là mô tả tạm thời. Thai đã làm tổ ngoài tử cung không thể tự di chuyển vào buồng tử cung.'],
['Có những khả năng nào?','Một là thai trong tử cung còn quá nhỏ để thấy, nhất là khi rụng trứng muộn. Hai là thai đã ngừng phát triển hoặc sảy rất sớm và hCG chưa hết. Ba là thai ngoài tử cung. Cả ba tình huống đều có thể cho kết quả thử thai dương tính.'],
['Siêu âm đầu dò có ảnh hưởng đến thai không?','Đầu dò được đặt trong âm đạo, không đưa vào buồng tử cung. Phương pháp này thường giúp quan sát thai sớm rõ hơn siêu âm qua bụng và không làm tăng nguy cơ sảy thai.'],
['Khi nào cần kiểm tra lại?','Nếu tình trạng ổn định, bác sĩ thường hẹn kiểm tra β-hCG sau khoảng 48 giờ. Khi mức tăng gợi ý thai đang phát triển, có thể hẹn siêu âm đầu dò sau 7–14 ngày hoặc sớm hơn tùy kết quả. Nếu diễn tiến chưa phù hợp, mẹ có thể cần khám lại sớm hơn nhiều. Không tự chờ 1–2 tuần khi chưa có kế hoạch cụ thể.'],
['Hết ra máu rồi có thể thôi theo dõi không?','Chưa nên. Ngay cả khi ra máu giống kỳ kinh hoặc hCG đang giảm, vẫn cần làm theo kế hoạch đến khi bác sĩ xác định vị trí thai hoặc xác nhận thai kỳ đã kết thúc an toàn.']
],
['Trước khi về, ghi lại ba việc gồm ngày giờ xét nghiệm, ngày xem lại kết quả và nơi cấp cứu gần nhất. Nếu chưa có lịch, liên hệ cơ sở vừa khám ngay trong ngày.',
'Mang theo phiếu siêu âm và tất cả kết quả hCG. Báo ngay cho bác sĩ khi đau mới xuất hiện, ra máu hoặc triệu chứng thay đổi.'],
'Trong thời gian chưa rõ vị trí thai, triệu chứng mới quan trọng hơn một kết quả hCG trước đó. Đau một bên hoặc đau tăng cần khám ngay, kể cả khi không ra máu.',
['earlyNice','earlyPain','earlyEctopic'],'thai chưa vào tử cung chưa thấy túi thai siêu âm đầu dò PUL thai không rõ vị trí',['beta-hcg','thai-ngoai-tu-cung','ra-mau'])
];
early.push(
article('thai-ngoai-tu-cung','benh-ly','Thai ngoài tử cung và những dấu hiệu cảnh báo',
'Đau bụng dưới lệch một bên hoặc ra máu bất thường khi có khả năng mang thai cần được khám ngay. Thai ngoài tử cung có thể gây chảy máu trong ổ bụng dù âm đạo chỉ ra rất ít máu.',
[
['Thai ngoài tử cung là gì?','Thai làm tổ bên ngoài buồng tử cung, thường ở vòi tử cung. Khi thai lớn lên, vòi tử cung có thể vỡ và gây mất máu nhanh. Phát hiện sớm giúp bác sĩ lựa chọn cách điều trị an toàn hơn.'],
['Dấu hiệu nào dễ bị bỏ qua?','Mẹ có thể chỉ thấy một ít máu nâu, ra máu khác kỳ kinh thường lệ, đau âm ỉ một bên, đau khi đi ngoài hoặc cảm giác tức vùng hậu môn. Một số người ban đầu không có triệu chứng. Nếu có khả năng mang thai, đừng đợi que thử hiện rõ hai vạch mới đi khám khi có dấu hiệu nghi ngờ.'],
['Vì sao đau vai cũng cần lưu ý?','Đau chóp vai là cảm giác đau lạ ở nơi vai tiếp giáp cánh tay. Máu trong ổ bụng có thể kích thích cơ hoành và gây đau lan lên vai. Đặc biệt khi kèm đau bụng hoặc choáng, cần cấp cứu ngay.'],
['Ai có nguy cơ cao hơn?','Nguy cơ tăng nếu từng có thai ngoài tử cung, viêm vùng chậu, phẫu thuật vòi tử cung hoặc điều trị hỗ trợ sinh sản. Đặt vòng làm giảm khả năng mang thai nói chung. Nếu đang đặt vòng mà que thử dương tính, mẹ đi khám trong ngày để siêu âm tìm vị trí thai. Không có yếu tố nguy cơ vẫn có thể gặp tình trạng này.'],
['Đi khám sẽ được kiểm tra thế nào?','Bác sĩ đánh giá mạch, huyết áp, triệu chứng, siêu âm đầu dò và xét nghiệm khi cần. Nếu chưa thấy rõ vị trí thai và mẹ ổn định, có thể cần nhiều lần đánh giá. Nếu nghi chảy máu trong, việc cấp cứu được ưu tiên ngay.'],
['Có phải trường hợp nào cũng cần mổ?','Một số trường hợp ổn định đủ điều kiện theo dõi sát hoặc dùng thuốc methotrexate theo chỉ định chuyên khoa. Các trường hợp khác cần phẫu thuật, đặc biệt khi có dấu hiệu vỡ hoặc mất máu. Theo dõi cũng là một kế hoạch điều trị có lịch kiểm tra cụ thể.']
],
['Nếu đang đau hoặc ra máu, đến cơ sở có cấp cứu sản phụ khoa. Nói rõ khả năng có thai, vị trí đau, thời điểm bắt đầu và tiền sử thai ngoài tử cung nếu có.',
'Sau điều trị, tái khám và xét nghiệm đúng lịch. Khi có đau tăng hoặc choáng, đi cấp cứu kể cả khi hCG đã giảm.',
'Ở lần có thai tiếp theo, báo bác sĩ ngay khi thử thai dương tính để được hẹn siêu âm sớm xác định vị trí thai.'],
'Đừng chờ ra máu nhiều mới đi viện. Nếu thấy lả người, da tái, đau bụng đột ngột hoặc đau chóp vai, hãy gọi 115 và nhờ người ở bên cạnh.',
['earlySigns','earlyEctopic','earlyCare','earlyNice'],'thai ngoài tử cung chửa ngoài dạ con đau một bên đau vai ngất vỡ vòi trứng methotrexate',['thai-chua-ro-vi-tri','beta-hcg','ra-mau']),
article('tu-dich-duoi-mang-dem','benh-ly','Tụ dịch dưới màng đệm: mẹ bầu cần biết và chú ý điều gì?',
'Phần lớn khối tụ máu dưới màng đệm tự nhỏ dần và thai vẫn tiếp tục phát triển. Bác sĩ sẽ đánh giá cùng lúc hình ảnh thai, vị trí và kích thước khối tụ, mức độ đau và ra máu.',
[
['“Tụ dịch” trên phiếu siêu âm là gì?','Trong thai kỳ sớm, cụm từ này thường chỉ một vùng máu tụ giữa màng bao quanh túi thai và thành tử cung. Một số phiếu ghi “tụ máu dưới màng đệm” hoặc “tụ dịch cạnh túi thai”. Mẹ có thể ra máu đỏ, nâu, đôi khi có cục máu hoặc chỉ tình cờ phát hiện khi siêu âm.'],
['Có phải do mẹ đi lại nhiều?','Thường không xác định được nguyên nhân chính xác. Một vùng nhỏ của màng đệm có thể tách khỏi thành tử cung làm máu tụ lại. Mẹ không nên tự trách mình vì đã đi bộ, đi làm hay sinh hoạt bình thường.'],
['Khối tụ bao nhiêu milimét thì nguy hiểm?','Không có một số đo duy nhất dự báo được kết quả thai kỳ. Cùng một chiều dài nhưng khối tụ mỏng và khối tụ dày có thể rất khác nhau. Bác sĩ còn xem tỷ lệ so với túi thai, vị trí, tuổi thai và sự phát triển của phôi. Khối tụ lớn hoặc ra máu kéo dài thì bác sĩ thường hẹn siêu âm lại sớm hơn. Mẹ hỏi rõ ngày hẹn trước khi ra về.'],
['Ra máu nâu có nghĩa là khối tụ đang hết?','Máu nâu có thể là máu cũ thoát ra ngoài. Màu máu không cho biết khối tụ đã tan hay thai có ổn định hay không. Nếu máu tăng, xuất hiện đau hoặc thấy mệt lả, đừng chờ đến buổi siêu âm tiếp theo.'],
['Có cần nằm bất động hoặc kiêng quan hệ?','Chưa có bằng chứng nằm bất động giúp khối tụ tan nhanh hoặc ngăn sảy thai. Khi ổn định, mẹ thường vẫn có thể sinh hoạt nhẹ nhàng. Nếu đang ra máu, tạm tránh gắng sức, vận động mạnh và hỏi bác sĩ về thời điểm quan hệ trở lại. Không áp dụng một thời gian kiêng cố định cho mọi trường hợp.'],
['Có thuốc nào làm tan khối tụ không?','Chưa có thuốc được chứng minh làm tan khối tụ. Progesterone có thể được bác sĩ cân nhắc khi siêu âm xác nhận thai trong tử cung, mẹ đang ra máu và từng sảy thai. Chỉ riêng hình ảnh tụ dịch chưa đủ để quyết định dùng thuốc.']
],
['Khi ra máu, dùng băng vệ sinh để theo dõi lượng máu, số lần thay băng, cục máu và mức đau. Liên hệ cơ sở sản khoa trong ngày nếu mới ra máu, kể cả khi đã biết có khối tụ.',
'Nếu đang dùng aspirin hoặc thuốc chống đông, liên hệ ngay bác sĩ kê đơn hoặc đơn vị sản khoa khi ra máu để được hướng dẫn trước liều tiếp theo. Không tự dùng aspirin để điều trị khối tụ.',
'Hỏi bác sĩ xem có cần siêu âm lại và khi nào. Nếu thai phát triển phù hợp và triệu chứng đã hết, không phải lúc nào cũng cần siêu âm liên tục. Nếu ra máu kéo dài hoặc tái diễn, hãy liên hệ lại.'],
'Ra máu ướt đẫm băng nhanh, đau quặn tăng dần, chóng mặt hoặc ngất cần cấp cứu. Nếu sốt hoặc dịch âm đạo có mùi bất thường, đi khám ngay.',
['earlySch','earlyPain','earlyNice','earlyAsa'],'tụ dịch màng nuôi bóc tách túi thai tụ máu màng đệm SCH ra máu nâu nằm nghỉ kiêng quan hệ progesterone aspirin',['ra-mau','thu-thai-hai-vach','thuoc'])
);
