# D4 — Q11 §41 修宮室 và §44 興造動土(修造同/): sửa cung thất và khởi tạo động thổ

**Nguồn đối chiếu 30/11/2026:** Việt Hiệp Kỷ Biện Phương Thư Tập I **trang in 854–855 (PDF scan trang 861–862)**; Hán Q11 bản gốc `KR3g0051_WYG_011-17b` và `WYG_011-18a`. Hai mục có sẵn `SUA_CUNG_THAT` (24 rule) và `DONG_THO` (29 rule) trong production; **không được thêm rule thứ 766**, hay tạo máy chọn ngày mới.

## §41 修宮室 — SỬA CUNG THẤT

- Hán Q11 `WYG_011-17b`, Việt Tập I trang in **854**. **6 Nghi** nguyên văn `宜月恩四相時徳三合福徳開日`: Nguyệt Ân, Tứ Tướng, Thời Đức, Tam Hợp, Phúc Đức, **Trực Khai**. Đúng 6, **không mượn Thiên Đức/Thiên Xá** là Nghi riêng của §40 hay §44.
- **18 Kị** `忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後`: Nguyệt Kiến, Thổ Phủ, Nguyệt Phá, Bình/Thu/Bế nhật, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yếm, Đại Thời, Thiên Lại, Tứ Phế, Ngũ Mộ, Thổ Phù, Địa Nang và **sau Thổ Vượng dụng sự**.

## §44 興造動土(修造同/) — KHỞI TẠO ĐỘNG THỔ, TU TẠO

- Hán Q11 `WYG_011-18a` viết **đúng tiêu đề gốc `興造動土(修造同/)`**, nghĩa **động thổ (tu tạo cũng vậy)**; Việt Tập I trang in **855**. Không nhầm **phụ chú** `(修造同/)` với một mục mới hay phép chọn ngày mới.
- **11 Nghi** `宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日`: Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Tam Hợp và Trực Khai. Khác §41 bởi **6 mệnh đề đầu**, không có Phúc Đức.
- **18 Kị** **giống nguyên văn §41**: `忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後`. Không tự lược các tên trùng nhau hay dùng Kị của việc dựng cột khác.
- Tên hoạt động hiển thị trong hệ thống **`興造動土`** ngắn hơn nhan đề nguồn đầy đủ **`興造動土(修造同/)`**. Đây là sự phân biệt hiển thị với nguyên bản, **không phải sửa Hán nguồn**. Hợp đồng `tenHanMucHienThi='興造動土'` gắn source trọn tên gốc vào `nguon[HAN_BAN].muc` và giữ `tenGoc` ngắn nhất quán với `DONG_THO`; bắt buộc đối chiếu đầy đủ `WYG_011-18a`, không dùng dấu ngoặc góc `〈修造同〉` vốn là transcription cũ như nguyên bản.

## Phương pháp đọc chữ nguồn / UNKNOWN

- **Q4 月建** được production biểu diễn bằng yếu tố `NGUYET_KIEN` dựa vị trí Trực Kiến (trong khi ba contract source-only §40/42/43 dùng loại `TRUC:KIEN`); cùng một _phép_ Q4 với nguồn độc lập, **không có hai bảng đối nghịch**. Trực Khai, Bình, Thu, Bế theo 12 Trực Q4; Q20 Nguyệt Phá = Chi ngày đối xung Chi tháng.
- **Q4 土府 Thổ Phủ** là thần theo Trực, **khác** **Q6 土符 Thổ Phù** theo Chi tháng/ngày. Địa Nang Q6 dùng bảng `按` **đính chính 24 cặp CanChi**, không dùng truyền bản `歴例` bị sửa 23/48 chữ. Q6 sát, Nguyệt Yếm Q4, Tứ Phế/Ngũ Mộ Q5, Nghi Nguyệt Ân/Tứ Tướng/Thời Đức/Tam Hợp/Phúc Đức theo phép độc lập Q5/Q6.
- **Tháng có phần thiên can theo quẻ Bát quái Q5 chưa chứng đủ:** vài Nghi Thiên Đức/Hợp trong §44 **UNKNOWN** ở bốn tháng liên quan ngay cả ngày không giao tiết. §41 sáu Nghi có phép đọc true/false đầy đủ trên ngày ổn định; **cả hai vẫn thiếu một Kị**.
- **Kị cuối `土王用事後` = SAU Thổ Vượng**, **KHÔNG** phải cờ Q1 về 18 ngày **đang** Thổ Vượng trước bốn Lập. Không suy phép SAU từ `dangThoVuong` hoặc phủ định nó. `CHUA_DU_CHUNG_CU` **mọi ngày**, giữ `daKhoaToanBoMucQ11TrongNgay=false` ở §41/44. Trong **ngày giao tiết Jie đổi Chi tháng**, toàn bộ Nghi/Kị theo tháng/mùa/Trực đều UNKNOWN **cho toàn ngày** (không lấy Chi tháng lúc trưa).
- Bản Q10 vẫn **0/31** phô chú có oracle toàn ngày; ngay cả một Nghi Q11 đúng riêng lẻ cũng **không** cho phép phán ngày tốt/xấu. Giữ `duocKetLuanNgay=false` và không xuất ngày được chọn.

## Thay đổi kỹ thuật kiểm chứng / audit

- `earthwork-rules.ts`: giữ nguyên **24 + 29 = 53 rule cũ** và logic factor, chỉ sửa phần **provenance Hán**: đúng `WYG_011-17b`/`18a`, tenGoc hiển thị vs `muc` nguyên Hán §44; Việt vẫn T1 p854/p855 đúng nguồn. Không phát sinh rule code mới.
- `q11-original-section-closure.ts`: thêm hai source contract §41/§44, khóa chính xác nhan đề Hán–Việt, 6 Nghi/18 Kị vs 11 Nghi/18 Kị, và cổng `SAU_THO_VUONG` **chỉ hai mục này** với dòng Kị nguyên Hán. `Q11:SECTION_44` bắt buộc Hán ref `muc` có đầy đủ `(修造同/)` nhưng mỗi rule `tenGoc` bằng tên hoạt động ngắn. Điều kiện `月建` production theo `YEU_TO.NGUYET_KIEN`, đồng nguyên thư vị trí Trực Kiến; các nguồn khác không nới.
- `q10-q11-source-consistency.ts` dùng **chính 53 rule code cũ** để đối chiếu và chứng thực cùng một source certificate, một lượt tính yếu tố/ngày, không có selector mới.
- `q11-original-palace-repair-earthwork-sections-41-44.spec.ts` **7 bài thử**: exact source labels/trang, **720 Chi tháng×CanChi**, **365 ngày thực 2026**, **36 Jie trong 3 múi giờ IANA**, **29 tra cứu ngày↔việc cho mỗi mục**, chống giả nguồn/trang/alias/Thổ Phủ–Thổ Phù hoặc nâng cấp verdict, cùng audit 765 rule. Kiểm thử không được phép bỏ qua tháng có trigram chưa đủ oracle hay giả nguồn Việt.
- **Source audit thay đổi do chuẩn hóa đúng nguồn gốc §44**: vẫn **765 legacy rules**, **697** có chứng cứ Q11 nguyên bản (từ 668, tăng 29), **687** có phép đọc (từ 658), **68** chưa gắn với nguồn Q11 (từ 97), **10** source-locked nhưng chưa đọc. §41 đã được audit nhận diện trước đó, §44 bổ sung 29 tham chiếu có ý nghĩa; **không thêm 29 rule mới**.

**Sau khi PR Verify SUCCESS và merge (cùng §40/42/43):** **50/73** mục Q11 đã được chứng nhận nguyên văn hai chứng bản hoặc có sai khác ghi rõ; **17/73** nguồn đủ điều kiện phổ quát ở ngày không giao tiết, **10** mục có điều kiện trong tám tháng; **Q10 0/31** full-day oracle. §41/44 **không** vào nhóm full-source-day vì `土王用事後` UNKNOWN. **Không chọn ngày.**
