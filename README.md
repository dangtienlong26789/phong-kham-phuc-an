# Đồng hành cùng mẹ và bé — Phòng khám Phúc An

Website tham khảo dành cho mẹ bầu, bản 3.3 (cập nhật 24/12/2026).
Website chính thức: https://dangtienlong.vn (GitHub Pages, tên miền khai báo trong tệp `CNAME`).

## Nội dung
- Trang chủ: tính tuổi thai, ngày dự sinh, lịch khám, dấu hiệu cảnh báo.
- Bách phân vị thai: Hadlock, NICHD, INTERGROWTH-21st, FMF; Doppler FMF.
- Thư viện kiến thức, sổ theo dõi thai kỳ, cẩm nang đi sinh và sau sinh.
- Hướng dẫn đếm cử động thai và theo dõi đường huyết thai kỳ.
- Giới thiệu ThS. BSCKII Đặng Tiến Long, học vấn, quá trình công tác, hình ảnh nghề nghiệp, cảm nhận ẩn danh, phòng khám, liên hệ Zalo 09423 96669, thông tin và quy định đặt lịch qua Google Calendar.
- Câu hỏi bác sĩ riêng cho từng bài: `content/doctor-questions.mjs`; bảng tra nhanh cho bài cũ: `content/quick-tables.mjs`.
- Cụm bài Tết: ba bài trong `content/tet.mjs` và trang tổng hợp `tet.html` (cập nhật ngày nghỉ trong `scripts/tet-page.mjs` mỗi năm).
- Cụm bài mùa đông: ba bài trong `content/winter.mjs` và trang tổng hợp `mua-dong.html`.
- Chín trang dịch vụ (`dich-vu/`): nội dung nằm trong `content/service-pages.mjs`; giá nằm trong `content/prices.mjs`. Khối dịch vụ trên trang chủ sinh từ `scripts/home-services.mjs`; bài viết nào dẫn sang dịch vụ nào nằm trong `scripts/booking-invite.mjs`.
- Các ảnh gửi bệnh nhân (`images/gui-benh-nhan/`): báo giá chung, gói NIPT, hướng dẫn tiểu đường thai kỳ, hồ sơ sinh; thêm lịch khám bản vuông và bản A4 để in. Khi đổi giá hoặc nội dung, chạy lại `node scripts/anh-gui-benh-nhan.mjs` (cách chuẩn bị ghi ở đầu tệp).

Đường dẫn nội bộ đều tương đối; riêng `404.html` dùng `<base href="/">` vì có thể hiện ở mọi địa chỉ. Dữ liệu sức khỏe chỉ được xử lý trong trình duyệt; tùy chọn lưu cục bộ không đồng bộ giữa thiết bị hoặc địa chỉ website. Trang web chỉ cung cấp thông tin tham khảo, không thay thế thăm khám.

## Cập nhật và kiểm tra
Nhánh `main` chứa các trang HTML, CSS, MJS và ảnh phục vụ GitHub Pages ngay tại thư mục gốc. Giữ `.nojekyll` và `CNAME`. Biểu tượng trang và chính sách bảo vệ trình duyệt (CSP) khai báo trong `scripts/head-extras.mjs`; khi thêm dịch vụ bên ngoài phải bổ sung tên miền vào đó.

- Chỉnh sửa `index.html`, `bach-phan-vi.html` và tệp CSS/MJS tương ứng.
- Với các trang sinh tự động, chỉnh mẫu trong `content/` và chạy:
  ```sh
  node scripts/build-journal.mjs
  node scripts/build-practice.mjs
  node scripts/build-clinic.mjs
  node scripts/build-knowledge.mjs
  node scripts/build-phase2.mjs   # luôn chạy cuối, ngay sau build-knowledge
  for t in tests/*.test.mjs; do node "$t"; done
  ```
- Chạy thử bằng máy chủ HTTP cục bộ trước khi công khai. Đẩy bản đã kiểm tra lên nhánh phục vụ GitHub Pages.
- Đề cao quyền riêng tư của bệnh nhân. Chỉ đăng ảnh gốc có dữ liệu định danh khi đã có sự đồng ý rõ ràng của các gia đình đối với việc công khai nguyên vẹn trên cả hai website. Bộ 13 ảnh hiện tại được giữ nguyên theo yêu cầu và xác nhận của bác sĩ; không bổ sung dữ liệu mới khi chưa có sự đồng ý tương ứng.

Nguồn của bản này: Sites “Đồng hành cùng mẹ và bé”, phiên bản 13 (commit b7197fe77032f6eccb0fdeae81502d10b4162743). Ảnh phòng siêu âm chuyển sang JPEG để giảm dung lượng tải; nội dung y khoa và công thức giữ nguyên.
