// Nhóm nhỏ trong các chủ đề nhiều bài. Bài mới chưa xếp nhóm sẽ vào "Các bài khác" và tests/topic-groups.test.mjs sẽ báo.
import {prenatalGroupStyle,groupPrenatal} from './prenatal-groups.mjs';
export const topicGroupStyle=prenatalGroupStyle.replaceAll('prenatal-accordion-style','topic-accordion-style').replaceAll('#sieu-am-truoc-sinh','#nhom-bai');
export const OTHER='Các bài khác';
const urgent='<aside class="attention urgent-attention"><p><strong>Thai máy giảm, ra máu, nghi rỉ ối hoặc triệu chứng nghiêm trọng?</strong> <a href="../index.html#canh-bao">Xem hướng dẫn cần đi khám ngay</a>.</p></aside>';
const alerts={'benh-ly':urgent,'hoi-dap':urgent};
const groups={
 'benh-ly':[
  ['Dọa sinh non, vỡ ối non, thai ngoài tử cung',['sinh-non','vo-oi-non-pprom','thai-ngoai-tu-cung']],
  ['Huyết áp và tiền sản giật',['tien-san-giat','sang-loc-du-phong-tien-san-giat']],
  ['Cân nặng, đường huyết và tuyến giáp',['thua-can-beo-phi-khi-mang-thai','dai-thao-duong','dai-thao-duong-thai-ky-ngay-tet','tuyen-giap-thai-ky']],
  ['Gan và mật',['vang-da-khi-mang-thai','u-mat-thai-ky','viem-gan-b-thai-ky','viem-gan-c-thai-ky']],
  ['Cúm, cảm lạnh, ho và hen',['cum-va-sot-thai-ky','cam-lanh-khi-mang-thai','ho-dau-hong-khi-mang-thai','thuoc-cam-thuoc-ho-khi-mang-thai','covid-19-thai-ky','hen-phe-quan-thai-ky']],
  ['Sốt xuất huyết, thủy đậu, rubella, liên cầu B',['sot-xuat-huyet-thai-ky','thuy-dau-thai-ky','rubella-thai-ky','lien-cau-nhom-b-gbs']],
  ['Viêm âm đạo và bệnh lây qua đường tình dục',['viem-am-dao-thai-ky','herpes-sinh-duc-thai-ky','giang-mai-thai-ky','hiv-thai-ky']],
  ['Đường tiết niệu',['nhiem-khuan-tiet-nieu-thai-ky','soi-tiet-nieu-thai-ky']],
  ['Dạ dày và ngộ độc thức ăn',['trao-nguoc-da-day','ngo-doc-thuc-pham']],
  ['Phù chân, tê tay',['phu-chan-cuoi-thai-ky','hoi-chung-ong-co-tay']],
  ['Thiếu máu, tan máu bẩm sinh, huyết khối',['thieu-mau','tan-mau-bam-sinh-thalassemia-thai-ky','giam-tieu-cau-thai-ky','huyet-khoi-thai-ky']],
  ['Tử cung, buồng trứng và túi thai',['tu-dich-duoi-mang-dem','u-xo-tu-cung-thai-ky','nang-buong-trung-thai-ky']],
  ['Thai nhỏ, thai to, thai quá ngày',['thai-nho','thai-to','thai-qua-ngay-du-sinh']]
 ],
 'hoi-dap':[
  ['Ra máu, rỉ ối, bị ngã, bé ít đạp',['ra-mau','ri-oi','nga-va-dap-bung-khi-mang-thai','thai-may']],
  ['Đau bụng, cơn gò, bé trườn và bé nấc',['dau-bung-lam-ram-khi-mang-thai','phan-biet-be-truon-con-go','be-nac-trong-bung']],
  ['Đau đầu, đau lưng, chuột rút',['dau-dau-khi-mang-thai','dau-lung-dau-khung-chau-thai-ky','chuot-rut-bap-chan-khi-mang-thai']],
  ['Khó thở, hồi hộp, chóng mặt',['kho-tho-khi-mang-thai','hoi-hop-tim-dap-nhanh-khi-mang-thai','chong-mat-choang-khi-mang-thai']],
  ['Nôn nghén, táo bón, tiểu buốt',['nghen','tao-bon-va-tri-khi-mang-thai','tieu-buot']],
  ['Nghẹt mũi, đau răng',['nghet-mui-viem-mui-khi-mang-thai','cham-soc-rang-mieng-khi-mang-thai']],
  ['Giấc ngủ',['tu-the-ngu-khi-mang-thai','mat-ngu-khi-mang-thai']],
  ['Đi lại, đi xa',['di-o-to-thai-ky','di-may-bay-khi-mang-thai','ve-que-du-xuan-khi-mang-thai']],
  ['Da, tóc và móng',['my-pham-cham-soc-da-thai-ky','mun-trung-ca-thai-ky','nam-da-sam-da-thai-ky','nhuom-toc-uon-toc-thai-ky','lam-mong-tay-thai-ky']],
  ['Sinh hoạt hằng ngày và quan hệ vợ chồng',['quan-he-khi-mang-thai-va-sau-sinh','tam-nuoc-nong-xong-hoi-thai-ky','chong-muoi-khi-mang-thai','hoa-chat-tay-rua-thai-ky']],
  ['Chuẩn bị sinh',['chuan-bi-do-di-sinh-ha-noi','danh-gia-sinh-thuong-hay-mo','loc-oi']],
  ['Mới biết có thai, mẹ trên 35 tuổi',['thu-thai-hai-vach','mang-thai-sau-35-tuoi']]
 ],
 'xet-nghiem':[
  ['Xét nghiệm máu và nước tiểu',['xet-nghiem-ban-dau','nipt','nghiem-phap-duong-huyet','nhom-mau-rh']],
  ['Thai sớm: beta-hCG và vị trí thai',['beta-hcg','thai-chua-ro-vi-tri']],
  ['Siêu âm hình thái và cân nặng thai',['sieu-am-hinh-thai','hieu-sieu-am']]
 ],
 'phu-khoa':[
  ['Kinh nguyệt và ra máu bất thường',['cham-kinh-mat-kinh-que-thu-am-tinh','rong-kinh-ra-mau-bat-thuong','dau-bung-kinh']],
  ['Khí hư, ngứa và khối sưng vùng kín',['khi-hu-ngua-am-dao','benh-lay-qua-duong-tinh-duc','lichen-xo-hoa-am-ho','nang-va-ap-xe-tuyen-bartholin']],
  ['Tử cung, buồng trứng và vùng chậu',['polyp-co-tu-cung-va-buong-tu-cung','u-xo-tu-cung-ngoai-thai-ky','nang-buong-trung-ngoai-thai-ky','lac-noi-mac-trong-co-tu-cung','viem-tieu-khung']],
  ['HPV và cổ tử cung',['tam-soat-ung-thu-co-tu-cung','viem-lo-tuyen-co-tu-cung','hpv-duong-tinh','soi-va-sinh-thiet-co-tu-cung','cin-ton-thuong-tien-ung-thu-co-tu-cung','cham-soc-sau-leep-khoet-chop']],
  ['Khối ở vú và sàng lọc ung thư vú',['phat-hien-khoi-o-vu','sang-loc-ung-thu-vu']],
  ['Mãn kinh',['tien-man-kinh-va-man-kinh','ra-mau-sau-man-kinh']],
  ['Són tiểu và sa tử cung',['tieu-khong-tu-chu-o-phu-nu','sa-tang-co-quan-vung-chau']],
  ['Ung thư phụ khoa và nguy cơ di truyền',['ung-thu-noi-mac-tu-cung','ung-thu-buong-trung-dau-hieu','ung-thu-am-ho-am-dao','brca-nguy-co-ung-thu-di-truyen']]
 ],
 'hiem-muon':[
  ['Bắt đầu đi khám',['khi-nao-kham-hiem-muon','kham-hiem-muon-can-xet-nghiem-gi','doc-tinh-dich-do']],
  ['Nguyên nhân thường gặp',['buong-trung-da-nang-va-hiem-muon','tac-voi-tu-cung-va-chup-hsg','lac-noi-mac-tu-cung-va-hiem-muon','say-thai-thai-luu-lien-tiep','hiem-muon-chua-ro-nguyen-nhan']],
  ['Kích trứng, IUI và IVF',['kich-thich-rung-trung-theo-doi-nang','bom-tinh-trung-iui','thu-tinh-trong-ong-nghiem-ivf','ivf-va-icsi-khac-nhau']],
  ['Phôi và chuyển phôi',['phoi-ngay-3-va-phoi-nang-ngay-5','chuyen-phoi-tuoi-va-dong-lanh','chuyen-mot-hay-hai-phoi','xet-nghiem-di-truyen-tien-lam-to-pgt']],
  ['Sau chọc hút noãn và chuyển phôi',['hoi-chung-qua-kich-buong-trung','cham-soc-sau-choc-hut-noan','progesterone-sau-chuyen-phoi','sinh-hoat-sau-chuyen-phoi','thu-thai-sau-chuyen-phoi','chuyen-phoi-khong-thanh-cong']],
  ['Đông lạnh trứng và dịch vụ bổ sung',['dong-lanh-trung-bao-ton-sinh-san','dich-vu-bo-sung-ivf']]
 ],
 'hau-san':[
  ['Sốt, ra máu, đau đầu sau sinh',['sot-sau-sinh','san-dich-sau-sinh','dau-dau-tang-huyet-ap-sau-sinh']],
  ['Hồi phục sau sinh thường, sinh mổ',['cham-soc-sau-sinh-thuong','cham-soc-sau-sinh-mo','dau-vet-khau-tang-sinh-mon']],
  ['Tâm trạng của mẹ',['tram-cam-sau-sinh']],
  ['Cương sữa, viêm vú',['cuong-sua-tac-tia-sua-viem-vu']],
  ['Tiểu tiện, táo bón và kinh nguyệt',['bi-tieu-sau-sinh','tao-bon-tri-sau-sinh','kinh-nguyet-tro-lai-sau-sinh']],
  ['Da, tóc và vóc dáng',['ran-da-thai-ky-sau-sinh','giam-seo-loi-sau-sinh','rung-toc-sau-sinh','tach-co-thang-bung-sau-sinh']]
 ],
 'dinh-duong':[
  ['Ăn uống mỗi ngày',['an-uong','tang-can-khi-mang-thai','thuc-pham-an-toan','ca-va-dha','kieng-khem-dan-gian']],
  ['Đồ uống',['ca-phe-tra-caffeine-thai-ky','tra-sua-thai-ky','nuoc-dua-thai-ky','nuoc-mia-nuoc-ep-thai-ky','tra-thao-duoc-thai-ky']],
  ['Món ăn mẹ hay hỏi',['hai-san-thai-ky','an-cay-thai-ky','do-len-men-thai-ky','an-tet-khi-mang-thai']],
  ['Vận động và dùng thuốc',['van-dong','thuoc']]
 ],
 'chuyen-da':[
  ['Trước khi vào viện',['khi-nao-vao-vien-sinh','nhap-vien-sinh-duoc-kham-gi','chi-phi-di-sinh-ha-noi','ke-hoach-sinh-va-gio-dau-sau-sinh']],
  ['Trong lúc chuyển dạ',['ba-giai-doan-chuyen-da','giam-dau-chuyen-da-ngoai-mang-cung','theo-doi-tim-thai-ctg-chuyen-da']],
  ['Khởi phát chuyển dạ',['khoi-phat-chuyen-da','chi-so-bishop']],
  ['Sinh hỗ trợ và tầng sinh môn',['sinh-ho-tro-giac-hut-forceps','cat-rach-tang-sinh-mon']],
  ['Sinh mổ và sinh thường sau mổ',['mo-lay-thai-chu-dong-cap-cuu','sinh-thuong-sau-mo-lay-thai-vbac']]
 ]
};
// Trên trang chủ đề, nói rõ đây là các cơ quan của bé.
const babyTitle={'Não và thần kinh':'Não và thần kinh của bé','Mặt, môi và hàm':'Mặt, môi và hàm của bé','Tim mạch':'Tim mạch của bé','Phổi và lồng ngực':'Phổi và lồng ngực của bé','Tiêu hóa và thành bụng':'Tiêu hóa và thành bụng của bé','Thận và tiết niệu':'Thận và tiết niệu của bé','Xương và chi':'Xương và tay chân của bé'};
export const groupedTopics=Object.keys(groups);
export function groupTopic(cat,articles){
 const list=articles.filter(a=>a.cat===cat),used=new Set(),result=[];
 const add=(title,items)=>{const own=items.filter(a=>!used.has(a.id));own.forEach(a=>used.add(a.id));if(own.length)result.push({title,articles:own});};
 for(const [title,ids] of groups[cat])add(title,ids.map(id=>{const a=list.find(a=>a.id===id);if(!a)throw Error('Không có bài '+id+' trong chủ đề '+cat);return a;}));
 // Siêu âm trước sinh dùng chung cách chia nhóm với trang Thư viện.
 if(cat==='xet-nghiem')for(const g of groupPrenatal(articles))add(babyTitle[g.title]||g.title,g.articles);
 add(OTHER,list);
 return result;
}
export function topicIndex(cat,articles,esc){
 const cards=groupTopic(cat,articles).map(g=>'<details class="prenatal-group" name="topic-groups"><summary><span class="prenatal-group-name">'+esc(g.title)+'</span><span class="prenatal-count">'+g.articles.length+' bài</span><svg class="prenatal-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><ul class="prenatal-list">'+g.articles.map(a=>'<li><a class="prenatal-card" href="../bai-viet/'+esc(a.id)+'.html"><strong>'+esc(a.title)+'</strong><span>'+esc(a.summary)+'</span></a></li>').join('')+'</ul></details>').join('');
 return '<section class="section early-links" id="nhom-bai" aria-label="Danh sách bài viết theo nhóm">'+(alerts[cat]||'')+'<div class="prenatal-groups">'+cards+'</div></section>';
}
