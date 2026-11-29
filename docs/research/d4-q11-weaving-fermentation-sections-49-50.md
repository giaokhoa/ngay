# D4 — Q11 §49 經絡 / Đan dệt và §50 醞釀 / Ủ gây men: 5/4 Nghi, 11 Kị

**Mốc 29/11/2026.** Hai hợp đồng đã đối chiếu nguyên văn Việt–Hán, kiểm Nghi/Kị của riêng Quyển 11. Sau thay đổi: **16/73 mục Q11 có chứng nhận đủ văn bản song bản; 12/73 mục đủ mọi điều kiện Q11 trên mọi ngày dân sự không giao tiết**. Ba mục §7/11/14 vẫn đủ mệnh đề có điều kiện trong tám tháng có Can ngày Q5 (tối đa 15/73). **Quyển 10 vẫn 0/31 khoản cân Cát–Hung và ngoại lệ cả ngày; mọi ngày đều duocKetLuanNgay=false**, không có lời khuyên tuyển trạch.

## Hai trang Việt và hai câu Hán được xem trực tiếp

- **Việt canonical Tập I trang in 856 / PDF page 863:** cuối trang có mục **ĐAN DỆT** (Q11:SECTION_49): **Nghi Thiên nguyện, Tam hợp, ngày Mãn, Lục hợp, Ngũ phú**. Dòng Kị chuyển sang đầu **trang in 857 / PDF page 864**: **Nguyệt phá, ngày Bình, ngày Thu, Kiếp sát, Tai sát, Nguyệt sát, Nguyệt hình, Nguyệt hại, Nguyệt yểm, Tứ phế, ngày Canh**.
- **Hán Q11 WYG_011-19b, §49 經絡:** Nghi **宜天願三合滿日六合五富**; Kị **忌月破平日收日劫煞災煞月煞月刑月害月厭四廢庚日**. Đúng **5 Nghi/11 Kị**. Không lẫn Nghi của Sửa kho tàng ở phía trên, hoặc việc Khai trương ở trang sau.
- **Việt Tập I trang in 857 / PDF page 864:** **Ủ GÂY MEN (RƯỢU, DẤM, TƯƠNG)** (Q11:SECTION_50): **Nghi Thiên nguyện, Tam hợp, Lục hợp, Ngũ phú**; **Kị Nguyệt phá, ngày Bình, ngày Thu, Kiếp sát, Tai sát, Nguyệt sát, Nguyệt hình, Nguyệt hại, Nguyệt yểm, Tứ phế, ngày Tân**.
- **Hán Q11 WYG_011-20a, §50 醞釀:** Nghi **宜天願三合六合五富**; Kị **忌月破平日收日劫煞災煞月煞月刑月害月厭四廢辛日**. Đúng **4 Nghi/11 Kị**; **không có 滿日**. Hai mục khác biệt đúng ở Nghi Mãn và Kị Canh/Tân.

## Phép đọc nguồn dùng chung, không tạo bộ tính riêng

Hai mục đều chưa có legacy vertical. Chỉ thêm **hai hợp đồng VAN_BAN_KHONG_VERTICAL** vào chính compiler Q11 đã có, giữ hai bản Việt in p856/857 và Hán WYG_011-19b/20a. Không thêm vertical thứ 39, raw rule mới, engine hoặc endpoint khác.

Nghi Thiên Nguyện (天願) theo **Q5 Việt Tập I p411**, cặp Can Chi theo Chi tháng, qua source verifier Q5. Tam Hợp (三合) theo **Q6 Việt p476**, mỗi Chi tháng ứng hai Chi ngày; Lục Hợp (六合) **Q6 p502**; Ngũ Phú (五富) **Q6 p506** — qua cùng monthly source registry Q6 và một factor pass. Mãn Nhật (滿日) của riêng §49 dùng mười hai Trực Q4.

Mười Kị đầu gồm Nguyệt Phá (月破) **Q20 Việt Tập II p311**; Bình/Thu Q4 mười hai Trực; Kiếp/Tai/Nguyệt Sát, Nguyệt Hình, Nguyệt Hại (**月害 Q6 Việt Tập I p494**) Q6; Nguyệt Yếm (月厭) **Q4 p347**; Tứ Phế (四廢) **Q5 p439** theo cặp Can Chi ngày theo mùa. Cả kết quả khớp và không khớp được kiểm nguồn hai chứng bản; không suy âm tính từ việc thần sát vắng trong danh sách.

**Kị thứ 11: §49 庚日 = Can ngày CANH; §50 辛日 = Can ngày TÂN.** Hai phép CAN_NGAY đọc từ cùng Can Chi ngày, **không phụ thuộc Chi tháng**: ngày giao tiết vẫn kiểm được chúng. Nhưng mười Kị khác và toàn bộ Nghi phụ thuộc Chi tháng/mùa/Trực phải **CHUA_DU_CHUNG_CU trên cả ngày giao tiết**, không lấy trạng thái giữa trưa làm trạng thái trọn ngày.

Trên ngày không đổi Chi tháng theo tiết, 5/4 Nghi và 11 Kị đều đọc được từng điều kiện. **Khớp một Nghi không có nghĩa đủ phép Phô chú Quyển 10; không khớp một Kị không có nghĩa ngày tốt**. Cổng consistency backend dựng lại chứng nhận nguồn; web kiểm exact Hán và chống dữ liệu giả, đặc biệt không thể cùng một ngày khớp Nghi **Mãn Nhật** và Kị **Bình/Thu** ở hai phía.

## Kiểm chứng và giới hạn

- **720 tổ hợp 12 Chi tháng × 60 Can Chi**, hai bộ độc lập **5/4 Nghi và 11 Kị**; đối chiếu Tam Hợp hai Chi ngày, Nguyệt Hại, Ngũ Phú, Nguyệt Phá Q20, Tứ Phế theo mùa và 72 lần Canh/Tân cho từng mục.
- **365 ngày dân sự thật 2026**, kiểm nguyên chứng Q11 ở 16 mục có nguồn hai bản, không có raw rule giả cho §49/50; một lượt tính yếu tố mỗi ngày.
- **12 mốc giao tiết × ba múi giờ IANA**, Nghi và mười Kị tháng/mùa UNKNOWN, Canh/Tân vẫn biết. **29 ngày tra cứu hai chiều** cho mỗi mục, dùng cùng đối tượng nguồn.
- Test backend, API HTTP và web phản chứng giả trang sách, sai chữ Hán, thừa/thiếu mệnh đề, sai Canh/Tân, giả Can ngày UNKNOWN, hai Trực đồng thời khớp, tự tạo raw Yi/Ji, gán cờ đủ ngày hoặc tự phát verdict.

**Chưa xong:** 57/73 mục Q11 chưa có hợp đồng toàn văn song bản, §38 thiếu oracle Huyết Kị (血忌), Quyển 10 chưa có 31 khoản full-day oracle và các quyển giờ/hướng/người chưa đầy đủ. Không được đánh đồng tỷ lệ Q11 với mức hoàn thành toàn sách.

Xem [§31 Kê giường](d4-q11-bed-placement-section-31.md), [§13 Ban bố chính sự](d4-q11-government-section-13.md), [§47 Đúc đồ](d4-q11-casting-section-47.md), [bảy Nghi Q5](d4-q5-seven-yi-original-oracles.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).
