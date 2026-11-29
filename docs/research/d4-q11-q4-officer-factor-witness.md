# D4 — 22 thần sát Quyển 4 theo Thập nhị Trực trên cùng bộ chứng cứ Q11

**Trạng thái:** chứng cứ dương tính **từng quy tắc gốc Q11**, chưa phải kết luận Nên/Kị sau Quyển 10, không thêm một bộ luận Dụng sự hay bộ tính lịch mới.

## Chứng cứ Quyển 4 và ranh giới nguồn

Hiệp Kỷ Biện Phương Thư Quyển 4 có `建除十二神`. Bảng nguồn đã có bộ tính `tinhThapNhiTruc(chiThangTheoTiet, chiNgay)` và kiểm thử **độc lập đủ 144 tổ hợp** Chi tháng/Chi ngày tại `q4-shared-position-factors.spec.ts`, ngoài bộ oracle `han-q4-month-table-oracle.spec.ts`. `TinhYeuToNgayService` đã cung cấp 22 thần sát theo Trực, với vị trí `viTri` gồm Trực và, khi cần, điều kiện tháng âm/dương. Ta **không** chép lại phép xoay Kiến–Trừ vào evaluator Q11.

`q11-officer-verified-registry.ts` đặt danh sách **22 mã và tên Hán tường minh**, tham chiếu trực tiếp `DINH_NGHIA_YEU_TO_THEO_TRUC`:

- Kiến: `兵福`, `小時`, `土府`, `月建`; Trừ: `吉期`, `兵寶`; Mãn: `福德`, `天巫`.
- Bình/Thu theo tháng âm-dương: `天罡`, `河魁`; Bình: `死神`; Định: `時陰`, `官符`, `死氣`; Chấp: `枝德`, `小耗`.
- Phá: `大耗`; Thành: `天醫`, `天喜`; Khai: `時陽`, `生氣`; Bế: `血支`.

**`月破 (NGUYET_PHA)` cố ý không được cấp phép ở bước này**: registry đang có của yếu tố ấy dựa trên nguồn hỗn hợp Quyển 10 và các Nguyệt biểu Quyển 20, không đủ chuẩn “một định nghĩa thuần Quyển 4” để đưa thành chứng cứ Q11 gốc. Không được nhầm `大耗` hay Trực Phá với phép cân đặc biệt của `月破`.

## Một phép đọc và một cổng nhất quán

- `kiemTraYeuToTheoTrucDaKhoa` (module factor trung lập) lấy **cùng phép tính Trực hiện có**, so với `viTri` nguồn Quyển 4, kiểm từng ref Việt/Hán đúng Q4, đúng tên Hán, `daXacMinh`, và đúng dữ kiện được `TinhYeuToNgayService` trả.
- `layChungCuTungRuleNguonQ11` nhận thêm registry Q4 này bên cạnh Q5 Ô phệ, Q6 mười một bảng tháng, Q4 Nguyệt yếm và Q6 Vãng vong. **Rule Q11 phải có nguồn Việt/Hán Quyển 11 gốc**; tên sao trong dịch vụ không biến điều bổ sung của Q10 thành quy tắc Q11 gốc.
- Ngày có tiết khí **đổi Chi tháng**, tuyệt đối không lấy thần sát theo Trực lúc chính ngọ để chứng nhận **cả ngày**; vẫn giữ những chứng cứ cố định theo Can Chi ngày vốn không phụ thuộc Chi tháng.
- Cổng `kiemTraTinhNhatQuanNguonQ10Q11` cũng xác minh loại thần sát này: nếu Q11 có dấu vết `天醫` hay `死神` trái với Trực/nguyệt chi cùng ngày của Q10 thì **fail closed**.
- Bộ kiểm kê `coPhepDocTungDieuKienNguonQ11` dùng **đúng một** allowlist chung, không ghi một rule là đã có phương pháp nếu bộ đọc Q11 thực tế chưa nhận factor đó.

## Tác động thực tế của kiểm kê (rule đang có trong code)

| Loại                                        | Trước |     Sau |
| ------------------------------------------- | ----: | ------: |
| Tổng rule đang có                           |   765 |     765 |
| Rule có nguồn Q11 Việt–Hán đã khóa          |   624 |     624 |
| Rule có phép đọc chứng cứ                   |   286 | **325** |
| Rule Q11 đã có nguồn nhưng chưa có phép đọc |   338 | **299** |
| Rule ngoài/không đạt cổng nguồn Q11 gốc     |   141 |     141 |
| Mục Q11 chưa có crosswalk                   |    35 |      35 |

**+39 rule** từ **một registry 22 mã nguồn Quyển 4**. Không phải tỉ lệ hoàn thành sách; chưa có bằng chứng đủ toàn bộ 73 Dụng sự, càng chưa đủ 31 điều lệ Phô chú Quyển 10.

## Kiểm thử

8 tests mới tại `q11-q4-officer-factor-witness.spec.ts`, ngoài toàn bộ test hiện có:

- Kiểm danh sách đúng **22** định nghĩa Q4 có nguồn Việt/Hán, không tự nhận `NGUYET_PHA`; cùng một registry trong kiểm kê và nguồn runtime shadow.
- 30 ngày thực tháng 11/2026: các thần sát `月建`, `死氣`, `死神`, `大耗` chỉ cấp raw witness Q11 khi Trực khớp.
- `天罡/河魁` phân biệt tháng âm/dương ở Trực Bình/Thu.
- Sao được cài giả đúng tên nhưng sai Trực, factor trùng hoặc source ref chưa khóa → từ chối hoặc giữ nguồn chưa đủ.
- Ngày giao tiết đổi tháng Lập Xuân ở Việt Nam/Los Angeles/Auckland: không ghi chứng cứ thần sát theo Trực **cả ngày**.
- Cổng nhất quán chặn trace Q11 bị đổi thành một sao Q4 không tương thích với Trực trong cùng bundle ngày.

Chỉ mở chứng cứ từng rule; **chưa** tính Nên/Kị cuối cùng, không tạo `DuKienPhoChuQ10[]` đã khóa, không đổi API chọn ngày hay tạo ngày tốt.

Xem [11 bảng Quyển 6 có oracle](d4-q11-q6-monthly-registry-witness.md), [kiểm kê Q11](d4-q11-rule-implementation-coverage-audit.md), [một bundle ngày Q10/Q11](d4-q10-q11-one-day-source-bundle.md), [cổng nguồn Q10/Q11](d4-q10-q11-source-consistency-gate.md).
