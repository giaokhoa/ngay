# D4 — §47 鼓鑄 / Đúc đồ: không Nên riêng, mười Kị nguồn Q4/Q5/Q6/Q20

**Trạng thái (29/11/2026): 9/73 mục Q11 đủ văn bản Việt–Hán; 8/73 mục đủ kiểm mọi điều kiện Q11 trong ngày không giao tiết.** §38 vẫn chưa có oracle Huyết Kị. **Q10 0/31 full-day oracle; không có quyền kết luận chọn ngày.**

## Nguyên văn và mốc sách đã mở

- Việt canonical Tập I **trang in 856 / PDF page 863**: tiểu mục **ĐÚC ĐỒ**, không có dòng Nên riêng; Kị **Nguyệt phá, ngày Bình, ngày Thu, Kiếp sát, Tai sát, Nguyệt sát, Nguyệt hình, Nguyệt yểm, Tứ phế, Cửu tiêu**.
- Hán Q11 **WYG_011-19b**, §47 **鼓鑄**: không Nên, đúng câu Kị **忌月破平日收日劫煞災煞月煞月刑月厭四廢九焦**. Chữ **九焦 (Cửu tiêu)** nằm trong Q11; bảng Q5 có chữ **九坎 (Cửu khảm)**. Compiler giữ **đúng chữ 九焦** ở lời nguồn dù liên hệ factor Q5 của Cửu Khảm, không sửa câu Hán.
- Lời kết chung Q11 WYG_011-26a: **鼓鑄苫蓋無宜日與修造同也**. Hai mục không có dòng Nên riêng và có dẫn chiếu tới **tu tạo**; đây không phải ngoại lệ cho phép bỏ phép cân/phô chú Q10.

## Mười điều kiện nguồn và phương pháp

| Hán Q11 | Việt        | Căn cứ và phương pháp                                                                                                                             |
| ------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 月破    | Nguyệt phá  | **Q20**; Việt Tập II **tr.311 / PDF p312** (đã mở đúng ảnh), Hán WYG_019-2a; đối xung Chi tháng–ngày                                              |
| 平日    | Ngày Bình   | **Q4**, vòng **12 Trực** theo Chi tháng/ngày                                                                                                      |
| 收日    | Ngày Thu    | **Q4**, vòng **12 Trực**, khác ngày Bình                                                                                                          |
| 劫煞    | Kiếp sát    | **Q6**, nguồn có dị thể chữ 刼煞, bảng tháng–ngày riêng                                                                                           |
| 災煞    | Tai sát     | **Q6** Tai Sát theo Chi tháng–ngày, **không dùng Tai Sát phương vị năm Q3**                                                                       |
| 月煞    | Nguyệt sát  | **Q6**, bảng tháng–ngày riêng                                                                                                                     |
| 月刑    | Nguyệt hình | **Q6**, bảng tháng–ngày riêng                                                                                                                     |
| 月厭    | Nguyệt yểm  | **Q4**; Việt Tập I **tr.347**, khác Nguyệt phá                                                                                                    |
| 四廢    | Tứ phế      | **Q5**, Việt Tập I **tr.439 / PDF p446** (đã mở đúng ảnh): Xuân Canh Thân/Tân Dậu; Hạ Nhâm Tý/Quý Hợi; Thu Giáp Dần/Ất Mão; Đông Bính Ngọ/Đinh Tỵ |
| 九焦    | Cửu tiêu    | **Q5**, Việt Tập I **tr.442–443**, yếu tố Cửu Khảm/九坎 có khác tên nhưng không thay chữ Q11                                                      |

Nguồn ngày đi qua các verifier chung đã có: monthly-source-proof, q5-source-can-chi-proof, q20-cross-volume-monthly-break-proof và q11-officer-verified-registry. Khẳng định **không khớp** cần chứng minh từ bảng gốc, không chỉ nhìn danh sách factor vắng tên.

## Tích hợp, giới hạn và kiểm chứng

Một hợp đồng nguyên văn §47 được thêm vào **cùng compiler nguyên mệnh đề Q11 hiện có**, dạng **VAN_BAN_KHONG_VERTICAL** và không có mệnh đề Nên. Có đúng 10 điều kiện Kị nguồn, **0 raw legacy rule witnesses**, vì §47 không có vertical; **không mở vertical thứ 39**. Nguyệt phá đọc Q20, Tứ phế đọc Q5 theo mùa, Kiếp/Nguyệt sát/Nguyệt hình đọc ba bảng Q6, Nguyệt yểm Q4, Tai sát Q6, Cửu tiêu/Q5 Cửu Khảm, hai Trực Q4. Tất cả dùng **cùng factor pass/ngày**.

**Ngày giao tiết đổi Chi tháng trong múi giờ IANA**: các Trực và yếu tố phụ thuộc tháng/mùa không được chứng nhận cho **cả ngày** bằng một kết quả giữa trưa; toàn bộ 10 Kị trả **CHUA_DU_CHUNG_CU**. Ngày bình thường có thể kiểm đủ mười mệnh đề của riêng Q11 §47, **nhưng không phán ngày tốt/xấu**. Lời kết **與修造同也** chưa đủ để áp phô chú hay chọn ngày tu tạo.

Kiểm thử dùng **720 tổ hợp 12 Chi tháng × 60 Can Chi** với bảng expected độc lập, **365 ngày 2026**, **12 mốc giao tiết × ba múi giờ**, **29 ngày tra hai hướng** cùng một source object và một factor pass/ngày. Test giả mạo chặn xóa/nhân đôi/đổi nguồn factor, sửa chữ 九焦 thành 九坎, đổi số Kị, giả raw Yi/Ji, giả chứng nhận hoàn thành và giả verdict. API hiện có /book/volumes/11/day-source-evidence và web dùng cùng chứng cứ, không thêm endpoint.

**Độ phủ sau thay đổi: 9/73 Q11 trọn văn bản hai chứng bản, 8/73 đủ điều kiện Q11 trên ngày không giao tiết; Q10 vẫn 0/31 full-day oracle.** §38 vẫn thiếu oracle Huyết Kị. Không có quyền khuyên người dùng chọn ngày.

Xem [§48 Dọi lợp nóc](d4-q11-roof-cover-section-48.md), [§67 Đi thuyền](d4-q11-cross-water-section-67.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [chính sách nguồn](../source-policy.md).
