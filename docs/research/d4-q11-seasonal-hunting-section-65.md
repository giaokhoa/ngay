# D4 — Q11 §65 畋獵 / Săn bắt: thời vụ kết hợp và 7 Kị theo nguyên văn

> **Cập nhật D4 30/11/2026:** [Cổng phủ định điều kiện cần của câu Nghi mùa vụ ghép](d4-q11-seasonal-negative-necessary-proof.md) trả KHONG_KHOP_DIEU_KIEN **chỉ khi** ngoài cửa sổ mùa hoặc Trực/Chi chắc chắn không khớp. Nếu có thể khớp thì vẫn CHUA_DU_CHUNG_CU; không biến lời phủ định một câu Nghi thành ngày xấu, không mở Q10 Nên/Kị toàn ngày. Những đoạn “Nghi luôn UNKNOWN” bên dưới là mô tả chứng nhận nguyên thư trước khi bổ sung chứng cứ phủ định riêng này.

**Nguồn đã xem trực tiếp:** bản Việt Tập I, trang in **860** (PDF toàn tập **867**); Hán Quyển 11 `KR3g0051_WYG_011-23b`. §65 hiện **không có vertical/production rules**, nên toàn bộ hợp đồng dùng `VAN_BAN_KHONG_VERTICAL`, một nguồn Q11 có chứng chữ, tuyệt đối **không** thành bộ chọn ngày mới.

## Nghi có điều kiện kết hợp, không phải ba Nghi độc lập

- Hán Nghi: `宜霜降後立春前執日危日收日`.
- Việt: **“Sau Sương giáng, trước Lập Xuân. Ngày Chấp, ngày Nguy, ngày Thu”**.
- Toàn bộ là **một mệnh đề kết hợp có phạm vi mùa:** chỉ trong khoảng sau thời điểm Sương Giáng và trước Lập Xuân, cộng thêm điều kiện ngày Chấp/Nguy/Thu. Không được thấy riêng một Trực Chấp hay Thu thì tuyên Nghi quanh năm; không được xem việc khớp khoảng tiết khí là Nghi cả ngày.
- Bộ chứng cứ độc lập `q11-seasonal-source-interval.ts` đã xác nhận `霜降後立春前` (múi giờ, thời điểm tiết khí, biên ngày), nhưng _chưa_ giải và kết hợp điều kiện ngày với Quyển 10. Trong compiler `q11-original-section-closure.ts`, một clause `霜降後立春前執日危日收日` phải giữ **`CHUA_DU_CHUNG_CU`** trên mọi ngày. Không chia thành ba mệnh đề Nghi gốc độc lập.

## Bảy Kị nguyên văn và giới hạn chứng cứ ngày

Hán Kị: `忌天徳月徳天徳合月徳合天赦生氣往亡`; bản Việt tr.860 khớp: Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Sinh Khí, Vãng Vong.

- Những điều kiện Q5 đã có chứng nguồn độc lập thì chỉ được đọc true/false khi đủ căn cứ; đặc biệt **Thiên Đức / Thiên Đức Hợp ở bốn tháng Mão, Ngọ, Dậu, Tý** vẫn UNKNOWN do vị trí quẻ/phương.
- **Sinh Khí (Sinh Khí / 生氣)** được xác minh đúng **Trực Khai Q4** ở hai bản Việt T1 trang in 326/PDF333 và Hán WYG_004-1b/19b. Dùng chung factor kernel; true/false khi không giao tiết, **UNKNOWN ở giao tiết đổi tháng**. [Nguồn và test D4](d4-q4-sinh-khi-q11-three-source-ji.md). Đây chỉ là mệnh đề Kị riêng Q11; Nghi ghép và full-day vẫn UNKNOWN.
- Q6 Vãng Vong giữ nguồn độc lập đã kiểm, riêng ranh giới đổi tháng vẫn UNKNOWN cho cả ngày.

## Bảo vệ việc không nâng chứng cứ

- Hợp đồng gốc lưu `tieuDeHan=畋獵`, `WYG_011-23b`, Việt p860, nguyên văn Nghi/Kị, **một Nghi kết hợp UNKNOWN và bảy Kị**, không có bất kỳ `QuyTacDungSu` production nào. Phép whitelist ngữ pháp chỉ cho phép marker `KHOANG_TIET_KHI` cho đúng `Q11:SECTION_65` với span Hán `霜降後立春前` ở vị trí 1; mọi mục khác vẫn đóng cổng. Không đổi phép tính lịch.
- `q10-q11-source-consistency.ts` đối chứng hợp đồng nguồn dù không có vertical và từ chối raw Yi/Ji giả. `q11-seasonal-source-bundle.spec.ts` vẫn chứng minh source interval **không thành Nghi gốc**, kể cả khi hợp đồng text now exists.
- `q11-original-seasonal-hunting-section-65.spec.ts` kiểm **720** cặp tháng–CanChi, **365** ngày dân sự 2026, **36** ngày giao tiết ở 3 múi giờ IANA, hai mốc Sương Giáng/Lập Xuân ở 3 múi giờ, **29** truy vấn xuôi/ngược một factor pass/ngày, và phá giả dấu nguồn/nguồn ngày. Bất kỳ phép kết luận Nghi/Kị toàn ngày khi không đủ Q10 sẽ bị từ chối.

**Mốc sau merge:** 35/73 mục Quyển 11 đã khóa văn bản Việt–Hán; 16 mục đủ điều kiện nguồn phổ quát ngày không giao tiết và 10 mục có điều kiện **không tăng**. Audit 765 legacy rule không thay: 656 có nguồn/646 có phép đọc/109 ngoài nguyên gốc/10 chưa đủ phép. Quyển 10 **0/31 full-day**; tuyệt đối không chọn ngày.
