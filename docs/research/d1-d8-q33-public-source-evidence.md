# D1/D8 — Q33: mở chứng cứ nguyên bản tương chủ ở cùng API tra cứu sách

Ngày 30/11/2026. **Năng lực runtime có nguồn, không lập máy luận ngày riêng.** Đã đọc và nhập bảng 60 cặp tương chủ từ Việt Tập II **trang in 739–740 / PDF 742–743** và đối chiếu chữ Hán `論相主`, Kanripo `KR3g0051_032.txt`, tờ **WYG_032-38b..39b**. Hai cặp Giáp Tý/Canh Ngọ và Giáp Tý/Giáp Ngọ không nằm trong bảng 60, nhưng xuất hiện ở đoạn đầu trang in 739 / Hán **WYG_032-38a**, cùng điều kiện Nạp âm riêng ngày táng. Các trích chữ Hán phải khớp archive SHA-256 `adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87`.

## Runtime

`GET /book/volumes/33/source-evidence` sử dụng **`SachHiepKyController` đang có** chứ không mở thêm bộ evaluator hoặc yêu cầu năm sinh. Payload nguồn trả:

- đúng **60 cặp** theo thứ tự bản Việt, có trang in/PDF, tham chiếu Việt, cặp và tờ Hán đối chiếu nguyên văn;
- đúng **4 mệnh đề trước bảng**, gồm hai dạng xung không liệt bảng, điều kiện Nạp âm ngày táng và sai khác trình bày `故不列表`;
- fingerprint SHA-256 của bảng Việt, SHA-256 archive Hán, cùng trạng thái tách biệt: 60 dòng đối chiếu văn bản, **0 dòng đủ chứng minh chọn ngày**;
- lý do nguồn-only: không tìm thấy cặp trong bảng không phải chứng minh an toàn, không tự gán điều kiện an táng cho hoạt động khác.

Controller gọi cả hai audit dữ liệu `kiemTraBang60CapQ33` và `kiemTraMenhDeMoBangQ33` trước khi phát hành. Sai nguồn, sai tờ Hán, thiếu/trùng bảng hoặc bị sửa trạng thái `duocPhepKetLuanNgay` sẽ **fail closed**, không trả dữ liệu biến thành một kết luận sai.

Đây là **GET toàn bảng công khai, không có tham số DOB/năm sinh cá nhân**, không chạm hệ thống người dùng và không nhận POST. Hệ thống có thể dùng dữ liệu để nghiên cứu trích dẫn sách; **không** được lấy một chữ “kị” từ Q33 để kết luận Kị của một ngày dân sự.

## Kiểm chứng

- Unit test giới hạn 60/60 cặp, 4/4 mệnh đề, nguồn, hai chiều đối chiếu, tất cả outcome false.
- HTTP integration test thực tế qua Nest ở endpoint mới, kiểm tra metadata quyển 33 và mục Q11 không bị đổi; POST bị 404.
- TypeScript/lint và focused Vitest đạt. GitHub CI vẫn **tắt theo yêu cầu người dùng**; không ghi đây là PR đã merge, không báo D8 hoặc D4 hoàn thành.

**Chưa đạt:** oracle ngày Q10 0/31, điều kiện chuyên sâu Q33–34, quy tắc cân Phô chú Q10, deep link đến từng đoạn và chứng minh quyết định selection cùng calendar. D1/D8 vẫn **PARTIAL**.
