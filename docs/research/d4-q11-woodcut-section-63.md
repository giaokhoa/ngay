# D4 — Q11 §63 伐木: Chặt cây, đốn gỗ, Nghi thời vụ ghép UNKNOWN

> **Cập nhật D4 30/11/2026:** [Cổng phủ định điều kiện cần của câu Nghi mùa vụ ghép](d4-q11-seasonal-negative-necessary-proof.md) trả KHONG_KHOP_DIEU_KIEN **chỉ khi** ngoài cửa sổ mùa hoặc Trực/Chi chắc chắn không khớp. Nếu có thể khớp thì vẫn CHUA_DU_CHUNG_CU; không biến lời phủ định một câu Nghi thành ngày xấu, không mở Q10 Nên/Kị toàn ngày. Những đoạn “Nghi luôn UNKNOWN” bên dưới là mô tả chứng nhận nguyên thư trước khi bổ sung chứng cứ phủ định riêng này.

**Mốc nguồn: 30/11/2026.** Giữ nguyên một Q10/Q11 source kernel; không tạo vertical, không thêm legacy rule, không hứa phán ngày.

## Văn bản và ý nghĩa bắt buộc

- **Việt, Tập I, trang in 860 (PDF p867), nhan đề “CHẶT CÂY, ĐỐN GỖ”**: Nghi **sau Lập Đông, trước Lập Xuân**, ngày **Nguy**, ngày **Ngọ**, ngày **Thân**. Kị **Nguyệt kiến, Nguyệt phá, Sinh khí**. Đây là ba tên Kị; không suy rằng chưa ghi Nguyệt yếm thì được xóa khỏi Hán.
- **Hán Q11 `KR3g0051_WYG_011-23b`**, `伐木`:
  - `宜立冬後立春前危日午日申日` — ghi **một điều kiện Nghi mùa vụ kết hợp** (cửa sổ thời gian AND một trong Trực Nguy/ngày Ngọ/ngày Thân); không được biến ba ngày thành ba quy tắc Nghi độc lập quanh năm.
  - `忌月建月破月厭生氣` — **4 mệnh đề Kị**, trong đó **月厭 (Nguyệt yếm)** có ở **Hán** nhưng **bản Việt p860 không nêu**. Đây là sai khác thực tế hai chứng bản: bảo lưu trong chứng cứ, không tự sửa bản Việt. Không được bỏ 月厭 khỏi chữ Hán để đạt “đồng thuận” giả.
- `q11-seasonal-source-interval.ts` độc lập đã chứng được Lập Đông→Lập Xuân trong từng múi giờ và giữ UNKNOWN ngay ngày biên; nhưng **KHÔNG chứng điều kiện Nghi kết hợp cả ngày**. Dữ liệu này không cho phép tuyển ngày.

## Kiểm định ngày và ranh giới UNKNOWN

- **月建** dùng vị trí **Trực Kiến** Q4; **月破** dùng thần Nguyệt Phá Q20, khác chữ Trực Phá; **月厭** dùng bảng Q4. Trong ngày không giao tiết, ba Kị này được chứng minh true/false bằng ba nguồn độc lập; trong ngày giao tiết đổi Chi tháng đều UNKNOWN cho cả ngày.
- **生氣 (Sinh Khí)** nay đối chiếu **Q4 bản Việt p326/PDF333 với Hán WYG_004-1b/19b**: chính xác **Trực Khai**, được xác minh true/false từ factor theo Q4 trên ngày không giao tiết; ngày giao tiết đổi Chi tháng **vẫn UNKNOWN**. Xem [chứng cứ gốc và test D4](d4-q4-sinh-khi-q11-three-source-ji.md). Đây là Kị từng mệnh đề Q11, **không phải oracle Kị toàn ngày**.
- **Nghi** luôn UNKNOWN như một mệnh đề kết hợp vì chưa đủ phương pháp hợp thành cửa sổ tiết khí và ngày Trực/Chi (bao gồm hai biên tiết khí). Không đánh dấu “có Nghi” chỉ từ khớp Trực Nguy, Ngọ, Thân.
- `duocKetLuanNgay=false` trên mọi ngày: Quyển 10 vẫn **0/31 điều khoản có oracle ngày đầy đủ**, không được suy Nên/Kị đã phô chú hoặc tốt/xấu theo ngày.

## Hợp đồng chung và chống giả

- `q11-original-section-closure.ts` nhận **đúng §63** thành `VAN_BAN_KHONG_VERTICAL`, đối chiếu `trangViet=860`, Hán trang `23b`, nhan đề `伐木`, nguyên văn 1 Nghi ghép + 4 Kị. Ngoại lệ ngữ pháp **chỉ cho riêng §63** với marker chính xác `立冬後立春前` vị trí 1, không thả lỏng các mục khác.
- `q10-q11-source-consistency.ts` so lại bằng cùng compiler (0 rule gốc), cấm tạo positive raw witness khi không có vertical. Khẳng định không có bộ tuyển ngày thứ hai.
- Kiểm thử `q11-original-woodcut-section-63.spec.ts`: 720 tháng×CanChi, 365 ngày dân sự, 36 ngày giao tiết×múi giờ, 6 biên Lập Đông/Lập Xuân, 29 truy vấn hai chiều với đúng 1 factor pass/ngày, và từ chối giả tiêu đề/trang/vertical/chứng nhận whole-day.

**Nếu GitHub Verify SUCCESS và merge:** 37/73 mục Q11 đã khóa văn bản/điều kiện nguồn (đánh dấu sai khác Việt–Hán); **16/73** đủ phép nguồn phổ quát ngày không giao tiết, **10 mục** đầy đủ có điều kiện trong tám tháng. `§63` không làm tăng nhóm hoàn tất phép ngày vì mệnh đề Nghi ghép vẫn UNKNOWN; Sinh Khí chỉ là một Kị đã có oracle Q4 riêng. Kiểm kê 765 legacy rules giữ nguyên. Q10 0/31 full-day, không kết luận ngày.
