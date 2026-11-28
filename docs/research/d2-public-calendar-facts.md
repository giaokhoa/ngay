# D2.1 / D5.1 — API lịch công khai không cần ngày sinh

**Status:** PUBLIC CALENDAR FACTS ENDPOINT / PARTIAL BOOK COVERAGE (2026-11-29)

## Mục đích

Bỏ phụ thuộc **ngày sinh bắt buộc** đối với đường xem lịch thông thường,
nhưng không phát biểu Nên/Kị trước khi bộ giải `鋪註條例` Q10/11
được source-lock và có oracle.

Endpoint mới:

```text
GET /calendar/days/2026-11-29?muiGio=Asia/Ho_Chi_Minh
GET /calendar/days/2026-11-29
GET /calendar/months/2026/11?muiGio=Asia/Ho_Chi_Minh
```

Không có yêu cầu DOB, không liên quan bộ lọc 38 việc. Truy vấn tháng
trả một danh sách **28–31 ngày trong một response** dùng cùng hàm dữ kiện
ngày, tránh 30–31 HTTP calls từ giao diện. API tháng chỉ đưa dữ kiện lịch,
không đưa bảng xếp loại Nên/Kị.

## Hợp đồng và độ chính xác

`DuKienNgayLichCongKhai` trả:

- `ngayDanSu`, `muiGio`, `gioThamChieu = 12:00`;
- `canChiNgay`, `canChiNamTaiGiuaNgay`,
  `canChiThangTaiGiuaNgay`, `trucTaiGiuaNgay`;
- `tietKhiTrongNgay`, `ngayAmTrongThang`,
  `ngaySoc`, `ngayCuoiThangAm`;
- `phamVi = DU_KIEN_LICH_PHAP_CHUA_PHO_CHU`.

Giữ **tên can chi năm/tháng tại giữa ngày**: vào ngày có giao tiết
hay Lập Xuân, không được tuyên bố cả ngày có một Can Chi tháng/năm
không đổi. Danh sách `tietKhiTrongNgay` để nhận biết ngày chuyển tiết.
`ngayAmTrongThang` là số **ngày âm**, chưa chứng nhận đầy đủ năm/tháng
âm nhuận. Không trả số việc tốt, Nên/Kị hoặc `TOT/TRUNG_BINH`.

Dùng lại duy nhất `TinhLichService`, không tạo thêm
`lichEngine2`, không query database. Endpoint route
`/calendar/days/:date` được đăng ký tại `LichModule`.
`muiGio` mặc định là `Asia/Ho_Chi_Minh`, ngày dân sự theo ISO;
ngày không tồn tại hay múi giờ không hợp lệ trả HTTP 400.

## Kiểm tra

- Unit: ngày 2026-11-29 cho Can Chi/tiết khí/ngày âm
  **khớp trực tiếp** service có sẵn; không tính Nên/Kị.
- Boundary: 2026-02-04 (ngày có khả năng giao Lập Xuân),
  giữ `gioThamChieu = 12:00` và xuất `tietKhiTrongNgay`.
- API HTTP: 200 không có ngày sinh, 400 với 2026-02-30 hoặc
  `Asia/Invalid`; không có `thongKe`, `xepLoai`, `nen` trong DTO.
- Tháng: 28/29/30/31 ngày chính xác theo lịch dân sự; HTTP request tháng
  trả cùng cấu trúc từng ngày, test leap year 2028, tháng 11/2026.
- Full CI: lint/typecheck/unit/build toàn repo.

**Giới hạn:** test trên gọi lại các calculator đã có để kiểm hợp đồng
và đường dây, **không** là oracle độc lập chứng minh lịch pháp đúng
mọi ngày/địa phương/tiết giao. Oracle trong các quyển Q1/Q9/Q12–13/
Q20–32 vẫn cần thêm chứng cứ để nâng trạng thái. Không thay
`apps/web/src/pages/home-page.tsx` trong PR này.

## Tiếp theo

- D3/D5: trang lịch tháng và chi tiết ngày sử dụng endpoint, không DOB.
- D4: khi Q10/Q11 kernel đủ bằng chứng, mới nối phần Phô chú
  vào cùng màn hình với nhãn `DA_KHOA`, `PARTIAL` hoặc `CHUA_DU`.
- D2: thêm oracles theo tiết, timezone và lịch âm, không tự
  lấy ngày từ các trang Trung Quốc làm nguồn.

Xem [roadmap](../implementation-roadmap.md),
[ADR 0014](../decisions/0014-product-first-complete-system.md).
