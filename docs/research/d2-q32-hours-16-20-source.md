# D2.4 — Quyển 32: hàng 16–20 Kỷ Mão–Quý Mùi, nguồn Việt/Hán và ranh 264 ô

**Ngày đọc trực tiếp 01/12/2026.** Giữ chính xác nguyên trạng scan Việt Tập II trang in **659–660 / PDF 662–663**, bảng năm ngày **Kỷ Mão, Canh Thìn, Tân Tị, Nhâm Ngọ, Quý Mùi** trong phần Nhật biểu `六十日時辰定局`. Đối chiếu Kanripo Hán bản pinned file `KR3g0051_031.txt` SHA-256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`, tờ **WYG_031-8b–10b**. Không OCR hàng loạt và không lấy thuật toán runtime làm nguồn nguyên thư.

| Ngày / heading Hán       | Folio Hán        | Ngũ Bất Ngộ đúng cả Hán/Việt |
| ------------------------ | ---------------- | ---------------------------- |
| Kỷ Mão — 己夘日十二時    | WYG_031-8b..9a   | Sửu, Hợi                     |
| Canh Thìn — 庚辰日十二時 | WYG_031-9a..9b   | Tý, Tuất                     |
| Tân Tị — 辛巳日十二時    | WYG_031-9b..10a  | Dậu                          |
| Nhâm Ngọ — 壬午日十二時  | WYG_031-9b..10a  | Thân                         |
| Quý Mùi — 癸未日十二時   | WYG_031-10a..10b | Mùi                          |

## Một ô thiếu Thần giờ Hán và năm ô chữ ngắt bố cục

**Kỷ Mão, giờ Mùi:** bản Việt trang in 660/PDF663 ghi **Phúc Tinh, Bảo Quang**; transcript Hán tại `未時(福星貴人/)` chỉ có Phúc Tinh, **không có `寳光` hay `寶光`**. Ledger giữ nguyên Thần giờ Bảo Quang từ Việt, gắn `HAN_THIEU_BAO_QUANG`. Không tự thêm Hán Bảo Quang vào bản gốc, không coi đây là oracle song ngữ đầy đủ hoặc tự cho là một giờ nên chọn.

**Năm vị trí Hán có hai chữ tên Thần giờ tách** theo bố cục bảng:

- Kỷ Mão, giờ Thân: `天乙貴人虎/路空 白` (Bạch Hổ).
- Canh Thìn, giờ Ngọ: `天官貴人刑福星貴人/路空 天` (Thiên Hình); giờ Mùi: `天乙貴人雀/路空 朱` (Chu Tước).
- Tân Tị, giờ Dần: `天乙貴人牢/日害 天` (Thiên Lao); giờ Tị: `天官貴人陳福星貴人/路空 勾` (Câu Trận).

Vậy 60 nhãn Thần giờ Việt được đọc đủ; Hán có **54 nhãn liền chữ, 5 ngắt bố cục và một trường hợp thiếu nhãn**. Tổng cộng **7 dấu Ngũ Bất Ngộ** được chứng nhận nguyên thư. Các dấu Lộc/Mã/Hình/Xung/Không, điều kiện giờ vi phân/địa phương khác **chưa được đọc/nhập đủ**.

## Code & kiểm thử, không phát hành giờ tốt

- `apps/api/src/date-selection/q32-hours-16-20-source.ts`: 5×12 ô nguồn riêng, gồm từng Chi giờ, thần Hoàng/Hắc, Ngũ Bất Ngộ, mã trạng thái Hán theo vị trí, căn trang và hai cờ `duocPhepKetLuanGio=false`, `duocPhepKetLuanNgay=false`. Không tạo bộ tính giờ khác.
- `kiemTraNamDong16_20Q32` so 60 ô Việt với **cùng** `xetCacGioTrongNgay`, kiểm đúng SHA pinned, đúng năm ngày/trang/folio, 7 dấu, một ô Hán thiếu chữ và năm chỗ tách. Khi source bị đổi chữ, sửa ID, đảo hàng, đổi cờ Nên/Kị hoặc đổi bộ tính, cổng phải fail-closed.
- Test Hán đọc riêng từng heading và giờ từ archive pinned, khóa **54/5/1** đúng từng vị trí. Test kiểm 7 marker, 60 ô/runtime, các nguồn giả và tương thích với hai batch Q32 11–15, 6–10, 1–5, Kỷ Hợi/Nhâm Tý.
- Registry thống nhất: `xacNhanRegistryHiepKyTruocKhoiDong` và `sourceRegistryRevision` nhận 5 hàng này. Tính cả các hàng trước: **22/60 hàng ngày và 264/720 ô có chứng cứ hẹp**, trong đó 20 hàng đầu đã đối chiếu Hán transcript; không được suy rằng tất cả 264 ô có đầy đủ mọi dấu hoặc đã đủ quyền xét giờ.
- **Gate D2.4 và D4 chưa đạt.** Q10 Phô chú vẫn **0/31 full-day oracle**; 38/60 hàng Nhật biểu và bảng giờ phức hợp vẫn chưa hoàn tất. Khả năng xem lịch nguồn không bằng chọn giờ tốt và không qua mặt kiểm chứng toàn ngày.
