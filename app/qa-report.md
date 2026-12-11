# Báo cáo kiểm tra - S05 Bài 01

## Đối chiếu 5 quyết định thiết kế

| STT | Điều cần kiểm | Đang thấy trước sửa | Phải là | Bằng chứng trước sửa |
|---:|---|---|---|---|
| 1 | Kiểu danh sách | Bảng | Thẻ | [Ảnh trước sửa](evidence/00-calendar-before.png) |
| 2 | Định dạng ngày và giờ | Ngày dạng `2026-12-14`; giờ dạng `09:00 - 10:00` | Ngày hiển thị dạng "Thứ Hai, 14/12", giờ dạng "09:00–10:00". | [Ảnh trước sửa](evidence/00-calendar-before.png) |
| 3 | Màu và nút | Nút hủy màu xanh `#1d4ed8`, bo góc `2px`; màu chính `#b3121b` đã có ở các nút điều hướng | Màu chính #b3121b, nút bo góc 8px. | [Ảnh trước sửa](evidence/00-calendar-before.png) |
| 4 | Bảo vệ thao tác hủy | Nút "Hủy" gửi yêu cầu hủy ngay, không có bước xác nhận | Hủy lịch thì xác nhận ngay trên thẻ bằng nút "Chắc chắn hủy", không dùng hộp confirm(). | [Ảnh trước sửa](evidence/00-calendar-before.png) |
| 5 | Trạng thái không có lịch | Chỉ hiện "Không có dữ liệu.", không có nút hành động | Không có lịch nào thì hiện lời nhắn và nút "Đặt phòng". | [Ảnh trước sửa](evidence/00-calendar-before.png) |

## Kết quả sau sửa

| STT | Kết quả |
|---:|---|
| 1 | Lịch hiển thị dạng thẻ, không còn dùng bảng. |
| 2 | Ngày hiển thị dạng "Thứ Hai, 14/12"; giờ hiển thị dạng "09:00–10:00". |
| 3 | Nút hủy dùng màu chính `#b3121b` và bo góc `8px`. |
| 4 | Nút "Hủy" chỉ mở bước xác nhận trên thẻ. Chỉ nút "Chắc chắn hủy" mới gửi yêu cầu hủy; "Giữ lịch" đóng xác nhận và giữ nguyên lịch. |
| 5 | Trạng thái rỗng hiển thị lời nhắn và nút "Đặt phòng", nút mở form đặt phòng. |

## Kiểm thử thực tế

- Hai lịch: hiển thị đủ hai thẻ cùng ngày/giờ đã định dạng.
- Xác nhận hủy: nhấn "Hủy" không gửi PATCH; nhấn "Giữ lịch" giữ nguyên hai lịch.
- Một lịch: xác nhận hủy một lịch, còn lại đúng một thẻ.
- Không có lịch: hủy lịch cuối cùng, thấy lời nhắn và nút "Đặt phòng"; nút mở form.
- Bảo toàn dữ liệu kiểm thử: sao lưu DB trước thử nghiệm và khôi phục sau đó; SHA-256 của DB sau khôi phục trùng bản sao lưu.
- Responsive: viewport rộng 375px không tràn ngang; thẻ và nút hủy vẫn hiển thị.
- Build: `npm run build` thành công.
- Test tự động: dự án không khai báo script test; đã kiểm thử tương tác trên ứng dụng đang chạy.

## Ảnh bằng chứng

- [00-calendar-before.png](evidence/00-calendar-before.png): màn hình thật trước sửa.
- [01-calendar-main.png](evidence/01-calendar-main.png): màn hình chính sau sửa với hai lịch.
- [02-calendar-list.png](evidence/02-calendar-list.png): danh sách thẻ sau sửa.
- [03-calendar-empty.png](evidence/03-calendar-empty.png): trạng thái không có lịch.
- [04-calendar-interaction.png](evidence/04-calendar-interaction.png): còn một lịch sau khi xác nhận hủy lịch đầu tiên.
- [05-calendar-protection.png](evidence/05-calendar-protection.png): xác nhận hủy hiện trên thẻ trước khi gửi yêu cầu.
