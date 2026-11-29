# D4 — 10 yếu tố Q5 qua một cổng chứng cứ: Can, Can Chi, mùa và quẻ

**Trạng thái: SHADOW SOURCE WITNESS, chưa phô chú hay chọn ngày.** Không làm evaluator mới cho từng mục Dụng sự. Lõi dùng lại lịch Q1/Q9, factor hiện có và các phép chứng minh Quyển 5 với nguồn Việt–Hán.

## Nguồn nguyên thư có phân biệt dạng tính

| Yếu tố                    | Nguồn Hán Q5         | Việt Tập I, trang in | Phương pháp Q5                                                                                   |
| ------------------------- | -------------------- | -------------------- | ------------------------------------------------------------------------------------------------ |
| **天德 Thiên Đức**        | \`WYG_005-5b..10a\`  | 387                  | 8 tháng bằng Can ngày, **4 tháng Mão/Ngọ/Dậu/Tý là bốn quẻ Khôn/Càn/Cấn/Tốn** (không tự có ngày) |
| **月德 Nguyệt Đức**       | \`WYG_005-10b\`      | 395                  | 12 Chi tháng → Can ngày                                                                          |
| **天德合 Thiên Đức Hợp**  | \`WYG_005-12b..13a\` | 398                  | 8 Chi tháng → Can ngày; **bốn tháng Trọng không có ngày Hợp**                                    |
| **月德合 Nguyệt Đức Hợp** | \`WYG_005-14b\`      | 400                  | 12 Chi tháng → Can ngày                                                                          |
| **天恩 Thiên Ân**         | \`WYG_005-18b..19b\` | 404                  | 15 Can Chi cố định trong lục thập                                                                |
| **天赦 Thiên Xá**         | \`WYG_005-20b\`      | 407                  | 4 mùa × Can Chi ngày                                                                             |
| **天願 Thiên Nguyện**     | \`WYG_005-23b\`      | 411                  | 12 Chi tháng × Can Chi ngày                                                                      |
| **月恩 Nguyệt Ân**        | \`WYG_005-28b\`      | 417                  | 12 Chi tháng → Can ngày                                                                          |
| **四相 Tứ Tướng**         | \`WYG_005-30b\`      | 420                  | 4 mùa × 2 Can ngày                                                                               |
| **時徳/時德 Thời Đức**    | \`WYG_005-32b..33a\` | 422                  | 4 mùa × Chi ngày                                                                                 |

Hai chứng bản cùng _Hiệp Kỷ Biện Phương Thư_, không lấy web/tập tục ngoài thay rule. Bốn **quẻ Thiên Đức là giá trị phương vị**, không phải Chi của ngày và cũng không chứng minh **không có Nên** trong Quyển 11. Vì vậy \`coPhepDocNgay=false\` và mục Q11 chứa Thiên Đức được giữ \`UNKNOWN\` vào các tháng quẻ. Cùng ngày đổi tiết chuyển Chi tháng, các định nghĩa theo tháng/mùa bị chặn xác minh cả ngày; Thiên Ân cố định vẫn độc lập với tháng.

## Kiến trúc và thử nghiệm

- \`q5-extended-source-proof.ts\`: một **typed union** cho 7 dạng bảng nguồn và \`kiemTraNguonQ5MoRong\` đọc **từ factor hiện có**, đối chiếu bảng, nguồn gốc, trạng thái quẻ và kiểm factor thiếu/trùng/giả. Danh sách allowlist chỉ 10 identity đã có nguồn Hán/Việt, không tự mở yếu tố khác.
- Dùng **chung** \`q11-native-fact-witness\`, \`q11-source-coverage-audit\` và \`q10-q11-source-consistency\` đã có, không tính factor thứ hai cho Q11 và không tạo 73 bộ luận.
- **8 tests mới**, trong đó oracle độc lập **12 Chi tháng × 60 Can Chi × 10 yếu tố = 7.200** đối chiếu, 365 ngày thực năm 2026, 4 quẻ và tháng không có ngày Hợp, Lập Xuân ở 3 múi giờ, factor giả/mất/trùng, nguồn bị thu hồi, hai chiều tra nguồn 1 lượt factor/ngày; output luôn không có ngày tốt.
- Kiểm kê code **765** rule, **624** rule có chứng cứ Q11 gốc, sau nhóm này **551 có phương pháp đọc, 73 chưa có**. **141** rule trong code không thuộc nguồn Q11 nguyên bản. **38/73** đề mục có crosswalk, **35** còn chưa. Con số này **không là độ phủ toàn bộ nội dung sách** và **không chứng nhận 31 khoản Q10**.

**Không thay** \`date-selection\` production hay trạng thái \`duocKetLuanNgay\`. Hai lỗi nguồn chưa được tháo: [Hai Xã Q12](../decisions/0015-q12-she-date-source-discrepancy.md), [PC23 Hán-only Q10](d1-q10-pc23-vietnamese-omission.md). Xem [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [kiểm kê Q11](d4-q11-rule-implementation-coverage-audit.md), [các họ Q5 Can Chi trước](d4-q11-q5-can-chi-families.md).
