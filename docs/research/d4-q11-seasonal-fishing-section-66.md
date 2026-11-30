# D4 — Q11 §66 取魚 / Đánh bắt cá: Nghi mùa vụ kết hợp và 12 Kị nguồn

> **Cập nhật D4 30/11/2026:** [Cổng phủ định điều kiện cần của câu Nghi mùa vụ ghép](d4-q11-seasonal-negative-necessary-proof.md) trả KHONG_KHOP_DIEU_KIEN **chỉ khi** ngoài cửa sổ mùa hoặc Trực/Chi chắc chắn không khớp. Nếu có thể khớp thì vẫn CHUA_DU_CHUNG_CU; không biến lời phủ định một câu Nghi thành ngày xấu, không mở Q10 Nên/Kị toàn ngày. Những đoạn “Nghi luôn UNKNOWN” bên dưới là mô tả chứng nhận nguyên thư trước khi bổ sung chứng cứ phủ định riêng này.

**Đối chiếu nguyên bản**: Việt Tập I trang in **860–861** (PDF toàn tập **867–868**), Hán Quyển 11 `KR3g0051_WYG_011-24a`. Không có vertical `取魚` trong production; do đó đây là chứng nhận **văn bản nguồn**, không sinh thêm bộ lọc ngày.

## Một mệnh đề Nghi kết hợp, không phải ba ngày Nghi vô điều kiện

- Hán: `宜雨水後立夏前執日危日收日`.
- Việt: **Sau Vũ Thủy, trước Lập Hạ. Ngày Chấp, ngày Nguy, ngày Thu.** Các ngày Chấp/Nguy/Thu phải nằm trong phạm vi mùa được sách ghi, không phải ba Nghi độc lập quanh năm.
- `q11-seasonal-source-interval.ts` đã chứng cứ _riêng_ vị trí tiết khí `雨水後立夏前` và biên ngày theo múi giờ, nhưng **không** tự chứng nhận mệnh đề Nghi kết hợp. Contract compiler `q11-original-section-closure.ts` giữ **một nguyên mệnh đề** `雨水後立夏前執日危日收日` ở `CHUA_DU_CHUNG_CU` cho mọi ngày. Thời gian mùa đúng hoặc một Trực đúng không thể nâng cấp thành ngày Nghi.

## 12 Kị nguồn và phép đọc có giới hạn

Hán: `忌天徳月徳天徳合月徳合天赦生氣招搖咸池八風九坎往亡觸水龍`. Bản Việt p860–861 khớp: Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Sinh Khí, Chiêu Diêu, Hàm Trì, Bát Phong, Cửu Khảm, Vãng Vong, Xúc Thủy Long.

- **Sinh Khí (Sinh Khí / 生氣)** đã được nhận theo **Trực Khai Q4** Việt T1 p326/PDF333 và Hán WYG_004-1b/19b: true/false ngày không giao tiết, **UNKNOWN tại giao tiết đổi tháng**. [Đối chiếu và test D4](d4-q4-sinh-khi-q11-three-source-ji.md). Bốn tháng Mão/Ngọ/Dậu/Tý Thiên Đức/Hợp vẫn UNKNOWN do nguồn vị trí quẻ Q5; full-day Kị chưa khóa.
- `咸池` dùng đồng danh đã đối chiếu Q6 với `大時` trong source compiler, không tạo thêm một sao từ khác biệt từ ngữ. `招搖`, `八風`, `九坎`, `往亡` dùng các bảng nguồn độc lập đã khóa. `觸水龍` là mệnh đề Kị có kiểm theo **Chi ngày cố định**, nên vẫn có giá trị âm/dương theo Chi ngày ngay cả ngày giao tiết đổi tháng; **11 Kị còn lại** theo tháng/mùa UNKNOWN cho cả ngày.

## Code, test và chống nâng chứng cứ

- Thêm `Q11:SECTION_66`, `VAN_BAN_KHONG_VERTICAL` vào cùng compiler nguồn, ghi nguyên văn Hán, Việt p860 và **một Nghi kết hợp UNKNOWN + 12 Kị gốc**; không thêm legacy rule hay nguồn giả. Ngoại lệ rất hẹp cho marker `KHOANG_TIET_KHI` chỉ cho phép §66 có đúng ký tự `雨水後立夏前` tại offset 1 và `宜雨水後立夏前執日危日收日`; §63 và nguồn khác vẫn bị chặn ở cổng ngữ pháp nguyên bản.
- `q10-q11-source-consistency.ts` kiểm lại nguồn §66 với **danh sách rule rỗng** và từ chối mọi raw Nghi/Kị giả khi không có vertical. `q11-seasonal-source-bundle.spec.ts` giữ liên hệ thời vụ riêng, không dùng kết quả interval thay thế certificate Nghi.
- `q11-original-seasonal-fishing-section-66.spec.ts` kiểm **720** tháng × CanChi, **365** ngày thực 2026, **36** Jie qua 3 múi giờ IANA, **6** mốc biên Vũ Thủy/Lập Hạ, **29** truy vấn xuôi/ngược một factor pass/ngày; chống sai nguồn, giả vertical hoặc giả mệnh đề Nghi/Kị. Thử ngày giao tiết đặc biệt chứng Kị Xúc Thủy Long Chi ngày vẫn biết khi các phép theo tháng UNKNOWN.

**Sau merge:** **36/73 mục Quyển 11 đủ trọn văn bản Việt–Hán**, vẫn **16/73 đủ nguồn phổ quát ngày không giao tiết và 10 mục có điều kiện**; không thêm oracle mới, 765 code rules giữ audit **656/646/109/10**. **Q10 0/31 full-day**, không chọn ngày.
