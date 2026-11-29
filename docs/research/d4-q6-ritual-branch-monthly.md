# D4 — Bảy bảng Quyển 6 theo Chi tháng dùng một phép đọc Q11

**Trạng thái: source-witness SHADOW, không phô chú hoặc tuyển ngày.**

## Đối chiếu nguyên thư

Bảy yếu tố đều có dạng **Chi tháng theo tiết khí → Chi ngày**, nhưng thuộc các đoạn **khác nhau** của Quyển 6 _Hiệp Kỷ Biện Phương Thư_. Bản Việt Tập I được mở trực tiếp tại các trang in bên dưới (PDF +7), đối chiếu Hán theo Hán Quyển 6. Bảng nguồn không lấy expected từ máy tính ngày.

| Yếu tố                        | Hán nguyên danh | Hán Quyển 6            | Việt T1 trang in | Điều kiện đọc                                                    |
| ----------------------------- | --------------- | ---------------------- | ---------------- | ---------------------------------------------------------------- |
| Phổ Hộ (bản dịch in “Phả Hộ”) | 普䕶            | WYG_006-39b..40a       | 516              | Mỗi Chi tháng chỉ 1 Chi ngày                                     |
| Phúc Sinh                     | 福生            | WYG_006-40b..41a       | 517              | Mỗi tháng 1 Chi                                                  |
| Thánh Tâm                     | 聖心            | WYG_006-41b..42a       | 518              | Mỗi tháng 1 Chi                                                  |
| Ích Hậu                       | 益後            | WYG_006-43b..44a       | 520              | Mỗi tháng 1 Chi                                                  |
| Tục Thế                       | 續世            | WYG_006-44b..45a       | 522              | Mỗi tháng 1 Chi; **không** tự cho Huyết Kị (血忌) là cùng factor |
| Du Họa                        | 遊禍            | WYG_006-22b..23a       | 499              | Giêng Tỵ rồi nghịch hành Tứ Mạnh                                 |
| Thổ Phù                       | 土符            | Theo mục 土符 trong Q6 | 542              | Chi tháng → Chi ngày; **không đồng nhất** Thổ Phủ (土府)         |

Nguồn `q6-ritual-factor-definitions.ts`, `q6-du-hoa-definition.ts`, `earthwork-factor-definitions.ts` đã có refs Việt–Hán và bảng kiểm Hán độc lập (`han-q6-oracle.spec.ts`, `q6-ritual-factors.spec.ts`, `q6-du-hoa.spec.ts`). Đây là 7 **định nghĩa nguồn**, không tạo 7 evaluator Dụng sự hay 7 phiên bản phép chọn ngày.

## Cách tích hợp

- `q11-monthly-verified-registry.ts` mở thêm **7 Hán identities** theo đúng refs cùng sách; dùng nguyên `kiemTraYeuToTheoChiThangDaKhoa`, `q11-native-fact-witness`, audit/readiness, Q10 consistency và hai phép chiếu ngày→việc, việc→ngày.
- Test nguồn mới chép lại **7×12×12 phép kiểm vị trí** (Chi tháng × Chi ngày), kiểm tên Hán & hai refs, 365 ngày thật 2026, factor mất/trùng/nguồn giả, Lập Xuân 3 múi giờ và hai hướng tra cùng 1 lần tính thần sát/ngày.
- Ngày đổi tiết khiến Chi tháng thay đổi được giữ **UNKNOWN cho toàn ngày**. Bản dịch “Phả Hộ” và Hán 普䕶 không thành hai sao. `土符` không dùng thuật toán/bảng `土府`. Tục Thế không bị đổi nghĩa thành Huyết Kị.
- Kiểm kê mới: **765** code rule, **624** có nguồn Q11 đã khóa, **573 có method / 51 chưa**, còn **141 rule code ngoài nguồn Q11**; 38/73 crosswalk, 35 chưa. **Không được coi 573/624 là tỷ lệ hoàn tất sách.** Tất cả 73 đề mục vẫn chưa có oracle trọn nguyên văn và Q10 31 khoản chưa đủ cân/ngoại lệ, nên **không** phát hành kết luận ngày tốt/xấu.

Xem [kiểm kê nguồn Q11](d4-q11-rule-implementation-coverage-audit.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [sai khác Q12 Hai Xã](../decisions/0015-q12-she-date-source-discrepancy.md).
