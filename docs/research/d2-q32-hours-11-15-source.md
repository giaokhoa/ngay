# D2.4 — Q32 Nhật biểu Giáp Tuất–Mậu Dần: thêm 60 ô nguồn, giữ dị chữ Hán

Ngày kiểm tra **01/12/2026**. Đã đọc trực tiếp ảnh **Việt Tập II trang in 657–658 / PDF 660–661**, có cột Giáp Tuất, Ất Hợi, Bính Tý, Đinh Sửu, Mậu Dần, mỗi cột 12 giờ theo thứ tự Tý–Hợi. Đối chiếu trực tiếp với Hán Quyển 32 **WYG_031-6a..8b**, file source-archive `KR3g0051_031.txt` pinned revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA-256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`. **Không OCR, không sử dụng một công thức đã viết sẵn thay cho trang sách.**

## Bảng nguồn được đọc

| Ngày      | Hán heading  | Folio Hán      | Giờ Ngũ Bất Ngộ Việt/Hán |
| --------- | ------------ | -------------- | ------------------------ |
| Giáp Tuất | 甲戌日十二時 | WYG_031-6a..6b | Ngọ                      |
| Ất Hợi    | 乙亥日十二時 | WYG_031-6b..7a | Tị                       |
| Bính Tý   | 丙子日十二時 | WYG_031-7a..7b | Thìn                     |
| Đinh Sửu  | 丁丑日十二時 | WYG_031-7b..8a | Mão                      |
| Mậu Dần   | 戊寅日十二時 | WYG_031-8a..8b | Dần                      |

Trong **60 ô**, dữ liệu Thần giờ Hoàng/Hắc và 5 dấu Ngũ Bất Ngộ ở Việt được đối chiếu với **cùng một** `xetCacGioTrongNgay`; không có một bộ tính giờ thứ hai. Chỉ kiểm các trường **tên Thần giờ và Ngũ Bất Ngộ**, không chứng minh đủ Lộc, Mã, Không, Hình, Hỷ Thần và các dấu còn lại.

## Chứng bản Hán có một dị chữ và ba chỗ ngắt bố cục

- **Ất Hợi – giờ Tị:** bản Việt in **Câu Trận**, nhưng Hán transcript in **`巳時(日馬遇/五不) (日破/) (旬陳/)`**, không có chữ **`勾`** như trong **`勾陳`**. Trạng thái của chính ô này là **`HAN_GHI_TUAN_TRAN_KHAC_CAU_TRAN`**, không dùng mã `DONG_HAI_BAN`.
- **Giáp Tuất – giờ Mùi:** Hán in `天乙貴人雀/日刑 朱` nên hai chữ của **Chu Tước** bị đảo/ngắt qua bố cục.
- **Ất Hợi – giờ Thân:** Hán in `天乙貴人刑天官貴人/日害 天` nên **Thiên Hình** bị ngắt bố cục.
- **Mậu Dần – giờ Thân:** Hán in `福星貴人牢日馬空/日破 天 旬` nên **Thiên Lao** bị ngắt.

Tổng **56 ô chữ tên Thần giờ Hán liên tục, 3 ô ngắt bố cục và 1 ô dị chữ**. Tên Thần giờ trong bản Việt có ở cả **60 ô**. Chưa có kiểm chứng từ _ảnh Hán gốc_ để tuyên bản transcript nào là một lỗi sao chép; không tự chế thêm chữ `勾`.

## Cổng nguồn, kiểm thử, giới hạn

- Module `q32-hours-11-15-source.ts`: ledger 5×12 nguồn với Can Chi ngày, folio Hán, trang Việt, trạng thái Hán chính xác của bốn ô, cờ `duocPhepKetLuanGio=false`, `duocPhepKetLuanNgay=false`.
- `kiemTraNamDong11_15Q32`: kiểm 5 ngày, đủ 12 chi giờ mỗi hàng, SHA pinned Hán, trang nguồn, 60 label Thần giờ từ Việt, đúng năm Ngũ Bất Ngộ, trạng thái Hán bị chặn tại đúng ô. Các mã ngày, trang, trạng thái, tên sao bị giả và quyền chọn giờ bị đổi phải **fail closed**.
- Test so từng chữ Hán ở đúng ô qua Hán archive pinned: **56 + 3 + 1**; test 60 ô Việt/runtime, 5 NBN và giả sửa chứng.
- Cổng `xacNhanRegistryHiepKyTruocKhoiDong` và `sourceRegistryRevision` thêm ledger này từ **cùng kho nguồn**. Tổng nguồn hẹp đã kiểm đến đây **17/60 hàng = 204/720 ô**, riêng 15 hàng đầu được đối chiếu với Hán transcript (3 ô chênh chữ/thiếu chữ gốc qua ba batch).
- **D2.4 PARTIAL**: còn **43/60 hàng** bảng giờ Q32 chưa khóa đủ ô, cộng hai bảng giờ chuyên biệt chưa đủ nguồn. Q10 vẫn **0/31 oracle đầy đủ** để luận ngày; đây không phải bằng chứng đủ để công bố “giờ tốt” hoặc “ngày tốt”.

**Tiến độ mới 01/12/2026:** [Kỷ Mão–Quý Mùi, 60 ô hẹp cùng nguồn Q32](d2-q32-hours-16-20-source.md) đã kiểm trực tiếp. Tổng **22/60 hàng, 264/720 ô**, D2.4 vẫn PARTIAL và không dùng để chọn giờ.
