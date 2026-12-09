# Đồng hành cùng mẹ và bé — Phòng khám Phúc An

Website tham khảo dành cho mẹ bầu, bản 3.3 (09/12/2026).
GitHub Pages: https://dangtienlong26789.github.io/phong-kham-phuc-an/

## Nội dung
- Trang chủ: tính tuổi thai, ngày dự sinh, lịch khám, dấu hiệu cảnh báo.
- Bách phân vị thai: Hadlock, NICHD, INTERGROWTH-21st, FMF; Doppler FMF.
- Thư viện kiến thức, sổ theo dõi thai kỳ, cẩm nang đi sinh và sau sinh.
- Hướng dẫn đếm cử động thai và theo dõi đường huyết thai kỳ.
- Giới thiệu ThS. BSCKII Đặng Tiến Long, học vấn, quá trình công tác, hình ảnh nghề nghiệp, cảm nhận ẩn danh, phòng khám, liên hệ Zalo 09423 96669, thông tin và quy định đặt lịch Calendly.

Mọi đường dẫn nội bộ đều tương đối để chạy dưới đường dẫn GitHub Pages. Dữ liệu sức khỏe chỉ được xử lý trong trình duyệt; tùy chọn lưu cục bộ không đồng bộ giữa thiết bị hoặc địa chỉ website. Trang web chỉ cung cấp thông tin tham khảo, không thay thế thăm khám.

## Cập nhật và kiểm tra
Nhánh `main` chứa các trang HTML, CSS, MJS và ảnh phục vụ GitHub Pages ngay tại thư mục gốc. Giữ `.nojekyll`. Các tệp JS cũ từ phiên bản trước không được các trang mới sử dụng.

- Chỉnh sửa `index.html`, `bach-phan-vi.html` và tệp CSS/MJS tương ứng.
- Với các trang sinh tự động, chỉnh mẫu trong `content/` và chạy:
  ```sh
  node scripts/build-knowledge.mjs
  node scripts/build-journal.mjs
  node scripts/build-practice.mjs
  node scripts/build-clinic.mjs
  for t in tests/*.test.mjs; do node "$t"; done
  ```
- Chạy thử bằng máy chủ HTTP cục bộ trước khi công khai. Đẩy bản đã kiểm tra lên nhánh phục vụ GitHub Pages.
- Không đưa tên, hồ sơ hoặc dữ liệu định danh bệnh nhân vào kho công khai. Chỉ sử dụng ảnh mẹ và bé đã có sự đồng ý của gia đình, có lược bỏ vùng chứa thông tin định danh.

Nguồn của bản này: Sites “Đồng hành cùng mẹ và bé”, phiên bản 11 (commit cbb9c0d8e08adff509af2d796fe70686f8c05131). Ảnh phòng siêu âm chuyển sang JPEG để giảm dung lượng tải; nội dung y khoa và công thức giữ nguyên.
