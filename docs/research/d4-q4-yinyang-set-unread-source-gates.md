# D4 — Âm Dương Bất Tương Q4: tập Can Chi theo tháng và bản đồ 10 quy tắc code còn bị chặn

**Phạm vi:** Chứng cứ nguồn SHADOW của Hiệp Kỷ Biện Phương Thư, **không phải** chọn ngày, không phán Nên/Kị cuối cùng.

## Phương pháp nguồn Quyển 4

Hán **Quyển 4, 陰陽不將**, mục sau 厭對/六儀, có công thức căn tháng Kiến (dương), tháng Yếm (âm), phân biệt **âm dương tương phối** và liệt kê một **tập hợp ngày Can Chi hợp lệ cho từng Chi tháng**. Đối chiếu trực tiếp **bản Việt Tập I trang in 356–358, PDF trang 363–365** và bảng Hán Q4; không lấy cách tính Bất Tương từ truyền khẩu hay công cụ xem ngày ngoài.

Định nghĩa nguồn `DINH_NGHIA_BAT_TUONG` đã có bảng 12 tháng trong `bat-tuong-definition.ts`; `bat-tuong.spec.ts` là oracle Hán/Việt độc lập cho đủ **12 tháng × 60 Can Chi**. `q4-monthly-can-chi-set-source-proof.ts` thêm một phép đọc nguồn **tập Can Chi theo Chi tháng** (khác kiểu bảng chỉ Chi ngày; cũng khác Địa Nang Q6 đúng hai Can Chi/tháng), kiểm đồng nhất với factor hiện có, đúng refs hai chứng bản, từ chối Can Chi trùng, factor thiếu/trùng/giả. Cùng `q11-native-fact-witness.ts` và Q10/Q11 consistency gate, **không tạo evaluator cưới hỏi**. Mục Q11 §27 嫁娶 chỉ ghi **chứng cứ Nên từng quy tắc**, không được chứng nhận kết luận ngày; ngày giao tiết đổi tháng phải giữ UNKNOWN cho toàn ngày.

## Phân loại chính xác 10 quy tắc mã hóa Q11 chưa đọc được

Sau bước này, chỉ tính trên **765 rule đang trong code**, 624 có nguồn nguyên bản Q11 đã khóa, **614 có phép đọc và 10 chưa có phép đọc**. Đây **không** phải độ đầy đủ của 73 đề mục nguyên thư: **38** mục mới có crosswalk, **35** chưa có và **không mục nào** được tuyên bố khóa đủ nguyên văn. Q10 vẫn có **31/31** khoản chưa đạt full oracle, PC23 Hán-only đang bị chặn.

| Cụm nguồn/điều kiện chưa khóa        | Số rule code Q11 | Vì sao chưa nhận nguồn                                                                                                                                                                |
| ------------------------------------ | ---------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **母倉 Mẫu Thương** — Q5 p415        |                4 | Hán `土王後`, Việt trang 415 “**Sau Thổ vượng là Tỵ Ngọ**”; factor legacy chọn Tỵ/Ngọ bằng cờ **đang Thổ vượng**. Chưa xác nhận ranh giới cùng sách Q1, không lặng lẽ thăng cấp 4 Nên |
| **無禄 Vô Lộc** — Q5 p455, Q10       |                2 | 10 ứng viên nhưng có nhiều phép **điền thực** theo năm, tháng, Đức, trung khí và ngoại lệ; chưa có oracle độc lập cả tổ hợp                                                           |
| **上朔 Thượng Sóc** — Q6 p556        |                2 | Ngày Can Chi phải được tính từ **Can năm**, không thể dùng 1 bộ factor chỉ có Chi tháng và ngày khi thiếu chứng cứ năm                                                                |
| **伏社 Phục/Xã** — Q10/Q11/Q12       |                1 | Hán Q12 `二分前後近戊為社`, Việt p870: Mậu gần hai phân; legacy lấy Mậu thứ năm sau Lập. Năm 2026 có hai Mậu cùng gần Xuân phân; sách chưa được khóa tie-break (ADR 0015)             |
| **朔弦朢 Sóc–Huyền–Vọng** — Q10 p829 |                1 | Chưa có oracle độc lập đủ pha trăng và ngày dân sự địa phương; không mượn Kị Q10 để nhận thành chứng cứ Q11 chắc chắn                                                                 |

**Không bỏ qua hoặc xóa các rule này**: `q11-unread-source-blockers.ts` gắn mã nguyên nhân cho đúng rule có chứng cứ Q11 nhưng chưa có phép đọc. `q11-source-coverage-audit.ts` nhóm mã thiếu theo từng đề mục; cổng `q10-q11-readiness-gate.ts` đưa nguyên nhân có phạm vi vào `lyDoChan`; API tra một ngày sử dụng cổng đó, UI dịch mã sang lời giải thích tiếng Việt. Không gắn blocker cho tất cả 73 mục nếu không có rule tương ứng, không lộ rule nội bộ trong API audit metadata.

## Bộ thử và giới hạn

- Q4: **7** kiểm thử nguồn mới, bảng 12 tháng cùng oracle Q4 đã tồn tại, 365 ngày thực 2026, nguồn giả/mất/trùng, Lập Xuân 3 múi giờ, ngày→việc/việc→ngày cùng một factor pass.
- Blockers: kiểm mọi **10 rule** khớp đúng năm nhóm, đúng đề mục, cổng fail-closed; kiểm Mẫu Thương có thể được legacy ghi nhận trong Thổ vượng nhưng **source witness không được thăng cấp**; API một ngày trả nguyên nhân vào đúng §33/§53/§2/§36; UI phải giải thích chứ không gán nhãn tốt/xấu.
- **Q10 đầy đủ, 73 mục Q11 toàn văn, Phục/Xã Q12, phương vị/giờ/người Q32–34** vẫn là công việc hệ thống. Không thể hoàn tất bằng nâng số lượng rule code có phép đọc. Production date selection không thay đổi.

Xem [cổng chứng cứ](d4-q10-q11-source-readiness-gate.md), [Q12 Hai Xã nguồn khác](d4-q12-two-she-source-discrepancy.md), [PC23 bị lược ở bản Việt](d1-q10-pc23-vietnamese-omission.md).

**01/12/2026 — Q5 after boundary:** [Đã đọc Việt/Hán và khóa chính xác ranh/ngữ nghĩa nguồn bị chặn Q5](d2-q5-mau-thuong-after-earth-day-boundary.md). Mọi Nghi Q11 liên quan vẫn **CHUA_DU_CHUNG_CU**, không biến 4 tập Chi mùa thành giấy phép dùng flag \`dangThoVuong\` để phán.

**D4/D8 Q5 source replay (01/12/2026):** [Ranh 18 ngày Thổ Vượng và bốn mục Q11 được hiển thị trong API/reader nguồn với trạng thái UNKNOWN, không nhập lại factor](d4-q5-after-earth-source-day-replay.md).
