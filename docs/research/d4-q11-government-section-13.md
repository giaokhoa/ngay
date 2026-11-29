# D4 — §13 布政事 / Ban bố chính sự: Thiên Ân và mười Kị Q4/Q5/Q6/Q20

**Trạng thái (29/11/2026):** **10/73 mục Q11 đã khóa trọn văn bản Việt–Hán**, **9/73 đủ các điều kiện Q11 trên ngày dân sự không giao tiết** (§13, §17, §30, §37, §47, §48, §59, §64, §67). §38 khóa văn bản nhưng thiếu oracle Huyết Kị. **Q10 0/31 khoản đủ phép cân Cát–Hung và ngoại lệ trên cả ngày, không có quyền quyết định ngày.**

## Hai chứng bản và đồ hình đã trực tiếp đọc lại

- **PDF Việt canonical Tập I trang in 847, PDF page 854**, mục **BAN BỐ CHÍNH SỰ**: “Nghi: Thiên ân” và “Kị: Nguyệt phá, ngày Bình, ngày Thu, ngày Bế, Kiếp sát, Tai sát, Nguyệt sát, Nguyệt hình, Nguyệt yểm, Tứ phế”. Trong ảnh sách dùng từ **Nghi**; mệnh đề Hán tương ứng dùng **宜**, mã ứng dụng là điều kiện Nên nguyên bản. Hai heading lân cận “Tuyên bố chính sự” và “Làm việc từ thiện...” không được gộp làm một.
- **Hán Q11 WYG_011-9b**, §13 **布政事**: **宜天恩** và **忌月破平日收日閉日劫煞災煞月煞月刑月厭四廢**. Đây là đúng **một điều kiện Nên và mười Kị**, không có câu ghép 又…與…併者 của các đề mục khác.
- **Hán Q5 WYG_005-18b..19a** nói Thiên Ân là 15 ngày Can Chi chia ba nhóm 5 và nêu đích **施恩賞布政事**. **Ảnh đồ hình Việt Tập I trang in 404, PDF page 411** được mở trực tiếp: Thiên Ân có ba vòng Giáp Tý đến Mậu Thìn; Kỷ Mão đến Quý Mùi; Kỷ Dậu đến Quý Sửu. Trong text Hán pin có hình chữ **巳** ở chỗ bộ Can Kỷ; đồ hình Việt và chu trình Can Chi làm rõ giá trị thực thi **己 (Kỷ)**, không lấy một dị tự văn bản để tạo ngày Can Chi bất khả thi.
- **Mười Kị** tái sử dụng Q4 12 Trực, Q20 Nguyệt Phá (Tập II p311), Q6 bốn sát theo Chi tháng, Q4 Nguyệt Yếm (Tập I p347) và Q5 Tứ Phế theo mùa (Tập I p439). Các phép đọc này đã khóa nguồn hai chứng bản trước các PR #250–#254.

## Một compiler chung và cổng an toàn

- Chỉ thêm **một hợp đồng §13** trong compiler gốc Q11, dạng **VAN_BAN_KHONG_VERTICAL**. Phân biệt rõ **một Nên nguyên thư** ở cacMenhDeNen và **không có raw Nên/Kị legacy** do mục này không có vertical: nenCoChungCu=[], kyCoChungCu=[]. Không tạo vertical thứ 39, không tạo endpoint hay engine mới.
- Thiên Ân dùng verifier chung **layDacTaNguonQ5MoRong + kiemTraNguonQ5MoRong**, khóa đúng 15 Can Chi và nguồn Q5 Tập I p404/Hán. Phép đọc âm tính được kiểm ngược bảng, không suy từ việc một yếu tố vắng mặt mà chưa chứng minh.
- Cả mười Kị dùng **cùng factor pass** trong nguồn Q10/Q11 và các verifier Q4/Q5/Q6/Q20 đã có. Ngày **đổi Chi tháng theo tiết trong múi giờ IANA**, **Thiên Ân fixed Can Chi vẫn kiểm được** nhưng **10 Kị UNKNOWN cho cả ngày**; không lấy ngày giữa trưa làm chứng nhận toàn ngày.
- Trên ngày không giao tiết, **11/11 mệnh đề nguồn riêng §13** có thể kiểm đúng; **không** đồng nghĩa được phô chú hoặc chọn ngày. Toàn bộ chứng nhận và API vẫn **duocKetLuanNgay=false**.
- Cổng q10-q11-source-consistency dựng lại chứng cứ độc lập và từ chối giả/factor thiếu hoặc trùng, provenance sai, sửa chữ 宜天恩, đổi Kị, phát raw Yi/Ji hay tự kết luận. Web khóa exact văn Hán và chống cả dữ liệu giả hai Trực Bình/Thu/Bế cùng khớp trên một ngày.

## Kiểm thử và phần thiếu

- **720 = 12 Chi tháng × 60 Can Chi**, oracle nguồn độc lập trong test gồm **15 ngày Thiên Ân cố định** và mười Kị; không lấy production factor definitions làm expected; đủ trường hợp Thiên Ân và Kị đồng thời khớp, không tùy tiện xóa Kị.
- **365 ngày dân sự thật 2026**, một factor pass/ngày; **12 tiết đổi Chi tháng × 3 IANA timezone**, Thiên Ân known nhưng Kị UNKNOWN; **29 ngày tra hai chiều**, cùng chứng nhận.
- Mutations: thiếu/nhân đôi/sửa provenance Thiên Ân, đổi mệnh đề Nên hoặc Kị, giả số lượng, tạo rule Yi/Ji cho mục chưa có vertical, giả hoàn thành ngày hoặc quyền chọn ngày. Test API và web bảo vệ cả bản sửa nguồn.
- Đây chỉ là chứng nhận Q11 §13. **Quyển 10 vẫn 0/31 oracle cân ngày hoàn chỉnh; §38 Huyết Kị chưa có phép ngày**; 63/73 mục Q11 khác chưa khóa đủ văn bản. Không cho phép khuyên “ban bố chính sự” vào một ngày nào chỉ vì gặp Thiên Ân.

Liên quan: [§47 Đúc đồ](d4-q11-casting-section-47.md), [readiness gate Q10/Q11](d4-q10-q11-source-readiness-gate.md), [source policy](../source-policy.md).
