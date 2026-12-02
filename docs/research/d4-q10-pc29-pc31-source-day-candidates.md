# D4 — Q10 PC29–31: ứng viên nguồn theo ngày, không phải phán quyết

**Ngày đối chiếu: 30/11/2026. Phạm vi: Q10 WYG_010-76b..77a; Q4 WYG_010-48b; chưa có oracle toàn phần Q10.**

## Chứng cứ phân tầng

- **PC29, Hán 76b / Việt Tập I p837:** `凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論`. Có các danh từ Thiên Lại, Đại Thời, Tứ Phế, Tuế Bạc, Trục Trận; **không** thể suy rằng một yếu tố riêng đủ đổi phân loại tử/bại. Không có đầu ra phán Kị.
- **PC30, Hán 77a / Việt Tập I p837 — HAI CHỨNG BẢN KHÁC TÊN Kị:** Hán 月厭 Nguyệt Yếm, Việt **Nguyệt kiến** theo ảnh, xem [hồ sơ](d4-q10-pc30-bilingual-nguyet-kien-yem-conflict.md). Registry BI_CHAN_NGUON. Câu Hán ghim: `凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日`. Bảng Q4 `NGAY_TUE_BAC_TRUC_TRAN_Q4` (WYG_010-48b) có **8 tổ hợp** chi tháng theo tiết khí × Can Chi ngày. Bộ so khớp thuần túy chỉ phát hiện hàng nguồn **tại giữa ngày**; gặp tiết khí đổi tháng không chứng nhận cả ngày. Không xóa Kị.
- **PC31, Hán 77a / Việt Tập I p837:** `二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌`. Tách giữ nguyên **tám cụm**, kể cả chữ gốc `夘` và ba lần `甲子`. Chỉ đối chiếu **Can Chi ngày**; kết quả có thể chứa nhiều _tháng ứng viên_, không phải kết luận trùng ngày gốc. Không cấp quyền “mọi việc không Kị”.

## Lý do chưa thể kết luận

`tinhThongTinNgayAm` trong `apps/api/src/calendar/lunar-day.ts` hiện trả về **ngày trong tháng âm** và các ngày sóc, **không có số tháng âm, năm âm hoặc tháng nhuận được chứng thực**. `chiThangTaiGiuaNgay` lại là **tháng theo tiết khí**, không được lấy thay cho tháng âm PC31. Ngoài ra phép đồng hội Đức Hợp/Xá/Nguyện, nghĩa ngoại lệ tử/bại, phép cân Nguyệt Yếm và thứ tự xóa Kị vẫn chưa có oracle độc lập để bật kết luận theo sách.

`q10-pc29-pc31-source-candidates.ts` không gọi lại factor service, không tính thêm lịch và không sinh Nên/Kị. Đầu ra có `duocKetLuanNgay:false`, `duocXoaKy:false`, `duocBoTatCaKy:false` và trạng thái thiếu oracle rõ ràng. Một kernel chung Q10/Q11 chép ứng viên vào `nguonSauKhoanConLaiQ10.ungVienPC29PC31`; anti-forgery gate tính lại, so sánh toàn bộ ứng viên, chặn thăng cấp giả.

## Kiểm thử

- 60 Can Chi so với **6 mẫu ngày riêng**, tổng **8 cụm Hán** theo đúng nguyên bản; một ngày Giáp Tý chỉ là ứng viên cho **ba** tháng.
- **8 hàng Q4** được đối chiếu bằng mẫu độc lập, tháng không khớp phải trả danh sách trống; ngày giao tiết vẫn **chưa được** công nhận toàn ngày.
- **365 ngày dân sự 2026**, không biến ứng viên thành kết luận hoặc xóa Kị.
- Kernel Q10/Q11 đầy đủ 73 Q11 source sections và cổng chống chứng cứ giả vẫn chạy; không tạo thêm API phán ngày hoặc vertical mới.

**Trạng thái:** Tiến độ source-day evidence và bảo vệ hợp đồng; **D4, D5, D6 gate vẫn chưa đạt**.

**Cập nhật 02/12/2026 — hai câu Đức/Nguyện trên đúng hai ngày PC30:** Hán Q10 WYG_010-48b **「皆從月厭所忌四月丙午六月戊午亦不從德願所宜」** củng cố nguyên chữ Hán 月厭 nhưng không giải quyết sai khác Việt _Nguyệt kiến_. Chứng thư nguồn nay phân biệt **2/8** cặp Tuế Bạc/Trục Trận có 亦不從德願所宜 ([hồ sơ PC30](d4-q10-pc30-bilingual-nguyet-kien-yem-conflict.md)); giao Jie UNKNOWN, không cấp phép xóa Nên/Kị hoặc kết luận ngày, Q10 **0/31**.

**Cập nhật 01/12/2026 — tháng âm hiện đại chỉ làm ứng viên PC31, không phải phép giải Kị:** [Tám cặp tháng–Can Chi gốc Q10 WYG_010-77a + số tháng Sóc–Đông chí hiện đại](d4-q10-pc31-lunar-candidate-bridge-not-book-verdict.md) nay có phép `doiChieuPC31UngVienThangAmThienVan` **tùy gọi**, không sửa phép Tuế Bạc/Trục Trận PC29–30, không thay `phạm vi` nguồn và không lặng lẽ mở quyền `諸事不忌`. Tháng nhuận luôn chưa khóa theo nguyên thư; Đức Hợp/Xá/Nguyện chưa có oracle. **Q10 0/31** full-day phép cân.

**Sai khác nguồn mới xem trực tiếp 01/12/2026:** [Bản Hán khoản 31 có 8 cặp, bản Việt in p837/PDF844 chỉ có 7](d4-q10-pc31-seven-eight-bilingual-discrepancy.md), lược **tháng bảy Mậu Thân** (`七月戊申`). Các dòng ở trên là tám cặp **Hán**, tuyệt đối không được chú thích là tám cặp hai bản đồng nhất. Q10 PC31 nguồn song bản `BI_CHAN_NGUON`, không phô chú hay xóa Kị.

**Cập nhật 02/12/2026 — PC31 loại trừ ĐIỀU KIỆN CẦN theo Can Chi ngày (không giải ngoại lệ):** [Hồ sơ 8 Hán / 7 Việt, 54/60 Hán và 55/60 Việt nguồn phủ định](d4-q10-pc31-day-can-chi-necessary-negative-bilingual.md). Không có hàng Can Chi nào trong tám cặp Hán thì một ngày KHÔNG THỂ thuộc ngoại lệ PC31, bất kể cách tính tháng; ngày trong sáu Can Chi Hán vẫn UNKNOWN do thiếu tháng/đồng hội Đức Hợp Xá Nguyện. Riêng 戊申 là Hán UNKNOWN, Việt FALSE theo danh sách in thiếu tháng bảy. Không xóa Kị, không tuyển ngày, Q10 full-day vẫn 0/31.

**Cập nhật 02/12/2026 — sửa lỗi thiếu Can ngày Q5 Thiên Đức Hợp không phải nguồn âm tính:** [Ảnh Việt in398–399/PDF405–406; Hán WYG_005-12b–13a](d4-q10-pc31-q5-directional-cells-unknown-shared-bundle.md). Bốn tháng Mão/Ngọ/Dậu/Tý tương ứng 240/720 tổ hợp tháng×60 Can Chi **không có phép đọc ngày** (UNKNOWN), không được tự quy ô trống thành KHONG_KHOP_DIEU_KIEN. Cả bốn Q5 operand từ một factor snapshot đã nối vào Q10/Q11 kernel cùng kiểm nguồn; quyền miễn Kị PC31 vẫn false và Q10 full-day 0/31.
