// Lời mời đặt lịch cuối bài, viết theo chủ đề. Bài về dấu hiệu nguy hiểm không có lời mời:
// khung ở đó chỉ nhắc mẹ đi viện ngay, không chờ lịch hẹn.
const urgentTopics=new Set(['ra-mau','ri-oi','thai-may','sinh-non','tien-san-giat','vang-da-khi-mang-thai','thai-ngoai-tu-cung','vo-oi-non-pprom','mach-mau-tien-dao','kho-tho-khi-mang-thai','nga-va-dap-bung-khi-mang-thai','sot-xuat-huyet-thai-ky','ngo-doc-thuc-pham','cum-va-sot-thai-ky','huyet-khoi-thai-ky','khi-nao-vao-vien-sinh','phan-biet-be-truon-con-go','dau-dau-tang-huyet-ap-sau-sinh','sot-sau-sinh','bi-tieu-sau-sinh','tram-cam-sau-sinh','hoi-chung-qua-kich-buong-trung','phu-thai','ra-mau-sau-man-kinh','doppler-thai-nhi-bat-thuong','thai-chua-ro-vi-tri','thuy-dau-thai-ky','truyen-mau-song-thai-ttts','song-thai-taps','mot-thai-luu-song-thai','dau-dau-khi-mang-thai']);
const phieu='Mang theo phiếu siêu âm và kết quả đã có để bác sĩ đối chiếu.';
const thuoc='Mang theo đơn thuốc và kết quả khám gần đây.';
// Lời mời riêng cho từng bài.
const byId={};
const set=(ids,title,text)=>ids.split(' ').forEach(id=>{byId[id]={title,text};});
set('ngoi-mong ngoi-ngang','Kiểm tra lại ngôi thai cùng bác sĩ Long',phieu);
set('sieu-am-hinh-thai sieu-am-binh-thuong-van-co-di-tat sieu-am-tim-thai-chuyen-sau','Đặt lịch siêu âm và tư vấn hình thái thai',phieu);
set('tan-mau-bam-sinh-thalassemia-thai-ky','Hỏi bác sĩ về xét nghiệm Thalassemia','Mang theo phiếu công thức máu gần nhất của hai vợ chồng, nếu có.');
set('nipt','Khám và tư vấn NIPT tại Phúc An','Không cần nhịn ăn, làm được trong mọi giờ khám. Mang theo phiếu siêu âm gần nhất.');
set('so-sanh-xet-nghiem-di-truyen-thai choc-oi sinh-thiet-gai-rau nipt-thap-sieu-am-bat-thuong do-mo-da-gay-tang','Hỏi bác sĩ về lựa chọn sàng lọc phù hợp',phieu);
set('hieu-sieu-am sai-so-can-nang-thai thai-nho vong-dau-vong-bung-thai vong-dau-thai-nho vong-dau-thai-lon xuong-dui-ngan','Kiểm tra sự phát triển của bé',phieu);
set('nghiem-phap-duong-huyet','Đặt lịch làm nghiệm pháp đường huyết','Chọn giờ trước 9h sáng thứ 7 hoặc Chủ nhật. Hết giờ sớm, mẹ đến trước 9h để lấy số chờ.');
set('dai-thao-duong dai-thao-duong-thai-ky-ngay-tet','Trao đổi về đường huyết thai kỳ','Mang theo kết quả xét nghiệm và nhật ký đường huyết nếu có.');
set('xet-nghiem-ban-dau thu-thai-hai-vach beta-hcg nghen','Đặt lịch khám thai lần đầu','Mang theo kết quả que thử, xét nghiệm và danh sách thuốc đang dùng.');
set('danh-gia-sinh-thuong-hay-mo sinh-thuong-sau-mo-lay-thai-vbac thai-qua-ngay-du-sinh loc-oi','Trao đổi về kế hoạch sinh',phieu);
set('mang-thai-lai-sau-say-thai say-thai-thai-luu-lien-tiep','Trao đổi với bác sĩ khi mẹ sẵn sàng','Mang theo hồ sơ những lần mang thai trước, nếu có.');
set('sang-loc-ung-thu-vu phat-hien-khoi-o-vu','Trao đổi với bác sĩ về việc khám và tầm soát',thuoc);
set('hoi-chung-ong-co-tay tuyen-giap-thai-ky hen-phe-quan-thai-ky trao-nguoc-da-day','Hỏi bác sĩ về triệu chứng của mẹ',thuoc);
set('tach-co-thang-bung-sau-sinh cham-soc-sau-sinh-mo cham-soc-sau-sinh-thuong','Đặt lịch khám lại sau sinh','Mang theo giấy ra viện và đơn thuốc đang dùng.');
const byCat={
 'hau-san':['Đặt lịch khám sau sinh','Mang theo giấy ra viện và đơn thuốc đang dùng.'],
 'tranh-thai':['Chọn biện pháp tránh thai phù hợp','Bác sĩ tư vấn theo sức khỏe và kế hoạch sinh con của chị.'],
 'tien-hon-nhan':['Khám và tư vấn trước khi mang thai','Hai vợ chồng nên đi cùng nhau, mang theo hồ sơ bệnh nền nếu có.'],
 'phu-khoa':['Đặt lịch khám phụ khoa','Mang theo kết quả khám và đơn thuốc gần đây.'],
 'hiem-muon':['Tư vấn hiếm muộn cho hai vợ chồng','Mang theo kết quả xét nghiệm và hồ sơ điều trị của cả hai.'],
 'dinh-duong':['Hỏi bác sĩ trong lần khám thai tới','Ghi sẵn câu hỏi về ăn uống, cân nặng và thuốc đang dùng.'],
 'vi-chat':['Hỏi bác sĩ về vi chất phù hợp','Mang theo các loại thuốc, vitamin mẹ đang uống.'],
 'tiem-chung':['Hỏi bác sĩ về lịch tiêm phù hợp','Mang theo sổ tiêm chủng nếu có.'],
 'xet-nghiem':['Nhờ bác sĩ xem lại kết quả cho mẹ',phieu],
 'hoi-dap':['Đặt lịch khám thai tại Phúc An','Ghi sẵn triệu chứng và câu hỏi mẹ muốn trao đổi.'],
 'benh-ly':['Khám và lên kế hoạch theo dõi thai kỳ',thuoc],
 'chuyen-da':['Khám cuối thai kỳ, chuẩn bị ngày sinh',phieu],
 'sua-me':['Đặt lịch khám sau sinh cho mẹ','Nếu bé có dấu hiệu bất thường, đến cơ sở Nhi/Sơ sinh ngay, không chờ lịch hẹn sản khoa.']
};
// Bài có trang dịch vụ tương ứng thì thêm liên kết để mẹ xem buổi khám gồm những gì.
// Bài siêu âm nằm ngoài nhóm xét nghiệm; bài xét nghiệm máu, nhiễm trùng dẫn sang trang khám thai.
const ultrasoundIds=new Set(['thai-nho','u-xo-tu-cung-thai-ky','nang-buong-trung-thai-ky','tu-dich-duoi-mang-dem','u-xo-tu-cung-ngoai-thai-ky','nang-buong-trung-ngoai-thai-ky','lac-noi-mac-trong-co-tu-cung']);
const labIds=new Set(['xet-nghiem-ban-dau','beta-hcg','nhom-mau-rh','nhiem-cmv-thai-ky','nhiem-toxoplasma-thai-ky','nhiem-parvovirus-b19','mri-thai-nhi']);
const serviceByCat={'hoi-dap':'kham-va-theo-doi-thai','benh-ly':'kham-va-theo-doi-thai','dinh-duong':'kham-va-theo-doi-thai','vi-chat':'kham-va-theo-doi-thai','tiem-chung':'kham-va-theo-doi-thai','chuyen-da':'kham-va-theo-doi-thai','tien-hon-nhan':'tu-van-truoc-mang-thai','hau-san':'cham-soc-sau-sinh','sua-me':'cham-soc-sau-sinh'};
export const serviceOf=article=>{
 if(article.id==='lich-tiem-truoc-mang-thai')return 'tu-van-truoc-mang-thai';
 if(article.cat==='hiem-muon')return 'tu-van-hiem-muon';
 if(['nipt','tan-mau-bam-sinh-thalassemia-thai-ky','mang-thai-sau-35-tuoi','so-sanh-xet-nghiem-di-truyen-thai','choc-oi','sinh-thiet-gai-rau','nipt-thap-sieu-am-bat-thuong','do-mo-da-gay-tang','sieu-am-hinh-thai'].includes(article.id))return 'sang-loc-truoc-sinh';
 if(['nghiem-phap-duong-huyet','dai-thao-duong','dai-thao-duong-thai-ky-ngay-tet'].includes(article.id))return 'nghiem-phap-duong-huyet';
 if(['chuan-bi-do-di-sinh-ha-noi','chi-phi-di-sinh-ha-noi','lien-cau-nhom-b-gbs'].includes(article.id))return 'lam-ho-so-sinh';
 if(ultrasoundIds.has(article.id))return 'sieu-am-san-phu-khoa';
 if(article.cat==='xet-nghiem')return labIds.has(article.id)?'kham-va-theo-doi-thai':'sieu-am-san-phu-khoa';
 // Bài về vú không dẫn sang trang khám phụ khoa vì trang này không nói về khám vú.
 if(article.cat==='phu-khoa')return ['sang-loc-ung-thu-vu','phat-hien-khoi-o-vu','brca-nguy-co-ung-thu-di-truyen'].includes(article.id)?null:'kham-phu-khoa';
 return serviceByCat[article.cat]||null;
};
const serviceLink={
 'kham-phu-khoa':'Khám phụ khoa tại Phúc An: giá và cách chuẩn bị',
 'lam-ho-so-sinh':'Làm hồ sơ sinh tại Phúc An',
 'kham-va-theo-doi-thai':'Khám thai tại Phúc An gồm những gì',
 'sieu-am-san-phu-khoa':'Siêu âm tại Phúc An gồm những gì',
 'tu-van-truoc-mang-thai':'Buổi tư vấn trước mang thai gồm những gì',
 'cham-soc-sau-sinh':'Buổi khám sau sinh gồm những gì'
};
// Khám thai miễn phí, còn khám phụ khoa có thu phí, nên chỉ bài thai kỳ mới ghi "Khám thai".
const adviceOnly=new Set(['phu-khoa','tranh-thai','tien-hon-nhan','hau-san','sua-me']);
const adviceOnlyIds=new Set(['sang-loc-ung-thu-vu','phat-hien-khoi-o-vu']);
export const freeLine=article=>adviceOnly.has(article.cat)||adviceOnlyIds.has(article.id)?'Tư vấn miễn phí':article.cat==='hiem-muon'?'Khám và tư vấn miễn phí':'Khám thai và tư vấn miễn phí';
export const isUrgentTopic=id=>urgentTopics.has(id);
export function invite(article){
 if(isUrgentTopic(article.id))return null;
 const own=byId[article.id];if(own)return own;
 const [title,text]=byCat[article.cat]||['Đặt lịch tại Phòng khám Phúc An','Chọn khung giờ phù hợp hoặc nhắn Zalo để được hỗ trợ.'];
 return {title,text};
}
export function bookingBox(article){
 const actions='<div class="hero-actions"><a class="button primary booking-cta" href="../phong-kham-phuc-an.html#dat-lich">Đặt lịch khám</a><a class="button secondary" href="https://zalo.me/0942396669" target="_blank" rel="noopener noreferrer">Nhắn Zalo</a></div>';
 const x=invite(article);
 if(!x)return '<aside class="article-booking"><div><p class="kicker">Chỉ dành cho khám thường quy</p><h2>Không chờ lịch hẹn khi có dấu hiệu cấp cứu</h2><p>Có dấu hiệu nguy hiểm: đến cơ sở y tế ngay. Khi đã ổn định, mẹ có thể đặt lịch khám lại.</p></div>'+actions+'</aside>';
 return '<aside class="article-booking"><div><p class="kicker">Khám tại Phúc An</p><h2>'+x.title+'</h2><p>'+x.text+'</p><p class="booking-price"><strong>'+freeLine(article)+'</strong>. <a href="../phong-kham-phuc-an.html#bang-gia">Xem&nbsp;bảng&nbsp;giá</a></p>'+(serviceOf(article)?'<p class="booking-service"><a href="../dich-vu/'+serviceOf(article)+'.html">'+(serviceLink[serviceOf(article)]||'Xem buổi khám gồm những gì')+'</a></p>':'')+'<p class="booking-hours"><span>293 Quang Trung, Hà Đông</span> <span>Thứ 2 – Thứ 6: 17:00 – 20:00</span> <span>Thứ 7 – Chủ nhật: 07:00 – 12:00</span></p></div>'+actions+'<p class="booking-safety">Có dấu hiệu nguy hiểm: đi viện ngay, không chờ lịch hẹn.</p></aside>';
}
export const inviteIds=[...urgentTopics,...Object.keys(byId)];
