# D7 Q3 — Quan Phù / Súc Quan và Bạch Hổ: vị trí niên thần ±4 chi

**30/11/2026 — chỉ là chứng cứ nguồn annual/spatial theo Quyển 3, KHÔNG phán ngày hay hướng tốt–xấu.**

## Hai chứng bản đã trực tiếp mở

- **Việt Tập I Quyển 3:** mục **Quan Phù–Súc Quan**, PDF **257–258**, trang in **250–251**, có đồ hình 12 chi: Quan Phù đồng tại 4 chi trước Thái Tuế; Súc Quan đồng vị nhưng chuyên cho chăn nuôi/làm chuồng. Mục **Bạch Hổ**, PDF **259**, trang in **252**, có đồ hình 12 chi sau Thái Tuế 4 vị. PDF **260**, trang in **253**, phần Thích ý/Gợi ý cảnh báo cách áp dụng với từng loại công việc và lập luận cát–hung không thể đồng nhất bằng một câu đơn giản.
- **Hán WYG Quyển 3:** file ghim KR3g0051_003.txt của tác phẩm, Kanripo revision 8b5522eb0299afbd575f1cb556e972c71c40c42a, SHA256 44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616. Ở **WYG_003-33b**, Quan Phù **常居歲前四辰**; Súc Quan chuyên **主養育羣畜**; ở **34a** xác nhận **居三合前辰與官符同位**; tại **35b**, Bạch Hổ **常居歲後四辰**; kết luận **官符白虎歲三合也**.
- Các tên **Quan Phù / Bạch Hổ** có thể trùng yếu tố ở lớp Quyển 4–6, nhưng không cùng quy tắc, không gán cho toàn bộ ngày. Súc Quan và Quan Phù cùng ô nguồn nhưng khác phạm vi việc, không được gộp thành một verdict chung.

## Hợp đồng kỹ thuật source-only

Module apps/api/src/spatial/q3-annual-guanfu-baihu.ts dùng một vòng 12 địa chi có chứng cứ Q2/Q3 đã được khóa ở PR nền, nhận **chi năm Hán** từ caller và (tùy chọn) **một ô sơn tác động trong 24 sơn Q2**, không nhận năm dân sự, DOB, địa chỉ GPS, tọa độ, độ la bàn, hay diễn giải công trình.

- Quan Phù và Súc Quan = địa chi năm **+4** trong vòng 12 chi; ví dụ **Dần → Ngọ**.
- Bạch Hổ = địa chi năm **−4**; ví dụ **Dần → Tuất**.
- Chỉ trả bốn quan hệ: thiếu sơn/UNKNOWN, trùng ô Quan Phù–Súc Quan, trùng ô Bạch Hổ, hoặc **không trùng hai ô vừa kiểm**. Không trùng không chứng minh ngày hay hướng tốt, vì còn nhiều niên thần Q3 khác, khác việc và Q10 chưa được khóa.
- Trả đúng cung Q2 của hai sơn, reference file/hash/page Hán–Việt, cờ phân biệt phạm vi việc và cờ không nhập sang thần sát ngày. Luôn duocKetLuanNgay=false và duocPhepKetLuanPhuongTotXau=false.

## Test và gate

6 bài kiểm thử mới: SHA256 và nguyên câu gốc/page marker; **12 cặp năm Quan Phù/Bạch Hổ** đối chiếu hình Việt/Hán; **12 × 24** ô sơn; đối chiếu ba lớp Thái Tuế/Tuế Phá, trước/sau hai chi và trước/sau bốn chi; thiếu sơn giữ UNKNOWN; input giả bị từ chối, không có kết luận ngày/hướng.

**D7 Gate CHƯA ĐẠT:** mới khóa một phần niên thần Q3; toàn Q3 có 36 đề mục, chưa có tích hợp năm thời khắc chuẩn, sơn–hướng thực địa, xét cụ thể từng việc/vai trò, Q8/Q14–19/Q32/Q33–34 hay oracle cân Q10. Không thêm production date factors hay 38 evaluator mới.
