# D4 — Một kiểu mệnh đề nguồn cho tất cả câu `止宜/止忌` của Quyển 11

**Trạng thái:** Đã biên dịch **cả bốn đoạn phạm vi công việc con Hán nguyên bản**, thuộc **ba mục gốc** §8, §56, §58, bằng **một bộ giải điều kiện ba trạng thái**. Đây **không** là bốn bộ luận hoặc bốn ngày Nên/Kị cuối cùng.

## 1. Nguồn, ý nghĩa và giới hạn

Nguyên bản Hán WYG Quyển 11 đã ghim checksum và kiểm từng chữ. Bốn đoạn `止` này đã được [sổ dấu hiệu ngữ pháp](d4-q11-original-han-grammar-ledger.md) xác nhận với offset trong đúng phía `宜/忌`:

| Mục nguồn                      | Câu nguyên Hán | Điều kiện ngày đã đủ bằng chứng       | Phạm vi cần giữ                     |
| ------------------------------ | -------------- | ------------------------------------- | ----------------------------------- |
| **§8 施恩封拜** — WYG_011-8a   | `止宜襲爵受封` | **Chưa rõ** toàn ngữ nghĩa; `UNKNOWN` | Chỉ `襲爵受封` (kế tước/nhận phong) |
| **§56 開渠穿井** — WYG_011-21b | `壬日止忌開渠` | Can ngày **Nhâm**                     | Chỉ `開渠` (đào kênh)               |
| **§56 開渠穿井** — WYG_011-21b | `卯日止忌穿井` | Chi ngày **Mão**                      | Chỉ `穿井` (đào giếng)              |
| **§58 補垣塞穴** — WYG_011-22a | `止忌補垣`     | **Chưa rõ** toàn ngữ nghĩa; `UNKNOWN` | Chỉ `補垣` (sửa tường)              |

`止忌` ở mục §56 **không chứng minh cả mục luôn Kị** trên ngày Nhâm hoặc Mão: nó chỉ ghi một mệnh đề với **phạm vi việc con**. Tương tự, `止宜` của §8 không được trở thành “ngày nên” chung. Các điều kiện khác cùng đề mục, phép cân Q10 và bản Việt từng câu vẫn phải được khóa trước khi phát một lời khuyên.

**Đặc biệt:** Hai câu `止` không ghi cụ thể Can/Chi ngày (**§8, §58**) vẫn có biểu thức nguồn `CHUA_KHOA` và trạng thái **`CHUA_DU_CHUNG_CU`**, không được gắn `TRUE` vô điều kiện, càng không được tự tính ngày Nên/Kị.

## 2. Algebra điều kiện nguồn: dùng chung, không làm 73 engine

`evaluation/source-condition.ts` là AST dùng chung **Q10/Q11**, còn `q11-source-proposition.ts` đọc nguyên văn Hán Q11 và giữ các export cũ; AST chỉ biểu diễn **điều kiện**:

- `CAN_NGAY`, `CHI_NGAY` dựa trên **một Can Chi ngày dân sự trong source bundle hiện có**.
- `VA`, `HOAC` theo logic **ba trạng thái**: `KHOP_DIEU_KIEN`, `KHONG_KHOP_DIEU_KIEN`, `CHUA_DU_CHUNG_CU`. `VA` chỉ TRUE khi tất cả TRUE, FALSE nếu có một FALSE, còn lại UNKNOWN. `HOAC` chỉ TRUE khi có một TRUE, FALSE khi mọi nhánh đều FALSE, còn lại UNKNOWN. Không chấp nhận tổ hợp rỗng.
- `CHUA_KHOA`: leaf không có oracle không bao giờ tự thành TRUE/FALSE. Những câu ghép `又…與…併者` của sách **chưa** tự được gán `VA/HOAC` vì chưa xác minh phạm vi dấu câu và dị thể Hán–Việt.

Một mệnh đề mang `maMucNguon`, tên việc con Hán, **đúng chữ/offset nguyên văn**, `phiaVanBanHan: YI/JI`, dấu `止宜/止忌`, biểu thức điều kiện ngày, và **`duocKetLuanNgay=false`**. Chữ ghi ở _phía Kị_ của sách không phải một quyết định ngày bị Kị ở hệ thống.

Tất cả bốn câu đi qua **một parser ngữ pháp**, được khóa bằng danh sách nguyên văn từ tệp Hán đã pin; thiếu/tráo chữ hoặc offset phải ném lỗi. Không thêm route cho §8/§56/§58, không biến 35 mục chưa có crosswalk thành 38+ “engine giả”.

## 3. Hai luồng của hệ thống và cổng không vượt nguồn

- `q11-native-fact-witness.ts` đọc `menhDeCoPhamVi` trong **cùng một lượt Can Chi, factor và lịch/ngày**. Các mệnh đề có phạm vi là tập chứng cứ khác với `nenCoChungCu` / `kyCoChungCu`; các mục §8, §56, §58 đều **không** được đưa vào danh sách raw Nên/Kị do bốn câu này.
- `q11-dual-source-query.ts` có hai view trên cùng row: `chiTietMucCoChungCuNguon` chứa từng Yi/Ji rule có method, còn `chiTietMucCoMenhDePhamVi` chứa nguyên văn/cụm giới hạn việc con **kể cả khi điều kiện không khớp**. Chiều việc→ngày vẫn dùng chính row đã được tính, không tính factor lần hai.
- `q10-q11-source-consistency.ts` tính lại từ cùng Can Chi và nguồn Hán, **từ chối** mọi mệnh đề giả: tráo tên việc con, tráo Can/Chi, đảo chữ nguồn, thiếu mệnh đề, đảo kết quả, hoặc `duocKetLuanNgay=true`.
- API một ngày công khai riêng `mucCoCauPhamVi` cho tra ngày→mục, và `menhDeCoPhamVi` khi chọn một mục gốc. UI ghi rõ **chỉ khớp/không khớp một điều kiện ngày, chưa phải Kị hoặc Nên cuối**. Client kiểm cứng **đúng bốn câu Hán** và trạng thái `UNKNOWN` cho §8/58.

## 4. Kiểm thử độc lập

Oracle **60 Can Chi × hai điều kiện ngày có nguồn**, **365 ngày thực** qua source bundle Q10/Q11, hai truy vấn dùng chung row/1 factor pass/ngày, logic `VA/HOAC` True/False/Unknown, §8/58 luôn UNKNOWN, source Hán exact/offset/side, API có phân nhóm khác nhau, web rejects spoofed source/việc con/unknown→verdict.

## 5. Ranh giới hoàn tất hệ thống vẫn chưa đạt

Đây là **một dạng cú pháp chung** — bốn câu nguồn — **không phải bốn việc đã hoàn thành lựa chọn ngày**. Còn các cấu trúc `又/與/併`, `土王用事後`, khoảng tiết khí, dữ liệu người/giờ/phương hướng, mối tương tác Q10–Q11, và **31 khoản Q10 chưa có full-day-oracle**. Tất cả `daKhoaToanBoMucQ11=false`. Muốn kết luận một ngày phải kiểm đủ **mọi mệnh đề và ngoại lệ liên quan**, không chỉ biểu thức nguồn đơn lẻ.

Tham chiếu [thiết kế hệ thống](../system-blueprint.md), [ngữ pháp Hán toàn 73 mục](d4-q11-original-han-grammar-ledger.md), [cổng chống phát raw chứng cứ sai](d4-q11-source-grammar-boundary.md).

**Đối chiếu liên quyển:** [Q10 PC08 không ghi Nên ↔ Q11 §56 Kị giới hạn việc](d4-q10-pc08-q11-56-source-condition-link.md) dùng cùng bộ giải; khớp Can/Chi chưa đủ quyền lược chú Nên.
