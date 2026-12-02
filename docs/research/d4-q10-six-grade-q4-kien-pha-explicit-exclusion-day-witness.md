# D4/PC01 — Chứng ngày Trực Kiến/Phá nằm ngoài phép sáu đẳng Q10 (CHỈ PHỦ ĐỊNH PHẠM VI)

**02/12/2026. Nguồn nguyên thư, không phải phép phân đẳng cho ngày. #388 vẫn mở; Q10 còn 0/31 oracle cân cát–hung/ngoại lệ toàn ngày hoàn chỉnh.**

## Mở lại chứng cứ và phạm vi

- Hán gốc Q10 `KR3g0051_010.txt`, **WYG_010-33b..34a**, SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`. Nguyên chữ theo dòng nguồn: **「今㕘互較量除建破等日條例簡易及專忌之日無庸分别外餘分為六等」**. Chữ **建/破** là hai Trực được nêu đích danh trong danh sách loại trừ, **等日** còn mở cho ngày tương tự khác và **專忌** là nhóm khác chưa có oracle đủ.
- Phần còn lại tại cùng folio định nghĩa sáu đẳng **其上、上次、中等、中次、其下、最下**, phân biệt khi gặp/không gặp Đức. Trường hợp cuối chỉ có chữ gặp Đức, **không** tự điền mệnh đề không gặp Đức.
- Nguyên bản Việt Tập I phần lời dẫn bàn phương pháp cát–hung nhưng **không giả là bản dịch cùng câu sáu đẳng folio Hán**. Các khoản Q10 PC01–31 nguồn Việt Tập I in 835–837/PDF842–844 là **hệ phô chú**, không thay thế nguyên lời dẫn WYG_010-33b.
- Q4 **建除十二神** đã có oracle Trực theo Chi tháng tiết khí và Chi ngày trong chính lịch dùng chung; mốc tháng đổi tại **tiết khí giao tháng**. Chỉ lấy toán hạng đã có, không gọi thêm một engine hoặc nhân bản factor pass.

## Quy tắc CHỈ loại trừ phạm vi

Từ chứng liệu trưa ngày của Q4, nếu **không có tiết khí đổi Chi tháng trong ngày dân sự** và Trực được chứng là **Kiến (建)** hoặc **Phá (破)**, thì Q10 nguyên thư xác nhận ngày đó **nằm ngoài việc phân sáu đẳng tổng quát**: `DA_CHUNG_MINH_NGOAI_SAU_DANG_DO_KIEN_PHA`. Đây **không phải** mệnh đề Nên hay Kị, không xếp ngày vào một trong sáu đẳng, không quyết định điều lệ riêng cho Kiến/Phá.

Nếu Trực thuộc 10 loại còn lại, **không** suy rằng ngày chắc chắn thuộc sáu đẳng: nguyên chữ còn **等日、專忌**, nên `CHUA_DU_CHUNG_CU`. Nếu ngày có **giao tiết đổi tháng**, giữ `CHUA_DU_CHUNG_CU` kể cả khi Trực trưa là Kiến/Phá; không biến phép tính trưa thành phán xét toàn ngày.

Chứng `pc01.loaiTruSauDangKienPha` gồm Trực trưa, cờ giao tiết, hai tham chiếu Hán Q10/Q4, kết quả loại trừ ba trạng thái chỉ theo hai khả năng, và ba cờ `duocPhepGanDangChoNgay=false`, `duocPhepPhoChu=false`, `duocKetLuanNgay=false`. Trường `vanConCacTruongHopEtcVaChuyenKy=true` ngăn nhầm “không phải Kiến/Phá” với đã chứng phạm vi còn lại.

## Kiểm chứng

- Đọc SHA byte-exact Q10 và chữ xuyên folio 33b..34a, không cắt mất **等日、專忌**.
- **12 Chi tháng ×12 Chi ngày**: đúng 24 trường hợp Kiến/Phá nguồn có bằng chứng loại trừ; 120 trường hợp còn lại UNKNOWN.
- **144 trường hợp giao tiết**: toàn bộ UNKNOWN, kể cả vị trí trưa Kiến/Phá; bác giả Trực không đúng phép Q4.
- **731 ngày 2026 + năm nhuận 2028**, một bộ lịch chung theo múi giờ `Asia/Ho_Chi_Minh`, so vị trí Trực ngày chính xác.
- **29 bộ Q10/Q11 theo ngày** dùng một factor pass/ngày và cùng đối tượng `pc01`; cổng `kiemTraTinhNhatQuanNguonQ10Q11` tái tính từ chứng lịch, bác sai Trực, kết quả loại trừ, giả quyền phô chú hoặc ngày tốt.
- Trạng thái Q11 §2 `上朔等日`, các ngoại lệ `遇德猶忌`, vế `專忌` và Q10 PC01–31 **không** được thay đổi. **Không có giờ/ngày/hướng được chọn.**

**Kết luận phạm vi:** Đây là một tiền đề loại trừ có chứng nguồn cho **cấu trúc phép cân** của Q10, không làm tăng số oracle toàn ngày 0/31; các blocker #377/#388/#390/#395 vẫn mở.
