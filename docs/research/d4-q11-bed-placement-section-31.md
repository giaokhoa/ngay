# D4 — §31 安牀 / Kê giường: Nghi Trực Nguy, 14 Kị Q4/Q5/Q6/Q20

**Mốc 29/11/2026:** 11/73 mục Q11 đã khóa văn bản Việt–Hán, 10/73 mục đủ kiểm các điều kiện nguyên bản trên ngày dân sự không giao tiết (§13/17/30/31/37/47/48/59/64/67). §38 chưa có oracle Huyết Kị. Quyển 10 chưa có khoản nào trong 31 khoản đủ phép cân cả ngày; không có quyền kết luận chọn ngày.

## Đối chiếu trực tiếp hai chứng bản

- **Việt Tập I, trang in 852, PDF p859:** KÊ GIƯỜNG. Nghi ngày Nguy; Kị Nguyệt phá, Bình, Thu, Bế, Kiếp sát, Tai sát, Nguyệt sát, Nguyệt hình, Nguyệt yểm, Đại thời, Thiên lại, Tứ phế, Ngũ mộ, ngày Thân. Không lấy câu Kị trên đầu trang thuộc việc Di chuyển.
- **Hán WYG_011-15a, §31 安牀:** Nên 宜危日, Kị 忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓申日. Một mệnh đề Nên và đúng mười bốn Kị; cả 15 legacy rules có tham chiếu Hán trang 15a.
- **Q5 Ngũ Mộ 五墓:** Việt Tập I trang in **435 / PDF p442**, chính văn nêu Dần/Mão Ất Mùi, Thìn/Mùi/Tuất/Sửu Mậu Thìn, v.v. Phép kiểm phải đọc **cả Can Chi ngày** theo Chi tháng, không chỉ so Chi.
- **Q6 Thiên Lại 天吏 / Trí Tử:** Việt Tập I trang in **500 / PDF p507**, vòng 12 Chi tháng → Chi ngày, không lẫn với Thiên Ân.
- Những bảng đã khóa trước đó: Q20 Nguyệt Phá (Tập II p311), Q4 mười hai Trực/Nguyệt Yếm, Q6 Kiếp/Tai/Nguyệt Sát/Nguyệt Hình/Đại Thời, Q5 Tứ Phế.

## Một bộ kiểm nguồn và cổng không phán ngày

Đưa §31 vào **cùng original-section-closure compiler Q11** dạng RULE_GOC, tái dùng nguyên 15 rule của vertical AN_GIUONG, không mở vertical thứ 39 hoặc lập bộ tính mới. Bản Hán mỗi rule được bổ sung đúng tham chiếu WYG_011-15a đã xem trực tiếp; việc có hai nguồn chưa thay thế phép so exact chữ Hán phía 宜/忌.

Thiên Lại qua monthly-source-proof Q6; Ngũ Mộ qua q5-source-can-chi-proof; còn lại qua các bảng Q4/Q5/Q6/Q20 chung. Ngày không đổi Chi tháng: 15 mệnh đề gốc Q11 được kiểm cả khớp lẫn không khớp. Ngày giao tiết IANA: **Nghi Trực Nguy và 13 Kị phụ thuộc Chi tháng/mùa đều UNKNOWN cho cả ngày**, chỉ **Kị 申日** theo Chi ngày Thân vẫn biết chính xác. Không lấy trạng thái giữa trưa làm lời luận cả ngày.

Cổng đồng nhất backend và web giờ biết đối chiếu **dấu vết raw loại CHI_NGAY:THAN** với nguồn nguyên mệnh đề 申日, cùng lịch Can Chi dùng cho Q10/Q11. Không gom vào loại OTHER, không suy diễn thành thần sát tháng. Mọi chứng nhận vẫn duocKetLuanNgay=false, kể cả khi Nghi Trực Nguy đã khớp: Quyển 10 chưa cân đủ thứ tự Cát/Hung/ngoại lệ.

## Kiểm thử độc lập

**720 trường hợp** 12 tháng×60 Can Chi, với bảng expected độc lập trong test cho một Nghi và mười bốn Kị, đặc biệt Ngũ Mộ theo cặp Can+Chi và Thiên Lại theo tháng. **365 ngày thật năm 2026**, một lượt tính yếu tố mỗi ngày, kiểm dấu vết raw chung và chứng nhận; **36 ngày giao tiết 12×3 múi giờ IANA**, 申日 known còn mệnh đề tháng unknown. **29 ngày tra cứu hai chiều** cùng source object.

Các test phản chứng chặn xóa/sửa/nhân đôi Ngũ Mộ, thiếu rule gốc, đổi 申日 thành 卯日, giả mã Chi trong raw witness, sửa Nên, giả hoàn thành ngày và gán quyền chọn. API và web dùng endpoint đọc nguồn đã có, không thêm API tuyển trạch.

**Sau thay đổi: 11/73 Q11 đủ chữ, 10/73 đủ mệnh đề ngày không giao tiết; Q10 vẫn 0/31 full-day oracle.** Không được chọn ngày chỉ dựa vào mục này.

Liên hệ: [§13 Ban bố chính sự](d4-q11-government-section-13.md), [§47 Đúc đồ](d4-q11-casting-section-47.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [source policy](../source-policy.md).
