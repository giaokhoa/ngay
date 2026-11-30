# D4 — Q11 §57 安碓磑: Đặt cối xay, giã — 2 Nghi và 11 Kị nguyên bản

**Đối chiếu ngày 30/11/2026:** Việt Hiệp Kỷ Biện Phương Thư Tập I **trang in 859 (PDF p866)**, mục **“ĐẶT CỐI XAY, GIÃ”**, cùng nguyên Hán Quyển 11 **`KR3g0051_WYG_011-22a`**, nhan đề **`安碓磑`**. Không sinh thêm hoạt động hay quy tắc production; dùng vertical `DAT_COI_XAY_GIA` và **13 rule cũ** qua một Q10/Q11 source kernel.

## Chữ nguồn được chứng nhận

- **Hai Nghi** `宜三合開日` gồm **Tam Hợp 三合**, **Trực Khai 開日**. Tam Hợp là thần Q6 có **hai Chi ngày / Chi tháng** theo bảng Việt T1 trang 476 và Hán Q6; không lấy vị trí Trực Khai làm Tam Hợp. Trực Khai là Trực thứ 11 trong bảng 12 Trực Q4, theo Chi tháng tiết khí.
- **Mười một Kị** `忌土府月破劫煞災煞月煞月刑月厭四廢土符地囊土王用事後`: **Thổ Phủ 土府**, **Nguyệt Phá 月破**, **Kiếp Sát 劫煞**, **Tai Sát 災煞**, **Nguyệt Sát 月煞**, **Nguyệt Hình 月刑**, **Nguyệt Yếm 月厭**, **Tứ Phế 四廢**, **Thổ Phù 土符**, **Địa Nang 地囊**, **sau Thổ Vượng dụng sự 土王用事後**. Bản Việt p859 có đúng 11 Kị này; không được thêm Bình nhật.

## Cổng phép tính cho từng mệnh đề

- **Thổ Phủ Q4** dựa Trực khác **Thổ Phù Q6** dựa Chi tháng/ngày. **Địa Nang Q6** phải dùng bản đính chính **按** (hai CanChi ngày/tháng), không lấy bản Lịch lệ truyền cũ bị sách sửa 23/48 chữ.
- **Nguyệt Phá Q20**, **Nguyệt Yếm Q4**, các sát Q6 và **Tứ Phế Q5 theo CanChi mùa** có bảng nguồn ngày độc lập đã được chứng; ngày không đổi tháng tiết khí đều có true/false, không suy Kị FALSE do thần sát không xuất hiện.
- **`土王用事後` SAU Thổ Vượng** giữ literal Ji đầy đủ, nhưng **UNKNOWN mọi ngày** vì Quyển 1 chỉ chứng 18 ngày **TRONG** Thổ Vượng trước bốn tiết Lập. Không cho phép dùng cờ `dangThoVuong` hoặc phủ định cờ để suy ra Kị SAU, và không thay “sau” bằng “trong”.
- Trên các ngày **giao tiết đổi tháng** (Jie), cả 2 Nghi và 10 Kị có phép tháng/mùa đều UNKNOWN cho toàn ngày dân sự; không biến giá trị giữa trưa thành một kết luận cho cả ngày.

**Ranh giới:** Dù hai Nghi và mười Kị đầu có công thức, §57 **không có chứng nhận đủ nguyên mục trên một ngày**, do Kị `土王用事後` chưa có oracle. Quyển 10 vẫn **0/31** full-day oracle; `duocKetLuanNgay=false`, không phán ngày tốt hay danh sách ngày được chọn.

## Tích hợp và hồi quy

- `q11-original-section-closure.ts` thêm **một** source contract §57 bảo vệ đúng tên `安碓磑`, trang Việt **859**, Hán **22a**, từng chữ của 2 Nghi/11 Kị và hai provenance Việt–Hán trên mỗi rule cũ.
- Dùng lại `q11-source-grammar-boundary.ts` và chỉ ngoại lệ `SAU_THO_VUONG` **đúng §57 với nguyên dòng Kị**, không thay bộ phát hiện của mục khác. `q10-q11-source-consistency.ts` tái kiểm hợp đồng cùng một nguồn và một lần tính factor/ngày.
- Bộ kiểm thử `q11-original-millstone-section-57.spec.ts` kiểm **720 Chi tháng×CanChi**, **365 ngày dân sự 2026**, **36 ngày đổi tiết ×3 múi giờ IANA**, **29 tra cứu ngày↔việc**, cùng các đột biến tên Hán, thiếu một Kị, gộp Thổ Phủ/Thổ Phù, giả “sau Thổ Vượng” và giả kết luận ngày.

**Sau khi PR được xác nhận và merge:** **41/73 mục Quyển 11** có chứng nhận toàn văn và điều kiện nguồn; nhóm **16/73** đủ phép nguồn phổ quát trên ngày không giao tiết và **10 mục có điều kiện** trong tám tháng không thay đổi. Tổng **765 legacy rules** không tăng, kiểm kê code Q11 vẫn 667 đã source-lock, 657 đọc điều kiện, 98 ngoài nguyên thư, 10 chưa đọc. **Không mở Q10 date verdict**.
