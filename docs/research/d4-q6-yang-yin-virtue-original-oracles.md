# D4 — Q6 陽徳 / 隂徳: Hai oracle Dương Đức và Âm Đức theo Chi tháng–Chi ngày

> **Cập nhật bảy Nghi Q5 (29/11/2026):** [Bảy oracle Q5 đã được nối vào cùng compiler Q11](d4-q5-seven-yi-original-oracles.md). §§7/11/14 đủ các Nghi riêng Q11 trên ngày không giao tiết thuộc tám tháng có Can ngày; Mão/Ngọ/Dậu/Tý có phương quẻ Thiên Đức, không có Can ngày cho Thiên Đức Hợp, nên UNKNOWN. Những đoạn nói bảy Nghi còn thiếu bên dưới là mốc nghiên cứu cũ. **Q10 0/31 full-day**, không có quyền chọn ngày.

**Trạng thái 29/11/2026:** Đã chứng nhận đủ nguồn Việt–Hán cho hai phương pháp định ngày Q6. Hai yếu tố này là hai điều kiện Nghi riêng biệt thuộc Q11 §§11 và 14. **Không** thay đổi độ phủ: **14/73 mục Q11 đủ văn bản, 10/73 đủ mọi điều kiện trong ngày ổn định**; bảy Nghi khác của §§11/14 vẫn UNKNOWN, **Q10 0/31 oracle ngày đầy đủ**.

## Bản Việt in và Hán bản pin đã đối chiếu

- Việt canonical Tập I **trang in 527 / PDF 534**, đồ hình **DƯƠNG ĐỨC**, ghi Dương Đức là nạp Giáp sáu hào quẻ Càn. Mười hai tháng Dần đến Sửu lần lượt ứng sáu chi **Tuất, Tý, Dần, Thìn, Ngọ, Thân**, rồi lặp lại một chu kỳ sáu chi.
- Việt canonical Tập I **trang in 529 / PDF 536**, đồ hình **ÂM ĐỨC**, ghi Âm Đức là nạp Giáp sáu hào quẻ Khôn. Mười hai tháng Dần đến Sửu: **Dậu, Mùi, Tỵ, Mão, Sửu, Hợi**, rồi lặp lại chu kỳ sáu chi nghịch hành.
- Hán Q6 pin **WYG_006-48b..50a** ghi rõ: “陽徳者乾六爻之納甲也，隂徳者坤六爻之納甲也”; “陽徳正月起戌順行六陽辰，隂徳正月起酉逆行六隂辰”. Hai bản thống nhất về vị trí và hai vòng tháng/ngày.
- Hán Q11 **§11 WYG_011-9a** và **§14 WYG_011-9b** có riêng **陽徳**, **隂徳** trong 11 Nghi. Hai tên không phải bí danh của Thiên Đức/Nguyệt Đức ở Q5; không thay phép nguồn để có kết quả mong muốn.

## Một bộ tính yếu tố chung, không tạo engine lựa ngày

Hai mã DUONG_DUC / AM_DUC có hai định nghĩa theo Chi tháng của Q6 và hai nguồn Việt/Hán riêng; chúng chạy qua **cùng một TinhYeuToNgayService**, không tính yếu tố lần hai cho từng công việc. Q11 monthly verified registry trả đúng bảng Q6; original-section compiler §11/14 kiểm cả **khớp và không khớp** bằng phép kiểm bảng tháng đã source-lock. Nếu thiếu factor gốc, nhân đôi, sai provenance hoặc giả bảng thì cổng chứng nhận từ chối.

Ngày dân sự không giao tiết theo IANA có thể kiểm true/false cho cả Dương và Âm Đức; **ngày giao tiết đổi Chi tháng** hai kết quả này phải **UNKNOWN cho toàn ngày**. Thiên Ân Q5 fixed Can Chi vẫn biết, Trực Khai Q4 UNKNOWN trên giao tiết.

Dù đã có bốn phép đọc (§11/14: Thiên Ân, Dương Đức, Âm Đức, Khai Nhật), **bảy Nghi khác** (Thiên Đức, Nguyệt Đức, Thiên Đức hợp, Nguyệt Đức hợp, Thiên Xá, Thiên Nguyện, Vượng Nhật) chưa được chứng nhận bởi compiler nguồn ngày độc lập. §§11/14 **vẫn không được đánh dấu đủ mọi Nghi**, Vô kị **không** cấp quyền Nên, mọi chứng nhận luôn duocKetLuanNgay=false. §7 không chứa hai Đức này và không bị thay đổi.

## Chứng minh

- **720 tổ hợp (12 tháng × 60 Can Chi)**: nguồn dự kiến Dương Đức khớp đúng **60/720**, Âm Đức **60/720**; hai tập chi ngày tách nhau hoàn toàn, không bao giờ đồng thời khớp. Expected tables được viết độc lập trong test.
- **365 ngày thật 2026**, một factor pass/ngày, chứng nhận từ nguyên văn Q11 §11/14; **12 giao tiết × 3 múi giờ IANA**, Dương/Âm Đức UNKNOWN cho cả ngày.
- Kiểm âm tính khi không có yếu tố, phản chứng khi xóa, nhân đôi, tráo provenance hoặc thay source label. Backend, API/web từ chối trạng thái UNKNOWN giả trên ngày ổn định và đánh giá khớp giả của 7 Nghi khác.
- Kết quả chỉ nâng phép định ngày của **hai mệnh đề**, **không** hoàn thành hai mục Q11 và không làm thay đổi Quyển 10: 14/73 đủ chữ, 10/73 full Q11 predicates stable day, Q10 0/31.

Xem [§11/14 Vô kị](d4-q11-no-ji-headings-11-14.md), [sổ Q6](q6-full-inventory.md), [§7 Ân sâu](d4-q11-amnesty-section-07.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).
