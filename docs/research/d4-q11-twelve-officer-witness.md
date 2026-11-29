# D4 Q11 — Thập nhị Trực nguồn Q4 trong cùng 73 Dụng sự

**Trạng thái:** chứng cứ dương tính từng quy tắc, chưa phải Nên/Kị sau phô chú Q10 hoặc kết luận chọn ngày.

## Căn cứ sách và luồng dùng chung

Hán Quyển 4 có **建除十二神** (Thập nhị Trực), được khóa trong bộ tính `tinhThapNhiTruc(chiThangTheoTiet, chiNgay)` và bộ oracle **12×12** Chi tháng–Chi ngày. Hán Q11 `WYG_011-23b` có `捕捉 宜執日收日 忌往亡`; Việt Tập I trang in **860** đối chiếu Chấp, Thu, Vãng vong. Các mục `破土` (§71), `安葬` (§72), `啓攢` (§73) trong bản Việt trang in **862** và Hán Q11 cũng có Kị theo Trực Bình, Thu.

Quyển 10 `鋪註條例` giải việc ghi Nên/Kị sau cân và ngoại lệ. Vì vậy **Trực là điều kiện nguyên bản của từng rule Q11**, không phải phán ngày tốt và cũng không được đưa kết quả đã qua Q10 ngược trở lại làm nguồn.

## Cập nhật shared witness, không tạo một bộ chọn ngày

Trong **cùng** `layChungCuTungRuleNguonQ11`, hỗ trợ tiếp `dieuKien.loai === 'TRUC'` bên cạnh factor Q4/Q5/Q6. Kết quả sử dụng `DauVetDieuKienNguonQ11` phân biệt:

- `loaiDieuKien: 'YEU_TO'`: một thần sát được source-lock qua bảng Q4/Q5/Q6, lưu `maYeuTo` và `nguonYeuTo`.
- `loaiDieuKien: 'TRUC'`: Trực Q4 khớp `tinhThapNhiTruc`, lưu `maTruc`, `nguonLich: ['Q4:建除十二神']`, nguồn **rule Q11 Hán–Việt**. Trực không phải thần sát nên `nguonYeuTo: []`.
- **Không có** `ChungCuChiThangQ11`, hoặc ngày địa phương có **tiết khí đổi Chi tháng**, thì không đánh dấu bất kỳ chứng cứ Trực nào **cho cả ngày**. Không tự suy Trực từ mỗi Chi ngày.
- Rule có nguồn Q10 hay thiếu refs Hán/Viet Q11 đúng `tenHan` không được thêm; không thấy điều kiện không được hiểu là nguồn chứng minh “không Nên”.
- Các điều kiện khác (`CHI_NGAY`, `CAN_NGAY`, `NGAY_AM`, `THO_VUONG`) chưa tự diễn dịch qua nguồn này.

Không tạo thêm enum hoạt động, tab, endpoint hay 73 evaluator. Chỉ mục **73 section Q11** và `lapBoChungCuNguonQ10Q11TheoNgay` tiếp tục dùng đúng một lượt tính yếu tố theo ngày. Thêm `TRUC` chỉ thêm loại chứng cứ từng rule cho cùng bộ luận.

## Kiểm thử

Sáu tests `q11-truc-source-witness.spec.ts`:

- 30 ngày thực tháng 11/2026: §64 ghi Nên Chấp/Thu đúng `trucTaiGiuaNgay` từ bộ tính Q4; dấu nguồn `捕捉` Q11 đúng Hán–Việt.
- §71/72/73 ghi Kị Bình/Thu từ quy tắc Q11, **không** tự chuyển sang Kị cuối ngày.
- Chiều tra ngược “§64 → những ngày có chứng cứ Chấp/Thu” dùng **cùng index**; ngày không khớp Trực không bị gán kết luận xấu.
- Lập Xuân 2026 ở ba múi giờ có giao tiết: không suy ra chứng cứ Trực cho **cả ngày**, vẫn `daKhoaToanBoMucQ11: false`.
- Không có context tháng hoặc rule pha thêm source Q10: không tạo chứng cứ Trực.
- Các kiểm thử Q11 witness, monthly factors, và bundle Q10/Q11 hiện có vẫn giữ nguyên ranh giới.

**Chưa đầy đủ**: Nên/Kị gốc 73 mục, mệnh đề hợp thành Q11, cân cát–hung, 31 khoản phô chú Q10, ngoại lệ Kị chuyên biệt, Q33/Q34 cá nhân/hướng. Không đưa kết quả sang `calendar/date-selection` production và không nâng `DA_TEST_ORACLE` cho những phần còn chưa khóa.

Xem [Can Chi ngày Q11 phân biệt Trực theo tháng](d4-q11-day-stem-branch-witness.md),
[một bundle ngày thực Q10/Q11](d4-q10-q11-one-day-source-bundle.md), [chỉ mục 73 Q11](d4-q11-one-book-index.md), [chứng cứ tháng Q4/Q6](d4-q11-month-factor-witness.md).
