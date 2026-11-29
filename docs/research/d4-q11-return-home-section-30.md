# D4 — §30 遠迴 / Từ xa về: trọn nguồn Việt–Hán, hai Kị có bảng Q4/Q6, không cấp quyền chọn ngày

> **Cập nhật §47 (29/11/2026):** [Đúc đồ §47 đã khóa mười Kị nguồn Q4/Q5/Q6/Q20](d4-q11-casting-section-47.md); mốc hiện là **9/73 Q11 đủ văn bản**, **8/73 Q11 đủ điều kiện trên ngày không giao tiết**. §38 còn thiếu oracle Huyết Kị, Q10 **0/31 full-day oracle**. Các số liệu bên dưới là mốc hoàn thành trước đó.

> **Cập nhật mốc §67 (29/11/2026):** [Đi thuyền vượt sông nước §67 đã khóa đủ năm Kị Q4/Q5/Q6 và câu nguồn không có Nên](d4-q11-cross-water-section-67.md); toàn hệ thống hiện **8/73 mục đủ văn bản Việt–Hán**, **7/73 mục đủ mệnh đề Q11 trên ngày không giao tiết**. §38 vẫn thiếu Huyết Kị, Q10 **0/31 full-day oracle** không đổi. Số liệu cũ trong bài là mốc lịch sử khi hoàn thành từng mục.

> **Cập nhật sau §48 (29/11/2026):** [§48 苫蓋 đã khóa Kị 天火/午日 qua Q6 Tai Sát và Hán/Việt Q10](d4-q11-roof-cover-section-48.md), đưa mốc toàn hệ thống lên **7/73 mục đủ văn bản Việt–Hán**, **6/73 mục đủ điều kiện nguồn Q11 trên ngày không giao tiết**, nhưng **31/31 khoản Q10 vẫn chưa full-day oracle**. Số liệu cũ bên dưới là mốc khi hoàn thành riêng mục này.

**Trạng thái kiểm chứng ngày (29/11/2026):** **6/73 mục Q11 đã khóa đủ văn bản** hai chứng bản; **5/73 mục đánh giá đủ toàn bộ điều kiện nguyên thư Q11 trên ngày dân sự không giao tiết** (§17, §30, §37, §59, §64). §38 khóa văn bản nhưng thiếu oracle Huyết Kị. **Q10 chưa có full-day oracle ở bất kỳ khoản nào trong 31 khoản; tất cả ngày vẫn chưa đủ điều kiện kết luận theo sách.**

## Nguyên văn và trang sách đã thực sự xem

- Bản Việt canonical người dùng upload, **Tập I, trang in 852, PDF page 859**: mục **TỪ XA VỀ** chỉ có “**Kị: Nguyệt yểm, Qui kị**”. Không có dòng **Nên**.
- Hán bản pin Kanripo WYG **Q11 trang 15a**, mục **§30 遠迴**: đúng `nenHan:null`, `kyHan:'忌月厭歸忌'`.
- Lời kết Hán **Q11 WYG_011-26a**: `遠迴乘船渡水無宜日除所忌之外無日不宜也`. Phải **giữ nguyên cả hai ý**: các mục này **không có dòng Nên riêng** (`無宜日`), nhưng lời kết cũng nói **“ngoài những ngày Kị thì không ngày nào không thích hợp”**. Đây là **nguyên tắc của câu kết Q11**, **không** phải giấy phép bỏ qua 31 khoản phô chú Q10, điều kiện thời gian hay các quyển chuyên môn và cấp verdict.
- **Nguyệt Yếm / 月厭**: Việt **Tập I trang in 347, PDF page 354** có **vòng tháng–ngày Nguyệt Yếm/Địa Hỏa**; Hán **Q4 WYG_004-47b** nói `正月在戌逆行十二辰`. Công thức đúng: tháng Dần→ngày Tuất, Mão→Dậu, …, Sửu→Hợi. Đây là tên **月厭**, không đổi thành 月破.
- **Quy Kị / 歸忌**: Việt **Tập I trang in 547, PDF page 554** có **vòng tháng–ngày Quy Kị**; Hán **Q6 WYG_006-63b/64a** nói `孟月丑仲月寅季月子`, giải thích **bốn tháng mạnh (Dần/Tỵ/Thân/Hợi) ngày Sửu**, **bốn tháng trọng (Mão/Ngọ/Dậu/Tý) ngày Dần**, **bốn tháng quý (Thìn/Mùi/Tuất/Sửu) ngày Tý**. Điều này **khác hẳn Nguyệt Yếm**; việc cùng có chữ “Kị” không cho phép gộp hai điều kiện.

## Một compiler nguồn, không thêm vertical

- Bổ sung đúng **một hợp đồng nguyên bản §30** trong `q11-original-section-closure.ts`, **cùng compiler 73 mục Q11** đã dùng cho §17/37/38/59/64. `phepBienDich='VAN_BAN_KHONG_VERTICAL'`, `coVerticalHienTai=false`, `maVerticalHienTai` vắng mặt và **0 rule legacy**.
- `cacMenhDeNen=[]`, `cacMenhDeKy` đúng thứ tự **月厭 (Q4) / 歸忌 (Q6)**. Nguồn Q4 đã có trong `q11-monthly-verified-registry.ts`; nay admit duy nhất **mã Q6 QUY_KY** sau khi đối chiếu vòng Việt p547 và Hán WYG_006-63b/64a, không thêm rule engine hay bảng thay thế.
- Cả hai đều là điều kiện **Chi tháng theo tiết + Chi ngày**. Trên ngày dân sự không giao tiết, lấy **cùng factor pass** của bundle Q10/Q11, kiểm ngược với bảng Q4/Q6 qua `kiemTraYeuToTheoChiThangDaKhoa`; phép so âm tính (không có yếu tố) phải dựa vào **chính bảng gốc**, không phải suy từ vắng một factor không xác minh.
- Đúng **ngày chuyển Chi tháng theo tiết trong múi giờ IANA**, cả hai mệnh đề trả `CHUA_DU_CHUNG_CU` cho **cả ngày**, không dùng kết quả giữa trưa làm oracle toàn ngày.
- Trên ngày bình thường, **đánh giá trọn vẹn hai điều kiện Q11** `daKhoaToanBoMucQ11TrongNgay=true`; **không** phát `nenCoChungCu` hoặc `kyCoChungCu` vì §30 không có vertical legacy. Đây là hai sự thật khác nhau: biết điều kiện nguồn không đồng nghĩa có rule code/admission vào sản phẩm.
- `q10-q11-source-consistency.ts` độc lập dựng lại chứng nhận §30 từ hai bảng và Q10 calendar context; từ chối giả dữ liệu, thêm Nên, đổi Kị, bỏ điều kiện, giả raw rule hoặc đổi cờ. Web `kiemTraChungNhanTronNguonQ11` khóa đúng Hán, trang, số hai Kị và không cấp ngày tốt.

## Chứng minh độc lập / regression

- **12 Chi tháng × 60 Can Chi = 720** tổ hợp, đối chiếu **hai bảng expected hoàn toàn độc lập** trong test (không gọi lại array định nghĩa factor để tạo oracle).
- **365 ngày thực 2026**, giữ đúng hai Kị (bao gồm không phạm cả hai Kị), **chỉ một lần tính factor/ngày**, §38 vẫn UNKNOWN.
- **12 tiết đổi Chi tháng × ba múi giờ IANA**: không phán điều kiện Kị cho cả ngày qua mốc tiết khí.
- Ngày→mục và mục→ngày **cùng object chứng cứ**, không tính lại một engine khác.
- Test phản chứng: xóa/nhân đôi Nguyệt Yếm, sửa nguồn Quy Kị, đưa raw Yi/Ji giả, sửa chứng nhận, giả verdict. HTTP API có sẵn `/book/volumes/11/day-source-evidence?maMucNguon=Q11:SECTION_30` và web client đều kiểm tra §30 **không có dòng Nên** và **luôn `duocKetLuanNgay=false`**.
- Lời kết `除所忌之外無日不宜也` **được trình bày như câu nguồn**, không bị lặng lẽ xóa vì chính sách tránh suy diễn “không Kị⇒Nên”. Nhưng toàn bộ quy trình **không dùng câu này để phát kết luận Nên/danh sách ngày** khi Q10 chưa chứng minh phép cân tổng thể.

## Những phần vẫn thiếu

- **5/73** mục Q11 đủ kiểm mọi điều kiện trong ngày không giao tiết; **6/73** đã khóa văn bản, còn **67/73** mục chưa có hợp đồng kiểm hết Nên/Kị hai chứng bản.
- **31/31 khoản Q10** chưa đủ full original-day balance/exception oracle, PC23 còn nguồn Việt bị chặn; điều kiện khác của Q12 và các Quyển 32–34 chưa được đủ chứng nhận để tuyển trạch.
- Không tạo thêm vertical thứ 39; 35 heading chưa có crosswalk vẫn là 35. **Không có ngày nào được cho phép khuyên chọn** từ thay đổi này.

Xem [§38 thiếu Huyết Kị](d4-q11-unmapped-source-only-section-38.md), [§37 Chữa mắt](d4-q11-negative-only-section-37.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [source policy](../source-policy.md).
