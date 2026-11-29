# D8 — Tra chứng cứ gốc Quyển 11 theo một ngày, vẫn chặn phép chọn ngày

**Trạng thái:** API và UI tra cứu nguồn **đọc-only**. Không đưa một rule Nên/Kị gốc vào phô chú Q10 hoặc khuyên chọn ngày. Chỉ một hệ thống `Hiệp Kỷ Biện Phương Thư`, không thêm evaluator cho 73 đề mục.

## Căn cứ theo sách

Hán Quyển 11 `用事` phân biệt hai cách nhìn cùng quan hệ thần sát–Dụng sự: `鋪註萬年書則以事為經以神為緯選擇吉日時則以神為目以事為綱`. Mệnh đề gốc của từng việc không tự thành ngày tốt: Quyển 10 `鋪註條例`, Hán `WYG_010-73b..77a` và Việt Tập I trang in **835–837**, còn yêu cầu cân, điều kiện đặc biệt và liên thông. Ví dụ Quyển 11 §33 `沐浴` có mệnh đề Kị Phục/Xã nhưng tính Hai Xã Quyển 12 vẫn đang [chặn sai khác nguồn](../decisions/0015-q12-she-date-source-discrepancy.md); khoản Q10 PC23 còn [Hán-only](d1-q10-pc23-vietnamese-omission.md).

## Không thêm bộ luận thứ hai

`GET /book/volumes/11/day-source-evidence?ngayDanSu=YYYY-MM-DD&muiGio=Asia/Ho_Chi_Minh&maMucNguon=Q11:SECTION_XX`:

- Đọc **một** ngày, múi giờ IANA thật; `maMucNguon` tùy chọn phải thuộc đúng 73 heading nguồn gốc. Input sai từ chối 400 trước tính factor; không nhận ngày sinh.
- Gọi đúng `traChungCuHaiChieuQ11([ngay],...)` đã có: **một** bundle Q10/Q11, một lần tính thần sát/ngày, audit rule dùng chung, cổng nhất quán nguồn và [gate đủ nguồn](d4-q10-q11-source-readiness-gate.md). Không tính lại theo việc, không tạo bản đồ chọn ngày riêng.
- Nếu không chọn section: trả danh sách _thưa_ những đề mục có ít nhất một chứng cứ nguyên bản từng rule khớp cùng số điều kiện Nên/Kị gốc, đúng thứ tự 73. Một đề mục không nằm trong danh sách **không** có nghĩa không Nên/Kị trong sách.
- Nếu có section: trả **một** record gồm các raw matched source rule IDs, kiểu điều kiện/thần sát, tham chiếu Hán–Việt Quyển 11 và nguồn định nghĩa yếu tố, số rule code chưa đủ nguồn/phương pháp, **lý do chưa được kết luận** từ cổng Q10/Q11. §12 `宣政事` không có crosswalk vẫn trả đúng mục với witness rỗng và lý do UNKNOWN.
- Hợp đồng chỉ có `phamVi:CHUNG_CU_NGUON_GOC_Q11_CHUA_PHO_CHU_Q10`, `trangThaiKetLuan:CHUA_DU_CHUNG_CU_KET_LUAN_THEO_SACH`, `duocKetLuanNgay:false`; không có `ngayTot/ngayXau/xepLoai/khaNangTuyenChon`. PC23 được trình bày là trở ngại nguồn chung, không suy nó áp với mọi hoạt động.

Trên trang **Tra cứu nguyên thư** `/tra-cuu` đã tồn tại, thêm **một form theo ngày và 73 section nguồn**, hiển thị rõ giới hạn, các chứng cứ khớp và nguồn đi kèm, không có nút "chọn ngày này". API client kiểm marker giới hạn và từ chối payload trả `duocKetLuanNgay=true`/sai mục. Người dùng vẫn xem được danh mục sách khi tra chứng cứ không khả dụng.

## Kiểm thử / ranh giới mở rộng

Backend tests cover:

- Ngày thật, một lần tính factor, 73 nguồn, không có kết luận.
- §72 `安葬` trace nguyên bản Việt–Hán; §12 `宣政事` UNKNOWN; §33 `沐浴` Phục/Xã chưa đủ phép.
- Input ngày, timezone hoặc Q11 ID sai không tính factor; thử HTTP thật với Nest và endpoint nguyên thư vẫn hoạt động.
- Gate theo ngày/mục không cấp phép Q10 phô chú hoặc date-selection.

Frontend tests cover form đọc-only, cảnh báo trước khi nhập ngày, source contract hợp lệ và payload giả mạo trạng thái đã kết luận bị từ chối.

**Chưa hoàn thành:** vẫn thiếu phân tích toàn bộ mệnh đề Q11 ngoài 38 crosswalk, 11 rule trong code chưa có phương pháp đọc source-only (kiểm kê động theo code sau nhóm Q4/Q5; không phải độ đủ nguyên sách), 31 khoản Q10 chưa đủ oracle tổng thể, Phục/Xã và PC23 còn blocked. Không phát hành sản phẩm xem ngày tốt/xấu theo toàn sách dựa trên chức năng nghiên cứu này.
