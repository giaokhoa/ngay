# D2.4 — Năm hàng đầu Nhật biểu Q32: 60 ô nguồn Việt, một ô Hán thiếu Thần giờ

**Ngày đọc:** 01/12/2026. **Tình trạng:** nguồn đã ghim và kiểm từng ô; D2.4 PARTIAL, không được kết luận giờ hoặc ngày tốt.

## Nguồn được xem trực tiếp

- **Bản Việt canonical**, Tập II trang in **653–654 / PDF 656–657**, đầu mục “Giáp Tý” trong **六十日時辰定局** (Nhật biểu Quyển 32). Cột ngày **Giáp Tý, Ất Sửu, Bính Dần, Đinh Mão, Mậu Thìn**, mỗi cột có đủ **12 hàng giờ Tý–Hợi**. Đọc trực tiếp hai ảnh trang in, không OCR.
- **Bản Hán Kanripo WYG** đã ghim SHA, file `KR3g0051_031.txt`, revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA-256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`. Tờ **WYG_031-2a..4a** gồm đúng năm heading `甲子日十二時`, `乙丑日十二時`, `丙寅日十二時`, `丁夘日十二時` (dị thể `夘`), `戊辰日十二時`.

Chỉ chứng hai trường trong mỗi ô: **Thần giờ Hoàng/Hắc** và dấu **Ngũ Bất Ngộ**. Không khẳng định đã kiểm mọi chữ khác trong ô (Lộc, Mã, Xung, Hình, Tuần Không, Lộ Không...). Không phải oracle xếp hạng giờ.

| Ngày     | Trang Việt in/PDF | Folio Hán      | Giờ Ngũ Bất Ngộ ở cả hai bản |
| -------- | ----------------- | -------------- | ---------------------------- |
| Giáp Tý  | 653–654 / 656–657 | WYG_031-2a..2b | Ngọ                          |
| Ất Sửu   | 653–654 / 656–657 | WYG_031-2b     | Tị                           |
| Bính Dần | 653–654 / 656–657 | WYG_031-2b..3a | Thìn                         |
| Đinh Mão | 653–654 / 656–657 | WYG_031-3a..3b | Mão                          |
| Mậu Thìn | 653–654 / 656–657 | WYG_031-3b..4a | Dần                          |

## Sai khác Hán–Việt phát hiện khi kiểm tới từng ô

**Bính Dần – giờ Tuất:** Việt Tập II trang in 654/PDF 657 có _Phúc tinh, Tư Mệnh, Tuần Không_; transcript Hán WYG_031-3a đúng vị trí chỉ ghi `戌時(福星貴人/旬空)`, **không ghi `司命`**. Không tự bù chữ Hán từ Việt hay từ chu kỳ Thần giờ. Ledger đặt đúng ô này là `CHI_CO_BAN_VIET_HAN_THIEU_TU_MENH`. Chỉ có **59/60 ô chứa đủ dữ kiện tên Thần giờ qua hai transcript**, trong đó có ba ô Hán sắp chữ theo bố cục chia tách:

- Giáp Tý – giờ Mùi: Hán tách chữ `勾` và `陳` qua các phần `天乙貴人陳/日害 勾`.
- Mậu Thìn – giờ Sửu: Hán tách `元` và `武` tại `天乙貴人武/路空 元`.
- Mậu Thìn – giờ Mão: Hán tách `勾` và `陳` tại `天官貴人陳/日害 勾`.

Do vậy **56 ô có tên Thần giờ Hán liền chữ**, **3 ô chỉ có mảnh chữ theo bố cục**, **1 ô Hán thiếu tên Thần giờ**; bản Việt có cả 60. Thiếu một từ trong _transcript_ không chứng minh chắc ảnh Hán gốc thiếu — cần xem folio ảnh nếu muốn giải dị bản. Năm dấu Ngũ Bất Ngộ được hai bản xác nhận trực tiếp, kể cả Mậu Thìn – giờ Dần mà văn Q7 có tranh luận phạm vi.

## Một engine runtime, nguồn được kiểm độc lập

- `apps/api/src/date-selection/q32-first-five-hour-rows-source.ts` chứa **5×12** ô lập từ ảnh Việt, ID Can Chi, phạm vi folio, cờ trạng thái Hán theo từng ô, vị trí Ngũ Bất Ngộ, cờ không luận ngày/giờ. Không sửa `xetCacGioTrongNgay` hoặc tạo bộ chọn giờ mới.
- `kiemTraNamDongDauQ32` đối chiếu 60 nhãn Thần giờ + 5 Ngũ Bất Ngộ **với bộ tính giờ duy nhất**, khóa nguồn, thứ tự, ngày, folio và trạng thái thiếu Hán ở đúng Bính Dần/Tuất. Các falsifications (đổi Thần giờ, vị trí, ngày, trang, quyền luận ngày) đều fail-closed.
- Kiểm thử mở từng heading/folio từ **byte archive Hán đúng SHA**, chứng 56 tên Thần giờ liên tục, **3 ô chữ tách** và **1 ô thiếu**; đối chiếu independently 60 ô Việt với runtime. Không tự sinh cả 60×12 từ công thức.
- Cổng `xacNhanRegistryHiepKyTruocKhoiDong` và `sourceRegistryRevision` giữ **cả hai ledger**: 2 hàng cũ Kỷ Hợi/Nhâm Tý và 5 hàng đầu mới. Số hàng có ít nhất nguồn Việt xác minh là **7/60**, số **84/720 ô chứng cứ hẹp** được khóa; **5 hàng đầu đã rà cả hai bản, một ô thiếu Thần giờ Hán**.
- Q10 vẫn **0/31 oracle đầy đủ**, còn 53/60 hàng giờ chưa có bảng chứng từng ô. Giữ `duocKetLuanGio=false` và `duocKetLuanNgay=false`, không dùng một nhãn Hoàng đạo để chọn giờ trước khi đã chọn ngày theo sách.

**Batch kế tiếp:** [Kỷ Tị–Quý Dậu ra soát thêm 60 ô ở Tập II in655–656](d2-q32-next-five-hour-rows-source.md). Tổng hợp mới 12/60 hàng, 144/720 ô chứng hẹp, không đổi kết luận giờ.
