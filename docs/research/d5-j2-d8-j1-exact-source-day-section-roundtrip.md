# D5 J2 ↔ D8 ↔ J1: xem đúng ngày và đúng mục Q11 từ chứng cứ nguồn, không tự chọn ngày

**Ngày 02/12/2026.** Nối tính năng đọc sách và tra ngày vào **cùng một ngữ cảnh** đã xác nhận; không thêm công thức, tuyên bố ngày tốt hoặc endpoint.

## Lỗ hổng còn lại sau PR #410

Sau khi PR #410 cho phép từ ngày J1 mở D8/J2 với ngày giữ nguyên, danh sách chứng cứ một việc ở J2 (tra một tháng hay phân trang 366 ngày) mới chỉ có link tới J1 ngày và nguyên văn Q11 **không giữ ngày**. Muốn đọc một chứng thư Q11 chính xác của ngày nguồn đã kiểm, người dùng lại phải chọn mục và nhập ngày. Khi ở D8, liên kết quay lại J1/J2 cũng chưa giữ đủ ngày + mục.

Dấu vết nguồn không được chuyển sang lựa chọn ngày: mỗi hàng chứng cứ vẫn là một ngày chưa được phô chú Q10 và không mang nhãn tốt/xấu.

## Cài đặt và bất biến

- Cả hai vùng kết quả tra nguồn J2, **1–31 ngày cùng tháng** và **nhiều trang / tối đa 366 ngày**, đều hiển thị một link D8 bên cạnh lịch dân sự, trỏ tới **chính ngày của hàng và chính Q11 maMucNguon của response đã kiểm**, trong cùng URL /tra-cuu?ngayDanSu=...&maMucNguon=....
- Một component dùng chung LienKetChungCuQ11DungNgay tạo cả hai link, không thêm engine tra 73 mục, không gọi thêm factor trong quá trình render và không lọc/xếp ngày.
- Reader D8 sau khi tra xong còn cho quay về **đúng /lich/:date**, hoặc mở lại J2 cho **khoảng đúng một ngày** (tuNgay=denNgay) và mục Q11 đã chọn nếu có. Không gán mục Q11 khi truy vấn D8 chỉ tra tất cả.
- Helper hiện có taoDuongDanTraNguonTheoViecTrongNgay nay chấp nhận **mục Q11 gốc tùy chọn**, dùng **cùng whitelist 73 IDs** với builder D8. Một URL chứa Q10 PC code, Q11 00/74, mã chèn ngayTot, ngày không có thật, hoặc 0000 bị từ chối trước khi render.
- Dữ liệu mục và ngày được lấy từ response API source-range có cổng xác nhận, không từ source Yi/Ji giả, số điểm hoặc route legacy. Mọi row tiếp tục ghi **Chưa đủ chứng cứ kết luận** cho Quyển 10.
- J1/J2/D8 chỉ **liên kết đến một chứng thư**; không suy Can Chi/Ngũ hành/giờ/hướng mới hoặc tự động nhập Nên/Kị.

## Regression

- Render SSR hai hướng cho ngày nhuận 2028-02-29 và ngày tháng 11/2026: mọi link mang đủ ngày dân sự và cùng canonical Q11 section. Không yêu cầu DOB, không có nhãn ngày tốt.
- D8 → J2: URL đúng hai input ngày đã đặt bằng nhau, giữ Q11 id, form vẫn đợi bấm tra và luôn cảnh báo không phải ngày tốt.
- Chuyển năm 2026-12-31/2027-01-01 và ranh tháng nhuận 2028-02-29/03-01 không đánh rơi ngày hoặc section.
- Năm 0000, ngày 30/02, năm không nhuận, Q11 00/74 và query-string injection đều fail closed.
- Hồi quy component source-only J1, J2, D8 và các link D6 trước đó giữ nguyên.

**Release blockers giữ nguyên:** Q10 nguyên bản 31/31 khoản văn bản, nhưng phép cân cát–hung/ngoại lệ toàn ngày vẫn **0/31** có chứng cứ đủ để cấp quyền phô chú. #388, #377 (土王用事後), #390 (上朔 Can năm), #395 (Hai Xã/Phục Xã) còn mở. Không coi link chứng thư là ngày nên chọn; CI GitHub owner disabled_manually, cổng thực tế là pnpm run verify:local trên đúng commit.
