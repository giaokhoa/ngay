# Quyển 6 — inventory đầy đủ Nghĩa lệ 4

Status: COMPARED / INVENTORIED

## Mục tiêu

Khóa phạm vi toàn bộ Quyển 6 để phân biệt ba việc khác nhau:

1. factor đã production và có oracle;
2. mục đã hiểu công thức nhưng không thuộc 38 vertical hiện tại;
3. mục chưa thể production vì calendar/context hiện thiếu input mà chính nguồn đòi hỏi.

**Inventory đủ không đồng nghĩa implement toàn bộ Quyển 6.** Activity engine vẫn bám exact Dụng sự Q11 + Nghi kị Q10; không tự đưa một thần Q6 vào kết luận chỉ vì mục Nghĩa lệ gọi nó cát/hung.

## Nguồn

- Việt: Hiệp Kỷ Biện Phương Thư, Tập 1, Quyển 6, trang in 474–563 (working scan PDF 481–570 đã mở trực tiếp).
- Hán: Kanripo `KR3g0051_006.txt`, revision pin của repo, `WYG_006-1a..76a`.
- Oracle phụ: Q9 `KR3g0051_009.txt` cho Thượng Sóc, Phản Chi, Tứ Ly/Tứ Tuyệt, Khí Vãng Vong.
- Exact activity dependency: Q11 fixture `han-q11-oracle.spec.ts` cho 38 vertical production.

## Inventory 40 mục

|   # | Mục Q6                        | Research      | Product hiện tại   | Ghi chú                                                                                                                                                     |
| --: | ----------------------------- | ------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   1 | Tam Hợp / 三合                | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|   2 | Lâm Nhật / 臨日               | ORACLE_TESTED | Q11_SOURCE_4_YI    | [Bảng 12 tháng Hán–Việt, bác lịch cổ Kị](d4-q6-lam-nhat-author-corrected-four-q11-yi.md); nguồn Nên §§4/5/23/24, không phải Q10 verdict                     |
|   3 | Dịch Mã / 驛馬〈天后〉        | ORACLE_TESTED | IMPLEMENTED        | Thiên Hậu là tên cùng vị trí trong mục này                                                                                                                  |
|   4 | Kiếp Sát / 劫煞               | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|   5 | Tai Sát / 災煞〈天火〉        | ORACLE_TESTED | IMPLEMENTED        | sách sửa Thiên Hỏa theo cùng vị trí; không tạo Thiên Ngục riêng                                                                                             |
|   6 | Nguyệt Sát / 月煞〈月虚〉     | ORACLE_TESTED | IMPLEMENTED        | Nguyệt Hư là cùng vị trí                                                                                                                                    |
|   7 | Nguyệt Hình / 月刑            | ORACLE_TESTED | IMPLEMENTED        | explicit lookup                                                                                                                                             |
|   8 | Nguyệt Hại / 月害             | ORACLE_TESTED | IMPLEMENTED        | Lục Hại                                                                                                                                                     |
|   9 | Đại Thời / 大時〈大敗、咸池〉 | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  10 | Du Họa / 遊禍                 | ORACLE_TESTED | IMPLEMENTED        | Việt p499 + Hán `WYG_006-22b..23a`; Cầu phúc prerequisite                                                                                                   |
|  11 | Thiên Lại / 天吏〈致死〉      | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  12 | Lục Hợp / 六合〈無翹〉        | ORACLE_TESTED | IMPLEMENTED        | sách bác kiêng cưới theo tên Vô Kiều                                                                                                                        |
|  13 | Binh Cát / 兵吉               | ORACLE_TESTED | Q11_SOURCE_3_YI    | [Q6 Hán/Việt 12 tháng × 4 Chi](d4-q6-binh-cat-four-branches-three-military-yi.md), chỉ Nghi §§20/21/22, không phải bộ chọn ngày quân sự                     |
|  14 | Ngũ Phú / 五富                | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  15 | Thiên Thương / 天倉           | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  16 | Thiên Tặc / 天賊              | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  17 | Yếu An / 要安                 | COMPARED      | OUT_OF_SCOPE       | monthly factor; không có dependency trong 38 vertical hiện tại                                                                                              |
|  18 | Ngọc Vũ / 玉宇                | COMPARED      | OUT_OF_SCOPE       | Việt p513; monthly factor                                                                                                                                   |
|  19 | Kim Đường / 金堂              | COMPARED      | OUT_OF_SCOPE       | monthly factor                                                                                                                                              |
|  20 | Kính An / 敬安                | COMPARED      | OUT_OF_SCOPE       | Việt p515; monthly factor                                                                                                                                   |
|  21 | Phổ Hộ / 普護                 | ORACLE_TESTED | IMPLEMENTED        | Việt p516 “Phả Hộ” + Hán `WYG_006-39b..40a`; Tế tự prerequisite                                                                                             |
|  22 | Phúc Sinh / 福生              | ORACLE_TESTED | IMPLEMENTED        | Việt p517 + Hán `WYG_006-40b..41a`; Tế tự prerequisite                                                                                                      |
|  23 | Thánh Tâm / 聖心              | ORACLE_TESTED | IMPLEMENTED        | Việt p518 + Hán `WYG_006-41b..42a`; Tế tự prerequisite                                                                                                      |
|  24 | Ích Hậu / 益後                | ORACLE_TESTED | IMPLEMENTED        | Việt p520 + Hán `WYG_006-43b..44a`; Tế tự prerequisite                                                                                                      |
|  25 | Tục Thế / 續世〈血忌〉        | ORACLE_TESTED | IMPLEMENTED        | Việt p522 + Hán `WYG_006-44b..45a`; không suy Huyết Kị thành alias                                                                                          |
|  26 | Cửu Thần Tổng Luận / 九神總論 | COMPARED      | META               | đoạn luận chung Yếu An→Tục Thế, không phải factor thứ mười                                                                                                  |
|  27 | Dương Đức / 陽徳              | ORACLE_TESTED | IMPLEMENTED        | [Việt p527/Hán WYG_006-48b](d4-q6-yang-yin-virtue-original-oracles.md); Càn Nạp Giáp 12 tháng→chi ngày                                                      |
|  28 | Âm Đức / 隂徳                 | ORACLE_TESTED | IMPLEMENTED        | [Việt p529/Hán WYG_006-49b](d4-q6-yang-yin-virtue-original-oracles.md); Khôn Nạp Giáp 12 tháng→chi ngày                                                     |
|  29 | Thiên Mã / 天馬               | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  30 | Binh Cấm / 兵禁               | ORACLE_TESTED | Q11_SOURCE_3_JI    | [Q6 sáu dương Chi nghịch hành, Q10 Kị không bị Đức Hợp/Xá/Nguyện giải](d4-q6-binh-cam-q10-still-ji-with-virtue-no-date-verdict.md); không phán ngày quân sự |
|  31 | Địa Nang / 地囊               | ORACLE_TESTED | IMPLEMENTED        | dùng bảng đính chính, không dùng 歴例 sai 23/48 chữ                                                                                                         |
|  32 | Thổ Phù / 土符                | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  33 | Đại Sát / 大煞                | ORACLE_TESTED | Q11_SOURCE_3_JI    | [Q6 12 tháng×1 Chi và Q10 Đức Hợp vẫn Kị; Xá/Nguyện không thể cùng, bỏ Kị dân sự cũ](d4-q6-dai-sat-q10-virtue-still-ji-no-xa-nguyen.md)                     |
|  34 | Quy Kị / 歸忌                 | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle; sách bác mở rộng kị cưới                                                                                                              |
|  35 | Vãng Vong / 往亡              | ORACLE_TESTED | IMPLEMENTED        | Q6 production oracle                                                                                                                                        |
|  36 | Khí Vãng Vong / 氣往亡        | COMPARED      | OUT_OF_SCOPE       | offset ngày sau 12 tiết; Việt p553–555; không có exact Q11 dependency hiện tại                                                                              |
|  37 | Thượng Sóc / 上朔             | ORACLE_TESTED | IMPLEMENTED_FACTOR | Can năm đã đi vào factor context; lookup 10 Can năm → Can Chi ngày                                                                                          |
|  38 | Phản Chi / 反支               | ORACLE_TESTED | IMPLEMENTED_FACTOR | dùng chi ngày sóc + ngày âm 1..6 từ astronomical new-moon civil date                                                                                        |
|  39 | Tứ Ly / 四離; Tứ Tuyệt / 四絶 | ORACLE_TESTED | IMPLEMENTED        | Việt p560 + Hán Q6/Q9; ngày dân sự trước phân/chí và tứ lập                                                                                                 |
|  40 | Ngày Nguyệt Kị / 月忌日       | ORACLE_TESTED | IMPLEMENTED_FACTOR | mồng 5/14/23 từ lunar-day primitive; không blanket veto                                                                                                     |

## Các công thức đã khóa nhưng chưa production

### Lâm Nhật

[Đã khóa **12×60 tháng tiết khí–Can Chi** Hán WYG_006-6b..7a và Việt Tập I p479–480](d4-q6-lam-nhat-author-corrected-four-q11-yi.md). Đây là **một evaluator nguồn gốc** dùng trong bốn mệnh đề Nghi Q11 §§4/5/23/24, không tạo factor legacy hoặc phô chú Q10. Chính tác giả bác quan niệm lịch cũ cho Lâm Nhật là Kị vào dân/kiện tụng. Giao tiết đổi tháng vẫn UNKNOWN, Q10 0/31 full-day oracle.

### Du Họa

`正月起巳逆行四孟`: Giêng khởi Tỵ, nghịch bốn mạnh. Exact Việt p.499 và Hán `WYG_006-22b..23a` khớp; production map lặp `Tỵ → Dần → Hợi → Thân` theo 12 tháng. Cầu phúc tạo dependency trực tiếp lên factor này.

### Nhóm Cửu Thần

Yếu An, Ngọc Vũ, Kim Đường, Kính An, Phổ Hộ, Phúc Sinh, Thánh Tâm, Ích Hậu, Tục Thế đều có lịch lệ tháng→chi rõ. `九神總論` là phần luận chung, không phải calculator riêng.

Phổ Hộ, Phúc Sinh, Thánh Tâm, Ích Hậu và Tục Thế đã production vì trở thành prerequisite trực tiếp của Tế tự. Exact Việt đã mở p516, p517, p518, p520, p522 và Hán Q6 khớp từng bảng. Yếu An/Ngọc Vũ/Kim Đường/Kính An vẫn out-of-scope current activity dependencies. `續世〈血忌〉` ở mục lục không được dùng để suy Huyết Kị là alias của Tục Thế; body Q6 đang source-lock Tục Thế như một cát thần riêng.

### Dương Đức / Âm Đức

Hai yếu tố nay đã có **oracle ngày nguyên bản song chứng** và trở thành hai Nghi riêng của Q11 §§11/14. [Chi tiết 720 tổ hợp độc lập](d4-q6-yang-yin-virtue-original-oracles.md). Không dùng bí danh Thiên Đức/Nguyệt Đức; cả ngày giao tiết vẫn UNKNOWN, và §§11/14 còn bảy Nghi khác chưa đủ oracle.

### Khí Vãng Vong

Nguồn khóa các offset tính từ ngày giao tiết:

- Lập Xuân +7; Kinh Trập +14; Thanh Minh +21;
- Lập Hạ +8; Mang Chủng +16; Tiểu Thử +24;
- Lập Thu +9; Bạch Lộ +18; Hàn Lộ +27;
- Lập Đông +10; Đại Tuyết +20; Tiểu Hàn +30.

Bản Việt p553–555 và Hán `WYG_006-67b..69a` khớp. Có thể xây từ solar-term instant, nhưng không có current Q11 dependency.

### Thượng Sóc

Q9/Hán khóa theo Can năm:

- Giáp→Quý Hợi; Ất→Kỷ Tỵ; Bính→Ất Hợi; Đinh→Tân Tỵ; Mậu→Đinh Hợi;
- Kỷ→Quý Tỵ; Canh→Kỷ Hợi; Tân→Ất Tỵ; Nhâm→Tân Hợi; Quý→Đinh Tỵ.

Bản Việt p556–557 khớp đồ hình. Production factor context hiện mang Can Chi năm theo Lập Xuân; `THUONG_SOC` được emit trực tiếp từ mapping này.

### Phản Chi

Nguồn dùng **chi của ngày sóc** làm gốc:

- Tuất/Hợi sóc → mồng 1;
- Thân/Dậu → mồng 2;
- Ngọ/Mùi → mồng 3;
- Thìn/Tỵ → mồng 4;
- Dần/Mão → mồng 5;
- Tý/Sửu → mồng 6.

Bản Việt p558–559 và Hán `WYG_006-72b..73a` khớp. Calendar nay có astronomical new-moon primitive và lấy **ngày dân sự địa phương chứa sóc** làm mồng 1, nên `PHAN_CHI` đã được emit an toàn.

### Tứ Ly / Tứ Tuyệt

- Tứ Ly: ngày trước Đông Chí, Hạ Chí, Xuân Phân, Thu Phân.
- Tứ Tuyệt: ngày trước Lập Xuân, Lập Hạ, Lập Thu, Lập Đông.

Việt p560 và Hán `WYG_006-74a..74b`, Q9 `WYG_009-34a` khớp. Production tính theo **ngày dân sự địa phương ngay trước ngày chứa instant tiết khí**, không lấy phép “instant - 24 giờ”. Đây là prerequisite trực tiếp cho Cầu phúc qua Q10 `上朔・四離・四絶・晦日`.

### Ngày Nguyệt Kị

Bản Việt p562–563 và Hán `WYG_006-74b..76a` cùng ghi tục lấy **mồng 5, 14, 23 âm lịch**. `NGUYET_KY` nay được emit từ lunar-day primitive nhưng vẫn chỉ là factor/source marker; không tự trở thành blanket veto.

## Product policy

- 29 factor Q6 hiện production-computable và có oracle/test độc lập, gồm cả Phổ Hộ, Phúc Sinh, Thánh Tâm, Ích Hậu, Tục Thế và Thượng Sóc/Phản Chi/Nguyệt Kị.
- Ba factor mới chỉ đi vào factor engine; không tự thay đổi 7 activity vertical nếu exact Q11/Q10 không dùng chúng.
- Không thêm các mục còn lại vào activity scoring nếu exact Q11/Q10 không cần.
- `OUT_OF_SCOPE` nghĩa là công thức đã hiểu nhưng không thuộc current product claim, không phải “không tồn tại”.
- `BLOCKED_*` nghĩa là source đã đủ nhưng current calendar/context contract chưa đủ input.
- Nếu mở activity mới trong Q11 và activity đó gọi một mục Q6 đang out-of-scope, mở research/implementation riêng và dùng công thức đã khóa ở note này.

## Kết luận

**Quyển 6 đã inventory đủ 40/40 mục.** 29 factor hiện production-computable/Hán-oracle; phần còn lại có trạng thái explicit. Thượng Sóc/Phản Chi/Nguyệt Kị không còn blocker calendar/context.

### Binh Cát / 兵吉 — có phép nguồn, chưa có verdict quân sự

[Việt I in504–505/PDF511–512, Hán WYG_006-28b..29a](d4-q6-binh-cat-four-branches-three-military-yi.md) khóa **12 bảng tháng × 4 Chi ngày** và lời `按` Thái Dương sau bốn vị trí. Chỉ ba lá Nghi nguyên gốc Q11 §§20/21/22 được đối chiếu; các thần Binh Phúc/Binh Bảo, quân địch, Kị quân sự và Q10 cân Nên/Kị vẫn chặn. Hệ thống không chọn ngày xuất quân.

### Binh Cấm 兵禁 — ba Kị Q11 và nguyên tắc Q10 không xóa Kị

[Việt Tập I Quyển 6 in534–535/PDF541–542, Quyển 10 in821/PDF828, Hán WYG_006-52b..53a & 010-62b](d4-q6-binh-cam-q10-still-ji-with-virtue-no-date-verdict.md) xác minh sáu Chi dương nghịch hành lặp hai lần trong 12 tháng, ba Kị §§20/21/22; Q10 ghi **gặp Đức Hợp/Xá/Nguyện vẫn phải Kị**. Cấm nhập nhằng Đại Sát với Binh Cấm. Giao Jie UNKNOWN, thiếu ngày/việc vẫn không được quyền chọn ngày Q10.

### Đại Sát 大煞 — CHỈ ba Kị quân sự, Q10 tác giả bác Kị dân sự cũ

[Hán Q6 WYG_006-61b..62a, Q10 WYG_010-62b..63a; Việt I Q6 in545–546 và Q10 in821](d4-q6-dai-sat-q10-virtue-still-ji-no-xa-nguyen.md) chứng **12 tháng ×1 Chi ngày**, giới hạn Kị §§20/21/22. **Đức Hợp vẫn Kị**, Xá/Nguyện **không thể cùng** Đại Sát, khác Binh Cấm. Tác giả xóa Kị dân sự rộng trích lịch cũ (nạp tài, dựng cột, lên xà). Không hề mở chọn ngày quân sự hoặc Q10 full-day.
