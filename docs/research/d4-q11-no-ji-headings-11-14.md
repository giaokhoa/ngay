# D4 — Q11 §11 và §14: cùng mười một Nghi, Vô kị; trọn văn bản nhưng thiếu oracle ngày

> **Cập nhật bảy Nghi Q5 (29/11/2026):** [Bảy oracle Q5 đã được nối vào cùng compiler Q11](d4-q5-seven-yi-original-oracles.md). §§7/11/14 đủ các Nghi riêng Q11 trên ngày không giao tiết thuộc tám tháng có Can ngày; Mão/Ngọ/Dậu/Tý có phương quẻ Thiên Đức, không có Can ngày cho Thiên Đức Hợp, nên UNKNOWN. Những đoạn nói bảy Nghi còn thiếu bên dưới là mốc nghiên cứu cũ. **Q10 0/31 full-day**, không có quyền chọn ngày.

**Ngày 29/11/2026:** **13/73** mục Q11 khóa văn bản Việt–Hán; **10/73** mục đủ tất cả điều kiện nguồn trên ngày không giao tiết (không tăng ở bước này). §38 Huyết Kị chưa có oracle. **Q10 0/31 khoản full-day oracle**; chưa có quyền kết luận ngày.

## Hai mục, hai chứng bản

Đã mở trực tiếp ảnh PDF canonical **Việt Tập I trang in 847 / PDF page 854**. Đầu trang là **CHẨN CẤP KẺ ĐƠN CÔI** (§11), cuối trang là **LÀM VIỆC TỪ THIỆN – GIẢI OAN UỔNG – KHOAN HOÃN HÌNH NGỤC** (§14). Cả hai ghi **Nghi: Thiên đức, Nguyệt đức, Thiên đức hợp, Nguyệt đức hợp, Thiên ân, Thiên xá, Thiên nguyện, Dương đức, Âm đức, ngày Vượng, ngày Khai; Vô kị**. Giữa hai mục còn §12 Tuyên bố chính sự và §13 Ban bố chính sự, không gộp vào.

- **Hán Q11 §11 施恩惠恤孤惸**, WYG_011-9a: Nghi **宜天徳月徳天徳合月徳合天恩天赦天願陽徳隂徳王日開日**, Kị **忌無**.
- **Hán Q11 §14 行惠愛雪寃枉緩刑獄**, WYG_011-9b: **chính xác cùng một chuỗi Nghi và 忌無**.

**忌無 (Vô kị) là không có câu Kị riêng trong mục Q11, KHÔNG xác nhận mọi ngày là Nên, hoặc loại bỏ Quyển 10 hay ngoại lệ Cát/Hung.** Dương Đức (陽徳) và Âm Đức (隂徳) là hai danh tính riêng, không mượn phép tính của Thiên Đức/Nguyệt Đức chỉ vì tên gần giống.

## Một compiler gốc, không suy ngầm oracle

Thêm một mảng **11 Nghi dùng chung** và hai hợp đồng nguồn vào **compiler original-section-closure Q11 hiện có**, mỗi hợp đồng giữ đúng tự Hán, heading, WYG page, Việt p847, đúng **0 Kị**, không có legacy vertical hoặc raw Yi/Ji. Hai chứng nhận đều **daKhoaVanBanHaiChungBan=true**, nhưng không được hoàn tất cho ngày.

- **Thiên Ân/天恩**: 15 ngày Can Chi cố định Q5 đã chứng nguồn tại Việt Tập I p404 và Hán WYG_005-18b..19a ở bước §13; đọc được cả ngày đổi Chi tháng.
- **Khai Nhật/開日**: 12 Trực Q4 đã kiểm, đọc được khi ngày không giao tiết. Ngày đổi Chi tháng giữ UNKNOWN cho cả ngày.
- **Dương Đức/陽徳 và Âm Đức/隂徳**: hai bảng Q6 Việt Tập I p527/p529, Hán WYG_006-48b..50a đã source-lock [trong sổ mới](d4-q6-yang-yin-virtue-original-oracles.md). Cả hai có kết quả đúng khớp/không khớp trên ngày ổn định; giao tiết vẫn UNKNOWN.
- **Bảy factor có tên đã tồn tại** (Thiên Đức, Nguyệt Đức, Thiên Đức hợp, Nguyệt Đức hợp, Thiên Xá, Thiên Nguyện, Vượng Nhật) chưa được **compiler toàn mệnh đề** cấp oracle ngày độc lập, gồm cả chứng minh điều kiện không khớp, nên vẫn **CHUA_DU_CHUNG_CU**. Không lấy việc thiếu factor làm chứng âm tính.
- **Hai Đức theo Q6 hiện đã có mã DUONG_DUC/AM_DUC** với nguồn/chuỗi tháng riêng, không còn CHUA_KHOA, không phải bí danh của Thiên Đức/Nguyệt Đức Q5.

Do còn bảy mệnh đề UNKNOWN, **cả §11 và §14 đều không bao giờ được đánh dấu đủ mọi điều kiện Q11 trong một ngày**. Trạng thái của ngày thường là CHUA_CO_ORACLE_DINH_NGAY_YEU_TO; ngày giao tiết là CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET. **duocKetLuanNgay=false** luôn giữ nguyên. Backend consistency và web/API đối chiếu chính xác 11 Yi, 0 Ji, hai bảng Dương Đức/Âm Đức Q6, các blocker nguồn và bác những nỗ lực tạo raw rule hay kết luận chọn ngày.

## Kiểm thử

- **720 trường hợp = 12 Chi tháng × 60 Can Chi**: độc lập đối chiếu 15 ngày Thiên Ân Q5, Khai nhật Q4, và **7 UNKNOWN** (hai Nghi Q6 Dương/Âm Đức đã có phép đọc); kiểm cả khớp/không khớp của hai điều kiện được phép đọc.
- **365 ngày dân sự thật 2026**, một lượt factor pass/ngày; **36 ngày giao tiết = 12 tiết × ba múi giờ IANA**, Thiên Ân known; Khai nhật và Dương/Âm Đức unknown.
- **29 ngày tra hai chiều**, cùng source certificate của việc; kiểm chỉ chứng nhận đủ văn bản, không tăng danh sách mục đủ ngày.
- Test backend, API HTTP, web: giả Vô kị thành Kị, đổi chuỗi Hán, xóa một Nghi, thay mã hoặc kết quả của Dương Đức/Âm Đức, giả hoàn tất ngày, tự sinh raw Nên/Kị, xóa blocker và giả verdict đều bị chặn.

**Việc chưa hoàn thành:** tìm chính xác bảng nguyên thư Hán–Việt để định ngày cho **7 Nghi còn thiếu**, rồi chứng minh cả kết quả khớp lẫn không khớp và các mốc tiết khí; sau đó mới có thể nâng hai mục thành đủ điều kiện Q11. **Q10 vẫn 0/31**, và vẫn còn các quyển giờ/hướng/người chuyên biệt.

Xem [§13 Ban bố chính sự](d4-q11-government-section-13.md), [§38 thiếu Huyết Kị](d4-q11-unmapped-source-only-section-38.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md) và [source policy](../source-policy.md).
