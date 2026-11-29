# D4 — Hai chiều tra cứu nguồn Q11 trên **cùng một chỉ mục 73 Dụng sự**

**Trạng thái:** hàm thư viện _source-only shadow_; **không** tạo endpoint, không kích hoạt bộ chọn ngày production, không tuyên bố đã hoàn thành Q10 hoặc Q11.

## Căn cứ cấu trúc sách

Hán Quyển 11 nói: \`鋪註萬年書則以事為經以神為緯選擇吉日時則以神為目以事為綱\`. Hai thao tác xem lịch và tìm ngày theo việc là **hai cách truy xuất cùng dữ kiện Dụng sự–Thần sát**, không phải hai bộ tính. Quyển 10 \`鋪註條例\` còn yêu cầu cân cát–hung, thứ tự ghi, các khoản ngoại lệ và Kị đặc biệt, nên **thấy một rule Nên nguồn không có nghĩa là ngày nên làm việc đó**.

## Code: một lượt tính nguồn, hai phép chiếu

\`traChungCuHaiChieuQ11(ngayDanSu[], muiGio, dichVu, maMucNguon?)\` nhận 1–31 ngày dân sự **tăng dần, không trùng** trong một trang lịch, một múi giờ IANA và mã mục Q11 tùy chọn **thuộc đúng danh mục 73 section Hán**.

1. Tính mỗi ngày đúng **một** \`lapBoChungCuNguonQ10Q11TheoNgay\`. Hàm đó sử dụng **một lần** tính thần sát và cổng kiểm nhất quán Q10/Q11, cộng với cùng lịch Can Chi, tiết khí, Sóc/ngày âm và Thổ vượng. Không tái tính lịch theo hoạt động.
2. **Ngày → việc**: \`theoNgay[]\` trả mỗi ngày và các \`maMucCoChungCuNenNguon\`, \`maMucCoChungCuKyNguon\`. Đây là **những mục có ít nhất một witness nguồn gốc từng rule**, không phải kết quả “Nên/Kị” đã phô chú. \`soMucChuaCoQuyTacNguon\` tiếp tục cho biết **35 mục chưa có crosswalk**, không suy chúng thành không Nên/Kị.
3. **Việc → ngày**: nếu chỉ định một \`maMucNguon\`, **lọc chính \`theoNgay[]\` đã tính** thành \`ngayCoChungCuNenNguon[]\` và \`ngayCoChungCuKyNguon[]\`. \`ngayChuaDuChungCuKetLuan[]\` **luôn chứa toàn bộ ngày nhập vào**, vì không ngày nào được phép coi là phù hợp hay không phù hợp khi Q10/Q11 chưa được giải đủ.
4. Mục chưa có vertical (ví dụ \`§12 宣政事\`) vẫn được tra đúng tên nguồn với hai tập witness rỗng và tất cả ngày **UNKNOWN**; không tự tạo mục thứ 74.
5. Ngày đảo thứ tự/trùng, ngày không hợp lệ, hơn 31 ngày, thiếu múi giờ hoặc mã Q11 không tồn tại đều bị từ chối **trước khi** tính factor. Lỗi bất nhất nguồn Q10/Q11 trong một ngày làm toàn tra cứu fail-closed, không phát một danh sách ngày chọn sai.

**Không** có thuộc tính \`ngayTot\`, \`ngayXau\`, \`xepLoai\` hay \`duDieuKienChonNgay\`. Phạm vi được gắn \`SHADOW_HAI_CHIEU_Q11_CHUNG_CU_NGUON_KHONG_CHON_NGAY\`.

## Dấu vết nguồn chi tiết, không sinh phép luận thứ hai

Phép tra hai chiều còn chiếu **cùng các bản ghi `ChungCuTungRuleQ11` đã tính**:

- `theoNgay[].chiTietMucCoChungCuNguon`: danh sách **thưa**, theo thứ tự sách, chỉ những mục đang có ít nhất một chứng cứ dương tính. Mỗi chứng cứ giữ `maRule`, loại điều kiện (yếu tố/Trực/Can Chi/ngày âm/Thổ vượng), nguồn Q11 Việt–Hán, nguồn yếu tố/lịch nếu có, và trạng thái chưa đủ phép cân.
- `theoViec.chiTietChungCuTheoNgay`: **tất cả** ngày đã hỏi cho đúng một section Q11, kể cả khi hai danh sách chứng cứ Nên và Kị trống. Bản ghi trống có nghĩa **chưa tìm thấy chứng cứ bằng phương pháp hiện có**, không phải chứng minh ngày không nên/không kị.
- Khi một mục có chứng cứ ở cả hai chiều, hai projection tham chiếu **cùng bản ghi Q11** từ `lapBoChungCuNguonQ10Q11TheoNgay`; không tái tính factor hoặc dựng lại các nguồn. Các ngày vẫn ở `ngayChuaDuChungCuKetLuan`.
- Trường cũ `soMucChuaCoQuyTacNguon` là số **35 mục chưa có crosswalk**, **không** phải số mục đã đủ oracle hoặc số ngày không Nên. Kiểm kê đầy đủ rule trong code xem [D4 coverage audit](d4-q11-rule-implementation-coverage-audit.md).

Điều này chỉ phục vụ kiểm thử/giải thích chứng cứ **source-only shadow**, không phải phép hợp nhất 31 khoản Q10 hay đường public trả ngày tốt. Test kiểm cùng mã rule, cùng hai nguồn, thứ tự mục và 30 lần tính factor cho 30 ngày; không có verdict.

## Cổng chưa đủ chứng cứ Q10/Q11

Hai chiều đã gắn **cùng một bộ xác minh khả năng kết luận** [D4 source-readiness gate](d4-q10-q11-source-readiness-gate.md) từ mỗi bundle nguồn: `theoNgay[].congNguonMucCoChungCu` chỉ liệt kê mục có raw witness và lý do bị chặn; `theoViec.congNguonTheoNgay` giữ **mọi ngày** được tra, cả những ngày chưa có witness. Các bản ghi cùng ngày/mục dùng **cùng object gate**, một lần kiểm kê rule cho toàn khoảng và một lần tính thần sát cho mỗi ngày. Cổng không dùng phương pháp lấy ngày tốt từ một rule Nên, và vẫn chặn đủ Q10 31 khoản/PC23 Hán-only.

## Bằng chứng kiểm thử

9 tests \`q11-dual-source-query.spec.ts\`:

- Cả tháng 11/2026: **30 ngày, 30 lần tính factor**, mỗi ngày chỉ một bundle chứng cứ nguồn, không thêm 73 evaluator.
- §72 安葬: tập ngày có raw Nên/Kị khớp chính tập \`theoNgay\`, không sinh danh sách ngày tốt.
- §64 捕捉: chiều ngược khớp kết quả gọi chung \`lapBoChungCuNguonQ10Q11TheoNgay\`; thiếu witness không được suy ngày xấu.
- §12 宣政事 chưa có crosswalk: không có witness nhưng **30 ngày vẫn chưa đủ kết luận**.
- Cả hai chiều giữ cùng chứng cứ từng rule Q11 kèm nguồn Việt–Hán; chiều tra việc còn giữ **ngày không có witness** ở trạng thái chưa đủ, và 30 ngày vẫn chỉ tính factor 30 lần.
- Ngày Lập Xuân ở ba múi giờ: cùng guard giao tiết và cổng nhất quán; không suy ngày Khai cả ngày từ chính ngọ.
- Chặn ngày sai, trùng/đảo thứ tự/quá 31 ngày, mục Q11 giả và factor Vãng vong bị cố ý làm sai bảng nguồn Q6.

**Chặn bật production**: Q11 mới có chứng cứ từng rule của Q4–Q6, Trực, Can/Chi ngày, âm lịch và Thổ vượng; nhiều quy tắc/hợp điều kiện còn chưa có oracle. Q10 31 điều lệ, cân cát–hung/ngoại lệ \`遇德猶忌\` chưa hoàn thiện. Chỉ khi nguồn Nên/Kị gốc được giải và kiểm độc lập mới có cơ sở gắn nhãn ngày chọn.

Xem [kiểm kê rule/source Q11 chưa đủ](d4-q11-rule-implementation-coverage-audit.md),
[chỉ mục nguyên sách 73 Q11](d4-q11-one-book-index.md), [một bundle nguồn mỗi ngày](d4-q10-q11-one-day-source-bundle.md), [cổng nhất quán Q10/Q11](d4-q10-q11-source-consistency-gate.md) và [quyết định kiến trúc book-led](../decisions/0013-book-led-core-flows.md).
