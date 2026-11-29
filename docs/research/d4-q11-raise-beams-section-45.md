# D4 — Q11 §45 豎柱上梁 / Dựng cột, cất xà: 11 Nghi, 14 Kị

**29/11/2026.** Đây là chứng nhận Nghi/Kị **riêng Quyển 11**, không phải chọn ngày theo cả _Hiệp Kỷ Biện Phương Thư_. Sau merge: **23/73 mục Q11 đủ trọn chữ song bản; 13/73 mục đủ phép nguồn trên mọi ngày dân sự không giao tiết**, cộng bảy mục (§7/10/11/14/25/26/45) có thể đủ trong tám tháng có Can ngày Thiên Đức. **Q10 vẫn 0/31 full-day oracle, duocKetLuanNgay=false.**

## Nguyên văn Việt–Hán đã xem trực tiếp

- **Việt Tập I, trang in 855–856 / PDF pages 862–863:** cuối trang 855 là **DỰNG CỘT, CẤT XÀ**; sang đầu trang 856 nối phần Nghi và 14 Kị. Nghi: Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Tam Hợp, ngày Khai. Kị: Nguyệt Kiến, Nguyệt Phá, ngày Bình, ngày Thu, ngày Bế, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yểm, Đại Thời, Thiên Lại, Tứ Phế, Ngũ Mộ.
- **Hán Q11 WYG_011-18b §45 豎柱上梁:** **11 Nghi** 宜天徳月徳天徳合月徳合天赦天願月恩四相時徳三合開日; **14 Kị** 忌月建月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏四廢五墓.
- Nguyệt Kiến 月建 ứng Trực Kiến, nhưng Nguyệt Phá là bảng Q20 độc lập; không thêm các Kị về Thổ Vương/Địa Nang của §40/42 hay nhóm Nghi ghép của §46.

## Phương pháp một nguồn và giới hạn đúng ngày

Tái sử dụng **chín Nghi Q5 của §10** (Thiên/Nguyệt Đức và Đức Hợp, Thiên Xá, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức). **三合 Tam Hợp** Q6 Việt p476 ứng **hai Chi ngày theo tháng**; 開日 Khai theo Q4 mười hai Trực. Kị Trực Kiến/Bình/Thu/Bế Q4; 月破 Nguyệt Phá Q20 Việt Tập II p311; Kiếp/Tai/Nguyệt Sát, Nguyệt Hình, Đại Thời và Thiên Lại Q6; Nguyệt Yểm Q4; 四廢 Tứ Phế Q5 p439 theo hai Can Chi/mùa; **五墓 Ngũ Mộ Q5 p435 theo một cặp Can Chi/tháng**. Cả khớp lẫn không khớp đều cần phép nguồn riêng, không suy từ việc factor vắng.

- **Tám tháng Dần/Thìn/Tỵ/Mùi/Thân/Tuất/Hợi/Sửu** trên ngày không giao tiết: có thể kiểm đủ **11 Nghi và 14 Kị** trong Q11, chưa có phán ngày của cả sách.
- **Bốn tháng Mão/Ngọ/Dậu/Tý**: Thiên Đức chỉ có **phương quẻ**, Thiên Đức Hợp không có Can ngày; giữ **đúng hai Nghi UNKNOWN**, không tự hiểu là “không Nên”.
- **Ngày giao tiết đổi Chi tháng theo IANA**: **25/25** điều kiện tháng/mùa/Trực **UNKNOWN cho cả ngày dân sự**, không dùng giá trị lúc giữa trưa làm kết luận cả ngày.

Đã thêm một hợp đồng source-only vào cùng original-section-closure Q11, không có vertical mới, raw Nên/Kị, engine hoặc API khác. Backend independent consistency gate dựng lại chứng nhận; web kiểm nguyên văn và chống hai Trực trái nhau khớp đồng thời. **Dù đã đủ nguyên mệnh đề Q11, Q10 còn thiếu phép cân Cát/Hung và ngoại lệ nên tất cả kết quả duocKetLuanNgay=false.**

## Kiểm thử và còn thiếu

- **720 = 12 tháng Chi × 60 Can Chi**, 11 Nghi/14 Kị đối chiếu cùng nguồn Q5 §10 và bảng độc lập hai Chi Tam Hợp, cặp Can Chi Ngũ Mộ, 12 Trực; **480** tổ hợp đủ Q11, **240** tổ hợp thiếu đúng hai Nghi phương quẻ.
- **365 ngày dân sự thực năm 2026**, **36 ngày giao tiết = 12×3 múi giờ IANA**, 29 ngày tra hai chiều, một factor pass/ngày. API/web chặn sửa văn bản, giảm điều kiện, giả Ngũ Mộ/Trực, fake completion và fake verdict.
- **Chưa xong:** 50/73 đề mục Q11 chưa khóa đủ song bản, §38 còn 血忌 chưa có oracle, Q10 0/31 full-day và các quyển giờ/hướng/người chưa chứng nhận cuối.

Liên quan: [§10](d4-q11-upright-section-10.md), [bảy Nghi Q5](d4-q5-seven-yi-original-oracles.md), [§28](d4-q11-family-growth-section-28.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).
