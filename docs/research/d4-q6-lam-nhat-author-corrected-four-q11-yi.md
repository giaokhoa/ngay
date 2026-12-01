# D4 Q6 臨日 / Lâm Nhật — bảng 12 tháng nguồn gốc, phân biệt cát ngày với Kị lịch cũ

**Đọc ảnh trực tiếp ngày 01/12/2026:** _Hiệp Kỷ Biện Phương Thư_ bản Việt Tập I, Quyển 6, **trang in 479–480 / PDF 486–487**; Hán _欽定協紀辨方書_ **Quyển 6 WYG_006-6b..7a**, Kanripo revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, `KR3g0051_006.txt` SHA256 `f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a` (tệp nguồn gốc 43.966 byte đã bổ sung và pin trong repo, không sửa lại bản Hán). Cùng đối chiếu Hán **Quyển 10 WYG_010-15b..16a**, chỉ liệt kê phạm vi Nghi của 臨日, **không** cung cấp phép cân Q10 đủ ngày.

## Bảng gốc theo **12 tháng tiết khí**, không phải Can Chi âm lịch chọn tùy ý

Chép độc lập từ hình vòng và câu **“Lịch lệ”** tại Việt p479, tương ứng Hán `歴例曰臨日者正月午二月亥三月申四月丑五月戌六月夘七月子八月巳九月寅十月未十一月辰十二月酉`. Giữ chữ **`夘`** của Kanripo; không sửa lặng lẽ thành `卯` trong quote.

| Tháng tiết khí / Chi tháng | Lâm Nhật Chi ngày | Chữ Hán tháng |
| -------------------------- | ----------------- | ------------- |
| Giêng / Dần                | Ngọ               | `正月午`      |
| Hai / Mão                  | Hợi               | `二月亥`      |
| Ba / Thìn                  | Thân              | `三月申`      |
| Tư / Tỵ                    | Sửu               | `四月丑`      |
| Năm / Ngọ                  | Tuất              | `五月戌`      |
| Sáu / Mùi                  | Mão               | `六月夘`      |
| Bảy / Thân                 | Tý                | `七月子`      |
| Tám / Dậu                  | Tỵ                | `八月巳`      |
| Chín / Tuất                | Dần               | `九月寅`      |
| Mười / Hợi                 | Mùi               | `十月未`      |
| Mười một / Tý              | Thìn              | `十一月辰`    |
| Chạp / Sửu                 | Dậu               | `十二月酉`    |

**Cảnh báo tên trùng:** “Khu yếu lịch” (`樞要歴曰`) cổ từng viết `其日忌臨民訴訟` (Kị vào dân, kiện tụng). Nhưng lời **`按` của chính tác giả** Hán Q6 WYG_006-7a viết `是宜為臨民受訟之吉占乃樞要歴以為忌者蓋誤也`. Bản Việt trang 480 mục **THÍCH Ý** bác cách nói “Lâm nhật là Kị”: phải theo hiệu đính của chính Hiệp Kỷ, **không** lấy lời trích lịch cổ làm nguyên quy tắc Kị. Lâm Nhật được liệt kê riêng ở **Nghi** nguyên văn Q11, không phải tự động cho mọi việc hay mọi ngày là tốt.

## Áp dụng chỉ vào bốn **lá Nghi Q11** có đúng chữ 臨日

- **§4 上冊進表章(上冊受封同/)**, Việt I p845/Hán WYG_011-6b; **§5 上表章**, Việt I p845/Hán WYG_011-7a.
- **§23 上官赴任**, **§24 臨政親民**, Việt I p850/Hán WYG_011-12b. Giữ riêng **官日 Quan nhật**, **守日 Thủ nhật**, **相日 Tướng nhật** Q5: bốn danh tính không phải tên khác của nhau, không mượn bảng Mão/Ngọ/Dậu/Tý, Thìn/Mùi/Tuất/Sửu hoặc Tị/Thân/Hợi/Dần để thay Lâm Nhật.

Hàm **`doiChieuLamNhatNguonQ6`** chỉ đọc `chiThangTheoTiet`, `canChiNgay.chi`, cờ _không đổi tháng tiết khí trong toàn ngày dân sự_ từ **chính bundle Q10/Q11 có một lần tính factor**. Nếu đang giao Jie đổi Chi tháng, hoặc thiếu ngữ cảnh, trả `CHUA_DU_CHUNG_CU`; không lấy Chi tháng ở giữa trưa làm cả ngày. Không thêm `MaYeuTo` legacy, không thêm engine ngày, không sửa Q10 note/balance hay xuất ngày tốt.

**Oracle độc lập:** từ ảnh scan Việt 12 dòng tháng–Chi và Hán SHA/pin, 12×60=**720 tổ hợp Can Chi** (60 positive, 660 negative), bốn mệnh đề Q11, 365 ngày thực 2026, 12 Jie×3 IANA (=**144 lá UNKNOWN Q11**), giả nguồn/chữ Hán, giả ngày, giả kết luận; kiểm HTTP chứng thư hiện có và kiểm toàn bộ source gate. Không có dự đoán theo danh sách ngày hardcode.

**Thay đổi số đo tại ngày 29/11/2026** (không giao tiết): Q11 **41/73** mục đủ _toàn bộ điều kiện nguồn_ thay vì 37/73, thiếu **20 nhóm/52 lá** thay vì 21/56. Bốn mục §4/§5/§23/§24 giờ không còn lá Lâm Nhật UNKNOWN ở ngày ổn định; vẫn UNKNOWN trong ngày giao Jie và ở các tháng thiếu phép Thiên Đức/Hợp quẻ theo nguồn. **Quan trọng: đủ nguồn Q11 không đồng nghĩa Q10 đã cân cát–hung; toàn Q10 vẫn 0/31 full-day oracle và không được khuyên một ngày nào.**
