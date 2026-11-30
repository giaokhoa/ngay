# D7 — Quyển 2, Hai mươi tư phương vị: nền sơn–hướng chưa phải tuyển trạch

**Đối chiếu ngày 30/11/2026, trạng thái: VIET_PAGE_VERIFIED /
HAN_PAIR_BY_PAIR_PENDING / SOURCE_ONLY.**

## Trang nguồn gốc đã trực tiếp mở

PDF Tập I do người dùng cung cấp, **PDF trang 148**, **trang
in 147** (mục Quyển 2, Hai mươi tư phương vị) có **đồ hình
24 ô sơn**, giải thích quẻ bốn, thiên can tám, địa chi mười
hai và nói rõ **Tý sơn thì Ngọ hướng, Ngọ sơn thì Tý hướng,
Nhâm sơn thì Bính hướng, Bính sơn thì Nhâm hướng**.

Trang này đủ làm bằng chứng cho tính chất **sơn–hướng đối
vị** trong đồ hình. Không được suy ra một phương là tốt/xấu
chung cho ngày, cũng không lấy tọa độ địa lý người dùng
làm hướng của công trình.

Thứ tự vòng của hình, bắt đầu ở Tý và theo phần liền kề
Quý/Sửu/Cấn/Dần/Giáp ở hình: 子 癸 丑 艮 寅 甲 卯 乙
辰 巽 巳 丙 午 丁 未 坤 申 庚 酉 辛 戌 乾 亥 壬.
Mỗi cặp cách nhau **12 ô** là sơn/hướng đối vị.
Giữ riêng 4 duy 乾坤艮巽, 8 thiên can không có 戊己,
và 12 địa chi.

## Hợp đồng hẹp

Module apps/api/src/spatial/q2-24-mountain-context.ts
làm **kiểu dữ liệu không gian mới**, không thêm MaYeuTo
thần sát ngày hoặc 73 evaluator Dụng sự:

- Nhận sonToa, huongDoi, phuongTacDong theo chữ Hán
  chính xác của 24 ô nguồn; xác định hướng đối,
  từ chối hai ô không đối hoặc chữ không tồn tại.
- Vẫn giữ phuongTacDong **riêng** sơn/hướng; có phương
  tác động nhưng không có sơn/hướng thì chỉ ghi
  trạng thái THIEU_SON_HUONG.
- Nếu thiếu ngữ cảnh, giữ null, không tự bịa cung
  hoặc hướng. Không dùng ngày sinh, địa chỉ hay
  hệ tọa độ/vĩ độ để suy la bàn.
- doLaBan vẫn CHUA_CO_ORACLE_DO_LA_BAN_Q2. Không
  gán kinh độ, vĩ độ, góc la bàn hay khoảng 15 độ
  khi chưa có nguồn để khóa phép đo và quy ước.
- duocPhepKetLuanPhuong=false, duocKetLuanNgay=false
  với tất cả 24 sơn và mọi kiểu input.

**Giới hạn nguồn Hán:** mục Hán Quyển 2
二十四方位 (WYG_002) đã được inventory, nhưng
**chưa đối chiếu độc lập từng cặp từ nguyên văn Hán** trong
PR này. Vì vậy trạng thái được ghi rõ
Q2_HAN_CHUA_DOI_CHIEU_CHUAN_HOA_TUNG_CAP; không
gắn cờ source-complete hoặc annual/spatial oracle.

## Test và blocker của D7 Gate

6 bài kiểm tra 24 ô, 12 cặp đối vị (nhất là
Tý–Ngọ và Nhâm–Bính đã ghi rõ trong Việt p147),
4+8+12 danh tính, từ chối giả chữ/đảo cặp, ngữ cảnh
trống/phương tác động riêng, không suy DOB/giờ/ngày.
Không thêm rule production.

Đây chỉ là tiền đề **Q2**. D7 Gate vẫn CHƯA ĐẠT:
cần hệ độ la bàn đúng nguồn, Q3 niên/phương, Q8
phi cung/cửu cung, Q14–19, Q32, Q33–34 và case
độc lập đã xác minh. Không tuyển trạch công trình
khi thiếu hướng hoặc phép can–hung.

**Tiếp nối ngày 30/11:** [Đối chiếu Hán–Việt tám cung/24 sơn](d7-q2-eight-palaces-dual-original.md)
đã pin tệp Hán WYG_002-2b..3a và kiểm 8 nhóm ba sơn
cùng quan hệ đối hướng; sai khác chữ Hán 戊巳
và Việt Mậu Kỷ giữ nguyên. Phạm vi nguồn đã nâng
ở **PR tiếp nối**, nhưng các hạn chế la bàn/cát–hung,
Q3/Q8/Q14–19/Q32–34 và D7 gate vẫn giữ nguyên.
