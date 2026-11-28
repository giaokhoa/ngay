# D3 / D5.1 — Calendar-first UI, giữ route cũ trong migration

**Status:** WORKING UI SHELL / SOURCE-TRANSPARENT, 2026-11-29
**Bản đồ sản phẩm:** [system-blueprint.md](../system-blueprint.md)
**Nguồn:** chỉ _Hiệp Kỷ Biện Phương Thư_, Tập Việt I–II / Hán WYG pinned.

## 1. Học IA chứ không lấy thuật toán website Trung Quốc

Áp dụng cấu trúc **Lịch → chi tiết ngày → chọn ngày theo mục đích**
trong các site như 2345, 天气网; và đường tra cứu sách riêng.
Tham khảo: [benchmark](chinese-almanac-sites-benchmark-2026.md).
Không nhập Nên/Kị hay xếp hạng của website khác.

Các đường dẫn sản phẩm:

| Lối vào       | Route              | Cách hoạt động                                                                      |
| ------------- | ------------------ | ----------------------------------------------------------------------------------- |
| **Trang chủ** | `/`                | Lịch tháng là điểm vào chính; không DOB                                             |
| Xem lịch      | `/lich`            | Cùng lịch tháng, dùng dữ kiện API                                                   |
| Chi tiết ngày | `/lich/YYYY-MM-DD` | Deep link chọn ngày trong tháng, detail Can Chi/Trực/tiết khí/âm ngày               |
| Chọn ngày     | `/chon-ngay`       | **Legacy chuyển tiếp**; ghi rõ đang chuyển kernel, chưa nhận là product final       |
| Tra cứu       | `/tra-cuu`         | 12 nhóm tri thức/36 quyển, tài liệu nguồn đã kiểm; chi tiết section chưa hoàn thiện |

**Các đường dẫn Dụng sự cũ** như `/khai-truong`, `/cuoi-hoi`,
`/an-tang` **vẫn giữ**, chưa redirect/xóa khi chưa đạt D4/D6.

## 2. Chính xác màn hình và API

Frontend đọc `GET /calendar/months/:year/:month`
qua **same-origin proxy** `/calendar` (bổ sung prefix ở production
`apps/web/server.mjs`, vẫn chặn `/knowledge` và `/metrics`).
Một request trả đủ dữ kiện 28–31 ngày, không tạo 31 HTTP requests.

Lịch tháng thể hiện dương lịch, ngày âm **trong tháng**, tiết khí
khi xảy ra trong ngày và nút chọn ngày. Detail thể hiện:
Can Chi ngày, Can Chi tháng/năm **tại 12:00 giờ địa phương**,
Trực, và giải thích giới hạn. Navigation trên mobile có 3 mục,
nút đổi tháng và về hôm nay; các ngày có URL sâu.

**Không làm:** chưa có “ngày tốt/xấu”, bảng đếm việc Nên,
hoặc Nên/Kị tổng hợp từ Q10/Q11. Màn hình ghi rõ
“**Phần phô chú Nên/Kị chưa công bố**” và không lấy Trực/Can Chi
làm đánh giá tuyệt đối. Không mô tả ngày âm trong tháng
thành đầy đủ năm/tháng âm nhuận. Múi giờ mặc định
`Asia/Ho_Chi_Minh`, UI này chưa có selector timezone riêng.

## 3. Phần mã đã thay/thêm

- `apps/web/src/pages/public-calendar-page.tsx`: UI lịch và tra cứu;
  Chọn ngày legacy có cảnh báo chuyển tiếp.
- `apps/web/src/api/calendar.ts`: DTO và month fetch có abort, error.
- `apps/web/src/routes.ts`, `router.tsx`: 3 tuyến top-level và
  URL ngày; **tuyến Q11 cũ không bị xóa**.
- `apps/web/src/styles.css`: CSS namespace `lk-`, mobile responsive,
  focus states, không áp style khác cho trang legacy.
- `apps/web/server.mjs`: proxy thêm `/calendar` nhưng
  không mở internal `/knowledge`.
- Frontend contract tests, SSR route shell tests,
  production proxy test.

## 4. Chưa hoàn thành

- **D4:** bộ luận thống nhất dùng Q10/Q11 cùng evaluator
  và có oracle cho annotation; **chưa nối** vào màn hình.
- **D5:** phần Chọn ngày còn legacy có input ngày sinh; “Tra cứu”
  là bản đồ nguồn và link docs, chưa phải reader điều khoản.
- **D6:** chưa migrate 38 bộ đánh giá/route vào data registry.
- **D7:** chuyên sâu người/năm/giờ/hướng chưa có complete oracle.
- **D2:** cần thêm independent calendar/tiet khi/lunar source vectors,
  không lấy snapshot API tự tính làm oracle độc lập.

## 5. Exit criteria đã kiểm

- `/` là trang lịch theo ngày/tháng; không form ngày sinh.
- `/lich/:date` chọn tháng và highlight ngày.
- Same-origin `/calendar` có proxy test; `/knowledge` vẫn private.
- API client test, SSR three-nav tests, timezone and day payload
  đã kiểm theo endpoint backend.
- `pnpm run ci` phải xanh trước merge.

**Không phát biểu “đã xong toàn hệ thống”.** Đây là bước đầu UI
đúng bố cục, còn lõi Nên/Kị là giai đoạn tiếp theo.
