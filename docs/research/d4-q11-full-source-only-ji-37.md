# D4 — Quyển 11 §37 療目: chứng nhận trọn mục chỉ Kị Bế, không có Nên

**Trạng thái:** Mục §37 đã đối chiếu cấu trúc **0 Nên / 1 Kị** của Quyển 11; chỉ chứng nhận điều kiện nguồn cho ngày dân sự không giao tiết đổi Chi tháng. **Không** phải kết luận ngày tốt, không thay thế Phô chú Quyển 10 hoặc việc điều trị y tế.

## Hai chứng bản, toàn bộ mục và lời kết

- **Việt Tập I, trang in 854:** người dùng đã xem lại trang gốc và xác nhận mục **Chữa mắt** chỉ có câu **“Kị: ngày Bế”**, không có dòng Nên. Đây là vị trí trang in, không phải số trang của phần trích PDF đầu tập.
- **Hán Quyển 11, WYG_011-16b:** đề mục `療目` có một mệnh đề **`忌閉日`**, trường `nenHan` của ledger giữ **`null`**, không tạo văn bản `宜無` giả. Mục liền trước `求醫療病` là nguồn khác, không được nhập chung.
- **Hán WYG_011-26a (lời kết chung):** `療目針刺無宜日` ghi riêng Chữa mắt và Châm cứu không có ngày Nên. Trong lời kết cũng có câu về các việc khác; không diễn giải thành “trừ Kị ra thì ngày nào cũng Nên” cho `療目`.

Bản Hán kiểm trực tiếp trong văn bản Kanripo **KR3g0051, bản WYG đã pin**; căn cứ Việt trang 854 theo xác nhận trực tiếp của người dùng và chứng từ song bản đã định vị trong `activity-chua-mat.md`. Không coi bản sao PDF trích 151 trang đầu tập là ảnh của trang 854.

## Hợp đồng compiler chung

Cùng compiler `q11-original-section-closure.ts`, không có engine riêng, với danh tính `Q11:SECTION_37`:

| Thuộc tính         | Giá trị                                                    |
| ------------------ | ---------------------------------------------------------- |
| Heading            | `療目` — Chữa mắt                                          |
| Nên nguyên văn     | `null` (**không có dòng 宜**)                              |
| Điều kiện Nên      | `[]` (**0 mệnh đề**)                                       |
| Kị nguyên văn      | `忌閉日`                                                   |
| Điều kiện Kị       | `[TRUC.BE]` (**1 mệnh đề**)                                |
| Dấu ngữ pháp       | `KHONG_CO_DONG_NEN_RIENG`, từ `療目針刺無宜日`             |
| Phạm vi chứng nhận | chỉ nguyên thư Quyển 11, **không** phán ngày theo Quyển 10 |

Phải kiểm đủ tiêu đề, trang Việt/Hán, chữ Hán phía Kị, mệnh đề duy nhất, refs hai bản, nguồn cú pháp của dòng Nên rỗng, và cặp rule/code thuộc đúng section. Sai chữ, thiếu/trùng/thừa rule, đổi thành Nên, giả `宜無` hoặc `忌無`, hay sửa nhãn/tác động đều bị chặn trước chứng nhận.

**Ba kết quả độc lập:** `KHOP_DIEU_KIEN` (ngày Bế), `KHONG_KHOP_DIEU_KIEN` (ngày không Bế), `CHUA_DU_CHUNG_CU` (ngày giao tiết đổi Chi tháng). Hai trường hợp đầu có thể hoàn tất việc **kiểm câu Kị gốc Q11**, nhưng **cả hai đều có `cacMenhDeNen=[]`**; không có phép suy ra “không Kị ⇒ Nên”. Trường hợp cuối không thể xác nhận cả ngày từ Trực giữa trưa.

`duocKetLuanNgay=false`, `daKhoaToanBoMucQ11=false` ở lớp chứng cứ legacy, và lý do `Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE` luôn giữ nguyên. Dòng lời kết không tự kích hoạt phô chú, giải Kị hay chọn ngày.

## Kiểm thử và hai hướng truy vấn

- **12 Chi tháng × 60 Can Chi = 720 tổ hợp**, phép Kiến trừ Q4 độc lập: 60 trường hợp Bế và 660 không Bế, luôn **0 Nên**.
- **365 ngày dân sự năm 2026:** xác nhận Kị đúng khi Trực Bế, không có dấu vết Nên, một lần tính yếu tố/ngày, không có phán ngày.
- **12 tiết đổi tháng × 3 múi giờ IANA:** giữ `CHUA_DU_CHUNG_CU`, không giả vắng Kị.
- Chứng nhận sai hoặc giả bị cổng nhất quán Q10/Q11 bác. Cùng chứng nhận nguồn được chiếu theo **ngày→việc** và **việc→ngày** qua một bundle, không mở vertical/API mới.
- API sẵn có `/book/volumes/11/day-source-evidence` và màn hình nghiên cứu hiển thị rõ **“Không có dòng Nên riêng”**; web kiểm chữ Hán, hai phía Nên/Kị, số mệnh đề và không cho trả `duocKetLuanNgay=true`.

Với §17, §59 và §64, tổng cộng hiện **4/73 mục Q11** chứng nhận đủ mệnh đề gốc cho ngày ổn định, **69/73 chưa đủ**. **0/31 khoản Q10** có full oracle cho toàn phép cân/phô chú; chưa có quyền khuyên ngày.
