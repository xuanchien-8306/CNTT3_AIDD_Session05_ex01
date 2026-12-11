# Nhật ký AI - S05 Bài 01

## 1. Mục tiêu

Hoàn thiện màn hình "Lịch của tôi" trong `ex01/app` theo đúng năm quyết định trong tài liệu chính thức, kiểm thử giao diện và thao tác thực tế, đồng thời lưu báo cáo và ảnh bằng chứng.

## 2. Tài liệu đã đọc

- `docs/design-decisions.md` (đọc toàn bộ).
- `README.md` ở thư mục gói bài tập (hướng dẫn Node.js, chạy ứng dụng và xem dữ liệu).
- `templates/ai-log.md` (mẫu nhật ký).
- `package.json`, cấu hình Vite, các component màn hình, stylesheet và mã API/cơ sở dữ liệu liên quan.

## 3. Năm quyết định thiết kế được kiểm tra

1. Ngày hiển thị dạng "Thứ Hai, 14/12", giờ dạng "09:00–10:00".
2. Danh sách hiển thị bằng thẻ, không dùng bảng.
3. Màu chính #b3121b, nút bo góc 8px.
4. Hủy lịch thì xác nhận ngay trên thẻ bằng nút "Chắc chắn hủy", không dùng hộp confirm().
5. Không có lịch nào thì hiện lời nhắn và nút "Đặt phòng".

## 4. Điểm không khớp trước khi sửa

- Danh sách đang dùng bảng.
- Ngày ở định dạng ISO và giờ dùng dấu gạch nối thường.
- Nút hủy màu xanh, bo góc 2px.
- Nút hủy gọi API ngay, không có bước xác nhận.
- Không có lịch thì chỉ hiện "Không có dữ liệu.", không có nút "Đặt phòng".

Hiện trạng trước sửa được lưu tại `evidence/00-calendar-before.png` và đối chiếu trong `qa-report.md`.

## 5. Tệp đã thay đổi

- `src/MyBookings.jsx`: định dạng ngày/giờ; đổi bảng thành thẻ; thêm xác nhận hủy trong thẻ; thêm trạng thái rỗng và nút điều hướng đặt phòng.
- `src/styles.css`: đổi nút hủy sang màu chính, bo góc 8px; bỏ style bảng không còn sử dụng.
- `qa-report.md`: bảng đối chiếu trước/sau và kết quả kiểm thử.
- `ai-log.md`: nhật ký công việc này.
- `evidence/`: ảnh chụp ứng dụng trước và sau sửa.
- Đóng gói sản phẩm tại `ADV-K24_AIDD_Session05_Ex01/` theo mã thư mục làm việc `ADV-K24`; bản đóng gói không chứa `node_modules`, `dist` hoặc database.

Không thay đổi API hay nghiệp vụ đặt phòng. Dữ liệu demo đã được khôi phục sau khi kiểm thử hủy.

## 6. Các trường hợp đã kiểm thử

- Hai lịch: cả hai thẻ và định dạng ngày/giờ hiển thị đúng.
- Nhấn "Hủy": không gửi yêu cầu PATCH trước xác nhận.
- Nhấn "Giữ lịch": xác nhận đóng, lịch vẫn còn.
- Xác nhận hủy: một lịch bị hủy, lịch còn lại vẫn hiển thị.
- Hủy lịch cuối: trạng thái rỗng và nút "Đặt phòng" xuất hiện.
- Nhấn nút ở trạng thái rỗng: form đặt phòng mở ra.
- Responsive ở viewport 375 × 812: không tràn ngang, nút vẫn hiển thị.
- Sau kiểm thử, khôi phục DB từ bản sao lưu và so sánh SHA-256; hai hash trùng nhau.

## 7. Build và test

- `npm run build`: thành công.
- `npm run`: dự án không có script test tự động; đã kiểm tra trực tiếp trên ứng dụng chạy bằng Vite và API.
- Lệnh `npm install` đầu tiên được chạy ở workspace root nên không tìm thấy `package.json`; đã chạy lại ở `ex01/app` và cài dependencies thành công.
- Ảnh chụp đầu tiên bị sai màn hình; đã điều hướng lại "Lịch của tôi", chụp lại và kiểm tra đúng nội dung trước khi sửa.
- Lần chạy kiểm tra trình duyệt đầu tiên dùng locator tên "Đặt phòng" chưa giới hạn, trùng với nút điều hướng; đã giới hạn locator trong trạng thái rỗng và chạy lại thành công.

## 8. Ảnh bằng chứng

- `evidence/00-calendar-before.png`: hiện trạng trước sửa.
- `evidence/01-calendar-main.png`: hai lịch ở màn hình sau sửa.
- `evidence/02-calendar-list.png`: danh sách thẻ.
- `evidence/03-calendar-empty.png`: trạng thái không có lịch.
- `evidence/04-calendar-interaction.png`: còn một lịch sau thao tác hủy được xác nhận.
- `evidence/05-calendar-protection.png`: xác nhận hủy trước khi thực hiện.

## 9. Vấn đề còn tồn tại

- Không ghi nhận lỗi giao diện hoặc lỗi nghiệp vụ trong các trường hợp đã kiểm thử.
- Không có bộ test tự động trong cấu hình dự án.
- Thư mục làm việc không nằm trong Git repository; không thể xác định branch hoặc trạng thái Git.
