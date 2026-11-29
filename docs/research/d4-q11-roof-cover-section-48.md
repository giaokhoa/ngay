# D4 — §48 苫蓋 / Dọi, lợp nóc nhà tranh: Kị Thiên Hỏa và ngày Ngọ qua Q10/Q6

> **Cập nhật §47 (29/11/2026):** [Đúc đồ §47 đã khóa mười Kị nguồn Q4/Q5/Q6/Q20](d4-q11-casting-section-47.md); mốc hiện là **9/73 Q11 đủ văn bản**, **8/73 Q11 đủ điều kiện trên ngày không giao tiết**. §38 còn thiếu oracle Huyết Kị, Q10 **0/31 full-day oracle**. Các số liệu bên dưới là mốc hoàn thành trước đó.

> **Cập nhật mốc §67 (29/11/2026):** [Đi thuyền vượt sông nước §67 đã khóa đủ năm Kị Q4/Q5/Q6 và câu nguồn không có Nên](d4-q11-cross-water-section-67.md); toàn hệ thống hiện **8/73 mục đủ văn bản Việt–Hán**, **7/73 mục đủ mệnh đề Q11 trên ngày không giao tiết**. §38 vẫn thiếu Huyết Kị, Q10 **0/31 full-day oracle** không đổi. Số liệu cũ trong bài là mốc lịch sử khi hoàn thành từng mục.

**Trạng thái (29/11/2026):** Văn bản nguyên thư Q11 **7/73 mục** đủ hai chứng bản; **6/73 mục** có oracle kiểm toàn bộ mệnh đề gốc Q11 trên ngày dân sự không giao tiết (§17, §30, §37, §48, §59, §64). §38 chỉ khóa văn bản, **chưa** có phép định ngày 血忌. **Không thêm vertical, không kết luận chọn ngày**, vì Q10 **0/31 khoản full-day oracle**.

## Ba chứng cứ nguồn cần đọc CÙNG NHAU

1. **Quyển 11 Dụng sự, đúng mục 苫蓋 (§48)**:
   - **Bản Việt chính người dùng upload**, Tập I **trang in 856 / PDF page 863**, tiểu mục **“DỌI, LỢP NÓC NHÀ TRANH”** ghi **“Kị: Thiên hỏa, ngày Ngọ”**, hoàn toàn không có dòng Nên.
   - **Hán bản WYG_011-19b**: `nenHan:null`, `kyHan:'忌天火午日'`. Chữ `天火` (Thiên Hỏa) khác cách ghi `災煞` (Tai Sát) — không tự đổi tên khi trình bày câu gốc.
   - **Lời kết Hán Quyển 11** tại WYG_011-26a có `鼓鑄苫蓋無宜日與修造同也`, tức **không có ngày Nên được ghi riêng, việc này liên quan/được luận cùng tu tạo**. Đây không phải lệnh bỏ Quyển 10 hoặc cho rằng ngày không Kị tự là Nên.

2. **Quyển 10, Tai Sát / Thiên Hỏa — chính phép nối tên và việc**:
   - Việt **Tập I trang in 800 / PDF page 807**, mục **“TAI SÁT - THIÊN HOẢ”**: “**Lại là Thiên hoả, kị lợp dọi nóc nhà tranh**.”
   - Hán **WYG_010-40b** ghi nguyên cụm liên tiếp `災煞(天火/)` ... `又為天火忌苫葢`. Test **đọc trực tiếp Hán source archive ghim trong repo**, không chỉ tin vào tên giả định.
   - **Không** dùng các phép cân Cát/Hung khác của đoạn Tai Sát (đi với Đức, Nguyệt Phá, v.v.) để tự phán hết Kị. Đó là công việc oracle Q10 **riêng** chưa hoàn tất.

3. **Quyển 6 Nghĩa lệ, hệ ngày Tai Sát / Thiên Hỏa**:
   - Việt **Tập I trang in 486 / PDF page 493**, đồ hình **“TAI SÁT — Thiên ngục - Thiên hỏa”**, xác nhận lịch Chi tháng → Chi ngày. Hán WYG_006-12b..16a bàn riêng **天獄/天火** và phép vị trí tháng. Phép diễn giải nguồn ngày ở Q11 này lấy bảng tháng của **Q6**, không lấy Tai Sát phương vị **năm** của Q3.
   - `MaYeuTo.TAI_SAT` đã có độc lập trong `factor-definitions.ts` và bảng kỳ vọng trong `han-q6-oracle.spec.ts`; registry `layDacTaYeuToThangDaKhoaQ11` khóa `tenHan='災煞'`, `tenKhac=['Thiên Hỏa']`, nguồn Việt Q6 tr.486 và Hán Q6. **Không thêm yếu tố mới** chỉ để đổi alias.

## Biên dịch cùng một compiler Q11

`q11-original-section-closure.ts` thêm §48 vào cùng bảng các mục có **hợp đồng toàn nguồn Việt–Hán**:

- `phepBienDich='VAN_BAN_KHONG_VERTICAL'`, `nenHan=null`, hai Kị theo thứ tự: `YEU_TO:TAI_SAT` có **chữ Hán gốc** `天火`, và **`CHI_NGAY:NGO`** có chữ Hán gốc `午日`.
- **Mở rộng kiểu atomic `CHI_NGAY` của compiler nguồn chung** thay vì viết engine riêng cho “ngày Ngọ”. Cùng phép biểu thức nguồn ba trạng thái có sẵn từ Q10.
- Với ngày **không giao tiết**, kiểm **yếu tố Tai Sát thực tế** với bảng Q6 về cả mệnh đề **khớp** lẫn **không khớp**; Ngọ nhật được xác minh trực tiếp trên Can Chi ngày. `daKhoaToanBoMucQ11TrongNgay=true` chỉ xác nhận **hai điều kiện của riêng Q11 §48**.
- Với **ngày giao tiết đổi Chi tháng theo 3 múi giờ**, trạng thái **Thiên Hỏa = UNKNOWN** cho **cả ngày**, còn **Ngọ nhật vẫn biết chính xác**. Toàn mục **không đủ** để đánh dấu hoàn thành trên cả ngày, kể cả khi Ngọ có thể được biết.
- Vì §48 không có legacy vertical: **0 raw Yi/Ji witnesses**, **không** thêm vertical thứ 39; Q10/Q11 consistency gate tự dựng lại cả hai điều kiện nguồn và chặn giả provenance, giả mệnh đề, giả kết luận. API đọc nguồn `/book/volumes/11/day-source-evidence` và web giữ đúng Hán, ghi rõ yêu cầu `與修造同也` vẫn cần xử lý với Q10.

## Phản chứng và regression

- **720 trường hợp = 12 Chi tháng × 60 Can Chi**, kiểm với **bảng Tai Sát Q6 độc lập trong file test** và oracle Chi ngày Ngọ; **không** lấy factor production làm expected.
- **365 ngày dân sự 2026**; **12 tiết đổi tháng × ba timezone**; **29 ngày tra nguồn hai chiều**, giữ cùng chứng cứ và **một lượt tính yếu tố/ngày**.
- Test đọc raw source Hán Q10 từ **repo source archive**, kiểm rõ alias Thiên Hỏa/việc lợp nóc; kiểm nguồn Hán Q11 và câu kết.
- Test giả mạo: xóa Tai Sát, nhân đôi Tai Sát, tráo provenance nguồn, đổi câu Hán `忌災煞午日` thay cho `忌天火午日`, giả Chi ngày, giả raw rule, giả giấy chứng nhận cả ngày; API/web từ chối sai phạm.
- **Kết quả “không phạm cả hai Kị” chưa phải ngày tốt**. Cả hai tài liệu Q10/Q11 đều còn những phép cân/ngoại lệ/phương pháp khác chưa đủ oracle; giữ `duocKetLuanNgay=false` tuyệt đối.

Đây là **mục Q11 thứ 7 có đủ chữ nguồn**, mục **thứ 6 có điều kiện gốc kiểm đủ trên ngày bình thường**. Dù vậy, **toàn tác phẩm** chưa thể phán tuyển trạch ngày; số **31/31 khoản Q10 chưa có full original-day oracle** không đổi.

Liên hệ: [§30 Từ xa về](d4-q11-return-home-section-30.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [nguồn Q6](q6-full-inventory.md), [source policy](../source-policy.md).
