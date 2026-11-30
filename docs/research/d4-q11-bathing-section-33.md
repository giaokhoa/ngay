# D4 — Q11 §33 沐浴: Tắm gội, 5 Nghi và Kị 伏社 còn UNKNOWN

**Nguồn đối chiếu 30/11/2026:** Tập I bản Việt trang in **853** (PDF trang **860**); Hán `KR3g0051_WYG_011-15b`, đúng mục `沐浴`:

- **5 Nghi:** `宜除日解神除神亥子日` = Trực Trừ, Giải Thần, Trừ Thần, ngày Hợi và ngày Tý. Cụm chữ Hán **亥子日** là hai ngày Chi khác nhau; không được đồng nhất nó với một ngôi sao hoặc một ngày độc lập. Matcher chữ Hán có thể trả `亥子日` cho Hợi và `子日` cho Tý, nhưng cả hai giữ cùng span gốc.
- **1 Kị:** `忌伏社日`, tức Phục/Xã. Source Hán Q10 `WYG_010-70b..71a` cũng chép Kị Tắm gội; bản Việt p853 đồng thuận về tên Kị. Tuy nhiên **không** có phép xác định ngày được chứng nhận từ Quyển 12.

## Ranh giới source-day

- **除日** = Trực Trừ Q4: xác định theo tháng tiết khí và Chi ngày, không xác định cả ngày giao tiết đổi Chi tháng.
- **解神** = Giải Thần, bảng Q5 Việt p462 / Hán `WYG_005-59b`; hai tháng kề cùng vị trí Chi ngày, dùng chứng cứ bảng nguồn độc lập.
- **除神** = Trừ Thần, tên nguồn tương ứng **五離 Ngũ Ly**, Q5 Việt p460 / Hán `WYG_005-58a`: ngày **Thân hoặc Dậu**; cố định theo Chi ngày kể cả ngày giao tiết, không lẫn Giải Thần.
- **亥子日** = hai Chi ngày Hợi và Tý, cố định cả ngày, không phụ thuộc Chi tháng.
- **伏社**: đối chiếu [hai Xã Quyển 12](d4-q12-two-she-source-discrepancy.md) có quy tắc **Mậu gần Xuân/Thu phân** so với legacy **Mậu thứ năm sau Lập**, và trường hợp hai Mậu cách đều (Xuân 2026). Chưa đủ quy tắc tie-break từ sách, giữ UNKNOWN trên **mọi** ngày, không suy kết quả Kị FALSE từ danh sách factor vắng mặt.

Dùng đúng `QUY_TAC_TAM_GOI` hiện có (6 rule) qua một compiler `q11-original-section-closure.ts`, không thêm rule production hay selector riêng. Bộ Q10/Q11 consistency cùng ngày tái kiểm cả 6 literal clauses, các tham chiếu Việt–Hán và kết quả ngày. 720 tổ hợp tháng×CanChi, 365 ngày dân sự, 36 ngày giao tiết qua 3 múi giờ, 29 tra cứu hai chiều một factor pass/ngày, giả chứng cứ bị từ chối.

Khi merged cùng PR §63: **38/73** Q11 mục trọn văn bản chứng nguồn; **16/73** đầy đủ phép nguồn phổ quát trên ngày không giao tiết, **10/73** đầy đủ có điều kiện tám tháng. Riêng §33 không được chuyển thành đầy đủ vì Kị Phục/Xã UNKNOWN. Audit legacy 765 code rule giữ nguyên; Q10 **0/31** whole-day oracle, `duocKetLuanNgay=false`, **không phán ngày**.
