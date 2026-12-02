# D4 — Sáu khoản Quyển 10 còn thiếu cầu nối ngày: PC01, PC23, PC28–31

**Đối chiếu 30/11/2026 với _Hiệp Kỷ Biện Phương Thư_ nguyên thư; chỉ chứng cứ nguồn, không cho phép kết luận ngày.**

## Cổng nguyên bản

Toàn bộ **31 đơn vị Điều lệ Phô chú Quyển 10** có nguyên văn
Hán WYG_010-73b..77a và được kiểm checksum trong kho nguồn.
**30 khoản** bắt đầu bằng 凡, khoản **PC31** bắt đầu bằng
二月甲戌. Bản Việt Tập I ghi các khoản trên trang in
**835–837**, ngoại trừ PC23 bị **lược hẳn**; p837 ở
mục PC23 chỉ là trang kề PC22/PC24, tuyệt đối
không phải nguồn dịch đã xác minh cho PC23.
Trong hệ thống, toàn bộ **73/73 đề mục Q11** được
chứng nhận văn bản Hán và bản Việt trong **một**
kernel ngày; điều này **không** nghĩa mọi điều kiện
mệnh đề đã có oracle cát/hung cuối.

## Sáu khoản và giới hạn biên dịch

| Khoản Q10 | Hán WYG_010 | Việt T1        | Phạm vi nguồn và trở ngại                                                                                                                                               |
| --------- | ----------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **PC01**  | 73b         | 835            | Tra Nghi/Kị **Q11 theo việc** → cân **cát–hung** → quyết định ghi Nghi/Kị **sau cân**. Không đảo thứ tự hoặc coi một token là phán quyết                                |
| **PC23**  | 76a         | **Lược khoản** | Cụm Khai thị + lập khế ước (§51/§52) → khai kho xuất hàng (§54); ngoại lệ **專忌** vẫn giữ Kị. Hán không nói đủ AND/OR để chạy; không mượn bản Việt PC22 làm chứng      |
| **PC28**  | 76b         | 837            | 四忌/Tứ Kị và 四窮/Tứ Cùng liên quan **§72 安葬**; 鳴吠 và 鳴吠對 liên quan không chú Nghi **§71 破土, §73 啓攢**; không suy phép tổ hợp hoặc xóa Nghi trên lịch        |
| **PC29**  | 76b         | 837            | 天吏 và 大時 không phải luôn luận chết/bại, nhưng gặp 四廢, 嵗薄, 逐陣 phải giữ nghĩa; thiếu oracle phân loại, không sửa Kị                                             |
| **PC30**  | 77a         | 837            | **Sai khác Việt–Hán: Hán 月厭 (Nguyệt Yếm), Việt in Nguyệt kiến**. BI_CHAN_NGUON, không có phép xóa Kị (xem [hồ sơ](d4-q10-pc30-bilingual-nguyet-kien-yem-conflict.md)) |
| **PC31**  | 77a         | 837            | Tám cặp tháng–Can Chi và câu 徳合與赦願所㑹之辰諸事不忌; cần tháng âm và chứng đan xen Đức hợp/Xá/Nguyện theo nguồn, không kết luận “mọi việc không Kị” từ chữ gốc      |

**PC23 nguyên Hán:**
凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌.
Trạng thái registry là **BI_CHAN_NGUON**,
một tham chiếu Hán; tuyệt đối không có
tham chiếu Việt giả cho câu này.

**PC31 nguyên Hán:**
二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌.
Giữ nguyên **九月辛夘** (chữ 夘) theo bản Hán; không
tự biến thành danh sách ngày Dương lịch hay cặp
Can Chi tháng tiết khí. Tám cặp là **điều kiện nguồn**,
không phải tám ngày được máy xác nhận không Kị.

## Sáu mục Q11 ghép chứng cứ

PC23: **§51 開市** (Hán 20a/Việt p857, 6 Nghi/19 Kị),
**§52 立劵交易** (20b/p857, 7/19),
**§54 開倉庫出貨財** (21a/p858, 5/23).

PC28: **§71 破土** (25a/p862, 2 Nghi/18 Kị;
có **cả** 鳴吠 và 鳴吠對),
**§72 安葬** (25b/p862, 8/16; Nghi 鳴吠,
Kị 四忌 và 四窮 riêng),
**§73 啓攢** (26a/p862, 1/14; Nghi 鳴吠對).
Kị §71 **土王用事後** chưa có oracle “sau”;
không dùng cờ Q1 “đang Thổ Vượng” để suy đúng/sai.

Module q10-remaining-source-day-bridges.ts giữ
sáu chứng thư nguồn và chống giả bản dịch/trang/token,
bắt buộc đủ 73 heading, đúng thứ tự PC01
và tám cặp PC31, không nhân bản engine Q11.
Không phát production rule từ văn bản nguồn,
không chuyển một mệnh đề Nghi/Kị gốc thành
**Nghi/Kị đã được cân**.

Bộ kiểm thử chạy **12 tháng×60 Can Chi**, **365 ngày
dân sự 2026**, **12 Jie×3 múi giờ IANA**, chặn
sai nguồn Việt/Hán, sai Kị/Nghi §71/72/73,
giả phép xóa Kị, giả kết quả PC31 hoặc lệnh
“mọi việc không Kị”; một lần tính yếu tố/ngày.

**Phân biệt hoàn tất:** Khi ghép với các cầu nối
đã có, Quyển 10 có **31/31 khoản định vị và có
chứng cứ nguồn/điều kiện giới hạn** trong cùng
bộ Q10/Q11; **0/31 hợp đồng ngày** có đủ oracle
cân cát–hung, ngoại lệ, thứ bậc ưu tiên và
ngữ cảnh để lựa chọn ngày. Đây là **source
coverage**, không phải ngày tốt/xấu được chứng nhận.
