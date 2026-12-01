# D4 — §38 針刺 (Châm cứu): văn bản gốc đã khóa, Huyết Kị chưa có oracle ngày

> **Cập nhật §47 (29/11/2026):** [Đúc đồ §47 đã khóa mười Kị nguồn Q4/Q5/Q6/Q20](d4-q11-casting-section-47.md); mốc hiện là **9/73 Q11 đủ văn bản**, **8/73 Q11 đủ điều kiện trên ngày không giao tiết**. §38 còn thiếu oracle Huyết Kị, Q10 **0/31 full-day oracle**. Các số liệu bên dưới là mốc hoàn thành trước đó.

> **Cập nhật mốc §67 (29/11/2026):** [Đi thuyền vượt sông nước §67 đã khóa đủ năm Kị Q4/Q5/Q6 và câu nguồn không có Nên](d4-q11-cross-water-section-67.md); toàn hệ thống hiện **8/73 mục đủ văn bản Việt–Hán**, **7/73 mục đủ mệnh đề Q11 trên ngày không giao tiết**. §38 vẫn thiếu Huyết Kị, Q10 **0/31 full-day oracle** không đổi. Số liệu cũ trong bài là mốc lịch sử khi hoàn thành từng mục.

> **Cập nhật sau §48 (29/11/2026):** [§48 苫蓋 đã khóa Kị 天火/午日 qua Q6 Tai Sát và Hán/Việt Q10](d4-q11-roof-cover-section-48.md), đưa mốc toàn hệ thống lên **7/73 mục đủ văn bản Việt–Hán**, **6/73 mục đủ điều kiện nguồn Q11 trên ngày không giao tiết**, nhưng **31/31 khoản Q10 vẫn chưa full-day oracle**. Số liệu cũ bên dưới là mốc khi hoàn thành riêng mục này.

> **Cập nhật cùng bước §30 (29/11/2026):** §30 遠迴 đã có thêm hợp đồng văn bản Việt–Hán và phép kiểm đủ hai Kị Q4/Q6, nâng mốc **6/73 mục đủ chữ**, **5/73 mục đủ điều kiện gốc Q11 trên ngày ổn định**. §38 trong tài liệu này **vẫn UNKNOWN do 血忌 chưa có oracle**; các con số 5/73 và 4/73 bên dưới là mốc lúc hoàn tất riêng §38. [Chi tiết §30](d4-q11-return-home-section-30.md).

**Trạng thái: 5/73 mục Q11 đã đối chiếu trọn dòng Nên/Kị hai bản, nhưng chỉ 4/73 đã đánh giá đủ mọi điều kiện Q11 trên ngày dân sự ổn định.** §38 là **mục nguồn không có vertical legacy**. Huyết Chi có oracle Q4; Huyết Kị **CHƯA CÓ** phép xác định ngày từ chứng bản được khóa. **Không có ngày được phép kết luận.**

## 1. Nguyên thư đã mở trực tiếp

- Bản Việt _Hiệp Kỷ Biện Phương Thư_, **Tập I trang in 854**: mục **CHÂM CỨU** chỉ ghi “**Kị: Huyết chi, Huyết kị**”, không có dòng Nên. Mục **CHỮA MẮT** trước đó là **§37 療目, Kị Bế nhật**, không cùng mục này.
- Bản Hán **Quyển 11 WYG_011-16b**, mục **§38 針刺**, nguyên văn `忌血支血忌`, `nenHan:null`. Lời kết chung Hán ghi `療目針刺無宜日`: cả chữa mắt và châm cứu **không có Nên nguyên thư**.
- **Quyển 4**, bản Việt Tập I **trang 329–330** (đã xem ảnh scan): **Huyết Chi / 血支** gắn **Trực Bế (閉)**, tương ứng mô tả Hán `閉日(血支)` trong Quyển 10. Trong code đã có nguồn Q4 xác minh song bản `MaYeuTo.HUYET_CHI` qua `q4-shared-position-definitions.ts`.
- **Huyết Kị / 血忌** có trong chính văn Q10 (`血忌 忌針刺`, kể cả gặp Đức/Hợp/Xá/Nguyện), và Q11 như trên. **Chưa chứng minh được bảng gốc để quyết định ngày nào mang Huyết Kị.** Tìm trong kho văn bản Hán đã ghim không tìm thấy công thức ngày của sao này từ Q4/Q5/Q6; không được coi `血忌` là `續世` (Tục Thế), Huyết Chi hoặc một tên sao được tra ở nguồn khác. **Không điền công thức từ kiến thức ngoài sách.**

## 2. Một compiler nguồn Q11 cho mục KHÔNG CÓ vertical

`q11-original-section-closure.ts` có **một hợp đồng song bản riêng cho §38**, trên cùng một chỉ mục 73 mục:

| Mệnh đề gốc                         | Phía | Phép đọc ngày                                                                                       | Trạng thái                                                           |
| ----------------------------------- | ---- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Không có dòng Nên, lời kết `無宜日` | YI   | `cacMenhDeNen=[]`, `chuHanNen=null`                                                                 | **Đủ văn bản**, không sinh Nên                                       |
| `血支` (Huyết Chi)                  | JI   | Dùng **Q4 Bế** và factor `MaYeuTo.HUYET_CHI` đã khóa Việt/Hán, đối chiếu cùng danh sách yếu tố ngày | TRUE/FALSE nếu Chi tháng không đổi trong ngày, UNKNOWN khi giao tiết |
| `血忌` (Huyết Kị)                   | JI   | `{loai:'CHUA_KHOA',maDieuKienNguon:'Q11:SECTION_38:血忌'}` trong **đại số nguồn Q10/Q11 chung**     | **Luôn UNKNOWN**, cho đến khi có oracle nguồn ngày                   |

§38 **không có** `maVerticalHienTai` trong registry gốc, `coVerticalHienTai=false`, và **không** cấp thêm một trong 38 evaluator legacy. Bộ compiler nhận **0 rule adapter** cho riêng §38; các mệnh đề được ghi nguồn trực tiếp, nên `nenCoChungCu=[]`, `kyCoChungCu=[]` khi tra một ngày. Khớp Huyết Chi được thể hiện như **điều kiện nguồn**, **không** là một raw rule thuộc vertical chưa tồn tại. 35 mục chưa có crosswalk vẫn được tính đúng là 35.

Chứng nhận phân biệt:

- `daKhoaVanBanHaiChungBan=true`: đã đối chiếu **toàn bộ chữ nguyên bản** gồm **hai tên Kị** và **không có Nên**;
- `daKhoaToanBoMucQ11TrongNgay=false` **mọi ngày**: Huyết Kị thiếu oracle, kể cả ngày không phạm Bế;
- `trangThai=CHUA_CO_ORACLE_DINH_NGAY_YEU_TO` vào ngày Chi tháng ổn định; `CHUA_DU_NGU_CANH_CA_NGAY_GIAO_TIET` vào ngày giao tiết;
- `duocKetLuanNgay=false` luôn. Q10 chưa cân mọi trường hợp.

## 3. Một nguồn, hai chiều, API/UI hiển thị trung thực

`q11-native-fact-witness.ts` giữ chứng nhận `chungNhanTronMenhDeNguon` trên **chính row §38** trong bundle Q10/Q11 chung; mọi cố gắng phát raw Nên/Kị giả ở mục không có vertical hoặc đánh dấu hoàn thành cả ngày đều bị chặn. `q10-q11-source-consistency.ts` độc lập dựng lại chứng nhận từ dữ kiện Q4 và nguyên văn §38; đối chiếu chính xác ba trạng thái, chặn giả hai chữ Kị, thiếu Kị, gán nhầm mệnh đề Nên hoặc dùng source ID sai.

- **Ngày → việc:** danh sách `mucDaKhoaTronNguonQ11` vẫn chỉ có **4 mục đầy đủ điều kiện ngày**; §38 không được thêm vào dù văn bản đã đủ.
- **Việc → các ngày:** `chungNhanNguonQ11TheoNgay` dùng **cùng object nguồn §38**, một lượt tính yếu tố/ngày. Không tạo một engine Châm cứu.
- **API có sẵn** `/book/volumes/11/day-source-evidence` khi chọn `Q11:SECTION_38`: `chuHanNen:null`, `chuHanKy:'忌血支血忌'`, hai `cacMenhDeKy`, chưa có ngày hoàn thành. Lý do đặc hiệu `Q11_SECTION_38_HUYET_KI_CHUA_CO_ORACLE_NGAY`, cùng `Q11_CHUA_CO_CROSSWALK`, `Q11_CHUA_KHOA_TOAN_BO_MENH_DE`, `Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE`.
- UI cho thấy **Huyết Kị: chưa có oracle ngày**, không báo là ngày tốt hay ngày xấu. Client chống chứng nhận giả (`血忌` bị tráo bằng `續世`, điền FALSE/TRUE tùy tiện, đưa §38 vào danh sách đủ ngày, phát kết luận tốt).

## 4. Oracle và giới hạn

- **12 Chi tháng × 60 Can Chi = 720** đối chiếu độc lập Bế/Huyết Chi từ Q4 và `血忌` luôn UNKNOWN; **365 ngày thực 2026**; **12 giao tiết đổi tháng × ba múi giờ IANA**, Huyết Chi chưa đủ cho cả ngày và Huyết Kị vẫn UNKNOWN.
- Kịch bản giả nguồn Q4, tháo/lắp factor Huyết Chi, sửa văn bản Hán, gán một vertical mới, xóa `血忌`, lén đánh dấu “đã đủ ngày”, trái hai chiều, HTTP API và web client đều bị kiểm.
- **5/73 mục có hợp đồng toàn văn Hán/Việt**, **4/73 mục được chứng nhận đủ mọi điều kiện Q11 trong một ngày không giao tiết**. **31 khoản Q10** chưa có full original-day balance/exception oracle, Q10 PC23 lệch bản Việt, Q12 Phục/Xã và các chuyên khảo người/hướng/giờ vẫn thiếu. **Không có chọn ngày theo toàn sách từ cơ chế này.**

Xem [§37 Chữa mắt](d4-q11-negative-only-section-37.md), [§17/§59/§64](d4-q11-full-source-mixed-59-64.md), [hệ thống sách trước](../system-blueprint.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).

## CẬP NHẬT CÓ THẨM TRA LẠI (01/12/2026) — HUYẾT KỊ ĐÃ CÓ BẢNG VỊ TRÍ NGUYÊN THƯ, KHÔNG CÒN UNKNOWN MỌI NGÀY

Các nhận xét **“Huyết Kị không có oracle ngày”** và số liệu **55/73, 4 nhóm/18 lá** trong phần lịch sử bên trên không còn là tình trạng mới nhất. [Chứng thư Q6/Q9 Huyết Kị vừa đối chiếu](d4-q11-huyet-ki-q6-q9-original-alias-position.md) đã mở lại ảnh Việt Tập I **Q6 in522–523/PDF529–530**, **Q9 in747/PDF754** (hàng _Tục thế – Huyết kị_), ảnh Q10 in822–823/PDF829–830 và Q11 in854/PDF861; đối chiếu Hán **WYG_006-2b/44b..45a** `續世(血忌/)`, `歴例曰續世者正月丑二月未…`, Q9 heading WYG_009-27b/28a (**text Hán thiếu ô bảng, không mạo nhận có**), **WYG_010-63a `血忌 忌針刺 與德合赦願併猶忌`**, Q11 WYG_011-16b `針刺 忌血支血忌`. **12 chi vị trí tháng/ngày của cùng hàng bảng được chứng trực tiếp**, không nhập chung tác động: Tục Thế là cát thần ở những việc khác, Huyết Kị là kị được Q10 dành riêng `針刺`. Huyết Chi vẫn là Trực Bế Q4, không đồng nhất với Huyết Kị.

Trong **ngày ổn định chi tháng**, hai leaf Q11 §38 `血支`/`血忌` đều có chứng TRUE/FALSE nguồn; ngày chứa Jie đổi chi tháng thì **cả hai UNKNOWN**. Không tạo vertical, factor alias, raw Ji mới, hay oracle cân Q10, không chọn ngày/giờ và không đưa lời khuyên y tế. **Ngày mẫu 29/11/2026** nguồn đạt **56/73**, **3 nhóm/17 leaf** UNKNOWN, Q10 **0/31**. Cổng readiness giữ blocker Q10/crosswalk, chỉ gỡ blocker _thiếu oracle Huyết Kị_ trên ngày nguồn đã đủ. Các số liệu cũ ở các đoạn phía trên chỉ là lịch sử phát triển, không được dùng làm số liệu hiện hành.
