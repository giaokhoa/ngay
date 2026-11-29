# D4 — Q11 §39 裁製 (裁衣同/) / May đo: 14 Nghi và 9 Kị

**Ngày đối chiếu 29/11/2026.** Đề mục này đã có legacy production vertical MAY_DO, nên thay đổi chỉ khóa **nguyên văn và cách đọc nguồn đủ mọi Nghi/Kị**, không tạo vertical thứ 39, rule mới, API khác hoặc bộ chọn ngày mới. Sau khi merge: **30/73 mục Q11 đủ văn bản Việt–Hán; 15/73 mục đủ mệnh đề Q11 trên mọi ngày không giao tiết, cộng mười mục đủ có điều kiện trong tám tháng có Can ngày Thiên Đức**. Q10 vẫn **0/31 oracle full-day**; mọi phản hồi luôn **duocKetLuanNgay=false**.

## Cặp chứng bản đã đọc trực tiếp

Đã mở trực tiếp scan canonical **Việt Tập I trang in 854 (PDF trang 861)**. Mục **MAY ĐO**, Nghi Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Vượng Nhật, Tam Hợp, Mãn Nhật, Khai Nhật, Phục Nhật; Kị Nguyệt Phá, Bình Nhật, Thu Nhật, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yểm, Tứ Phế.

- **Hán Q11 WYG_011-17a, đề mục đầy đủ 裁製(裁衣同/)**, nhưng tên danh mục hiển thị ngắn **裁製**. Giữ nguyên ngoặc và chữ nguồn Hán trong định danh/chứng chỉ, không biến phần **裁衣同/** thành rule phụ.
- **14 Nghi:** 宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日三合滿日開日復日.
- **9 Kị:** 忌月破平日收日劫煞災煞月煞月刑月厭四廢.

Cùng 23 rule production đã có nguồn Việt trang 854 và Hán WYG_011-17a, không sửa hàm dự báo hay thêm code-rule. Ref Hán hiển thị **tenGoc 裁製**, còn trường **muc** phải giữ trọn **裁製(裁衣同/)**; source compiler bác bỏ ref thiếu nhan đề Hán đầy đủ.

## Phép nguồn và giới hạn ngày

- **Mười Nghi đầu** (chín Nghi Q5 cùng 王日 Vượng Nhật) tái sử dụng original Q11 §10 source-verifier, không sao chép tính thần sát. **三合 Tam Hợp** Q6 Việt T1 p476 có hai Chi/nguyệt, **滿日** và **開日** theo một Trực Q4 duy nhất. **復日 Phục Nhật Q5 Việt T1 p464** có **Can ngày theo Chi tháng**, bảng nguyên nguồn chính là Q5 extended-source proof đã dùng trong toàn hệ thống; không đồng nhất với 復日 “lặp lại” trong các suy luận Q10 khác.
- **Chín Kị** theo Q20 月破 Nguyệt Phá, Q4 Trực Bình/Thu và Nguyệt Yểm, Q6 Kiếp/Tai/Nguyệt Sát/Nguyệt Hình, Q5 Tứ Phế theo hai cặp Can Chi/mùa. Không lấy sự vắng mặt của thần chưa được khóa nguồn làm kết quả âm tính.
- **Ngày dân sự không đổi Chi tháng** trong tám tháng Dần/Thìn/Tỵ/Mùi/Thân/Tuất/Hợi/Sửu: đủ phép chứng true/false cho **14/14 Nghi và 9/9 Kị riêng Quyển 11**.
- **Bốn tháng Mão/Ngọ/Dậu/Tý không giao tiết**: Nghi **天徳 và 天徳合** Q5 là **phương quẻ/ô trống**, thiếu phép Can ngày; giữ **hai UNKNOWN**, không được hiểu là “không Nên”. Phục Nhật vẫn có phép Can ngày theo tháng ở bốn tháng ấy.
- **Ngày giao tiết đổi Chi tháng theo IANA**: **23/23 mệnh đề** tháng/mùa/Trực trở thành UNKNOWN cho **cả ngày dân sự**; không tự suy qua giá trị giữa trưa. §39 **không** có phép ngày cố định như 五合, 五離 hay 天恩.
- **Đủ chứng chỉ Q11 không có nghĩa ngày may đo tốt theo cả sách.** Quyển 10 chưa có full-day oracle cho Phô chú, cân Cát–Hung và ngoại lệ, nên vẫn **không phán ngày**.

## Bộ thử nghiệm và tồn đọng

**720 = 12 Chi tháng × 60 Can Chi**, phân tích 14 Nghi/9 Kị độc lập từ §10 + bảng Tam Hợp Q6, 12 Trực và Phục Nhật Q5 p464. **480/720** tổ hợp tháng–ngày có thể chứng tất cả mệnh đề Q11, **240/720** giữ đúng hai Nghi phương quẻ UNKNOWN. **365 ngày dân sự 2026**, **36 giao tiết = 12×3 múi giờ IANA**, **29 truy vấn ngày↔việc** dùng chung một chứng chỉ và **một factor pass/ngày**. Kiểm đầu ra raw source hiện có, exact nhan đề Hán kèm ngoặc, chống giả thứ tự/tên Nghi/Kị/Phục Nhật, nhận Trực xung đột, giả hoàn thành mệnh đề hoặc gắn phán ngày, trong backend/API/web.

**Chưa xong:** 43/73 đề mục Q11 chưa khóa trọn chữ, §4/5 và §23/24 còn thiếu Lâm Nhật, §38 chưa có Huyết Kị ngày, Q10 **0/31 full-day oracle** và các quyển giờ/hướng/người chưa đủ chứng chỉ cuối. Liên quan: [§10](d4-q11-upright-section-10.md), [§15/16](d4-q11-celebrations-sections-15-16.md), [Q5 bảy Nghi](d4-q5-seven-yi-original-oracles.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).
