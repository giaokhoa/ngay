# ADR 0015 — Hai Xã Quyển 12: chặn thăng cấp khi cách tính ngày Xã còn sai khác

**Status: Accepted — source discrepancy guard, chưa quyết định thay thuật toán production (2026-11-29).**

## Bối cảnh nguồn duy nhất

Hiệp Kỷ Biện Phương Thư bản Hán **Quyển 12, WYG_012-10b**, mục `二社`: `歴例曰二分前後近戊為社`. Mệnh đề chỉ **ngày Mậu gần hai phân** (Xuân phân và Thu phân), không chỉ cách chọn nếu hai ngày Mậu gần bằng nhau.

Bản Việt đính kèm **Tập I, Quyển 12, trang in 870 (PDF trang 877)**, mục “Hai xã”, dịch đúng nguyên tắc này; có chú giải/phép tính khác liên quan đếm Mậu sau Lập Xuân/Lập Thu. Hai chứng bản và chú thích cần được phân biệt rõ, không dùng chú thích hay tập tục ngoài sách để âm thầm viết đè nguyên văn.

Trong khi đó, `calendar/fu-she-day.ts` và các trang chọn ngày đang dùng **ngày Mậu thứ năm sau Lập Xuân/Lập Thu**, không phải một phép tìm Mậu gần Xuân/Thu phân. `docs/research/activity-tam-goi.md` trước đây nêu đây là phép nguồn Hán; nhận định đó **chưa đáp ứng nguồn gốc Q12**. Quyển 10 `WYG_010-70b..71a` ghi `伏社 忌沐浴`; Quyển 11 `WYG_011-15b` ghi `沐浴 ... 忌伏社日`. Cách nhận dạng **ngày nào là Xã** là tiền đề đầu vào, không thể coi phép tính đã VERIFIED chỉ vì mệnh đề Kị là VERIFIED.

## Quyết định

1. Thiết lập **phép kiểm Q12 hai xã nguồn** độc lập với code production: `doiChieuHaiXaNguonQ12(nam, muiGio, tietKhi)`, tìm ngày Mậu gần nhất quanh ngày Xuân/Thu phân trong giờ địa phương, qua **một** lịch tiết khí/Can Chi dùng chung.
2. Nếu tồn tại **hai ngày Mậu cách hai phân bằng nhau (±5 ngày)**, trả rõ hai ứng viên và **`CHUA_KET_LUAN`**, không tự chọn trước/sau, không suy từ kết quả legacy rằng đó là oracle của nguyên thư.
3. Nếu có một ngày Mậu gần nhất, trả trạng thái so sánh **`TRUNG_NGAY`** hoặc **`KHAC_NGAY`** với code production; đối chiếu không biến kết quả thành chứng nhận Phục/Xã hoàn chỉnh, không tự sửa dữ liệu âm lịch/ngày, không tự nạp Q11 Kị/đầu vào Q10.
4. **Giữ nguyên production** cho tới khi có quyết định migration về các trường hợp bất đồng, bộ oracle độc lập và xác minh quy tắc hòa giải trường hợp bằng khoảng cách. Chính sách “một sách, hai chứng bản” của ADR 0014 vẫn có hiệu lực; website ngoài không được chọn thay thuyết gốc.
5. Trạng thái đúng của **dòng Phục/Xã trong lựa ngày Tắm gội hiện có** là **SOURCE_DISCREPANCY / NOT VERIFIED against Q12**. Các kết quả runtime legacy vẫn tồn tại tương thích nhưng không được quảng bá đã khớp trọn bộ sách.

## Trường hợp phân biệt bắt buộc

| Năm/loại Xã    | Theo Q12 Mậu gần phân                                   | Legacy sau Lập | Trạng thái                                           |
| -------------- | ------------------------------------------------------- | -------------- | ---------------------------------------------------- |
| 2001 / Xuân Xã | 2001-03-16                                              | 2001-03-26     | khác nhau 10 ngày                                    |
| 2000 / Thu Xã  | 2000-09-27                                              | 2000-09-17     | khác nhau 10 ngày                                    |
| 2026 / Xuân Xã | 2026-03-15 **và** 2026-03-25 (hai Mậu cách phân 5 ngày) | 2026-03-25     | **chưa thể chọn** theo câu gốc                       |
| 2026 / Thu Xã  | 2026-09-21                                              | 2026-09-21     | trùng nhau, nhưng không tự coi toàn Phục/Xã VERIFIED |

Kiểm chứng: `apps/api/src/calendar/q12-two-she-source-proof.spec.ts` và tài liệu nghiên cứu `docs/research/d4-q12-two-she-source-discrepancy.md`.

## Điều kiện mở migration thực sự

Đọc và đối chiếu tiếp phần bảng năm/đoạn liên quan hai Xã trong **cùng bộ sách**, xác nhận có/không quy định giải trường hợp khoảng cách bằng nhau, xây oracle từ các lịch biểu **không lấy expected từ code**, kiểm tra ảnh hưởng lên legacy `date-selection` và API. Không sửa ngày Xã cũ chỉ bằng một phép đọc chữ `近` chưa đủ phân xử. Không tạo evaluator theo mục Q11.
