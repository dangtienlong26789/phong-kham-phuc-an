// Bảng tra nhanh cho các bài cũ. Chỉ sắp xếp lại ý đã có trong bài, không thêm số liệu mới.
const obstetric='Đến cơ sở sản khoa ngay';
export const quickTables={
 'sieu-am-2d-3d-4d-5d':{title:'Mỗi loại siêu âm cho thấy gì?',headers:['Loại','Cho thấy gì'],rows:[
  ['2D','Mặt cắt các cơ quan của bé. Đây là nền tảng để khảo sát hình thái'],
  ['3D','Dựng hình khối; có ích ở một số bất thường'],
  ['4D','Hình khối đang chuyển động'],
  ['5D','Thường là tên thương mại của kỹ thuật dựng hình'],
  ['Doppler','Dòng máu; làm khi có chỉ định']]},
 'dau-dau-khi-mang-thai':{title:'Đau đầu: mẹ nên làm gì?',headers:['Mẹ đang thấy','Việc nên làm'],rows:[
  ['Đau nhẹ, không có dấu hiệu khác','Nghỉ ngơi, uống đủ nước, ăn đều, ngủ đủ'],
  ['Đau dữ dội hoặc dai dẳng',obstetric],
  ['Nhìn mờ, chớp sáng, đau vùng thượng vị, phù đột ngột',obstetric+', kể cả khi chưa đo được huyết áp'],
  ['Đau đột ngột cực độ, liệt, nói khó, co giật, ngất','Gọi 115']]},
 'dau-dau-tang-huyet-ap-sau-sinh':{title:'Đọc số huyết áp sau sinh',headers:['Kết quả đo','Việc nên làm'],rows:[
  ['Số trên từ 160 hoặc số dưới từ 110','Cấp cứu ngay, không chờ lịch hẹn'],
  ['Số trên từ 140 hoặc số dưới từ 90, mới xuất hiện','Liên hệ cơ sở sản khoa trong ngày'],
  ['Số nào cũng vậy, nhưng đau đầu dữ dội, nhìn mờ, khó thở, đau ngực, yếu liệt','Cấp cứu ngay']],note:'Đơn vị mmHg. Chỉ cần một trong hai số đạt mốc là đủ.'},
 'tranh-thai-khan-cap':{title:'So sánh các cách tránh thai khẩn cấp',headers:['Cách','Dùng trong vòng','Lưu ý'],rows:[
  ['Vòng đồng','5 ngày','Hiệu quả cao nhất khi đủ điều kiện đặt'],
  ['Thuốc ulipristal','120 giờ (5 ngày)','Thường hiệu quả hơn ở ngày 4–5. Chờ ít nhất 5 ngày mới dùng lại thuốc nội tiết'],
  ['Thuốc levonorgestrel','Ưu tiên 72 giờ','Uống càng sớm càng tốt. Thường dùng lại biện pháp nội tiết ngay']],note:'Thuốc và dịch vụ có sẵn tùy cơ sở. Đi tư vấn càng sớm càng tốt, không đợi trễ kinh.'},
 'my-pham-cham-soc-da-thai-ky':{title:'Tra nhanh thành phần mỹ phẩm',headers:['Thành phần','Khi mang thai'],rows:[
  ['Retinol, tretinoin, adapalene, tazarotene','Tránh'],
  ['Hydroquinone','Tránh'],
  ['Isotretinoin uống','Chống chỉ định. Lỡ uống: ngừng và liên hệ bác sĩ ngay trong ngày'],
  ['Sữa rửa mặt dịu nhẹ, kem dưỡng ẩm','Dùng được'],
  ['Kem chống nắng phổ rộng SPF từ 30','Dùng được. Da dễ kích ứng có thể chọn loại có kẽm oxide hoặc titanium dioxide']]},
 'mun-trung-ca-thai-ky':{title:'Tra nhanh thuốc trị mụn',headers:['Thuốc','Khi mang thai'],rows:[
  ['Azelaic acid, benzoyl peroxide','Bác sĩ có thể cân nhắc, dùng giới hạn'],
  ['Salicylic acid','Chỉ dùng giới hạn sau khi hỏi bác sĩ. Tránh peel nồng độ cao'],
  ['Kháng sinh trị mụn','Chỉ dùng khi bác sĩ kê'],
  ['Retinoid bôi, spironolactone','Không dùng'],
  ['Isotretinoin uống','Không dùng. Lỡ uống: ngừng và liên hệ bác sĩ ngay trong ngày']]},
 'san-dich-sau-sinh':{title:'Sản dịch thế nào là đáng lo?',headers:['Mẹ đang thấy','Việc nên làm'],rows:[
  ['Đỏ những ngày đầu, rồi nâu, hồng, nhạt và ít dần','Thường gặp, tiếp tục theo dõi'],
  ['Ra thêm một lúc khi cho bé bú, sau đó giảm','Thường gặp do tử cung co'],
  ['Thấm đẫm một băng trong một giờ, cục máu lớn hơn quả trứng','Đến viện ngay'],
  ['Mùi hôi, sốt từ 38°C, đau bụng tăng','Đến viện ngay'],
  ['Choáng, ngất, khó thở, máu chảy ồ ạt','Gọi 115']]},
 'ca-phe-tra-caffeine-thai-ky':{title:'Một cốc có bao nhiêu caffeine?',headers:['Đồ uống','Caffeine ước tính'],rows:[
  ['Một cốc cà phê hòa tan','Khoảng 100 mg'],
  ['Một cốc trà','Khoảng 75 mg'],
  ['Một lon cola','Khoảng 40 mg'],
  ['Cà phê phin, cold brew đậm','Có thể cao hơn đáng kể'],
  ['Nước tăng lực','Tốt nhất tránh']],note:'Tổng cả ngày không nên quá 200 mg, tính cả chocolate và thuốc có caffeine. Số liệu ước tính của NHS.'},
 'hai-san-thai-ky':{title:'Tra nhanh cá và hải sản',headers:['Loại','Khi mang thai'],rows:[
  ['Tôm, cá hồi, cá mòi, cá rô phi','Nên chọn, 2–3 khẩu phần mỗi tuần (khoảng 225–340 g)'],
  ['Cua, ốc, hàu, mực','Ăn khi đã nấu chín kỹ, rõ nguồn gốc'],
  ['Cá kiếm, cá mập, cá thu vua, cá ngừ mắt to','Tránh vì nhiều thủy ngân'],
  ['Hàu sống, gỏi cá, sushi cá sống','Tránh']]},
 'do-len-men-thai-ky':{title:'Tra nhanh đồ lên men',headers:['Món','Khi mang thai'],rows:[
  ['Sữa chua từ sữa thanh trùng','Ăn được khi bảo quản đúng'],
  ['Dưa muối, kim chi','Ăn ít, chọn nơi làm sạch. Không chắc thì nấu chín'],
  ['Nem chua, xúc xích lên men chưa nấu chín','Tránh'],
  ['Kombucha không rõ độ cồn, cơm rượu','Tránh']]},
 'tra-thao-duoc-thai-ky':{title:'Tra nhanh trà và nước lá',headers:['Loại','Khi mang thai'],rows:[
  ['Gừng, bạc hà dùng làm gia vị','Dùng được trong món ăn'],
  ['Trà gừng, bạc hà, hoa cúc','Không uống thường xuyên lượng lớn hoặc đậm đặc. Hỏi bác sĩ nếu muốn dùng để giảm nghén, mất ngủ'],
  ['Trà có rễ cam thảo','Tránh'],
  ['Trà detox, trà giảm cân, cao thuốc không rõ nguồn gốc','Tránh'],
  ['Nước lá để kích sinh hoặc thay thuốc','Không dùng']]},
 'rubella-thai-ky':{title:'Đọc nhanh kết quả rubella',headers:['Kết quả','Có thể nghĩ tới','Việc nên làm'],rows:[
  ['Chỉ IgG dương tính','Thường là đã có miễn dịch do tiêm vaccine hoặc từng nhiễm','Đưa bác sĩ xem cùng ngày lấy mẫu và sổ tiêm'],
  ['IgM dương tính','Chưa chắc là nhiễm mới; có thể dương tính giả hoặc IgM còn tồn tại','Bác sĩ có thể cần xét nghiệm xác nhận, thử lại hoặc đo IgG avidity'],
  ['Vừa tiếp xúc người bệnh hoặc sốt phát ban','Chưa loại trừ được nhiễm mới','Gọi cơ sở y tế ngay trong ngày, báo trước khi đến']],note:'Không quyết định chấm dứt thai kỳ chỉ vì một kết quả IgM dương tính.'},
 'di-may-bay-khi-mang-thai':{title:'Tuần thai nào nên tránh bay?',headers:['Tình trạng','Khuyến nghị'],rows:[
  ['Một thai, không biến chứng','Tránh bay từ tuần 37'],
  ['Song thai, không biến chứng','Tránh bay từ tuần 32'],
  ['Nguy cơ sinh non, ra máu gần đây, tiền sản giật, thiếu máu nặng, bệnh tim phổi','Khám và hỏi bác sĩ trước khi quyết định'],
  ['Đang ra máu, rỉ ối, có dấu hiệu chuyển dạ, thai máy giảm','Không bay, đến cơ sở sản khoa ngay']],note:'Mốc tuần theo RCOG. Hãng bay có thể quy định chặt hơn.'},
 'kho-tho-khi-mang-thai':{title:'Khó thở: mẹ nên làm gì?',headers:['Mẹ đang thấy','Việc nên làm'],rows:[
  ['Hụt hơi nhẹ khi vận động, nghỉ là hết','Ngồi nghỉ thẳng lưng, thở chậm và theo dõi'],
  ['Mới xuất hiện, tăng dần, hay tái diễn','Đi khám sớm'],
  ['Nghỉ không đỡ nhanh','Đi khám ngay'],
  ['Đột ngột, nặng, khó thở khi nghỉ, đau ngực, ho ra máu, ngất','Cấp cứu ngay, gọi 115 nếu không tự đi an toàn']]}
};
