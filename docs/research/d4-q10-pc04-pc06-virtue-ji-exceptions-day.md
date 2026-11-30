# D4 — Q10 PC04–06: ngoại lệ giữ Kị và tám việc có cát thần (chỉ chứng cứ nguồn)

**Nguồn:** _Hiệp Kỷ Biện Phương Thư_, Quyển 10 鋪註條例,
**Hán WYG_010-73b–74a**, Việt Tập I **trang in 835**.

## Ba khoản không cùng tiền đề

- **PC04** Hán 凡吉足勝凶從宜不從忌者如遇徳猶忌之事則仍註忌:
  trường hợp **cát đủ thắng hung theo Nên không theo Kị**,
  gặp một **việc Đức vẫn Kị** thì tiếp tục ghi Kị.
  Không phải hễ có Thiên Đức là thắng mọi Kị.
- **PC05** Hán 凡吉凶相抵不註宜亦不註忌者如遇徳猶忌之事則仍註忌:
  trường hợp **cát–hung cân, không ghi cả Nên lẫn Kị**,
  nhưng **Đức vẫn Kị** được giữ Kị. Đây là tiền đề
  khác PC04.
- **PC06** Hán 凡徳合赦願月恩四相時徳等日不註忌進人口安牀經絡醖釀開市立劵交易納財開倉庫出貨財如遇徳猶忌及從忌不從宜之日則仍註忌:
  ngày đủ điều kiện **徳合赦願月恩四相時徳等日**
  có quy tắc không ghi Kị cho **đúng tám việc**
  gốc Q11, nhưng phải giữ Kị nếu **遇徳猶忌**
  hoặc **從忌不從宜**. Không suy bằng phép OR
  tùy tiện từ tên các cát thần, cũng không bỏ
  các Kị dương tính gốc mà chưa được cân.

## Tám việc PC06 và chứng nhận toàn văn Quyển 11

| Q11              | Hán WYG_011 | Việt T1 | Nghi |  Kị | Điểm cần phân biệt                             |
| ---------------- | ----------- | ------- | ---: | --: | ---------------------------------------------- |
| §28 進人口       | 14a         | 851     |    7 |  17 | 進人口 khác 婚姻/嫁娶                          |
| §31 安牀         | 15a         | 852     |    1 |  14 | Kị 申日 theo Chi ngày                          |
| §49 經絡         | 19b         | 856     |    5 |  11 | Kị 庚日 theo Can ngày                          |
| §50 醞釀         | 20a         | 857     |    4 |  11 | Kị 辛日; Q10 viết dị tự **醖釀**               |
| §51 開市         | 20a         | 857     |    6 |  19 | Không nhập PC22/23 thành việc mới              |
| §52 立劵交易     | 20b         | 857     |    7 |  19 | Giữ đúng tên Q11                               |
| §53 納財         | 20b         | 857     |   12 |  16 | Nghi 母倉 Q5 土王後 chưa đủ oracle             |
| §54 開倉庫出貨財 | 21a         | 858     |    5 |  23 | Kị 甲日 theo Can ngày; riêng PC23 Việt bị lược |

Đây là **tám heading Hán nguồn**, không phải
danh sách tám Kị đã được phép lược.
Chữ 醖釀 trong Q10 và 醞釀 trong Q11 có
bằng chứng khác hình chữ, nhưng chỉ chung
một mục Q11 §50; không tạo việc thứ chín.
Các Kị theo **Can/Chi cố định** được đọc
true/false ngay cả ngày giao Jie; các mệnh
đề theo tháng có thể vẫn UNKNOWN.

## Cổng chứng cứ ngày và phép thử

Module q10-pc04-pc06-exception-source-day.ts
đối chiếu nguyên văn ba khoản Q10, Hán và Việt,
kiểm thứ tự **tám mục §28/31/49/50/51/52/53/54**
và trích nguyên các token Nghi/Kị từ **một**
kernel ngày Q10/Q11, không tính thần sát lần hai.
Nguồn PC04–PC06 chưa có oracle cuối về
**吉足勝凶**, **吉凶相抵**, **徳猶忌**,
**從忌不從宜**, hoặc phạm vi chính xác
các ngày cát của PC06. Do vậy:
duocPhepBoChuKy=false, duocKetLuanNgay=false.

Regression **12 tháng ×60 Can Chi**, **365 ngày
dân sự thực năm 2026**, **12 Jie ×3 múi giờ IANA**,
chống giả Hán/Việt, dị tự, số Nghi/Kị, Canh/Tân/
Giáp/Thân ngày cố định và quyền bỏ Kị giả.
Đây là source-only bridge, không thay 765
production rules, không cấp lịch tốt/xấu;
**Q10 vẫn 0/31** khoản có phép cân và ngoại lệ
đủ chứng nhận để phát kết luận ngày cuối.
