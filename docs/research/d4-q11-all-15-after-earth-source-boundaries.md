# D4 — 15 mệnh đề Kị nguyên bản `土王用事後`: kiểm đủ bốn kỳ Q1 nhưng **không** suy thành Kị

**Ngày 01/12/2026. Phạm vi:** chứng thư nguyên văn Hán Q11 + chứng cứ calendar Q1; **không** là oracle ranh “sau” hay phán ngày tốt/xấu.

## Phân biệt ba câu nguồn

- **Q1 Ngũ hành dụng sự**, Việt Tập I in p83/PDF84, Hán Q1 đoạn `惟土居無所定乃於四立之前各旺一十八日`, nói bốn khoảng Thổ Vượng 18 ngày trước bốn tiết Lập. Project quy ước **ngày dân sự** `[ngày Lập − 18, ngày Lập)`, qua múi giờ IANA. Cờ `dangThoVuong=true` chỉ có nghĩa **trong khoảng Q1**, không phải Kị theo Q11.
- **Q5 Mẫu Thương**, Việt Tập I in p415–416/PDF422–423, Hán `KR3g0051_005.txt` WYG_005-26b..27a, ghi `如遇土王後則以巳午為之`, “sau Thổ Vượng là Tị/Ngọ”. Cách khởi tính chữ **`後`** theo từng ngày dân sự chưa được xác định độc lập, nhất là ngày mở đầu 18 ngày; không thể đưa bốn mục Q11 Nghi 母倉 §§53/68/69/70 vào ngày tốt.
- **Q11**, pin Hán `KR3g0051_011.txt` SHA256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, có đúng **15 mục độc lập** mang Kị **`土王用事後`**: §§**40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71**. Có **10 chuỗi liền mạch** nguyên văn thô trong archive; năm trường hợp còn lại hiện trong nguồn đánh dấu/đoạn bị ngắt nên **không đánh đồng số lần chuỗi thô với số mục**. Trong cả mười lăm nguồn đã gắn văn bản riêng, chữ `後` vẫn chặn một cờ true/false dựa chỉ vào Q1 `dangThoVuong`.

**Không được viết “sau Thổ Vượng là từ ngày marker mở đầu đến trước ngày Lập” như một kết luận nguyên thư.** Câu ấy từng xuất hiện tại nghiên cứu cũ [`activity-dong-tho-sua-cung-that.md`](activity-dong-tho-sua-cung-that.md) và đã được đính chính; các tài liệu khác đã có cổng chặn tại [Q1/Q11 source](d4-q11-earth-reign-witness.md), [Q5 boundary](d2-q5-mau-thuong-after-earth-day-boundary.md).

## Bài kiểm thử dọc toàn bộ 15 khoản

`apps/api/src/evaluation/q11-after-earth-all-15-sections-source.spec.ts` có một bảng ID Q11 **được chép riêng từ 15 văn bản nguồn**, không tính từ số rule legacy. Kiểm SHA256 nguồn gốc; đúng vị trí/nhãn Kị `土王用事後` ở mỗi khoản theo marker ngữ pháp; không sửa byte để thỏa test.

- **2026 × 4 tiết Lập × 3 múi giờ** (`Asia/Ho_Chi_Minh`, `Asia/Shanghai`, `America/Los_Angeles`), mỗi kỳ **5 ngày dân sự**: trước kỳ, **ngày đầu**, ngày sau đầu, ngày cuối, ngày Lập. Tổng **60 ngày**, kiểm bốn kỳ **đúng 18 ngày**, cờ Q1 DURING và phép tính factor chung đúng **một lần/ngày**.
- Mỗi ngày kiểm **đủ 15 điều khoản Q11**, **900 lá Kị nguyên bản**: tất cả chứng `土王用事後` đều `CHUA_DU_CHUNG_CU`, `daKhoaToanBoMucQ11TrongNgay=false`, `duocKetLuanNgay=false`, không mở quyền ngoại lệ Q10 PC31. Trong đó **36 ngày trong 18 ngày Q1** và **24 ngày ngoài** đều không được dùng để khẳng định Q11 Kị đúng/sai.
- Kiểm thêm ở năm ngày ranh Xuân p2026 rằng Nghi 母倉 Q5 tại §§53/68/69/70 cũng UNKNOWN; không để các bộ máy legacy thêm dấu Nên Q11 chỉ vì ngày nằm trong Q1 Thổ Vượng.

**Kết luận:** code sản phẩm giữ nguyên một source kernel/one factor pass; điều duy nhất được chứng là **DURING nguồn Q1 ≠ oracle AFTER Q5/Q11**. Để xóa blocker cần ngày/nguyệt biểu cùng lịch pháp Hiệp Kỷ, cụm chữ `後` ở các quyển và bằng chứng ranh ngày độc lập; **chưa** có. Q11 còn điều kiện UNKNOWN, Q10 **0/31 full-day cân Nên/Kị**, dự án **PARTIAL**.

**BỔ SUNG CHỨNG NGUYỆT BIỂU GỐC 01/12/2026 (chưa giải mốc ngày):** [Đã đọc trực tiếp Tập II in 367/PDF368, in451/PDF453, in535/PDF538, in622/PDF625 và đủ 12 nguồn Hán Q20–Q31](d4-q20-q31-four-after-earth-month-headers-book-only.md). **Bốn tháng 3/6/9/12** có _dòng đầu tháng_ 土王用事後忌修造動土 và ghi chú 母倉; tháng 9 WYG_027-2a in **己午** khác Việt **Tị/Ngọ** và ba Hán khác **巳午**. Đây mới là chứng thư vị trí văn bản **không** làm 15 Kị Q11 TRUE/FALSE, **không** giải ngày bắt đầu 後. Không được dùng sự vắng dòng đầu tháng trong 8 tháng khác như bằng chứng Kị không phạm, không tính ngày tốt. Q11 **73/73 văn bản**, mẫu 29/11/2026 **56/73 mệnh đề nguồn ngày**, Q10 **0/31**.

**ĐÍNH CHÍNH KIỂM ẢNH VIỆT CHÍNH XÁC 01/12/2026:** Bốn trang Việt T2 chỉ có 2 dòng Mẫu Thương: **tháng 3 in367/PDF368 và tháng 6 in451/PDF453**. **Tháng 9 in535/PDF538 và tháng chạp in622/PDF625 chỉ in dòng Kị tu tạo/động thổ, HOÀN TOÀN KHÔNG CÓ DÒNG "Ngày Tị Ngọ thêm Mẫu thương"**; Hán WYG_027-2a/030-2b vẫn có 日添母倉. Riêng Hán tháng 9 có **己午**, ba Hán còn lại **巳午**. Cả trường Việt NULL và glyph Hán được giữ; không thể suy Mẫu Thương source-day. [Dossier đã sửa](d4-q20-q31-four-after-earth-month-headers-book-only.md).
