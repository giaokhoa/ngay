# D4 Q11 — Chứng cứ nguồn theo **Can ngày và Chi ngày** từ cùng bộ lịch

**Trạng thái:** raw positive witness từng quy tắc Q11, chưa có phép cân cát–hung Q10 hoặc kết luận ngày.

## Căn cứ trong sách

Quyển 11 `用事` có các điều kiện Can/Chi **ngày** riêng, không phải thần sát theo tháng:

- `§33 沐浴` (Tắm gội), Việt Tập I trang in **853**, Hán `WYG_011-15b`: `宜除日解神除神亥子日` — có Nên ngày **Hợi và Tý**, ngoài các điều kiện Trực Trừ và thần sát.
- `§34 整容剃頭` (Chỉnh dung, cạo/cắt tóc), Việt Tập I trang in **853**, Hán `WYG_011-16a`: `忌...丁日每月十二日十五日`. Riêng **Can Đinh** là điều kiện Kị theo Can ngày, không được nhập với ngày âm 12/15.
- `§54 開倉庫出貨財` (Mở kho, xuất hàng tiền), Việt Tập I trang in **858**, Hán `WYG_011-21a..21b`: `忌...甲日`; Can Giáp là một nguyên nhân Kị có nguồn của đúng mục đó.

Bản thân Q10 `鋪註條例` còn cân/giải các quan hệ, nên **trùng ngày Can/Chi không tự chứng nhận ngày Nên/Kị cuối cùng**.

## Dùng đúng Can Chi ngày từ một bộ lịch

Trong **cùng** `layChungCuTungRuleNguonQ11` đã tồn tại, thêm hai điều kiện của `QuyTacDungSu`:

- `CHI_NGAY`: đối chiếu Chi trong `TinhLichService.tinhCanChiNgay(ngayDanSu)`.
- `CAN_NGAY`: đối chiếu Can từ chính cùng một kết quả đó.

Chỉ xử lý rule có **cả nguồn Hán và Việt Quyển 11 đúng section** và đã xác minh. Trace từng rule có `loaiDieuKien`, `maChiNgay` hoặc `maCanNgay`, `nguonLich: ['LICH:CAN_CHI_NGAY_DAN_SU']`, cùng source refs nguyên văn Q11. `nguonLich` ở đây đánh dấu bộ tính **nội bộ**, **không phải** tên một Quyển sách mới hoặc lời chứng minh toàn bộ phô chú.

Phép này **không** dùng Chi tháng để suy Can/Chi ngày, nên ngày đổi tiết/Chi tháng vẫn có thể nhận dạng riêng Can Chi **ngày dân sự**; tuy nhiên không được coi các điều kiện Trực hoặc sao theo tháng đã ổn định cả ngày. Độ tin cậy Can Chi phụ thuộc bộ lịch dùng chung (không tự có một công thức thứ hai).

- Không thấy Can/Chi trùng rule → **không có witness cho rule đó**, không suy thành “không Nên”, “không Kị”.
- Kết quả theo 73 mục trong `lapChiMucChungCuNguonQ11`, chạy cùng `lapBoChungCuNguonQ10Q11TheoNgay` một lượt factor; chiều việc→ngày lọc **đúng chỉ mục này**.
- Các mệnh đề `NGAY_AM`, `THO_VUONG` và điều kiện hợp thành chưa được mở ở bước này; `daKhoaToanBoMucQ11=false` bất biến.

## Kiểm thử và giới hạn

8 bài kiểm mới `q11-can-chi-day-witness.spec.ts`:

- Toàn bộ tháng 11/2026: đúng Nên Chi Hợi/Tý của §33, đúng Kị Can Đinh của §34, đúng Kị Can Giáp của §54, không nhầm tên mục nguồn.
- Không có matched rule Can/Chi: không khẳng định không Nên/Kị.
- Rule pha source Q10 → từ chối raw witness.
- Ba múi giờ tại ngày Lập Xuân: vẫn phân biệt Can/Chi **ngày dân sự** so với Trực theo Chi tháng phải để UNKNOWN cho cả ngày giao tiết.
- Việc→ngày lọc chính source-witness index cho Đinh nhật; không thêm engine riêng.
- Giữ một lần tính yếu tố, 73 mục và dấu nguồn chưa đầy đủ; không xuất ngày tốt, tuổi, hướng.

**Chưa hoàn tất:** nguồn Q11 của mọi thần sát/điều kiện, ngày âm, Thổ vượng, 31 điều lệ ưu tiên/ngoại lệ Q10, tương chủ Q33/Q34 khi có người/hướng. Không nối `calendar/date-selection` production, không nâng cổng oracle cho điều chưa đủ chứng cứ.

Xem [ngày âm Q11 theo Sóc](d4-q11-lunar-day-witness.md),
[Thập nhị Trực Q11](d4-q11-twelve-officer-witness.md), [chỉ mục 73 Q11](d4-q11-one-book-index.md), [bundle một ngày Q10/Q11](d4-q10-q11-one-day-source-bundle.md).
