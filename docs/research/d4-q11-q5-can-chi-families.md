# D4 — Quyển 5: năm họ Can Chi cùng một chứng cứ Q11 (không tạo vertical)

**Trạng thái: source-only shadow / Hán oracle theo công thức, chưa phải ngày tốt.**

## Căn cứ đúng tác phẩm, hai chứng bản

Tập I sách dịch **Quyển 5**, trang in **435 / 439 / 440 / 453** (PDF trang **442 / 446 / 447 / 460**) cùng Hán Quyển 5 pin `KR3g0051_005`:

| Nhóm công thức      | Gốc Hán + neo                                                       | Việt T1 trang in | Oracle độc lập                           |
| ------------------- | ------------------------------------------------------------------- | ---------------- | ---------------------------------------- |
| **五墓 Ngũ Mộ**     | `WYG_005-40b`: 正二乙未, 四五丙戌, 七八辛丑, 十十一壬辰, 四季月戊辰 | 435              | 12 Chi tháng → Can Chi cố định           |
| **四廢 Tứ Phế**     | `WYG_005-42a`: 春庚申辛酉、夏壬子癸亥、秋甲寅乙卯、冬丙午丁巳       | 439              | 4 mùa × 2 Can Chi                        |
| **四忌 Tứ Kị**      | `WYG_005-42a..42b`: 春甲子夏丙子秋庚子冬壬子                        | 440              | 4 mùa × 1 Can Chi                        |
| **四窮 Tứ Cùng**    | `WYG_005-42b`: 春乙亥夏丁亥秋辛亥冬癸亥                             | 440              | 4 mùa × 1 Can Chi                        |
| **八專 Bát Chuyên** | `WYG_005-53b..54a`: 丁未己未庚申甲寅癸丑                            | 453              | 5 ngày Can Chi cố định, không theo tháng |

Các mẫu Hán chỉ biểu thị cách nhận diện thần sát. **Tính có Nên/Kị cuối cùng theo một công việc** cần đúng mệnh đề Q11 + cân Q10. Ngũ Mộ và Bát Chuyên là hai kiểu khác mùa; không được xếp gộp cả năm thành một bảng “theo mùa” giả.

## Một bộ đọc, không 5×73 engines

`q5-source-can-chi-proof.ts` dùng **chính các định nghĩa đã có** trong `q5-wedding-blocker-definitions.ts` và lịch Q1/Q9 đang chạy, qua một discriminated union có 4 phương pháp:

- `TAP_CAN_CHI_THEO_MUA` (Tứ Phế), `CAN_CHI_THEO_MUA` (Tứ Kị/Cùng).
- `CAN_CHI_THEO_CHI_THANG` (Ngũ Mộ), `CAN_CHI_CO_DINH` (Bát Chuyên).

Mỗi chứng cứ đọc độc lập quy tắc gốc Q11 với cả Hán/Việt, kiểm vị trí Q5 từ `factors.tinh` cùng ngày, trùng/thiếu factor, ref bị sửa, kiểm giao tiết đổi Chi tháng và giữ Can Chi ngày dân sự. **Không dùng kết quả `coNen/coKy` đã xung đột Q10 làm đầu vào.**

`q11-native-fact-witness` nhận cùng proof và `q10-q11-source-consistency` kiểm lại quan hệ trên một bộ lịch; `q11-source-coverage-audit` cùng allowlist. Trên ngày đổi Chi tháng, tất cả phương pháp theo mùa/tháng giữ `UNKNOWN`, riêng **Bát Chuyên không cần Chi tháng** nên vẫn có thể có witness Can Chi ngày.

## Kiểm thử/giới hạn

- **10 tests mới** `q11-q5-seasonal-can-chi-witness.spec.ts` gồm bảng Hán độc lập 5 loại, **12 Chi tháng × 60 Can Chi × 5 yếu tố**, điều kiện Q11 có source-lock, kiểm 365 ngày thật, Lập Xuân 3 múi giờ, factor mất/giả/trùng, không tự bật nguồn Q12 Phục/Xã, parity hai chiều tra một factor pass/ngày.
- Trong **765** rule code hiện có, vẫn **624** rule gốc Q11 đã có ref Hán/Việt, **141** code rule không tự nhận gốc Q11; số **phương pháp đọc** từ **338 lên 385**, còn **239** rule Q11 trong code chưa có phương pháp đọc. **Không thể dùng 385/624 làm phần trăm độ phủ nguyên văn Quyển 11.** 35/73 đề mục Hán chưa có crosswalk; 38 có crosswalk vẫn chưa đầy đủ câu/chứng cứ ngày/ngoại lệ.
- Chưa tạo ngày tốt, không đổi production, không chạy phép cân Q10 thiếu oracle, không tự giải quyết sai khác Hai Xã trong [ADR 0015](../decisions/0015-q12-she-date-source-discrepancy.md).

Xem [cổng Q11 audit](d4-q11-rule-implementation-coverage-audit.md), [Q5 Giải Thần/Trừ Thần](d4-q5-shared-witness.md), [Q4 22 Trực](d4-q11-q4-officer-factor-witness.md), [Q6 11 bảng](d4-q11-q6-monthly-registry-witness.md).
