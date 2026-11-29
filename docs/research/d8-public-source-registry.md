# D8 (bản đầu) — Tra cứu 36 quyển trực tiếp từ registry nguồn

**Status:** READ-ONLY PUBLIC METADATA, 2026-11-29
**Nguồn:** duy nhất Hiệp Kỷ, Việt Tập I–II và Hán WYG pin.
**Roadmap:** [implementation-roadmap.md](../implementation-roadmap.md)

## Mục đích

Trước đây màn hình `/tra-cuu` trình bày 12 nhóm thư tịch bằng
danh sách tĩnh. Người dùng không thấy **quyển nào chưa được triển khai**,
mức độ đối chiếu nào đã có và trường hợp Q14 dùng bản Hán dự phòng.

Đọc trạng thái từ cùng **`HO_SO_36_QUYEN_HIEP_KY`**
trong `apps/api/src/sources/hiep-ky-registry.ts`;
không tạo database kiến thức dùng trong hot path, không tải toàn văn
hai PDF lên public web, không suy từ trang SEO.

## API và dữ liệu

- `GET /book/volumes` — 36 records/12 nhóm; Tập Việt 1/2, tên
  Hán, nhóm Hán–Việt, phạm vi oracle từng quyển, revision Hán,
  và số lượng partial vs unimplemented.
- `GET /book/volumes/:volume` — thông tin **một** quyển 1–36.
- Q14 trả `WIKISOURCE_WYG_FALLBACK` rõ ràng; không nhận nhầm
  file `KR3g0051_014.txt` thành Quyển 14.
- `soQuyenOracleDayDu=0`, trạng thái chỉ có
  `ORACLE_MOT_PHAN` / `CHUA_IMPLEMENT`, **không** tự đánh dấu
  toàn quyển verified.
- Không truy vấn `knowledge` PostgreSQL. Chỉ trả dữ liệu metadata
  đã xuất hiện trong source manifest và chưa chứa văn bản gốc dài.

Frontend `/tra-cuu` giữ các nhóm sách dễ hiểu và dùng
`GET /book/volumes` để hiển thị trạng thái từng quyển dưới
đúng nhóm. Mỗi quyển có thể mở phần mô tả phạm vi đã kiểm;
Q14 có lời nhắc nguồn Hán fallback. API lỗi thì vẫn hiện được
nhóm sách và nút thử lại; không giả là API đã xác nhận.

Public edge proxy mở duy nhất `/book` bên cạnh `/calendar`
và `/date-selection`; `/knowledge` và `/metrics`
tiếp tục **không public**.

## Định nghĩa đã xong và chưa xong

**Đã có:**

- Cấu trúc duy nhất từ manifest 36 quyển, 12 nhóm.
- Endpoint công khai đọc dữ liệu, kiểm 400 cho sai quyển.
- Client API dùng một request, validation số quyển và mức `0 full`.
- UI Tra cứu hiển thị kiểm chứng một phần / chưa triển khai,
  không quảng cáo các section chưa có phép thực hiện.
- Tests API/HTTP/frontend client/proxy và CI.

**Chưa có:**

- Reader toàn văn theo từng mục với điều khoản Việt/Hán.
- 73 mục Q11 đầy đủ dưới dạng machine catalog.
- Truy luận nguồn → rule → kết quả ngày tự động ở UI.
- Oracle full của bất kỳ quyển nào.
- So sánh hai **bộ sách** (không thuộc phạm vi sản phẩm).

**Bước nối tiếp:** trình bày Q10 clause/Q11 canonical và dấu vết
ngay khi D4 resolver được source-lock và có independent
date fixtures; không biến metadata thành kết luận Nên/Kị.

Xem [ADR 0014](../decisions/0014-product-first-complete-system.md)
và [tổng quan 36 quyển](../source-to-system-matrix.md).
