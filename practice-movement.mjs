import {movementAssessment} from './practice-core.mjs';
const $=id=>document.getElementById(id);
const feedback={
 'urgent-change':['danger','Liên hệ khoa sản ngay','Không cần đếm tiếp hay nhập số. Đến kiểm tra ngay dù đã cảm nhận lại cử động hoặc lần khám trước bình thường. Không chờ đến hôm sau.'],
 'unselected':['','Nguyên tắc an toàn','Chọn mô tả cử động của bé. Nếu mẹ lo lắng hoặc nhận thấy thay đổi, cần đi đánh giá ngay.'],
 'invalid':['caution','Kiểm tra thông tin','Nhập số cử động và số phút đã quan sát, đều là số nguyên; thời gian từ 1 phút. Không dùng công cụ khi có lo lắng về thai máy.'],
 'recorded':['','Đã ghi nhận đủ 10 trong khoảng 2 giờ','Nếu kiểu cử động vẫn như mọi ngày, ghi kết quả cùng thời gian. Đây chỉ là ghi nhận theo phương pháp này, không xác nhận thai an toàn. Nếu thấy thay đổi hoặc lo lắng, liên hệ ngay.'],
 'urgent-count':['danger','Cần liên hệ khoa sản ngay','Chưa đạt 10 cử động sau 2 giờ trong phương pháp này. Không chờ đếm lại, không chờ lịch khám.'],
 'late-count':['danger','Cần liên hệ khoa sản ngay','Thời gian ghi để đạt 10 vượt 2 giờ, hoặc nhập không đúng thời điểm cử động thứ 10. Nếu thực tế chưa đủ 10 trong 2 giờ hoặc có thay đổi, cần đánh giá ngay. Không tự trấn an bằng số đạt muộn.'],
 'incomplete':['caution','Chưa đủ thông tin để diễn giải','Chưa ghi đủ 10 cử động và chưa tới 2 giờ. Không xem đây là kết quả an toàn. Nếu ít hơn, yếu hơn, khác thường hoặc mẹ lo lắng, liên hệ khoa sản ngay. Chỉ ghi theo kế hoạch thường lệ nếu không có bất kỳ lo ngại nào.']
};
function render(key){
 const [level,title,copy]=feedback[key];
 const box=$('movement-result');box.className='assessment '+level;
 const h=document.createElement('h3'),p=document.createElement('p');
 h.textContent=title;p.textContent=copy;box.replaceChildren(h,p);
}
$('movement-pattern').addEventListener('change',()=>{
 const pattern=$('movement-pattern').value;
 $('routine-fields').hidden=pattern!=='usual';
 if(pattern==='usual'){render('unselected');return;}
 render(movementAssessment(pattern));
});
$('movement-form').addEventListener('submit',ev=>{
 ev.preventDefault();render(movementAssessment($('movement-pattern').value,$('movement-number').value,$('movement-minutes').value));
});
