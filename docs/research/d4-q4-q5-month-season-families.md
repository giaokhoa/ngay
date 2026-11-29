# D4 — Tám yếu tố Quyển 4–5 theo ba dạng chứng cứ ngày chung

**Trạng thái:** SHADOW, chỉ chứng minh điều kiện Nên/Kị từng rule gốc Q11; chưa cân, chưa phô chú, chưa chọn ngày.

## Đối chiếu nguyên thư

Đối chiếu các trang scan **bản Việt Tập I** (trang in + 7 = PDF) với Hán _Hiệp Kỷ Biện Phương Thư_ Quyển 4–5:

| Yếu tố               | Việt T1 trang in | Hán                 | Dạng chứng cứ                                                                                                      |
| -------------------- | ---------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Thiên Cẩu 天狗       | 311              | Q4 WYG_004-14b..16a | **Chỉ** tháng Thân và ngày Tuất (`申建之戌`), không phải mọi ngày Trực Mãn. Đoạn “Xét/按” chặn cách hiểu tổng quát |
| Địa Hỏa 地火         | 347              | Q4 WYG_004-49b..50a | Cùng vị trí tháng→Chi ngày với Nguyệt Yếm 月厭, nhưng đúng **tên nguồn** và Kị trồng trọt                          |
| Yếm Đối 厭對         | 353              | Q4 WYG_004-50b..51b | Tháng→Chi ngày, đối xung Nguyệt Yếm; sách phân biệt Nên/Kị với Lục Nghi                                            |
| Chiêu Diêu 招搖      | 353              | Q4 WYG_004-50b      | Cùng vị trí Yếm Đối; **Kị** đi thuyền/qua sông, không trộn với Kị cưới hỏi                                         |
| Cửu Khảm 九坎        | 442–443          | Q5 WYG_005-45b..47a | 12 Chi tháng → Chi ngày (có đính chính Cửu Tiêu)                                                                   |
| Bát Phong 八風       | 446              | Q5 WYG_005-48a..50b | Bốn mùa × hai Can Chi ngày **theo bảng hiệu đính**, không dùng cách chép sai Kỷ Dậu/Tân Mùi                        |
| Xúc Thủy Long 觸水龍 | 447              | Q5 WYG_005-50b      | Tập ba Can Chi cố định: Bính Tý, Quý Mùi, Quý Sửu                                                                  |
| Ngũ Hư 五虚          | 444–445          | Q5 WYG_005-47b..48a | Bốn mùa × ba Chi ngày                                                                                              |

Tên khác nghĩa không được phép sinh thêm một vòng tính sao hoặc một lời Kị riêng. Các chứng cứ cùng ngày có thể khác **tác động Dụng sự**: Địa Hỏa/Kị trồng trọt khác Yếm Đối/Kị cưới hỏi, Chiêu Diêu/Kị vượt sông. Chỉ được kết luận **có chứng cứ từng mệnh đề**, chưa xác nhận toàn bộ mệnh đề của đề mục hay phép cân Q10.

## Thiết kế và kiểm thử

- Bốn tên Q4 và Cửu Khảm Q5 đi qua cùng `q11-monthly-verified-registry.ts` và `kiemTraYeuToTheoChiThangDaKhoa`; năm identity gốc, **không** tạo bộ luận riêng theo tên công việc.
- Bát Phong, Xúc Thủy Long và Ngũ Hư dùng chung `q5-extended-source-proof.ts` với hai dạng thêm: **tập Can Chi ngày theo mùa**, **tập Chi ngày theo mùa**; Xúc Thủy Long dùng luôn phép đọc Can Chi cố định hiện có.
- **8 tests mới** bao gồm oracle độc lập **12 tháng × 60 Can Chi × 8 yếu tố**; kiểm 365 ngày thực, Việt/Hán refs, factor thiếu/trùng/nguồn giả, ba múi giờ vào Lập Xuân, đồng nhất hai chiều tra cứu với một lượt factor/ngày. Mục `Q11:SECTION_12` không có crosswalk vẫn UNKNOWN và không có kết luận ngày tốt.
- Audit **765 rule code**, **624** có refs Q11 gốc, **613** có phương pháp đọc, **11** chưa có. Còn **141 rule** không thuộc nguồn Q11 nguyên bản. 38/73 đề mục có crosswalk, 35 chưa; không có khoản Q10 nào được chứng nhận đầy đủ oracle.

**Không thay production date-selection**; đối với ngày giao tiết đổi tháng, mọi chứng cứ phụ thuộc Chi tháng/mùa vẫn `UNKNOWN` cho toàn ngày. Xúc Thủy Long là Can Chi cố định, không có ràng buộc tháng. Phục/Xã Q12, Vô Lộc Q5+Q10 và PC23 Hán-only **không** được tự giải phóng từ nhóm này.

Xem [kiểm kê hiện tại](d4-q11-rule-implementation-coverage-audit.md), [đặc tả readiness gate](d4-q10-q11-source-readiness-gate.md).
