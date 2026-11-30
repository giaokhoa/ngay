# D4 — Quyển 11 §68 栽種 (Trồng trọt): 13 Nghi/21 Kị, Mẫu Thương và mệnh đề _sau_ Thổ Vượng chưa đủ oracle

**Đối chiếu trực tiếp 30/11/2026:** Bản Việt _Hiệp Kỷ Biện Phương Thư_, Tập I **trang in 861 = PDF scan trang 868** mục TRỒNG TRỌT; bản Hán Quyển 11 `KR3g0051_WYG_011-24a` mục **`栽種`**. Tờ 24b thuộc phần tiếp theo nên tham chiếu rule cũ §68 tại `trong-trot-rules.ts` ghi `WYG_011-24b` đã sửa về **24a**, không sửa nội dung 34 rule production.

## Đúng nguyên văn 13 Nghi / 21 Kị

**13 Nghi Hán nguyên bản:** `宜天徳月徳天徳合月徳合天赦母倉天願月恩四相時徳民日開日五富` — Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, **Mẫu Thương 母倉**, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Dân nhật, Trực Khai và Ngũ Phú.

**21 Kị nguyên bản:** `忌月建土府月破平日死神劫煞災煞月煞月刑月厭地火大時天吏死氣四廢五墓九焦土符地囊乙日土王用事後` — Nguyệt Kiến, Thổ Phủ, Nguyệt Phá, Trực Bình, Tử Thần, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yếm, **Địa Hỏa**, Đại Thời, Thiên Lại, Tử Khí, Tứ Phế, Ngũ Mộ, Cửu Tiêu, **Thổ Phù**, Địa Nang, **ngày Ất** và **sau Thổ Vượng dụng sự**. Giữ nguyên từng thứ tự và mỗi nguyên tên, không gộp:

- `土府` **Thổ Phủ** có cùng vị trí **Trực Kiến** Q4 với Nguyệt Kiến nhưng là **một tên Kị khác**; `土符` **Thổ Phù** và `地囊` **Địa Nang** có bảng Q6 riêng. Không được chuẩn hóa Thổ Phủ và Thổ Phù là một.
- `死神` **Tử Thần** Q4 cùng vị trí Trực Bình, khác `死氣` **Tử Khí** Q4 **Trực Định**. Hai tên nguồn độc lập, không đổi nghĩa vì cùng chữ “Tử”.
- `地火` **Địa Hỏa** có bảng song bản Q4 **Việt I p347/Hán Q4**, vị trí theo Chi tháng **trùng Nguyệt Yếm 月厭** nhưng là **tên Kị nguồn gốc độc lập**; thêm một phép chứng nhận `MaYeuTo.DIA_HOA` vào cùng compiler sử dụng registry Q4 đã có, kiểm cả true và false bằng bảng, không chỉ bằng tên factor.
- `九焦` **Cửu Tiêu** là dị danh gốc Q5 của `九坎` Cửu Khảm; dùng phép nguồn Q5 riêng đã chứng minh, không chèn một ngày giả vì hai tên chữ khác nhau. `乙日` là Can ngày **Ất** cố định, vẫn true/false được khi một ngày dân sự có Jie đổi tháng.

## Hai bất định phải giữ ranh giới gốc

1. **Mẫu Thương `母倉`** thuộc Q5, bản gốc dùng phương vị/thời kỳ Thổ Vượng và còn thiếu nguồn phương pháp để quyết đủ theo ngày trong tất cả tháng. `MaYeuTo.MAU_THUONG` là một Nghi Hán có mặt, **nhưng mệnh đề ngày `CHUA_DU_CHUNG_CU`**. Không coi vắng factor trong `factors.tinh` là “ngày không có Mẫu Thương”.
2. **`土王用事後`** là Kị **“sau thời kỳ Thổ Vượng dụng sự”**. Q1 hiện có cờ **đang Thổ Vượng** trong lịch, không phải chứng cứ của mốc **sau** Thổ Vượng theo Q11/Q10. Contract nguồn giữ leaf riêng `THO_VUONG` với `maDieuKienNguon='Q11:SECTION_68:AFTER_EARTH_REIGN'` ở **Kị thứ 21**, grammar gốc `SAU_THO_VUONG` bắt buộc, `CHUA_DU_CHUNG_CU` trên mọi ngày dân sự đến khi khóa được oracle kỳ sau. Không gán bằng 0, không biến thời kỳ DURING thành AFTER.

Ngày chứa **Jie đổi Chi tháng**, mọi phép tháng/Trực/mùa Q4/Q5/Q6/Q20 đều `UNKNOWN` cho cả ngày; ngày Can Ất vẫn true/false độc lập, hai bất định trên vẫn UNKNOWN. Không quyết một ngày từ Chi tháng giờ chính ngọ.

## Tích hợp/hồi quy và mức độ hoàn tất

- `q11-original-section-closure.ts` thêm đúng một `RULE_GOC` §68 với 13 Nghi/21 Kị, 34 rule gốc mang Hán Q11 WYG_011-24a và Việt I p861. Cổng `q10-q11-source-consistency.ts` độc lập so sánh **đầy đủ văn bản mệnh đề nguồn** với cùng production witnesses và **một lượt tính factor/ngày**, không sinh rule mới hoặc chạy evaluator ngày thứ hai. Các `UNKNOWN` vẫn được phản ánh trong source certificate, không có phép chọn ngày.
- `q11-original-sowing-section-68.spec.ts` **6 kiểm thử**: 13/21 Hán–Việt, `土府` ≠ `土符`, `死神` ≠ `死氣`, `地火` Q4 khác tên nhưng cùng vị trí 月厭, Q5 母倉/後 còn UNKNOWN; **720 Chi tháng ×60 CanChi** với Q4 Kiến/Bình/Định, Q20 Nguyệt Phá, Can Ất **72/720**; **365 ngày thực 2026** kiểm cả cờ đang/không đang Thổ Vượng; **36 Jie trong 3 IANA múi giờ**, **29 tra cứu hai chiều** một factor pass/ngày, chống giả trang Hán, thiếu/nhân rule, giả Nghi Mẫu Thương, giả Kị AFTER, giả kết luận ngày.
- Nếu merge sau §71, Q11 nguyên văn đạt **67/73**, trong đó **20/73** phổ quát đủ phép nguồn trên ngày không-giao-tiết, và **13** khác có điều kiện đủ nguồn trong tám tháng không-quẻ (không tăng vì §68 Mẫu Thương/AFTER). **765 rule production** giữ nguyên, audit **698 Q11 source-locked / 688 đọc được / 67 không thuộc /10 chưa đủ phép đọc** không đổi. **Q10 0/31** nguyên liệu phô chú đầy đủ thứ tự ưu tiên và ngoại lệ; không chọn ngày trồng trọt tốt/xấu.
