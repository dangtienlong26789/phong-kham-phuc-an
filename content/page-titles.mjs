// Tiêu đề hiện trên Google và tab trình duyệt. Tiêu đề lớn trong bài (h1) giữ nguyên.
const suffix=' · Đồng hành cùng mẹ và bé';
export const TITLE_MAX=65;
export const shortTitles={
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
