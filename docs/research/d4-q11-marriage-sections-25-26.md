# D4 — Quyển 11 §§25–26: Kết mối hôn nhân và Đem đồ lễ dạm hỏi

**Ngày đối chiếu 29/11/2026.** Hai hợp đồng source-only bảo toàn nguyên văn Việt–Hán và kiểm từng Nghi/Kị theo cùng compiler Q11. Sau khi merge: **21/73 mục Q11 khóa văn bản; 12/73 mục đủ mệnh đề Q11 trên mọi ngày không giao tiết; thêm 6 mục (§7/10/11/14/25/26) có thể đủ trong tám tháng có Can ngày Thiên Đức. Q10 0/31 oracle cân trọn ngày, không phán ngày.**

## Hai chứng bản đã kiểm trực tiếp

Đã mở trực tiếp scan canonical Việt Tập I **trang in 850–851 (PDF 857–858)**. §25 bắt đầu cuối p850 và tiếp đầu p851; §26 nằm giữa p851. Hán Quyển 11 đối chiếu từng chữ:

- **§25 結婚姻 / KẾT MỐI HÔN NHÂN, WYG_011-13a**. **14 Nghi**: 宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜六合五合. **20 Kị**: 忌月建月破平日收日滿日閉日劫煞災煞月煞月刑月害月厭大時天吏四廢四忌四窮五墓五離八專.
- **§26 納采問名 / ĐEM ĐỒ LỄ DẠM HỎI, WYG_011-13b**. **12 Nghi**: 宜天徳月徳天徳合月徳合天赦天願月恩四相時徳民日三合天喜. **Cùng 20 Kị**. Không có hai Nghi 六合 (Lục Hợp) và 五合 (Ngũ Hợp) của §25.

## Cách đọc và giới hạn

Chín Nghi Q5 đầu tái dùng hợp đồng đã chứng của §10; **民日 Dân Nhật** có bảng riêng Q5 Việt p426, theo Chi ngày và mùa, không mượn 王日. 三合 Q6 p476 ứng hai Chi ngày theo tháng; 天喜 Q4 p323 tương ứng Trực Thành. Riêng §25 thêm 六合 Q6 p502 và **五合 Ngũ Hợp Q5 Việt p459 / Hán WYG_005-57a, Chi ngày Dần hoặc Mão cố định**, kể cả giao tiết.

20 Kị: 月建 là Trực Kiến Q4, 月破 là Nguyệt Phá Q20 Việt Tập II p311, Bình/Thu/Mãn/Bế và các thần sát Q4/Q6, Tứ Phế Q5 p439. **四忌 Tứ Kị** và **四窮 Tứ Cùng** Q5 p440 là **cặp Can Chi ngày theo mùa**; **五墓 Ngũ Mộ** Q5 p435 là Can Chi ngày theo Chi tháng. **五離 Ngũ Ly Q5 p460 là Chi ngày Thân hoặc Dậu cố định**, khác hẳn 五合 Dần/Mão. **八專 Bát Chuyên Q5 p453** là tập năm cặp Can Chi cố định.

- **Tám tháng Dần/Thìn/Tỵ/Mùi/Thân/Tuất/Hợi/Sửu, không giao tiết:** đủ phép kiểm tất cả 14/12 Nghi và 20 Kị **riêng Q11**. Không có quyền chọn ngày cưới.
- **Bốn tháng Mão/Ngọ/Dậu/Tý, không giao tiết:** Thiên Đức có nguồn **phương quẻ** và Thiên Đức Hợp không có Can ngày; giữ **đúng hai Nghi chưa đủ chứng cứ**, không tự hiểu là không khớp.
- **Ngày giao tiết đổi Chi tháng theo IANA:** các Nghi/Kị theo tháng, mùa và Trực **UNKNOWN cho cả ngày dân sự**. Riêng **§25 五合** và hai Kị **五離, 八專** vẫn có true/false theo Can Chi ngày cố định. Không được dùng trạng thái giữa trưa để phán cả ngày.

Toàn bộ kết quả luôn **duocKetLuanNgay=false** vì Phô chú/cân Cát–Hung cùng ngoại lệ Quyển 10 còn thiếu full-day oracle. Không thêm vertical thứ 39, engine, endpoint hay raw Yi/Kị cho hai mục source-only.

## Chứng cứ kiểm thử

**720 = 12 Chi tháng × 60 Can Chi**, 365 ngày dân sự năm 2026, **36 giao tiết = 12 × 3 múi giờ IANA**, 29 ngày tra hai chiều từng mục, một factor pass/ngày. Test backend, HTTP API và web phản chứng sửa Hán văn, thiếu/thừa điều kiện, giả hai Trực cùng khớp, giả Kị cố định UNKNOWN hoặc giả ngày hoàn chỉnh.

**Chưa xong:** 52/73 mục Q11 chưa khóa toàn văn, §38 thiếu oracle 血忌, Q10 0/31 full-day, các quyển về giờ/hướng/người cần xử lý riêng. Xem [§10](d4-q11-upright-section-10.md), [Q5 bảy Nghi](d4-q5-seven-yi-original-oracles.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).
