// Tiêu đề hiện trên Google và tab trình duyệt. Tiêu đề lớn trong bài (h1) giữ nguyên.
const suffix=' · Đồng hành cùng mẹ và bé';
export const TITLE_MAX=65;
export const shortTitles={
 'tan-mau-bam-sinh-thalassemia-thai-ky':'Tan máu bẩm sinh Thalassemia khi mang thai: xét nghiệm gì?',
 'thua-can-beo-phi-khi-mang-thai':'Mẹ bầu thừa cân, béo phì: nguy cơ và cách theo dõi',
 'polyp-co-tu-cung-va-buong-tu-cung':'Polyp cổ tử cung, polyp buồng tử cung: khi nào cần cắt?',
 'benh-lay-qua-duong-tinh-duc':'Chlamydia, lậu, sùi mào gà: dấu hiệu, khi nào xét nghiệm?',
 'thuoc-uong-va-tiem-tranh-thai':'Thuốc uống và thuốc tiêm tránh thai: phụ nữ cần biết gì?',
 'mang-thai-khi-co-benh-man-tinh':'Chuẩn bị mang thai khi có bệnh tuyến giáp, đái tháo đường',
 'giang-mai-thai-ky':'Giang mai khi mang thai: xét nghiệm và phòng lây sang con',
 'thu-tinh-trong-ong-nghiem-ivf':'Thụ tinh trong ống nghiệm (IVF): quy trình từng bước',
 'quan-he-khi-mang-thai-va-sau-sinh':'Quan hệ tình dục khi mang thai và sau sinh',
 'kieng-khem-dan-gian':'Kiêng khem dân gian của mẹ bầu: góc nhìn y khoa',
 'tranh-thai-dai-han':'Que cấy, vòng đồng, vòng nội tiết: so sánh ba cách tránh thai',
 'tram-cam-sau-sinh':'Trầm cảm sau sinh: nhận biết sớm và cách xử trí',
 'so-sanh-xet-nghiem-di-truyen-thai':'NIPT, QF-PCR, Karyotype và CMA khác nhau thế nào?',
 'hoi-chung-ong-co-tay':'Hội chứng ống cổ tay ở mẹ bầu: tê tay và cách xử trí',
 'cham-soc-ron-tre-so-sinh':'Chăm sóc rốn trẻ sơ sinh và dấu hiệu nhiễm trùng',
 'viem-tieu-khung':'Viêm tiểu khung (PID): đau bụng dưới, ảnh hưởng sinh sản',
 'tre-so-sinh-nhieu-ri-mat':'Trẻ sơ sinh nhiều rỉ mắt (ghèn): khi nào cần khám?',
 'ran-da-thai-ky-sau-sinh':'Rạn da khi mang thai và sau sinh: phòng ngừa, chăm sóc',
 'covid-19-thai-ky':'COVID-19 khi mang thai: điều trị và dấu hiệu nguy hiểm'
};
export function articleTitle(a){
 const title=shortTitles[a.id]||a.title;
 return title.length+suffix.length<=TITLE_MAX?title+suffix:title;
}
// Mô tả hiện trên Google khi câu mở bài quá dài. Câu mở bài trong trang giữ nguyên.
export const DESCRIPTION_MAX=165;
export const shortDescriptions={
 'thai-ngoai-tu-cung':'Đau bụng dưới một bên hoặc ra máu khi có thể đang mang thai: cần khám ngay. Thai ngoài tử cung có thể chảy máu trong ổ bụng dù bên ngoài ra rất ít.',
 'thai-chua-ro-vi-tri':'Que thử dương tính nhưng siêu âm chưa thấy thai trong tử cung có thể do còn quá sớm. Khi nào kiểm tra lại, khi nào phải trở lại bệnh viện ngay.',
 'tu-dich-duoi-mang-dem':'Phần lớn khối tụ máu dưới màng đệm tự nhỏ dần và thai vẫn phát triển. Bác sĩ đánh giá tình trạng thai, vị trí, kích thước khối tụ, mức đau và ra máu.'
};
export const articleDescription=a=>shortDescriptions[a.id]||a.summary;
