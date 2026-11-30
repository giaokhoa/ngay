# D4 — Q11 ba mục xây dựng nguồn-only: §40 營建宮室, §42 繕城郭, §43 築隄防

**Đối chiếu 30/11/2026.** Chữ Hán gốc Quyển 11 từ ledger `KR3g0051_WYG_011-17a/17b/18a`; đối chiếu trực tiếp bản Việt Tập I, **trang in 854–855**, scan **PDF p861–862**. Cả ba mục đều **không có vertical production** (`coVerticalHienTai=false`); chứng nhận văn bản và từng điều kiện nguồn là **khác** việc cấp phép ngày tốt/xấu. Giữ đúng nguyên danh sách Hán–Việt, không tạo thêm rule hay bộ tính ngày riêng.

## §40 營建宮室 — XÂY DỰNG CUNG THẤT

- **Việt Tập I trang in 854 (PDF 861)**; Hán Q11 `WYG_011-17a`, tên `營建宮室`.
- **6 Nghi** `宜天徳月徳天徳合月徳合天赦天願`: Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện.
- **18 Kị** `忌月建土府月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後`: Nguyệt Kiến, Thổ Phủ, Nguyệt Phá, Bình nhật, Thu nhật, Bế nhật, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yếm, Đại Thời, Thiên Lại, Tứ Phế, Ngũ Mộ, Thổ Phù, Địa Nang, **sau Thổ Vượng dụng sự**. Không được bỏ Bế nhật ở §40 chỉ vì §42 bỏ.

## §42 繕城郭 — TU BỔ THÀNH QUÁCH

- **Việt Tập I trang in 855 (PDF 862)**; Hán Q11 `WYG_011-17b`, tên `繕城郭`.
- **12 Nghi** `宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合福徳開日`: Sáu Nghi đầu như §40, thêm Nguyệt Ân, Tứ Tướng, Thời Đức, Tam Hợp, Phúc Đức và Trực Khai.
- **17 Kị** `忌月建土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢五墓土符地囊土王用事後`: theo §40 **bỏ đúng `閉日` / Bế nhật**, không bỏ mệnh đề nào khác. Không biến thứ tự điều kiện thành thứ tự trọng số hoặc một ngày Kị tự động.

## §43 築隄防 — TU BỔ ĐÊ ĐIỀU

- **Việt Tập I trang in 855 (PDF 862)**; Hán Q11 `WYG_011-18a`, tên `築隄防`.
- **2 Nghi** `宜成日閉日`: **Trực Thành** và **Trực Bế**, là hai vị trí **độc lập** của 12 Trực Q4. Đây không phải mệnh đề Thành **và** Bế đồng thời, cũng không phải chứng nhận ngày nên làm khi có Kị khác.
- **15 Kị** `忌土府月破平日收日劫煞災煞月煞月刑月厭大時天吏四廢土符地囊土王用事後`: theo §40 **không có `月建`, `閉日` hay `五墓`**, không tự đem quy tắc của xây cung thất sang tu bổ đê điều.

## Bảng phép nguồn và ranh giới UNKNOWN

- Q4 **Nguyệt Kiến 月建** và các Trực Thành/Bế/Bình/Thu/Khai theo **Chi tháng tiết khí và Chi ngày**; Q4 **Thổ Phủ 土府** là tên **khác** với Q6 **Thổ Phù 土符**. Q20 Nguyệt Phá 月破 là **Chi đối xung Chi tháng**, không phải Trực Phá.
- Q6 Kiếp/Tai/Nguyệt Sát, Nguyệt Hình, Đại Thời, Thiên Lại và Q4 Nguyệt Yếm đều đã có bảng source-verified cùng ngày. Q6 **Địa Nang 地囊** dùng 24 CanChi bảng **`按` đính chính** của sách, không dùng bản `歴例` truyền cũ bị sửa **23/48 chữ**. Q5 **Tứ Phế, Ngũ Mộ** theo CanChi/mùa; Nghi Thiên Đức/Nguyệt Đức/Thiên Xá/Thiên Nguyện/Tam Hợp/Phúc Đức theo các bảng Q5/Q6 tương ứng.
- **Bốn tháng cần cấu trúc quẻ của Q5** vẫn thiếu oracle cụ thể cho vài Nghi Thiên Đức hoặc Thiên Đức Hợp, nên UNKNOWN theo từng điều kiện; **không** diễn giải “không xuất hiện trong output” là FALSE. §40/§42 do đó có những nguồn Nghi chưa xác định đầy đủ ngay cả ngày không giao tiết trong bốn tháng đó.
- **Trong ngày giao tiết Jie đổi tháng**, tất cả điều kiện gắn Chi tháng/Trực/mùa trong cả ba mục là **UNKNOWN cho cả ngày dân sự**, không dùng Chi tháng tại giữa trưa để khẳng định TRUE/FALSE cho toàn ngày.
- **`土王用事後` nghĩa là SAU Thổ Vượng**, có ở cuối cả ba mục, **không đồng nhất** với Q1 **18 ngày ĐANG/TRONG Thổ Vượng trước bốn tiết Lập**. Quyển 1 không cho phép nội suy Kị “sau” chỉ từ cờ `dangThoVuong`; giữ nguyên **UNKNOWN mọi ngày**, cả ngày ổn định và ngày giao tiết. Vì vậy không một mục nào trong ba mục trở thành source-day-complete.
- Quyển 10 vẫn **0/31** điều khoản phô chú có oracle toàn ngày, nên `duocKetLuanNgay=false` mọi ngày, **không chọn ngày** dù có một Nghi riêng lẻ khớp.

## Giao diện chứng cứ và kiểm thử

- Ba contract độc lập **`Q11:SECTION_40`, `Q11:SECTION_42`, `Q11:SECTION_43`** nằm chung `q11-original-section-closure.ts`, phép `VAN_BAN_KHONG_VERTICAL`. Mỗi contract khóa chính xác chữ Hán Nghi/Kị, tên, trang, số mệnh đề. Dùng cùng một bảng Kị xây dựng nguồn với thao tác **chỉ xóa đúng clause** khác biệt của từng § (đặc biệt Bế ở §42, Nguyệt Kiến/Bế/Ngũ Mộ ở §43).
- Cổng `SAU_THO_VUONG` nới duy nhất ba mã mục với **chuỗi Kị nguyên Hán và số phần tử chính xác**; không gán tính ngày cho `THO_VUONG`. `q10-q11-source-consistency.ts` tái kiểm nguyên contract và **yêu cầu 0 raw Yi/0 raw Ji** cho các mục không có vertical; không thêm engine hoặc transform hằng số thành giả source match.
- `q11-original-earthworks-sections-40-42-43.spec.ts`: đối chiếu trang Hán/Việt từng mục, **720 Chi tháng × 60 CanChi** kiểm Trực Thành và Bế độc lập, khác biệt 18/17/15 Kị, các predicate đúng/không đúng, **365 ngày dân sự 2026**, **36 Jie × 3 IANA timezone**, **29 truy vấn ngày↔việc cho mỗi mục**, và chống giả title/trang/vertical/chứng nhận nguồn cả ngày. Mỗi ngày chỉ tính thần sát **một** lần cho toàn bộ ba mục.

**Sau khi GitHub Verify và merge trên `main` có §60:** tăng thêm **3 mục văn bản nguồn Q11**, từ **45/73 lên 48/73**; **17/73** đủ phép nguồn phổ quát trên ngày không giao tiết và **10 mục** đủ có điều kiện trong tám tháng **không tăng** vì `土王用事後` còn UNKNOWN. Giữ **765 legacy code rules**, kiểm kê **668 source-locked, 658 readable, 97 ngoài Q11, 10 gốc chưa đọc**; Q10 0/31, **không phán ngày**.
