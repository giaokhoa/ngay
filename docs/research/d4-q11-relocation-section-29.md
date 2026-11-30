# D4 — Quyển 11 §29 般移〈移徙同〉 (Di chuyển, dời bếp): 14 Nghi / 15 Kị; Dịch Mã ≠ Thiên Mã

**Đối chiếu nguồn 30/11/2026:** Bản Việt _Hiệp Kỷ Biện Phương Thư_ Tập I, **trang in 852 / PDF scan trang 859** (DI CHUYỂN, DỜI BẾP), bản Hán Quyển 11 `KR3g0051_WYG_011-14b`, đề mục đầy đủ `般移(移徙同/)`, tên rút gọn **`般移`**. Bản Việt và Hán thống nhất **14 Nghi / 15 Kị**, khác §30 遠迴 (đi xa trở về) là mục không có dòng Nghi riêng.

## Bản văn gốc theo đúng thứ tự

**14 Nghi** `宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日驛馬天馬成日開日` — Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, **Dân nhật**, **Dịch Mã 驛馬**, **Thiên Mã 天馬**, Trực Thành, Trực Khai.

**15 Kị** `忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓歸忌往亡` — Nguyệt Phá, Trực Bình, Trực Thu, Trực Bế, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yếm, Đại Thời, Thiên Lại, Tứ Phế, Ngũ Mộ, **Quy Kị 歸忌**, Vãng Vong.

### Ba bảng nguồn phải tách biệt

- **Dịch Mã 驛馬** là thần Q6, nguồn Việt I **p481** / Hán Q6. Bảng 12 Chi tháng × Chi ngày độc lập; **tháng Dần: ngày Thân (申)**. Không coi Dịch Mã là Thiên Hậu nguyên tố khác khi Hán Q6 ghi cùng vị trí.
- **Thiên Mã 天馬** là thần Q6, Việt I **p532** / Hán Q6 `正月起午，順行六陽辰`; **tháng Dần: ngày Ngọ (午)**. Bảng đủ 12 tháng có kiểm thử 12×12 độc lập tại `moving-factors.spec.ts`. **Khác** Dịch Mã tháng Dần ngày Thân.
- **Quy Kị 歸忌** là Kị Q6, Việt I **p547**, Hán WYG_006-63b..64a `孟月丑仲月寅季月子`. **Tháng Dần: ngày Sửu (丑)**. Q10 Việt I p822 còn nêu Quy Kị không bị Đức, Hợp, Xá, Nguyện xóa, nhưng đây là quy tắc ưu tiên Kị liên quyển, **không** phải kết luận chọn ngày của Q11.

Trong 720 tổ hợp **12 tháng × 60 Can Chi**, mỗi thần trong ba bảng khớp **60/720**, và Trực Thành/Khai mỗi Trực **60/720**. So sánh true và false cả ba bảng, không kết luận “không báo thần” nghĩa là không có thần. `月破` là Chi ngày xung Chi tháng Q20, không phải Trực Phá. Dân nhật Q5 theo mùa và Thiên Đức Q5 theo Thiên Can/quẻ giữ nguyên phương pháp nguồn đã kiểm.

## Khóa nguồn mà không tự sinh ngày tốt/xấu

- `q11-original-section-closure.ts` có **một** contract nguyên văn `RULE_GOC` §29 đúng 14 Nghi/15 Kị. `di-chuyen-rules.ts` dùng **29 rule production hiện có**, giữ **đề mục nguồn đầy đủ** `muc='般移〈移徙同〉'` nhưng chuẩn `tenGoc='般移'` trùng nhãn hiển thị, và thêm anchor Hán tờ `WYG_011-14b`. Mỗi rule phải có chứng cứ Việt I p852 cùng Hán 14b; không sửa công thức production hoặc giả thêm Nghi.
- Phép Q6 `MaYeuTo.THIEN_MA` được đưa vào source-method registry với đúng hai tham chiếu đã có; phép Q6 `MaYeuTo.DICH_MA` có kiểm song bản Việt p481 riêng và bảng nguyên gốc. Cùng `TinhYeuToNgayService` có sẵn và một lượt tính factor cho mọi mục ngày, không xây máy lịch mới. `q10-q11-source-consistency.ts` độc lập so mọi mệnh đề Q11 với trace nguyên trạng.
- Ngày chứa **Jie đổi Chi tháng**, các bảng theo Chi tháng/Trực/mùa cùng Thiên Đức Q5 đều `CHUA_DU_CHUNG_CU` **cho cả ngày dân sự**; không mượn Chi tháng tại giờ chính ngọ. Trong tháng bình thường **8/12 tháng không vướng hướng quẻ Thiên Đức** có thể đọc đủ 29 mệnh đề Nghi/Kị nguồn gốc; 4 tháng quẻ giữ `UNKNOWN`. Không có nghĩa ngày đó hợp để di chuyển, vì thứ tự ưu tiên và ngoại lệ Q10 vẫn chưa đủ oracle cả ngày.

## Kiểm thử

- `q11-original-relocation-section-29.spec.ts` **7 kiểm thử**: đúng tên Hán đầy đủ, Việt p852/PDF859, Hán WYG_011-14b; 14 Yi/15 Ji theo vị trí và 29 rule song bản; bảng Q6 Dịch Mã/Thiên Mã/Quy Kị độc lập có 12 tháng và đúng trang 481/532/547; **720 tháng ×60 Can Chi**, **365 ngày 2026**, **36 ngày Jie ở 3 múi giờ IANA**, **29 tra cứu hai chiều** bảo đảm một factor pass/ngày; chống giả tựa đề, trang, thiếu/nhân rule, sửa bảng Thiên Mã và giả kết luận cát hung.
- Sau merge với §68, Quyển 11 đạt **68/73 mục khóa trọn văn bản nguồn**, **20** mục đủ phép phổ quát cho ngày không giao tiết, **14** mục bổ sung đủ phép có điều kiện trong tám tháng không-quẻ. **765 rule production** hiện có **không thay đổi số lượng**, nhưng **29 rule DI_CHUYEN được nâng từ chưa khóa Q11 lên đã khóa**: audit **698→727 source-locked / 688→717 đọc được / 67→38 ngoài Q11 /10 chưa đủ phép đọc**; **Q10 0/31** kết luận ngày đầy đủ. `duocKetLuanNgay=false`, tuyệt đối không gán ngày di chuyển tốt/xấu theo các chứng cứ thô này.
