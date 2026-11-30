# D6 — Liên kết 38 route legacy về định danh nguồn Q11

**30/11/2026 — bước tiến D6, CHƯA đạt D6 Gate và không thay kết luận legacy.**

## Bằng chứng và hợp đồng

Nguồn là một registry Quyển 11 Hán 73 mục được pin checksum;
38 mục trong đó đã có vertical production, 35 mục không có.
Cả 73 là **mục sách**, không phải 73 engine hoặc 73 phép chọn ngày.
Theo chính sách từ Quyển 10/11, các nhãn xếp hạng của
38 route legacy chưa qua phép cân đủ Q10 nên không thể
được gọi là ngày tốt/xấu của Hiệp Kỷ.

Trang legacy dùng chung TrangXemNgay nay đọc catalog Q11
qua API public có sẵn. Một hàm duy nhất kiểm tra:
73 mục đúng ordinal/ID, đúng 38 vertical/35 không vertical,
38 mã vertical **không trùng nhau**, chỉ liên kết tới
38 tên route đã tồn tại. Bất kỳ sai lệch nào thì
không tạo link nguồn (không bịa ánh xạ).

Từ mỗi route legacy hợp lệ, người dùng có thể mở
trang /chon-ngay với cùng định danh mục Q11 và tháng
dân sự đang xem (tuNgay = ngày 01; denNgay = cuối tháng,
đúng năm nhuận). Đường dẫn **không chứa ngày sinh**
hoặc input tương chủ. Trang tra chứng cứ source-only
tiếp nhận query URL, chỉ cho tra lại từ mục lục 73,
không tự gửi query, không gán ngày tốt, không
động vào điểm số/giao diện legacy.

## Kiểm thử và giới hạn

- 38/38 route keys đối chiếu duy nhất với 38 source IDs
  trong fixture kiểm cấu trúc; 35 heading không vertical
  vẫn không tạo đường dẫn legacy.
- Tháng Hai 2028 kết thúc 29, tháng Hai 2026 là 28;
  input tháng không hợp lệ không được chế thành ngày.
- Chống giả trùng maVertical, mã route không tồn tại,
  thiếu/chèn nguồn Q11, sai ordinal, cờ vertical giả.
- SSR /chon-ngay đọc tham số ngày và giữ lời cảnh báo
  không chọn ngày; không lộ DOB.

**D6 Gate chưa đạt:** 38 bộ evaluator legacy vẫn tồn tại
và chưa có dual-run oracle cũ/mới, chưa có parity verdict,
chưa deprecate route/engine. Đây là liên kết catalog
và deep link, không phải migration hoàn tất.
