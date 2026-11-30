# D4 — Quyển 11 §19 行幸遣使〈出行同〉 (Đế vương xuất hành, sai sứ, xuất hành): bản Hán 16 Nghi/16 Kị, bản Việt lược một Kị

**Nguồn kiểm tra và khóa mệnh đề:** _Hiệp Kỷ Biện Phương Thư_ Việt **Tập I trang in 849 (PDF scan trang 856)**, mục “Đế vương xuất hành, sai sứ, xuất hành”; Hán Quyển 11 `KR3g0051_WYG_011-11a` tựa `行幸遣使(出行同/)`. Nguồn kiểm tra chéo độc lập cho một mệnh đề bị bản Việt Quyển 11 lược: **Việt Quyển 10 trang in 806** phần Nguyệt Yếm–Địa Hỏa, và **Hán Quyển 10** mục `月厭`. Giữ nguyên sai khác đã được ghi ở `Q11_XUAT_HANH_NGUYET_YEM`; không tự sửa văn bản một bên theo bên kia.

## Văn bản chính xác và mệnh đề Nguyệt Yếm có nguồn ba lớp

**16 Nghi Hán, đồng số Nghi bản Việt:** `宜天徳月徳天徳合月徳合天赦天願月恩四相時徳王日驛馬天馬建日吉期天喜開日`: Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Vương Nhật, **Dịch Mã 驛馬**, **Thiên Mã 天馬**, Trực Kiến, Cát Kỳ, Thiên Hỷ, Trực Khai.

**16 Kị nguyên văn Hán:** `忌月破平日收日閉日劫煞災煞月煞月刑月厭大時天吏天賊四廢五墓往亡巳日`: Nguyệt Phá; Trực Bình, Thu, Bế; Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình; **Nguyệt Yếm 月厭**; Đại Thời, Thiên Lại, Thiên Tặc, Tứ Phế, Ngũ Mộ, Vãng Vong, **Chi ngày Tỵ 巳日**.

**Sai khác phải bảo toàn:** bản Việt Quyển 11 p849 chỉ ghi **15 Kị**, không có Nguyệt Yếm trong dòng §19. Trong khi Hán Q11 WYG_011-11a **có `月厭`**; bản Việt Quyển 10 p806 còn ghi riêng việc **đế vương xuất hành, sai sứ** ở mục Kị Nguyệt Yếm. Rule `XUAT_HANH_Q10_KY_NGUYET_YEM` hiện có **giữ cả hai ref Q10**, đồng thời thêm **một ref Hán Q11 `WYG_011-11a`** cho mệnh đề Kị nguyên bản. **Không thêm hoặc giả mạo ref Việt Q11 p849** và không tăng tổng số 32 rule hiện hữu. Cả lớp raw evidence (`sourceRuleQ11DaKhoa`) lẫn lớp hợp đồng nguyên văn (`chungNhanTronMenhDeNguonQ11`) có **ngoại lệ cực hẹp** chỉ khi đúng _§19, rule mã này, tên Hán `月厭`, một ref Hán Q11 và hai ref Q10 Việt/Hán hợp lệ_. Thiếu, sửa hoặc thêm ref là **không đủ chứng cứ**, không có quy tắc Hán-only chung cho mục khác.

## Phương pháp nguồn riêng, không gộp Dịch Mã và Thiên Mã

- **Dịch Mã 驛馬** là bảng Q6 Việt I p481 theo Chi tháng, đầu tháng Dần→ngày **Thân**; **Thiên Mã 天馬** là bảng Q6 Việt I p532, đầu tháng Dần→ngày **Ngọ**; mỗi yếu tố 60 lần khớp trong **720 tháng×60 Can Chi**. Đây là hai Nghi riêng, không đồng nhất thần chữ “Mã”. §29 Di chuyển đã kiểm chúng độc lập.
- **Nguyệt Yếm 月厭** theo Q4 Việt I p347/Hán Q4, 60/720 tổ hợp source-positive; được kiểm cả dương lẫn âm với bảng độc lập, không chỉ “có tên trong `factors.tinh` thì coi có nguồn”. Trực Kiến/Khai và Bình/Thu/Bế theo Q4; Nguyệt Phá Q20 là Chi xung tháng, không phải Trực Phá.
- **Ngày Tỵ 巳日** là Chi ngày cố định (60/720). Trong **ngày dân sự có Jie đổi Chi tháng**, tất cả mệnh đề theo Chi tháng, Trực và mùa Q4/Q5/Q6 đều `CHUA_DU_CHUNG_CU` cho **cả ngày dân sự**, nhưng Kị ngày Tỵ vẫn có true/false chính xác. Các ngày ổn định **tám tháng không-phương-quẻ Thiên Đức Q5** có thể đọc đủ **16+16 mệnh đề nguồn**; bốn tháng còn lại giữ `UNKNOWN`. Không suy cát hung từ số Nghi/Kị trùng ngày, vì chưa có đầy đủ thứ tự ưu tiên/cân bằng của Quyển 10.

## Tích hợp/kiểm thử, ranh giới Q10

- `q11-original-section-closure.ts`: một hợp đồng `RULE_GOC` đúng 16 Yi +16 Ji; `xuat-hanh-rules.ts`: các **31 rule Q11 bản Việt** cùng **một rule Nguyệt Yếm bổ sung Q10** nay có nguồn Hán Q11 nguyên bản độc lập. `q11-native-fact-witness.ts` và `q10-q11-source-consistency.ts` so lại tất cả mệnh đề với một bộ kết quả factor/lịch có sẵn, một lượt tính cho mỗi ngày, không xây thêm máy chọn ngày hay coi tổng Nghi/Kị là kết luận.
- `q11-original-travel-section-19.spec.ts` **7 kiểm thử**: văn bản Hán/Việt nguyên thư, 16+16 và chênh Nguyệt Yếm, đúng **một Q11 Hán + hai Q10 Việt/Hán** và chống tạo giả ref Việt Q11; bảng Q6 Dịch Mã/Thiên Mã và Q4 Nguyệt Yếm độc lập; **720 tháng×60 Can Chi**, **365 ngày thật 2026**, **36 Jie trong 3 múi giờ**, **29 truy vấn hai chiều** chia một factor pass/ngày, chống giả mục/trang/rule/thứ tự, phản hồi giả được phán ngày.
- Kiểm toán **765 rule production không thay số lượng**; **32 rule Xuất hành** nay được xác minh source Q11 nguyên bản, nên tổng audit **727→759 khóa nguồn Q11, 717→749 đọc được, 38→6 ngoài Q11, 10 chưa đủ phép đọc không đổi**. Những số này là kiểm toán **rule code**, **không phải phần trăm đã làm xong sách**.
- Sau merge tiếp §27: **70/73 đề mục Quyển 11 khóa đủ văn bản Hán gốc**, trong đó **20 mục** có phép nguồn phổ quát trên ngày ổn định, **16 mục** thêm đủ có điều kiện ở tám tháng đã kiểm Thiên Đức. Q10 vẫn **0/31** phô chú, ngoại lệ, thứ tự ưu tiên trọn ngày; tuyệt đối **không** chọn ngày xuất hành tốt/xấu từ các leaf nguồn này. `duocKetLuanNgay=false`.
