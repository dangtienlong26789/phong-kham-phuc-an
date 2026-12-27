// Trang tổng hợp "Mẹ bầu đón Tết" (tet.html). Phần theo năm: cập nhật ngày nghỉ trong mục "truoc-tet" mỗi mùa Tết.
import {seasonPage,cards} from './winter-page.mjs';
import {compareTable} from './pilot.mjs';
const plan={headers:['Thời điểm','Việc nên làm'],rows:[
 ['Từ giờ đến giữa tháng 1','Xem lịch khám thai có trùng kỳ nghỉ không. Gọi nơi khám để dời sớm nếu trùng'],
 ['Trước Tết 1–2 tuần','Khám nếu có bệnh kèm theo hoặc ở ba tháng cuối. Mua đủ thuốc cho cả kỳ nghỉ'],
 ['Trước khi đi xa','Lưu số điện thoại bệnh viện có khoa sản gần nơi đến. Mang hồ sơ thai kỳ'],
 ['Trong Tết','Ăn chín, uống sôi, không rượu bia. Nghỉ đủ và để ý cử động của bé'],
 ['Sau Tết','Khám lại đúng hẹn, bổ sung mốc còn thiếu']
],note:'Tết Đinh Mùi: mùng 1 là thứ Bảy 6/2/2027. Cơ quan nhà nước nghỉ từ 4/2 đến 10/2/2027; phòng khám và bệnh viện có thể có lịch riêng.'};
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
export function buildTet(rawHeader,rawFooter){
 return seasonPage({crumb:'Tết',h1:'Mẹ bầu đón Tết khỏe mạnh',lead:'Ăn gì, đi lại ra sao và chuẩn bị gì để mẹ yên tâm nghỉ Tết.',title:'Mẹ bầu đón Tết: ăn uống, về quê, khám thai dịp nghỉ',
  description:'Mẹ bầu đón Tết: món nên tránh, cách ăn bánh chưng khi đái tháo đường thai kỳ, chuẩn bị về quê và dấu hiệu phải đi viện ngay trong kỳ nghỉ.',
  body:'<section class="section" id="di-kham"><aside class="attention urgent-attention"><h2>Những dấu hiệu không đợi hết Tết</h2><ul><li><strong>Gọi <a href="tel:115">115</a> hoặc đến cấp cứu:</strong> khó thở, đau ngực, co giật, lơ mơ, ngất.</li><li><strong>Đến cơ sở sản khoa ngay:</strong> ra máu, rỉ ối, đau bụng nhiều, gò đều trước 37 tuần, thai máy giảm, đau đầu dữ dội hoặc nhìn mờ.</li><li><strong>Đi khám ngay trong ngày:</strong> sốt từ 38°C, kể cả khi uống thuốc đã hạ sốt.</li></ul></aside></section>'+
  '<section class="section" id="truoc-tet"><h2>Kế hoạch trước, trong và sau Tết</h2>'+compareTable(plan,e)+'<p><strong>Phòng khám Phúc An nghỉ Tết Nguyên đán từ thứ Sáu 5/2 đến hết thứ Tư 10/2/2027</strong>, khám lại từ thứ Năm 11/2 (mùng 6).</p></section>'+
  cards([['Ba bài mẹ nên đọc trước Tết',['an-tet-khi-mang-thai','dai-thao-duong-thai-ky-ngay-tet','ve-que-du-xuan-khi-mang-thai']],['Khi có chuyện trong Tết',['ngo-doc-thuc-pham','cum-va-sot-thai-ky','khi-nao-vao-vien-sinh']]])+
  '<section class="section" id="cong-cu"><h2>Công cụ dùng trong kỳ nghỉ</h2><ul><li><a href="./duong-huyet-thai-ky.html">Nhật ký đường huyết và mục tiêu</a></li><li><a href="./dem-cu-dong-thai.html">Đếm cử động thai</a></li><li><a href="./chuan-bi-sinh.html">Danh sách đồ đi sinh</a></li><li><a href="./mua-dong.html">Mẹ bầu khỏe mùa đông</a></li></ul></section>'},rawHeader,rawFooter);
}
