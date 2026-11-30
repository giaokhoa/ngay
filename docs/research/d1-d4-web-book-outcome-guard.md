# D1/D4 — web đọc trạng thái kết luận ba trục của Q11

Ngày 30/11/2026, sau khi PR #330 nối contract canonical vào API chứng cứ nguồn Q11 theo ngày:

- Web hiện có `KetQuaLuanSachTheoMucApi` và guard đọc field `ketQuaLuanSachTheoMuc` từ API.
- Nếu field có mặt, chỉ nhận `CHUA_KHOA_NGUON / CHUA_KET_LUAN / CHUA_THE_KET_LUAN`, đúng mã § Q11, ngày ISO, revision có hai SHA256 Q10/Q11 và **đúng tập blockers của mục đã chọn**.
- Không nhận giả `NEN`, `KY`, `KHONG_CHU`, “chọn”, “loại”, “đã khóa đủ”, hay trace Q10 không có oracle.
- Vẫn tương thích các test fixtures và bản API cũ **không trả** field; đây không phải cổng đủ để chứng nhận final verdict cho client. Trạng thái gốc của endpoint vẫn là chưa đủ kết luận.
- Khi API cung cấp field, UI hiển thị ba trục + revision; không nảy sinh tính ngày sinh, factor pass hay route mới.

## Giới hạn

Đây là kiểm tra hợp đồng cho field public, **không** phải oracle Q10/11. Q10 31/31 khoản có nguồn, 0/31 oracle full-day; không đổi trạng thái D1/D4/D5 thành complete. Bước sau cần versioning contract bắt buộc và kiểm thử e2e với API thật trước khi bỏ nhánh tương thích vắng field.
