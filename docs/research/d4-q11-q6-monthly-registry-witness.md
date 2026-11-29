# D4 — Một registry chứng cứ tháng Quyển 6 cho Q11 (11 bảng Hán oracle)

**Phạm vi:** 11 định nghĩa thần sát/quan hệ Chi tháng × Chi ngày **đã có oracle Hán độc lập**, dùng chung để kiểm chứng **dữ kiện dương tính từng quy tắc Q11**. Không thêm 11 bộ luận, không mở API chọn ngày và chưa giải phép cân cát–hung Q10.

## Nguồn được phép nạp

Hệ thống chỉ dựa vào **Hiệp Kỷ Biện Phương Thư**, không trộn các lịch thông dụng hoặc phần mềm tra ngày khác.

- **Quyển 6**: 11 bảng nguồn từ `DINH_NGHIA_YEU_TO_THEO_CHI_THANG`, đối chiếu cả Việt Tập I và Hán Quyển 6, có phép oracle **12 Chi tháng × 12 Chi ngày** độc lập trong `sources/han-q6-oracle.spec.ts`.
- Mã được phép: `TAM_HOP 三合`, `DICH_MA 驛馬`, `KIEP_SAT 刼煞`, `TAI_SAT 災煞`, `NGUYET_SAT 月煞`, `NGUYET_HINH 月刑`, `NGUYET_HAI 月害`, `LUC_HOP 六合`, `NGU_PHU 五富`, `THIEN_THUONG 天倉`, `THIEN_TAC 天賊`.
- Giữ nguồn từ các bước trước: **Q4 `NGUYET_YEM 月厭`**, **Q6 `VANG_VONG 往亡`** và **Q5 `O_PHE/O_PHE_DOI 鳴吠/鳴吠對`**.
- Các factor khác, dù có tên trong `MaYeuTo` hoặc được `TinhYeuToNgayService` tính, **không tự được cấp** phép đọc nguồn Q11. Cần bảng và chứng cứ riêng.

`q11-monthly-verified-registry.ts` lưu **tường minh** 11 cặp mã–tên Hán (không lấy tên Hán tự nhận từ cùng bản ghi cần kiểm), liên kết với chính bảng 12×12 Quyển 6 đã có. `layDacTaYeuToThangDaKhoaQ11` là một **registry phương pháp nguồn**, không phải nguồn tính thứ hai.

## Một phép kiểm cho mọi Dụng sự gốc Q11

Trong **cùng** `layChungCuTungRuleNguonQ11` và **cùng chỉ mục 73 đề mục**, quy tắc có điều kiện `YEU_TO` được nhận nếu thuộc Q5 cố định đã khóa hoặc registry Q4/Q6 đã khóa. Với sao theo tháng, dùng chính `kiemTraYeuToTheoChiThangDaKhoa` trong `factors/monthly-source-proof.ts`, vốn đã được Q10 và Q11 chia sẻ.

Cổng kiểm trước khi cấp dấu nguồn:

1. Rule phải thuộc đúng đề mục Q11, có cả nguồn Việt–Hán **Quyển 11** đã xác minh; rule pha Q10 không được mạo nhận.
2. Bảng có **identity Hán cố định** và cả nguồn Việt–Hán **Quyển 6** verified; kết quả của `TinhYeuToNgayService` phải **khớp** bảng 12×12 tại đúng Chi tháng theo **tiết khí** và Chi ngày.
3. Sai vị trí, factor trùng, source refs bị sửa hoặc chưa khóa → **fail closed**; không có positive fact thì không ghi witness.
4. Ngày dân sự có **tiết giao tháng**: không dùng vị trí thần sát lúc chính ngọ để xác nhận **cả ngày**. Trạng thái những quy tắc tháng vẫn thiếu phương pháp cho cả ngày; các chứng cứ cố định theo Can Chi ngày không bị xóa.
5. Dù có witness Nên/Kị gốc của rule thì cả đề mục Q11 vẫn `daKhoaToanBoMucQ11: false`; không được tạo `DuKienPhoChuQ10` đã khóa, không chấm điểm/xếp loại.

Chính `coPhepDocTungDieuKienNguonQ11` của bộ **kiểm kê nguồn Q11** dùng lại registry này, nên kiểm kê và runtime shadow không thể có hai danh sách sao được cấp phép khác nhau.

## Tác động kiểm kê (đếm rule code, không phải % sách)

Sau khi nạp đúng 11 bảng, khi chạy `kiemKeRuleNguonQ11` trên bộ quy tắc cũ hiện hành:

| Nhóm                                     | Trước |     Sau |
| ---------------------------------------- | ----: | ------: |
| Toàn bộ rule đang có                     |   765 |     765 |
| Rule có source Hán–Việt Q11 đã khóa      |   624 |     624 |
| Rule có phép đọc chứng cứ                |   147 | **286** |
| Rule Q11 có nguồn nhưng chưa có phép đọc |   477 | **338** |
| Rule nguồn khác/chưa đạt nguồn gốc Q11   |   141 |     141 |
| Mục Q11 chưa có crosswalk                |    35 |      35 |

**+139 rule** được áp chung qua **một registry Q6**, không thêm 139 điều kiện thủ công. Tất cả chỉ là **phạm vi triển khai hiện có**: không chứng minh đủ 73 đề mục, toàn Quyển 6 hay 31 khoản Q10.

## Test và các giới hạn tiếp theo

Test bổ sung tại `q11-q6-monthly-registry-witness.spec.ts` và oracle Hán độc lập `han-q6-oracle.spec.ts` đối chiếu đủ 11 mã, tên Hán + refs Quyển 6, nguồn dương tính trên ngày thật tháng 11/2026, thiếu match, giả sao sai bảng, duplicate, source chưa xác minh, trộn rule nguồn Q10, và Lập Xuân ở ba múi giờ. Kiểm thử hồi quy Q10/Q11 và cổng nhất quán vẫn chạy trên **cùng một nguồn factor ngày**.

Các rule còn thiếu phép đọc chủ yếu thuộc **những hệ bảng khác** (sao theo Trực, mùa, Can ngày và yếu tố phụ thuộc ngày âm/Thổ vượng). Cần kiểm oracle độc lập và cổng nguồn theo **nhóm bảng**, không tự nạp tất cả vì tên có vẻ gần nhau. Chưa đẩy gì vào lịch công khai, xếp ngày hoặc kết luận Nên/Kị.

Xem [22 thần sát theo Trực Quyển 4, cùng một nguồn Q11](d4-q11-q4-officer-factor-witness.md),
[kiểm kê 73 mục Q11](d4-q11-rule-implementation-coverage-audit.md), [chứng cứ tháng Q4/Q6 ban đầu](d4-q11-month-factor-witness.md), [một bundle nguồn Q10/Q11](d4-q10-q11-one-day-source-bundle.md), [lộ trình](../implementation-roadmap.md).
