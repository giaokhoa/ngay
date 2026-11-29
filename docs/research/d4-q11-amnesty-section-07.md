# D4 — §7 覃恩肆赦 / Ân sâu, đại xá: chín Nghi, Vô kị — nguồn đủ chữ, oracle ngày chưa đủ

> **Cập nhật bảy Nghi Q5 (29/11/2026):** [Bảy oracle Q5 đã được nối vào cùng compiler Q11](d4-q5-seven-yi-original-oracles.md). §§7/11/14 đủ các Nghi riêng Q11 trên ngày không giao tiết thuộc tám tháng có Can ngày; Mão/Ngọ/Dậu/Tý có phương quẻ Thiên Đức, không có Can ngày cho Thiên Đức Hợp, nên UNKNOWN. Những đoạn nói bảy Nghi còn thiếu bên dưới là mốc nghiên cứu cũ. **Q10 0/31 full-day**, không có quyền chọn ngày.

**Trạng thái 29/11/2026:** sau §7, **14/73 đề mục Q11 có chứng nhận đủ văn bản Việt–Hán**, còn **10/73 mục Q11 đủ kiểm mọi điều kiện trên ngày không giao tiết**. Riêng §7 chỉ chứng nhận **đủ chữ**, chưa có oracle nguyên thư trọn chín mệnh đề Nên; **Q10 0/31 khoản full-day oracle**, không được kết luận chọn ngày.

## Hai bản gốc đã xem trang

- Ảnh canonical **Việt Tập I trang in 845 / PDF page 852**, mục **ÂN SÂU, ĐẠI XÁ**: Nghi Thiên đức, Nguyệt đức, Thiên đức hợp, Nguyệt đức hợp, Thiên ân, Thiên xá, Thiên nguyện, ngày Vượng, ngày Khai; **Vô kị**. Đây là §7, khác §11 Chẩn cấp và §14 Làm việc từ thiện ở p847; §7 **không có Dương Đức, Âm Đức**.
- Hán Q11 **WYG_011-7b**, §7 **覃恩肆赦**, chính xác **宜天徳月徳天徳合月徳合天恩天赦天願王日開日** và **忌無**. Không thêm chữ, không dùng gần tên để gộp mệnh đề.
- Thiên Ân/天恩 dùng phép Q5 **15 ngày Can Chi cố định** đã kiểm nguồn trực tiếp Việt T1 p404/Hán WYG_005-18b..19a từ §13; Khai nhật/開日 dùng phép **12 Trực Q4**. Các yếu tố khác có mã factor nhưng chưa có đủ ngày nguyên nguồn được admit vào compiler hoàn chỉnh.
- Cẩn trọng với **Thiên Đức/天德**: theo Q5 Việt T1 p387, bốn tháng Mão/Ngọ/Dậu/Tý gắn **quẻ Khôn/Càn/Cấn/Tốn**, không phải Can ngày; không được dùng vắng mặt trong danh sách yếu tố để kết luận phủ định Nghi. Việc có định nghĩa production không đồng nghĩa đã có oracle duyệt.

## Một compiler nguồn, không sinh lời khuyên ngày

§7 dùng **một mảng chín Nghi là đúng subset nguyên Hán** từ nguồn §§11/14 vừa khóa, nhưng bỏ đúng hai danh tính 陽徳/隂徳 không hiện diện trong §7. Đây là so **chữ nguồn**, không lấy tương đồng để suy cách chọn ngày. Thêm một hợp đồng nguồn vào **cùng compiler Q11**, dạng VAN_BAN_KHONG_VERTICAL, không thêm vertical thứ 39, không có raw Yi/Ji hoặc API mới.

Thiên Ân biết khớp/không khớp theo Can Chi ngay cả khi giao tiết; Trực Khai chỉ biết khi ổn định Chi tháng, ngày đổi tháng theo IANA trả UNKNOWN cho cả ngày. Bảy Nghi khác (**Thiên Đức, Nguyệt Đức, Thiên Đức hợp, Nguyệt Đức hợp, Thiên Xá, Thiên Nguyện, Vượng Nhật**) không được gán khớp hoặc không khớp nếu chưa đủ phép kiểm nguyên thư độc lập. Do đó §7 **luôn có ít nhất bảy mệnh đề UNKNOWN**, ngay cả ngày không giao tiết.

**Vô kị (忌無)** chỉ nói không có dòng Kị riêng trong mục Q11; không chứng nhận “Nên” toàn sách. Dữ liệu đáp ứng: daKhoaVanBanHaiChungBan=true, daKhoaToanBoMucQ11TrongNgay=false, duocKetLuanNgay=false. Backend kiểm ngược một hợp đồng exact nguồn, web từ chối biến bất kỳ bảy yếu tố còn thiếu thành lời khớp/không khớp và từ chối giả root certificate, quy tắc Nên, kết luận ngày.

## Kiểm thử

- **720 tổ hợp = 12 Chi tháng × 60 Can Chi**: chứng minh Thiên Ân Q5 và Trực Khai Q4 theo expected độc lập; **bảy yếu tố khác UNKNOWN**.
- **365 ngày năm 2026**: một factor pass/ngày, source-certified **đủ chữ** nhưng không bao giờ complete cả ngày.
- **12 giao tiết đổi Chi tháng × ba múi giờ IANA**, Thiên Ân biết kết quả, Khai nhật UNKNOWN.
- **29 ngày tra hai chiều** cùng nguồn; backend, HTTP API và web kiểm exact chín Nghi, Vô kị, trang sách và phản chứng giả mạo chuỗi Hán, xóa một Nghi, biến UNKNOWN thành khớp, sinh raw Nên/Kị hoặc hoàn thành ngày.

**Chưa giải quyết:** cấp độc lập oracle hai chiều cho bảy yếu tố Nghi còn thiếu (đặc biệt phương quẻ Thiên Đức), cùng các khoản Phô chú Q10, xử lý ngoại lệ theo sách. **14/73 full text không đồng nghĩa 14/73 full-day oracle; vẫn 10/73 đủ điều kiện Q11 ngày không giao tiết, Q10 0/31**.

Liên hệ: [§11/§14 Vô kị](d4-q11-no-ji-headings-11-14.md), [§13 Thiên Ân](d4-q11-government-section-13.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [source policy](../source-policy.md).
