# D4 Q11 — Ngày âm theo Sóc địa phương làm chứng cứ từng quy tắc

**Trạng thái:** raw positive witness nguồn Q11; không phải ngày Nên/Kị đã cân theo Q10, không là tính lịch âm thứ hai.

## Căn cứ sách

- `§34 整容剃頭` (Chỉnh dung, cắt tóc), Việt Tập I trang in **853**, Hán `WYG_011-16a`: **Kị ngày âm 12 và 15** (`每月十二日十五日`), bên cạnh Kị ngày Đinh và các thần sát.
- `§35 整手足甲` (Sửa móng tay, chân), Việt Tập I trang in **853**, Hán `WYG_011-16a`: **Kị ngày âm 1, 6, 15, 19, 21, 23** (`每月一日六日十五日十九日二十一日二十三日`).

Ngày âm **khác** Can/Chi ngày và Thập nhị Trực. Thứ tự Q10 `鋪註條例` còn định đoạt việc có ghi Kị cuối cùng hay không; điều kiện nguyên bản khớp **không phải** verdict ngày xấu.

## Không viết lịch âm mới

Sử dụng **`TinhLichService.tinhThongTinNgayAm(ngayDanSu,muiGio)` có sẵn** (bên dưới là `lunar-day.ts`, pha Sóc thiên văn):

- Ngày dân sự địa phương **chứa thời điểm Sóc** là **mồng 1 cả ngày**. Không suy tháng âm theo Sóc gần nhất trước _chính ngọ_ vì Sóc có thể xảy ra **sau buổi trưa**.
- Ngày âm từ 1–30, kèm `ngaySoc`, `ngaySocKeTiep`, `ngayDanSu` và `muiGio`. Phần witness Q11 **kiểm tra chéo** số ngày: khoảng cách từ ngày Sóc đến ngày dân sự + 1 phải đúng `ngayTrongThang` và ngày dân sự phải trước Sóc kế tiếp. Source không nhất quán → throw.
- `lapBoChungCuNguonQ10Q11TheoNgay` lấy ngày âm **một lần từ cùng calendar service** và truyền vào `lapChiMucChungCuNguonQ11` cho cả 73 section. Không tính lại thần sát (vẫn **một lần `TinhYeuToNgayService.tinh`**) và không khởi tạo evaluator Q11 riêng.
- `layChungCuTungRuleNguonQ11` chỉ chấp nhận `NGAY_AM` nếu có `ChungCuNgayAmQ11` hợp lệ và rule gốc có nguồn Hán+Việt **Quyển 11 đúng section**, đã xác minh.
- Trace giữ `loaiDieuKien:'NGAY_AM'`, `maNgayAm` và `nguonLich:['LICH:NGAY_AM_THEO_SOC_MUI_GIO']`. Đây là **nguồn tính nội bộ**; không phải một quyển sách mới, không suy Nên/Kị từ thiếu rule.
- Khi thiếu chứng cứ ngày âm, giữ **chưa đủ phương pháp**, không tự áp các Kị theo số ngày.

Các điều kiện Q11 còn lại (phần việc con, Thổ vượng, Sóc–Huyền–Vọng như một **yếu tố riêng**, các phép Q10 cân cát/hung/ngoại lệ) không được tự đổi thành số ngày âm ở bước này.

## Kiểm thử

8 tests mới trong `q11-lunar-day-witness.spec.ts`:

- Nguồn Q11 §34 ngày âm **12 và 15**; §35 đủ **sáu số ngày** nêu ở nguyên văn, so với lịch thực từ tháng 2 đến tháng 3/2024.
- Ngày **29/01/2025** có Sóc và được tính là mồng 1, kể cả trường hợp Sóc sau chính ngọ.
- Một Sóc ở **10/02/2024** theo giờ Việt Nam tương ứng ngày **09/02/2024** theo giờ Los Angeles; ngày dân sự chứa Sóc của từng múi giờ đều là mồng 1.
- Không có witness lunar → không suy Kị; số ngày giả 0/31, số 15 không khớp ngày Sóc, Sóc kế tiếp sai, múi giờ trống → từ chối.
- Rule bị pha thêm nguồn Q10 không được giả thành Q11 nguyên gốc.
- Dù raw witness có mặt, `daKhoaToanBoMucQ11: false`, 73 mục gốc, không điểm/xếp loại, không ảnh hưởng production `calendar/date-selection`.

**Chưa có:** full Q11 nguyên bản và full 31 điều lệ Q10, phép cân cát–hung và Q33/Q34 theo ngữ cảnh. Không dùng witness `NGAY_AM` để tự tạo `DuKienPhoChuQ10` có `daKhoaNguon=true`.

Xem [Thổ Vượng nguồn Q11 theo Tứ Lập](d4-q11-earth-reign-witness.md),
[Can Chi ngày Q11](d4-q11-day-stem-branch-witness.md), [Thập nhị Trực Q11](d4-q11-twelve-officer-witness.md), [bundle cùng ngày Q10/Q11](d4-q10-q11-one-day-source-bundle.md).
