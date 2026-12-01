# D4 — Quyển 10 PC01: chứng cứ nguồn theo đúng _việc đang chọn_, không mượn độ đủ của 73 việc

**Ngày khảo chứng:** 01/12/2026. **Nguyên thư:** Hán Quyển 10 WYG_010-73b, bản Việt Tập I trang in 835 / PDF 842. Khoản mở đầu _Điều lệ Phô chú_ yêu cầu tra Nên/Kị gốc theo đúng Dụng sự, cân cát–hung rồi mới quyết định chú. Chứng nhận đủ điều kiện nguồn của **một việc** không phải chứng nhận kết quả phô chú Quyển 10.

## Phạm vi nguồn đã thực hiện

- Dùng **cùng một kernel 73 mục Q11 đã được tính một lần cho ngày**; `kiemTraMucDaChonTheoPC01` chỉ đọc chứng thư nguyên văn Q11 của mục đang hỏi, kiểm đúng mã mục 01–73, nguồn Việt–Hán, tổng mệnh đề gốc và số mệnh đề `CHUA_DU_CHUNG_CU`. Trả `duDieuKienNguonQ11TheoNgay`, **không** cấp `daKhoaCanCatHungQ10` hay `duocKetLuanNgay` (hai cờ bắt buộc `false`). Không thêm evaluator theo từng công việc, không tính lại lịch/Can Chi/thần sát.
- Phân biệt rõ ba tầng: **73/73 văn bản nguyên thư Q11 có chứng thư**, **37/73 mục Q11 đủ điều kiện nguồn trên một ngày thường như 29/11/2026**, và **trạng thái của đúng mục đang tra**. Ví dụ cùng 29/11/2026: **§17 Nhập học** đủ điều kiện mệnh đề Q11, trong khi **§20 quân sự** vẫn thiếu mệnh đề nguồn; cả hai **chưa** đủ phép cân Quyển 10 để chọn ngày. Ngày Lập Xuân 04/02/2026: 0/73 mục có đủ phép kiểm trọn ngày, kể cả §17.
- `GET /book/volumes/11/activity-source-pages` mang theo `trangThaiMucDaChonPC01` trên mỗi hàng. Controller đối chiếu trạng thái mục đã chọn với tập 73 mục **trong cùng kết quả ngày** (không chấp nhận giả `true` khi aggregate chưa đủ). Web parser kiểm mã Q11, số clause chưa định, cờ Q10 false và ràng buộc aggregate; trang tra theo khoảng hiển thị rõ _“riêng việc này”_ khác với _“toàn bộ 73 việc”_, luôn nói rõ chưa cân Q10.

## Chứng minh hồi quy, ranh giới

- Kiểm 73 certificate cùng ngày ổn định và ngày giao tiết, đối chiếu aggregate; **365 trường hợp cố tình sửa sai chứng thư** (73 mục × 5 loại: mã mục, cờ quyết định, trạng thái đủ ngày, trạng thái chứng cứ, chữ nguồn) đều bị từ chối.
- HTTP Nest thực và page leap-day kiểm thông tin mỗi mục. Client web từ chối giả tên mục, giả điều kiện `complete`, giả Q10 đã cân, số clause âm, bất kể trạng thái toàn khoảng.
- Về học thuật, `duDieuKienNguonQ11TheoNgay:true` chỉ nghĩa **đã có thể đọc đúng các điều kiện Nên/Kị nguồn Q11 theo ngày**, **không phải có Nên, không phải hết Kị, không phải chọn ngày**. Quyển 10 PC01 cân nặng nhẹ/ngoại lệ, các khoản liên hệ và chứng cứ toàn ngày vẫn chưa có full-day oracle độc lập: **Q10 0/31**. D4/D5 tiếp tục **PARTIAL**.
