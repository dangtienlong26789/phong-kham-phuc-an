// Hình minh họa cách làm trong bài. Hình không chứa chữ; lời giải thích nằm ở chú thích để đọc được khi phóng chữ hoặc nghe bằng máy đọc.
export const illustrations={
 'tu-the-ngu-khi-mang-thai':{heading:'Có bắt buộc nằm nghiêng trái suốt thai kỳ không?',panels:[
  ['ngu-nam-nghieng','Mẹ bầu nằm nghiêng, một gối đỡ dưới bụng và một gối kẹp giữa hai đầu gối.','<strong>Nằm nghiêng</strong>, bên trái hoặc bên phải đều được. Kê gối dưới bụng và giữa hai đầu gối cho đỡ mỏi.'],
  ['ngu-xoay-sang-ben','Mẹ bầu đang nằm ngửa, mũi tên chỉ hướng xoay người sang bên.','<strong>Tỉnh dậy thấy mình nằm ngửa?</strong> Mẹ không cần hoảng hốt, chỉ cần xoay sang bên rồi ngủ tiếp.']]},
 'di-o-to-thai-ky':{heading:'Thắt dây an toàn thế nào khi bụng lớn?',panels:[
  ['day-an-toan-dung','Dây chéo đi qua vai, giữa hai vú và cạnh bụng bầu; dây ngang nằm thấp dưới bụng.','<strong>Đúng:</strong> dây chéo qua vai và giữa hai vú. Dây ngang đặt thấp, dưới bụng.'],
  ['day-an-toan-sai','Dây ngang thắt qua giữa bụng bầu và không có dây chéo trước ngực.','<strong>Sai:</strong> dây ngang đè lên bụng, dây chéo luồn ra sau lưng.']]},
 'giac-ngu-an-toan-so-sinh':{heading:'Chỗ ngủ nên như thế nào?',panels:[
  ['be-ngu-an-toan','Bé nằm ngửa trong nôi trống, nệm phẳng, không có đồ vật nào khác.','<strong>An toàn:</strong> bé nằm ngửa trên nệm phẳng, trong nôi không có đồ vật nào khác.'],
  ['be-ngu-do-vat-mem','Bé nằm trong nôi có gối, chăn, gấu bông và đệm quây.','<strong>Không an toàn:</strong> trong nôi có gối, chăn lỏng, thú bông hoặc đệm quây.']]}
};
export function addIllustration(html,id){
 const item=illustrations[id];
 if(!item)return html;
 const at=html.search(new RegExp('<h3[^>]*>'+item.heading.replace(/[?.()]/g,'\\$&')+'</h3>'));
 const end=html.indexOf('</p>',at)+4;
 if(at<0||end<4)throw Error('Không tìm thấy chỗ đặt hình trong bài '+id);
 const figure='<div class="minh-hoa">'+item.panels.map(([file,alt,caption])=>'<figure><img src="../images/minh-hoa/'+file+'.svg" alt="'+alt+'" width="320" height="210" loading="lazy"><figcaption>'+caption+'</figcaption></figure>').join('')+'</div>';
 return html.slice(0,end)+figure+html.slice(end);
}
