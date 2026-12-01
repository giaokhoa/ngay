# D2.4 — Năm hàng kế tiếp Q32 (Kỷ Tị–Quý Dậu): 60 ô và sai khác chữ Hán

Ngày kiểm chứng: **01/12/2026**. Trạng thái: **SOURCE_ROW_VERIFIED_PARTIAL**. Chỉ kiểm thần giờ Hoàng/Hắc và dấu Ngũ Bất Ngộ; **không cấp quyền chọn giờ hoặc chọn ngày**.

## Đọc hai trang gốc và bản Hán pinned

- **Bản Việt Tập II, Quyển 32, trang in 655–656 (PDF 658–659)**: bảng năm cột Kỷ Tị, Canh Ngọ, Tân Mùi, Nhâm Thân, Quý Dậu. Đã xem trực tiếp **cả hai ảnh**, đủ Tý–Hợi; không OCR.
- **Hán bản Quyển 32 WYG_031-4a..6a**, file pinned KR3g0051_031.txt, revision 8b5522eb0299afbd575f1cb556e972c71c40c42a, SHA-256 6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce.
- Hai bản cùng có **60 vị trí giờ** cho năm ngày; Hán transcript có một chỗ sai chữ khi so với bản Việt, được giữ riêng.

| Ngày      | Hán heading  | Folio Hán      | Ngũ Bất Ngộ theo bảng Việt và chữ Hán |
| --------- | ------------ | -------------- | ------------------------------------- |
| Kỷ Tị     | 己巳日十二時 | WYG_031-4a..4b | Sửu, Hợi                              |
| Canh Ngọ  | 庚午日十二時 | WYG_031-4b..5a | Tý, Tuất                              |
| Tân Mùi   | 辛未日十二時 | WYG_031-5a..5b | Dậu                                   |
| Nhâm Thân | 壬申日十二時 | WYG_031-5b..6a | Thân                                  |
| Quý Dậu   | 癸酉日十二時 | WYG_031-6a     | Mùi                                   |

## Sai khác cần giữ nguyên

**Canh Ngọ – giờ Dậu**: bản Việt Tập II trang in 656/PDF659 ghi **Minh Đường**, trong khi Hán transcript WYG_031-5a ghi nguyên ô **酉時(明空/)**, không ghi **明堂**. Không chuyển âm thầm 明空 thành 明堂, không coi ô này được xác nhận hai bản theo cùng chữ và không suy nó là “giờ tốt”. Ledger đánh dấu riêng trạng thái **HAN_GHI_MINH_KHONG_VIET_MINH_DUONG**.

Ba ô khác có chữ tên Thần giờ bị ngắt bởi bố cục Hán transcript, **không** viết lại thành một chuỗi liền chữ giả nguồn: Kỷ Tị–giờ Thân (Thiên Hình: 天 và 刑 tách), Canh Ngọ–giờ Mùi (Câu Trận: 勾 và 陳 tách), Nhâm Thân–giờ Mão (Chu Tước: 朱 và 雀 tách). Ngoài các trường hợp này **56/60** có tên Thần giờ liên tục đúng chữ Hán; 3 ô có mảnh chữ cùng vị trí; 1 ô sai chữ với Việt.

## Cổng runtime và kiểm thử

- Source ledger trong apps/api/src/date-selection/q32-next-five-hour-rows-source.ts có **60 ô** theo đúng 12 chi giờ và trạng thái Hán riêng cho Canh Ngọ–Dậu. Mỗi hàng có Can Chi ngày, trang Việt, folio Hán và hai cờ không luận ngày/giờ.
- Chỉ gọi **bộ xetCacGioTrongNgay đang dùng**, không tạo evaluator thứ hai, không sửa bảng dùng cho người dùng. 60 nhãn Thần giờ Việt được so với runtime, 7 vị trí Ngũ Bất Ngộ so với cả Hán và Việt. Hai bản transcript phải không bị lẫn ở đúng ô tranh chấp.
- Unit tests kiểm SHA file Hán đã ghim, đúng 5 headings, 60 chữ Hán có ngữ cảnh, 3 ô bố cục tách và 1 ô sai, các tình huống thay folio/trang, đảo/thiếu hàng, đổi marker, tự gán oracle. Cổng Nest startup và source-build fingerprint đều chứa ledger này.
- Cộng với các batch trước: **12/60 hàng ngày** có nguồn Việt đã đọc chính xác, **144/720 ô nguồn hẹp** Thần giờ/Ngũ Bất Ngộ. Trong 10 hàng đầu đối chiếu Hán, có 2 ô bất đồng/thiếu tên Thần giờ trong transcript (Bính Dần–Tuất, Canh Ngọ–Dậu). Hai hàng còn lại là Kỷ Hợi/Nhâm Tý với sai khác transcript đã ghi riêng.
- **Q10 0/31 full-day oracle**; Q32 còn 48/60 hàng chưa được kiểm đủ chi tiết, hai mục về giờ vi phân và vị trí vẫn blocked. Không lấy kết quả này làm giấy phép “giờ tốt”.

**Bước kế tiếp (01/12/2026):** [Giáp Tuất–Mậu Dần, 5 hàng/60 ô nguồn](d2-q32-hours-11-15-source.md). Tổng D2.4 đã khóa **17 hàng / 204 ô** có chứng hẹp Thần giờ và Ngũ Bất Ngộ; phép chọn giờ vẫn blocked.
