# D4 — Quyển 5: Giải Thần và Trừ Thần trên một trình đọc chứng cứ Q11

**Phạm vi:** nguồn Q5 `解神` và `五離(除神)` được nạp theo hai **phương pháp dùng chung** — tháng × Chi ngày và Chi ngày cố định — vào _cùng_ `layChungCuTungRuleNguonQ11`. Không tạo evaluator theo từng Dụng sự; không xuất kết luận chọn ngày.

## Khóa nguồn trực tiếp

| Mệnh đề                              | Hán Quyển 5                                                                        | Bản Việt Tập I       | Phép tính đã có                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------------------------------- |
| `解神` Giải Thần                     | `WYG_005-59b..60a`: 正二月申, 三四月戌, 五六月子, 七八月寅, 九十月辰, 十一十二月午 | Trang in **462–463** | 12 Chi tháng → 1 Chi ngày; `DINH_NGHIA_GIAI_THAN`, oracle độc lập 12 nhánh |
| `五離(除神)` Ngũ Ly còn gọi Trừ Thần | `WYG_005-57b..58a`: 五離者申酉日是也; 通書以申酉日為除神                           | Trang in **460**     | Chi ngày **Thân/Dậu**; `DINH_NGHIA_NGU_LY`, tests cố định                  |

Kiểm tra tại chỗ **Quyển 11 mục `沐浴`**: Hán `WYG_011-15b` ghi `宜除日解神除神亥子日; 忌伏社日`. Bản dịch Việt **Tập I trang in 853 (PDF trang 860)** ghi: Nghi ngày Trừ, Giải Thần, Trừ Thần, Hợi, Tý; Kị ngày Phục Xã. Tức **6 mệnh đề Q11**, nhưng hiện tại chỉ **5/6 dạng điều kiện** có phương pháp source-witness đã kiểm; `PHUC_XA` chưa được thăng cấp vào source-witness Q11 vì phải nối chứng cứ tính ngày Phục/Xã độc lập và đúng quy ước giao tiết.

Nguồn Q5 cho `NGU_LY` vẫn giữ tên gốc `五離`; alias `除神` được chứng minh bằng cùng điều khoản Q5, **không** tạo thêm thần sát thứ hai.

## Bất biến kiến trúc

1. Registry `q11-monthly-verified-registry.ts` giờ có Q5 `GIAI_THAN` song song Q4/Q6. `layDinhNghiaChiNgayQ5DaKhoaQ11` chỉ admit `NGU_LY`; cả hai đều đọc từ dữ liệu nguồn có sẵn, không tính lại tháng/Can Chi.
2. Một reader `layChungCuTungRuleNguonQ11` chứng minh vị trí factor chống bảng Q5, trùng factor, ref thiếu hoặc sai tên, và guard ngày dân sự giao tiết đổi Chi tháng. Nguồn Q11 gốc phải đủ Hán–Việt Quyển 11.
3. `coPhepDocTungDieuKienNguonQ11` (kiểm kê code) dùng **cùng** registry như runtime source-witness; không tự nạp các factor Q5 chưa có oracle.
4. `lapBoChungCuNguonQ10Q11TheoNgay` và hai phép chiếu ngày→việc, việc→ngày **không đổi** cách tính: 1 lượt factor/ngày, cùng traces. `daKhoaToanBoMucQ11=false`, không có verdict.
5. Q10 vẫn cần giải phép cân cát–hung, chuyên Kị và các điều lệ; một match Nên Q11 không tạo ngày được chọn. Ngày không match chỉ có nghĩa chưa tìm được witness.

## Chứng cứ kiểm thử và trạng thái

- **8 tests mới** `q11-q5-verified-witness.spec.ts`: oracle Giai Thần 12 nhánh độc lập; ngày Thân/Dậu; 6 nguồn §33; tháng 11/2026; factor mất/giả/trùng; ref chưa verified; Lập Xuân 3 múi giờ; hai hướng chung trace/1 lần factor; giữ UNKNOWN.
- Bộ kiểm kê hiện tại: **765** rule code, **624** rule có nguồn gốc Q11 được khóa, riêng Q5 bổ sung **13** phương pháp đọc rule code so với sau Q6; khi kết hợp Q4 factor Kiến trừ (#216), tổng số phương pháp là **338/624**, còn **286** rule Q11 có nguồn nhưng chưa method; 38/73 crosswalk và 35 mục chưa có rule tương ứng. **Đây không phải phần trăm hoàn tất sách.**
- Chưa chứng nhận trọn Q11 §33 hay Q10; **không đưa ra production `date-selection`**. Hướng kế tiếp là chứng cứ Phục/Xã chuẩn sách và phép cân/ngoại lệ Q10 trên những mục đã source-lock.

Xem [registry Q6 trước đó](d4-q11-q6-monthly-registry-witness.md), [kiểm kê](d4-q11-rule-implementation-coverage-audit.md), [hai chiều tra cứu](d4-q11-dual-source-views.md), [kiến trúc](../decisions/0014-product-first-complete-system.md).
