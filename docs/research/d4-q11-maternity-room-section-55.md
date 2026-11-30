# D4 — Q11 §55 修置産室: Bố trí và sửa sang buồng sản phụ — 1 Nghi, 21 Kị nguồn gốc

**Đối chiếu 30/11/2026:** Việt Hiệp Kỷ Biện Phương Thư Tập I, **trang in 858 (PDF scan trang 865)**, mục **“BỐ TRÍ VÀ SỬA SANG BUỒNG SẢN PHỤ”**; nguyên Hán Quyển 11 `KR3g0051_WYG_011-21b`, `修置産室`. Đây là **chứng nhận văn bản và từng điều kiện nguồn**, không phải phép kết luận ngày tốt/xấu.

## Chữ nguồn và ranh giới 21 Kị

- **Một Nghi** `宜開日` = Trực Khai Q4 (Trực thứ 11, vị trí **10** nếu bắt đầu Trực Kiến = 0).
- **Hai mươi mốt Kị nguyên Hán** `忌月建土府月破平日死神收日閉日劫煞災煞月煞月刑月害月厭大時天吏死氣四廢五墓土符地囊土王用事後` gồm: **Nguyệt Kiến 月建**, **Thổ Phủ 土府**, **Nguyệt Phá 月破**, **Bình nhật 平日**, **Tử Thần 死神**, **Thu nhật 收日**, **Bế nhật 閉日**, **Kiếp Sát 劫煞**, **Tai Sát 災煞**, **Nguyệt Sát 月煞**, **Nguyệt Hình 月刑**, **Nguyệt Hại 月害**, **Nguyệt Yếm 月厭**, **Đại Thời 大時**, **Thiên Lại 天吏**, **Tử Khí 死氣**, **Tứ Phế 四廢**, **Ngũ Mộ 五墓**, **Thổ Phù 土符**, **Địa Nang 地囊**, **sau Thổ Vượng dụng sự 土王用事後**. Bản Việt p858 đồng thuận đúng 21 tên.

**Phân biệt bắt buộc:** Tử Thần **死神** và Tử Khí **死氣** không phải hai cách gọi của cùng một thần. Theo nguồn Q4 nguyên Hán–Việt, Tử Thần ở **Trực Bình (p312)**; Tử Khí ở **Trực Định (p316)**. Thổ Phủ **土府** thuộc Q4 theo Trực (Kiến); Thổ Phù **土符** thuộc Q6 theo Chi tháng/ngày; không thể gộp vì tên gần giống.

## Cổng phép ngày và các chỗ UNKNOWN

- Trực Khai, Bình, Thu, Bế và Q4 Thổ Phủ/Nguyệt Kiến/Tử Thần/Tử Khí dùng bảng **Thập nhị Trực đã có oracle độc lập**. Tử Khí được kiểm đúng **một** vị trí Trực Định và hai tham chiếu Hán–Việt Q4 trang 316, không suy Kị âm tính từ danh sách thần vắng mặt.
- Nguyệt Phá dùng bảng Q20 đối chiếu Q4/Q10; các sát Q6 và Nguyệt Hại (Q6) giữ tên độc lập. Đại Thời và Thiên Lại Q6 có phép tháng; Tứ Phế/Ngũ Mộ Q5 có phép CanChi/mùa; **Địa Nang Q6** dùng bảng `按` đính chính đúng 24 CanChi ngày, không dùng bản Lịch lệ cũ có 23/48 chữ bị sách sửa.
- Trong ngày dân sự **không giao tiết đổi Chi tháng**, Nghi Khai và **20 Kị đầu** có giá trị true/false được kiểm bằng bảng nguồn độc lập. Nếu ngày chứa **giao tiết đổi Chi tháng**, tất cả điều kiện phụ thuộc tháng/mùa/Trực của §55 giữ `CHUA_DU_CHUNG_CU` cho **cả ngày**, không dùng giá trị tại giữa trưa để suy cả ngày.
- Kị cuối **`土王用事後` = SAU Thổ Vượng**, khác với nguồn Quyển 1 về **18 ngày TRONG/ĐANG** Thổ Vượng trước bốn tiết Lập. Không đảo cờ `dangThoVuong`, cũng không suy bằng vắng mặt của thần sát. Điều kiện này vẫn **UNKNOWN trên mọi ngày**, nên **§55 không đạt chứng nhận đủ nguyên mục để phán một ngày**.
- Quyển 10 vẫn **0/31** điều khoản có oracle phô chú đầy đủ trên ngày dân sự. Q11 có matching nguồn chỉ là chứng cứ điều kiện; `duocKetLuanNgay=false`, tuyệt đối không tự chỉ định ngày tốt/xấu.

## Triển khai và kiểm thử độc lập

- Dùng chính 22 legacy rule của `QUY_TAC_SUA_BUONG_SAN_PHU` (1 Nghi + 21 Kị), cùng Q11 compiler `q11-original-section-closure.ts` và một Q10/Q11 nguồn ngày. Không thêm vertical, code rule, factor calculator hoặc bộ chọn ngày riêng.
- Thêm một hợp đồng `Q11:SECTION_55` khóa nhan đề `修置産室`, Việt trang **858**, Hán `WYG_011-21b`, 22 nguyên văn điều kiện và provenance song bản. Cổng ngữ pháp chỉ chấp nhận marker `SAU_THO_VUONG` **riêng §55** trên đúng nguyên chuỗi Kị Hán; không làm lỏng các mục khác.
- Truyền phép Q4 **死氣 Tử Khí** qua `q11-officer-verified-registry` (bảng p316) và `kiemTraYeuToTheoTrucDaKhoa` (cả matching lẫn non-matching ngày) có kiểm chứng đủ hai nguồn, không đồng nhất với Tử Thần.
- `q11-original-maternity-room-section-55.spec.ts` bao gồm **720 tổ hợp Chi tháng×CanChi**, **365 ngày dân sự thực 2026**, **36 giao tiết trong 3 múi giờ IANA**, **29 truy vấn hai chiều chỉ một lượt tính thần sát/ngày**, đột biến sai tên/trang/số Kị, lẫn 死神/死氣 và giả chứng nhận toàn ngày phải bị từ chối.

**Sau khi PR merge trên main có §58:** **43/73** mục Quyển 11 khóa văn bản gốc, **16/73** đủ phép nguyên mục phổ quát trên ngày ổn định và **10 mục** đủ có điều kiện trong tám tháng. §55 không thêm vào nhóm đủ phép ngày do `土王用事後` UNKNOWN. Tổng **765 rule code** không đổi, audit vẫn **667 nguồn gốc, 657 đọc được điều kiện, 98 ngoài Q11, 10 gốc chưa đọc**. Q10 0/31, không có ngày được chọn.
