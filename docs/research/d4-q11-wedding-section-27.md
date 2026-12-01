# D4 — Quyển 11 §27 嫁娶 (Cưới hỏi): mười Nghi, hai mươi Kị và Bất Tương theo bộ Can Chi nguồn Quyển 4

> **Cập nhật D2.2/D4 30/11/2026:** [Bảng Bất Tương Hán 12 tháng so với Việt 12 tháng có 3 ô tháng tám bất đồng/chỉ có Việt và một ngoại lệ cấm dùng tháng sáu Mậu Ngọ](d2-q4-bat-tuong-full-han-viet-12month-discrepancies.md). Bộ Q11 §27 giữ **CHUA_DU_CHUNG_CU** cho \`不將\` tại đúng 4 ô này, không phát raw NÊN từ một factor chưa được phép. Những câu trước đó về “đủ bảng CanChi” là đủ **văn bản dữ liệu**, không chứng minh mọi ô Hán–Việt khớp hay toàn ngày. Q10 **0/31 full-day oracle**.

**Bản nguồn dùng để khóa mệnh đề:** _Hiệp Kỷ Biện Phương Thư_ bản Việt **Tập I trang in 851 (PDF scan trang 858)**, Hán bản Quyển 11 **`KR3g0051_WYG_011-14a`** — đề mục **嫁娶**. Giữ đúng hai đoạn gốc, không mượn đoạn `結婚姻` (§25) hoặc `納采問名` (§26) thay cho §27.

## Văn bản Nghi/Kị chính xác theo thứ tự Hán

**Mười Nghi**: `宜天徳月徳天徳合月徳合天赦天願三合天喜六合不將`. Tách thành Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện, Tam Hợp, Thiên Hỷ, Lục Hợp, **Bất Tương 不將**.

**Hai mươi Kị**: `忌月破平日收日閉日劫煞災煞月煞月刑月害月厭厭對大時天吏四廢四忌四窮五墓往亡八專亥日`. Theo đúng thứ tự: Nguyệt Phá; Trực Bình, Thu, Bế; Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Hại; **Nguyệt Yếm 月厭**; **Yếm Đối 厭對**; Đại Thời, Thiên Lại, Tứ Phế, Tứ Kị, Tứ Cùng, Ngũ Mộ, Vãng Vong, **Bát Chuyên 八專**, **ngày Hợi 亥日**. Khác `月厭` và `厭對` dù bảng Q4 có mối liên hệ vị trí; không rút gọn thành một Kị.

## Cổng chứng cứ theo nguồn nguyên thư, không tính sao từ tên

- **Bất Tương 不將** trong văn Q11 tra bằng **Âm Dương Bất Tương 陰陽不將** của Quyển 4: **bảng các cặp Can Chi hoàn chỉnh theo từng Chi tháng**, không phải bảng một Chi ngày/tháng. Việt Tập I **p356–358** và nguyên Hán Q4; dữ liệu/chứng cứ đã có ở `bat-tuong-definition.ts` và `q4-monthly-can-chi-set-source-proof.ts` cùng bộ 12×60 test độc lập. Ví dụ **tháng Thìn, Ất Dậu** nằm trong tập nguồn; phép kiểm so sánh cả Can ngày lẫn Chi ngày và cả trường hợp không khớp.
- **Yếm Đối 厭對** là Kị riêng có bảng Q4 **Việt T1 p353**, dùng `MaYeuTo.YEM_DOI` và phép kiểm tháng→Chi ngày trong registry Q4. Nguyệt Yếm `月厭` có bảng riêng; kiểm từng bảng với factor service một lần rồi đối chiếu nguyên nguồn. Thiếu bảng, giả nguồn hoặc sai factor dương tính/âm tính đều phải từ chối, không mặc định thiếu factor tức là không Kị.
- **Bát Chuyên 八專** Quyển 5 **Việt T1 p453** là tập **năm ngày Can Chi cố định** (Đinh Mùi, Kỷ Mùi, Canh Thân, Giáp Dần, Quý Sửu); **ngày Hợi 亥日** cũng cố định theo Chi ngày. Ngày chứa **Jie đổi tháng**: hai Kị này **vẫn có true/false xác thực cả ngày**, các Nghi/Kị theo Chi tháng/Trực/mùa thì `CHUA_DU_CHUNG_CU`. Không xóa tính chắc chắn của các yếu tố cố định, cũng không gán yếu tố tháng theo giờ chính ngọ thành cả ngày.
- Có thể chứng nhận đủ **30 mệnh đề nguyên Q11** khi không gặp Jie và thuộc 8/12 tháng đã có công thức Thiên Đức/Hợp theo Can ngày. **Bốn tháng Thiên Đức theo phương quẻ** vẫn `UNKNOWN`. Đó là **khóa phép đọc Nghi/Kị nguyên bản**, không phải oracle cân bằng Nghi–Kị, phô chú hoặc ngoại lệ cho cả ngày: **Q10 còn 0/31 hợp đồng chọn ngày đủ nguồn**, `duocKetLuanNgay=false` trên mọi phản hồi.

## Tích hợp một bộ đọc nguồn chung và hồi quy chống giả

`q11-original-section-closure.ts` thêm đúng **một** contract `RULE_GOC` với **10 Yi/20 Ji**; toàn bộ **30 rule `QUY_TAC_CUOI_HOI` production vốn đã có** phải mang nguồn Việt Q11 p851 + Hán Q11 **WYG_011-14a** và đúng nguyên tên/tác động. `q10-q11-source-consistency.ts` tự kiểm từng chứng cứ nguồn với trace của cùng một lượt `TinhYeuToNgayService`, không sinh máy xem ngày thứ hai.

`q11-original-wedding-section-27.spec.ts` gồm **7 nhóm kiểm thử**: hai bản gốc và 30 tên; tập Can Chi Bất Tương Q4 và Yếm Đối Q4; **720 tổ hợp Chi tháng ×60 Can Chi**, so Yếm Đối, Nguyệt Yếm, ba Trực và Nguyệt Phá với bảng độc lập; **365 ngày dân sự thực 2026**; **36 ngày Jie tại ba múi giờ** giữ Bát Chuyên và Chi Hợi kiểm đúng; **29 truy vấn hai chiều ngày↔việc** chung một factor pass/ngày; chứng cứ giả, trang giả, rule thiếu/trùng và lời kết luận ngày không đủ Q10 đều bị chặn.

**Phạm vi sau khi merge:** Q11 **69/73** đề mục có toàn văn Hán–Việt được chứng nhận; trong đó **20/73** đủ phép đọc nguồn phổ quát ở ngày ổn định, **15** thêm đủ phép với điều kiện tám tháng không-quẻ (tăng một mục §27). **765 rule code và kiểm toán 727 khóa nguồn /717 đọc được /38 ngoài nguồn Q11 /10 chưa đủ phép** không thay đổi vì 30 rule Cưới hỏi trước đó đã được thừa nhận trong kiểm toán; nay tăng chứng nhận **toàn mục nguyên văn**, không phải tăng số rule. Không chọn ngày cưới tốt/xấu khi Q10 chưa đủ chứng cứ.
