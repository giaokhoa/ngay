# D4 — Q10 PC18: Giá thú, sáu việc liên đới và ba lớp ngoại lệ chưa có phép cân

**Đối chiếu 30/11/2026 từ _Hiệp Kỷ Biện Phương Thư_.**

## 1. Khoản PC18, không phải đảo chiều của PC17

Nguồn Q10: **Hán WYG_010-75a–75b**, Việt **Tập I p836**.
Nguyên văn Hán:

> 凡吉凶相抵不註忌嫁娶亦不註忌冠帶結婚姻納采問名進人口般移安牀如遇徳猶忌之日則仍註忌遇不將而不註忌嫁娶者亦仍註忌遇亥日厭對八專四忌四窮而仍註忌嫁娶者止註所忌之事其不忌者仍不註忌

Khi **吉凶相抵** và có phép **không chú Kị 嫁娶**
(§27 Giá thú), văn bản còn nói đến sáu việc:
**§18 冠帶, §25 結婚姻, §26 納采問名,
§28 進人口, §29 般移, §31 安牀**.
Đây là một nguồn §27 và sáu đích riêng,
KHÔNG phải phép đảo chiều của PC17 (§25
Kết hôn nhân → bốn việc).

PC18 đồng thời có ba điều khoản phải phân biệt:

- **如遇徳猶忌之日則仍註忌**: nếu thuộc
  ngày Đức vẫn Kị thì phải ghi Kị;
  hiện chưa có chứng nhận day-oracle cuối.
- **遇不將而不註忌嫁娶者亦仍註忌**:
  dù có 不將/Bất Tương, không được tự suy
  kết quả đã cân thành miễn Kị; giữ đúng
  nguyên câu và chưa cấp quyền lược/ghi.
- **遇亥日厭對八專四忌四窮而仍註忌嫁娶者
  止註所忌之事其不忌者仍不註忌**:
  văn bản nêu **năm toán hạng Kị gốc**
  ngày Hợi 亥日, Yếm Đối 厭對, Bát Chuyên
  八專, Tứ Kị 四忌, Tứ Cùng 四窮.
  Không mặc định nhóm là phép AND/OR
  hoặc gán một Kị gốc cho tất cả sáu việc.
  Những việc thật sự Kị vẫn phải được
  cân và nhận diện từng việc.

## 2. Bảy mục gốc Quyển 11

| Q11               | Hán WYG_011 | Việt Tập I | Nghi gốc | Kị gốc |
| ----------------- | ----------- | ---------- | -------: | -----: |
| §18 冠帶          | 11a         | 848        |        1 |     13 |
| §25 結婚姻        | 13a         | 850        |       14 |     20 |
| §26 納采問名      | 13b         | 851        |       12 |     20 |
| **§27 嫁娶**      | **14a**     | **851**    |   **10** | **20** |
| §28 進人口        | 14a         | 851        |        7 |     17 |
| §29 般移(移徙同/) | 14b         | 852        |       14 |     15 |
| §31 安牀          | 15a         | 852        |        1 |     14 |

Phải giữ riêng sai khác bản Việt thêm Kị
Bế vào §18, **không chế thành Kị nguyên Hán**.
§27 có Nghi **不將**, tra **cặp Can Chi theo
tháng** Quyển 4, không là một ngày tốt do
một Chi đơn lẻ. §27 Kị **亥日** là Chi ngày
cố định; khi giao Jie vẫn đọc đúng/không khớp
ngày Hợi, dù Kị theo tháng còn UNKNOWN.
§29 Dịch Mã 驛馬 khác Thiên Mã 天馬.
§31 Kị 申日 cũng là ngày Chi cố định.

## 3. Tích hợp kiểm toán, chưa phô chú

Module q10-pc18-wedding-exception-source-day.ts
chỉ đọc **một kernel chứng cứ Q10/Q11**:
bảy chứng nhận nguyên văn, mệnh đề Q11
**10 Nghi/20 Kị** §27, kết quả **năm
Kị nguồn** và một Nghi Bất Tương nguồn.
Giữ sự khác nhau giữa _Kị gốc khớp_
và _Kị còn được ghi sau cân_.

Không điền PC18 vào graph shadow PC17/20
và không bật runtime. Thiếu oracle
吉凶相抵, 遇徳猶忌, 不將 và phép
giới hạn từng việc bị Kị:
duocPhepBoChuKy=false,
duocKetLuanNgay=false trên mọi ngày.

Test **12 tháng×60 Can Chi**, **365 ngày
dân sự 2026**, **12 Jie×3 múi giờ IANA**,
chống giả trang, số Nghi/Kị, thứ tự token,
alias 般移/移徙, ngày Hợi, ngoại lệ và
quyền lược Kị; **1 factor pass/ngày**.
Không thêm rule production/chọn ngày,
Q10 vẫn **0/31** hợp đồng đầy đủ.
