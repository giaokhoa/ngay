# D4 — Q6 Đại Thời (Hàm Trì) và Thiên Lại (Trí Tử) theo hai vòng Tứ Trọng

**Trạng thái:** chứng cứ nguồn Q6 dùng chung Q11, **SHADOW**, không phô chú hoặc chọn ngày.

## Bằng chứng trong nguyên thư

- Hán Q6 `WYG_006-20b`: `大時者正月起夘逆行四仲`, tên `大時` còn gọi `大敗`, `咸池`; bản Việt **Tập I trang in 496 / PDF 503** mục Đại Thời (Đại bại – Hàm trì) có vòng bốn Chi Mão, Tý, Dậu, Ngọ.
- Hán Q6 `WYG_006-24b`: `天吏者正月起酉逆行四仲`, còn gọi `致死`; Việt **Tập I trang in 500 / PDF 507** có vòng Dậu, Ngọ, Mão, Tý.
- Ở đây tháng lấy theo Chi tháng tiết khí và vòng Tứ Trọng, **không** dùng chung bảng định nghĩa 11 thần sát Q6 có mặt trong `factor-definitions.ts`; nhưng đều có cùng kiểu **12 Chi tháng → Chi ngày**.

## Thay đổi dùng chung

`q11-monthly-verified-registry.ts` nhận thêm hai identity gốc `大時` / `天吏` với định nghĩa đã có sẵn ở `q6-wedding-blocker-definitions.ts`, cùng Hán/Việt Quyển 6. `q11-native-fact-witness.ts`, audit, Q10 consistency gate và cả hai luồng tra nguồn **không phải sửa một evaluator riêng**: đều dùng phép kiểm chung `kiemTraYeuToTheoChiThangDaKhoa`. Các aliases chỉ là tên khác của **cùng thần sát**, không tạo thêm factor hoặc Kị độc lập.

**7 tests mới** bao gồm oracle Hán độc lập 2 vòng 12×12; tên & ref hai nguồn; chạy 365 ngày thật năm 2026; thiếu/trùng/giả factor; ngày Lập Xuân trên ba múi giờ; cùng source trace ngày→việc, việc→ngày và một lần tính thần sát/ngày. Cổng vẫn từ chối witness tháng khi một ngày có giao tiết đổi Chi tháng.

**Số liệu code sau bước này:** 765 quy tắc mã hóa, trong đó 624 có nguồn Q11 gốc; **441** đã có phép đọc, **183** chưa có. 38/73 đề mục có crosswalk, 35 chưa. Các số này **không cho biết phần trăm nội dung sách hoàn tất** và **không** cấp phép chú ngày tốt/xấu trước khi Q11 full-section oracle và Q10 31 khoản/ngoại lệ độc lập.

Xem [audit Q11](d4-q11-rule-implementation-coverage-audit.md), [11 bảng Q6 trước đó](d4-q11-q6-monthly-registry-witness.md), [cổng đủ nguồn Q10/Q11](d4-q10-q11-source-readiness-gate.md).
