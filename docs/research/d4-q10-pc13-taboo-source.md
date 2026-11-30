# D4 Q10 PC13 — Kị chiêu hiền → lược Nên phong chức, cử chính trực

**Nguồn đọc trực tiếp 29/11/2026.**

- Việt **Tập I, trang in 836** (PDF trang 843), trong _Điều lệ phụ chú_:
  “Phàm kị ra lệnh cho công khanh, chiêu hiền, không chú nên thi
  ân phong chức, cử người chính trực, nhận phong chức nối tước vị.”
- Hán bản pinned `KR3g0051_010.txt`,
  `WYG_010-74b`, khoản **PC13**:
  `凡忌詔命公卿招賢不註宜施恩封拜舉正直襲爵受封`.
- Thân **Q11 用事** (Hán WYG_011):
  `SECTION_09 詔命公卿招賢`, `SECTION_08 施恩封拜(襲爵受封同/)`,
  `SECTION_10 舉正直` (8a–8b).
  Tên trong ngoặc ở §8 là alias **trong sách**, không phải một
  mục thứ 74.

**Hành vi đã source-lock ở mức đoạn điều lệ:** khi §9
đã có dữ kiện Kị gốc **và còn đang chú Kị**, đồng thời §8/§10
có Nên gốc và còn chú Nên, thì **chỉ bỏ chữ Nên trên dòng lịch** ở
§8/§10. Bản ghi `coNenGoc`, `coKyGoc` bất biến;
không thay đổi xếp hạng ngày, không suy ngược từ §8/§10 sang §9.

Đã thêm vào **cùng** `QUAN_HE_CHAN_NEN_Q10` của
`q10-annotation-priority-proof.ts`, và được `unified-shadow`
dùng không cần tạo một activity/evaluator/endpoint riêng.
Khác PC07/10, PC13 **không đòi cờ trigger ngày riêng**:
điều kiện duy nhất trong khoản là **Kị của §9 đã xác minh**.
Không có §9 trong input: không tự tạo trace Kị thiếu nguồn.
Có §9 mà §8/§10 chưa kiểm: để nguyên và ghi trace thiếu.

**PC14 không được suy là chiều đảo tự động.** Nguyên văn
`凡忌施恩封拜舉正直襲爵受封亦不註宜詔命公卿招賢`
liệt kê nhiều việc Kị. Bản shadow sau đó chỉ chấp nhận **giao của
hai điều kiện Kị đã xác minh** ở §8/§10, không tự quyết định
OR/AND hay thêm mục thứ ba cho alias `襲爵受封`;
xem [scope PC14 hẹp](d4-q10-pc14-conservative-intersection.md).

Kiểm thử đoạn Hán + hai chiều semantic negative,
5 tests mới. Đây là **shadow trên synthetic inputs**, không
phải independently verified date/factor oracle. Chưa nối
API `/calendar`, `/date-selection` hay nâng source-admission
lên `DA_TEST_ORACLE`.

Xem [toàn bộ 31 khoản Q10](d1-q10-pho-chu-clause-matrix.md),
[phô chú shadow chung](d4-unified-annotation-shadow.md)
và [Q11 source 73 sections](d1-q11-73-han-source-index.md).

## Bridge nguyên văn theo ngày — 30/11/2026

Module q10-pc13-pc14-administrative-source-day.ts kiểm lại
hai bản Q10 **PC13** và **PC14**, Hán WYG_010-74b/Việt T1 p836
với ba chứng nhận toàn văn Q11 gốc:

- **§8 施恩封拜(襲爵受封同/)**: Hán 8a, Việt T1 p846/PDF853,
  **15 Nghi** gồm một chú phạm vi 官日守日相日止宜襲爵受封 chưa phân giải,
  và **13 Kị**.
- **§9 詔命公卿招賢**: Hán 8a, Việt T1 p846,
  **10 mệnh đề Nghi**, trong đó một câu kết hợp
  又月恩四相時徳吉期天喜與驛馬天馬併者 chưa phân giải;
  **14 Kị**, cuối cùng 往亡.
- **§10 舉正直**: Hán 8b, Việt T1 p846,
  **14 Nghi/13 Kị**.

Quan hệ nguồn **PC13** có hướng §9 Kị → không ghi Nên §8/§10;
không yêu cầu thêm một trigger Chi ngày độc lập.
**PC14** là chiều khác: từ §8 và §10 Kị sang §9 Nên.
Trong shadow chỉ nhận **giao của hai Kị đã được phép chú
sau cân cát–hung**, không suy OR hoặc thêm một việc nguồn từ
alias 襲爵受封 vốn thuộc §8.

Kernel chứng cứ ngày chỉ trích từng token Kị Q11,
trạng thái khớp, không khớp hay UNKNOWN và số token
có thể đọc; so sánh lại đúng chuỗi 13–14–13 token,
trang Việt/Hán và hai chú Nghi chưa khóa.
Đây **không phải** thông tin các Kị đã được phép chú,
nên duocPhepBoChuNen=false và kết luận ngày=false;
khả năng giao hai Kị còn
CHUA_CO_ORACLE_CAN_CAT_HUNG_Q10.

Test **12 tháng ×60 Can Chi**, **365 ngày thực năm 2026**,
**12 Jie ×3 múi giờ IANA**, từ chối giả nguồn,
trang Hán/Việt, alias, token Kị và quyền lược Nên.
Một lần tính thần sát/ngày; không tăng quyền phô chú
Q10 (vẫn **0/31**) hay kết luận tốt/xấu.
