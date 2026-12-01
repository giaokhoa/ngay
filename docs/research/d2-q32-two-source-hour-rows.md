# D2.4 — Hai hàng Nhật biểu Quyển 32 có chứng gốc: Kỷ Hợi và Nhâm Tý

Ngày 01/12/2026. Đây là **chứng minh 24 ô giờ** trong bảng `六十日時辰定局`, không phải khẳng định 720/720 ô, cũng không phải máy chọn giờ tốt. **Không gọi OCR.** Đọc trực tiếp ảnh scan canonical Tập II in **667–668 (PDF670–671)** và **671–672 (PDF674–675)**; bảng Hán đúng revision Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a`, file **`KR3g0051_031.txt`** SHA-256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`, Hán tờ **WYG_031-17a–17b** và **WYG_031-22b–23a**.

## Hai chỗ lỗi của bản văn Hán được giữ nguyên, không chữa âm thầm

- Hán WYG_031-17a chép đúng nguyên dòng **`巳亥日十二時`** (_Tị Hợi_ — sai vì vị trí trong vòng 60 ngày cần là **己亥 Kỷ Hợi**). Bản Việt Tập II in **Kỷ Hợi**, nằm trong nhóm Giáp Ngọ, in667–668, và hai ô **Sửu/Hợi** đều ghi **Ngũ Bất Ngộ**. Hán mô tả các dấu giờ cùng vị trí như `丑時(玉堂遇/五不)` và `亥時(日建遇寳光刑/五不 ...)`, nên lỗi nằm ở **header chép chữ**, không phải lý do để thay toàn bộ bảng vận hành bằng một ngày Tị Hợi không hợp lệ.
- Hán WYG_031-23a chuyển từ **`辛亥日十二時`** trực tiếp sang **`癸丑日十二時`**, **thiếu toàn dòng `壬子日十二時` trong bản transcript**. Không kết luận ảnh WYG gốc thiếu hàng. Việt Tập II in671–672 vẫn có **Nhâm Tý** đúng vị trí, giờ **Thân** in **“Thanh Long / Ngũ Bất Ngộ”**. Không tạo câu Hán giả cho 12 ô đang thiếu trong transcript.

Sai khác đã tồn tại trong registry canonical: `Q32_KY_HOI_KANRIPO_JI_AS_SI`, `Q32_NHAM_TY_KANRIPO_ROW_OMITTED`. Bản Việt và Hán đều được giữ nguyên danh tính.

## Hai hàng 12 giờ đã đọc trên bảng in Việt

Bảng dưới là **Thần giờ Hoàng/Hắc** cộng với dấu **Ngũ Bất Ngộ** riêng, không khẳng định đã nhập hết các nhãn khác (Lộc, Hỷ, Phúc Tinh, Phá, Hình, Không vong, v.v.) cùng ô.

| Giờ  | Kỷ Hợi — Việt p667–668       | Nhâm Tý — Việt p671–672      |
| ---- | ---------------------------- | ---------------------------- |
| Tý   | Bạch Hổ                      | Kim Quỹ                      |
| Sửu  | Ngọc Đường **(Ngũ Bất Ngộ)** | Bảo Quang                    |
| Dần  | Thiên Lao                    | Bạch Hổ                      |
| Mão  | Huyền Vũ                     | Ngọc Đường                   |
| Thìn | Tư Mệnh                      | Thiên Lao                    |
| Tị   | Câu Trận                     | Huyền Vũ                     |
| Ngọ  | Thanh Long                   | Tư Mệnh                      |
| Mùi  | Minh Đường                   | Câu Trận                     |
| Thân | Thiên Hình                   | Thanh Long **(Ngũ Bất Ngộ)** |
| Dậu  | Chu Tước                     | Minh Đường                   |
| Tuất | Kim Quỹ                      | Thiên Hình                   |
| Hợi  | Bảo Quang **(Ngũ Bất Ngộ)**  | Chu Tước                     |

Đúng **24/24 Thời chi** và **3 ô Ngũ Bất Ngộ** được khóa bằng nguồn độc lập. Những ô cùng lúc có thần Hoàng và Ngũ Bất Ngộ (Kỷ Hợi giờ Sửu/Hợi; Nhâm Tý giờ Thân) minh chứng tại sao không được chọn giờ chỉ vì nhãn Hoàng đạo: xung đột phải phân xử theo phạm vi nguồn, chưa thể phát hành đánh giá cuối.

## Code, kiểm toán và phạm vi

- `apps/api/src/date-selection/q32-two-hour-rows-original-proof.ts`: data ledger riêng hai nguồn gốc và **24** ô theo **đúng 12 chi**; mỗi hàng ghi Can Chi ngày, folio Hán, trang in/PDF Việt, discrepancy ID, danh tính giờ và dấu Ngũ Bất Ngộ, cờ **`duocKetLuanGio=false`, `duocKetLuanNgay=false`**. Không có năm sinh hay scoring.
- `kiemTraHaiDongGioNguonQ32` so **độc lập toàn bộ 24 ô** với cùng `xetCacGioTrongNgay` hiện có; kiểm SHA/pin Hán, ID sai khác, 2×12, thứ tự, source pages, từng Thần Hoàng/Hắc và dấu Ngũ Bất Ngộ. Chỉ kiểm **hai hạng mục của bảng**: không gọi 24 lần evaluator chấm ngày, không tạo engine xem giờ khác và không cấp oracle cho 58 ngày còn lại.
- `apps/api/src/sources/source-archive/KR3g0051_031.txt`: **toàn văn bản text Hán** đúng SHA pinned chỉ để kiểm checksum và những dòng chữ nguồn trong regression; không bao gồm ảnh scan có bản quyền, không OCR PDF.
- Nest bootstrap `xacNhanRegistryHiepKyTruocKhoiDong` kiểm proof Q32; `sourceRegistryRevision` chứa ledger 2 hàng và hai số **`soDongGioQ32DaKhoaNguon=2`**, **`soOGioQ32DaKhoaNguon=24`**. Đổi nguồn/trang/giờ trong ledger buộc hash build thay đổi. Source revision không phải quyền công bố ngày/giờ.
- Test độc lập: đúng SHA 50.573 byte Hán, mệnh đề header sai `巳亥`, khoảng thiếu Nhâm Tý, 24 cặp thần giờ, 3 marker Ngũ Bất Ngộ, giả ID/phạm vi/trang/giờ/trạng thái và hàm tính giờ bị sửa đều bị phát hiện. Các bảng giờ và API legacy khác chưa bị đổi.

**Chưa đạt:** phần còn lại của Q32 là **58/60** hàng bảng vận hành chưa khóa từng ô, cộng hai đầu mục `貴登天門時定局`, `四大吉時定局` yêu cầu vị trí/nguyệt tướng/sunrise–sunset và độ phân giải thời chi tiết hơn 12 khung giờ. Cả D2.4 và D4 vẫn **PARTIAL**; chưa có giấy phép kết luận “giờ tốt” độc lập khi ngày chưa qua Q10/Q11. GitHub Verify vẫn disabled_manually theo quyết định trước, chỉ dùng kiểm thử cục bộ và draft PR.

## Bổ sung 5 hàng Nhật biểu (01/12/2026)

[Đã đọc trực tiếp Giáp Tý–Mậu Thìn tại Tập II in653–654/PDF656–657](d2-q32-first-five-hour-rows-bilingual-audit.md), dùng cùng một hour engine. **Mới 60 ô** và **một ô Bính Dần/Tuất Hán thiếu chữ Tư Mệnh** được lưu riêng, không gộp làm hai bản đã đồng nhất. Tổng source coverage hẹp mới **7 hàng / 84 ô**; hai hàng Kỷ Hợi, Nhâm Tý ghi ở phần trên không đổi số lượng chứng của chính chúng.
