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

**Phiên bản nguồn của build:** API thêm \`phienBanKhoNguon=HIEP_KY_SOURCE_REGISTRY_V1:<SHA256>\` tính từ tất cả bảng nguồn đang code và các mảng rule di sản; xem [định nghĩa phạm vi version](d1-source-registry-build-revision.md). Đây **không phải** Q10 oracle hay chữ ký chống giả dữ liệu. Client tiếp tục kiểm fingerprint gốc Việt độc lập.

## Kiểm chứng

- Unit test giới hạn 60/60 cặp, 4/4 mệnh đề, nguồn, hai chiều đối chiếu, tất cả outcome false.
- HTTP integration test thực tế qua Nest ở endpoint mới, kiểm tra metadata quyển 33 và mục Q11 không bị đổi; POST bị 404.
- TypeScript/lint và focused Vitest đạt. GitHub CI vẫn **tắt theo yêu cầu người dùng**; không ghi đây là PR đã merge, không báo D8 hoặc D4 hoàn thành.

**Chưa đạt:** oracle ngày Q10 0/31, điều kiện chuyên sâu Q33–34, quy tắc cân Phô chú Q10, deep link đến từng đoạn và chứng minh quyết định selection cùng calendar. D1/D8 vẫn **PARTIAL**.

**Mở rộng Q33 tu tạo có nguồn:** Phần reader Q33 hiện còn dẫn **8 mệnh đề tu tạo** từ [bản đọc khai sơn / tu sơn / tu hướng / Trung cung](d1-q33-construction-orientation-scope.md), Việt Tập II p742–743/PDF745–746, Hán WYG_032-39b..40b. \`GET /book/volumes/33/source-evidence\` trả thêm \`soMenhDeTuTao=8\`, \`soMenhDeTuTaoDuocPhepKetLuanNgay=0\`, \`menhDeTuTao\`. Web client tự so 8 ID, phạm vi MOI/TU_SON/TU_HUONG/TRUNG_CUNG, bản chữ Hán và folio pinned **theo thứ tự**, trang Việt/PDF cùng hai source refs; test giả 8 chứng cứ và sửa status oracle bị từ chối. Reader thêm phần mở rộng liệt kê 8 đoạn, không lấy tên loại sửa để chọn ngày.

**Bổ sung tu phương nguồn-only:** \`GET /book/volumes/33/source-evidence\` trả thêm **8 mệnh đề tu phương** từ Việt Tập II trang in 744–745/PDF747–748 và Hán WYG_032-40b..42a, gồm ba loại nguồn: phương không lợi, phương có cát thần, hung sát có thể chế trừ ngoại lệ và nguyên tắc trước khi chọn năm/tháng/ngày. API: \`soMenhDeTuPhuong=8\`, \`soMenhDeTuPhuongDuocPhepKetLuanNgay=0\`. Client ghim độc lập **8 ID, nguyên trích Hán, tờ Hán, trang Việt và nhãn phân loại**, từ chối metadata giả, lời phán ngày, câu Hán đổi hoặc thiếu chứng cứ. Reader có một \`<details>\` riêng, không cho chọn tự động hướng tốt.

**Tra tu tạo theo bối cảnh được người dùng chọn:** reader Q33 thêm lựa chọn xây mới/sửa phía trước/sau, Trung cung; **POST tra mệnh đề cần đọc** và đối chiếu response với 8 source clauses đã được client kiểm chứng, không làm một bộ tính lịch. [Hợp đồng, giới hạn và kiểm thử](d1-q33-construction-context-source-reader.md).

## Giao diện tra cứu nguyên thư (frontend)

- **Tra cứu → nhóm Lợi dụng → Quyển 33:** phần tra có nhãn \`TraBangTuongChuQ33\`, gọi cùng endpoint \`/book/volumes/33/source-evidence\` **chỉ khi người dùng chọn “Đọc bảng nguyên thư Q33”**; không tự lấy dữ liệu ở lần render ban đầu.
- Thay vì yêu cầu một năm sinh cá nhân, người dùng chọn **dòng trong nguyên thư** bằng bộ chọn chứa 60 dòng. Xem theo cặp Việt và chữ Hán nguyên văn, trang in/PDF và folio \`WYG_032-38b/39a/39b\`. Bốn mệnh đề trước bảng là phần đọc riêng, giữ phạm vi **riêng an táng** khi cần.
- Client fail-closed: đúng **60/60 cặp, 4/4 mệnh đề, hai trục Hán–Việt và 0 oracle**, miền lục thập hoa giáp, Can Chi Hán chữ **夘**, nguồn/tờ, thiếu nhóm, sai scope và danh tính chứng bản; sau đó **tự tính WebCrypto SHA-256 trên cả 60 dòng Việt theo thứ tự nguyên bản**, so với fingerprint pinned. Chỉ gắn nhãn SHA chuẩn mà thay cặp không thể đánh lừa client.
- Không sinh Nên/Kị, xếp hạng ngày hoặc kết luận người dùng; không DOB hay năm sinh trong URL. Nếu thiếu \`crypto.subtle\`, lỗi mạng hoặc bản nguồn không hợp lệ thì **không hiển thị chứng cứ giả**. Các request cũ được hủy khi có request mới hoặc unmount.
- Bộ kiểm thử web: **7 contract tests** (bao gồm đổi chỗ hai đáp án vẫn đúng cấu trúc nhưng bị SHA từ chối), **2 SSR** (chưa tự fetch khi render) và **4 test trang lịch/trang tra cứu** đã đạt. Typecheck/lint đạt. Không chạy full CI khi CI GitHub bị tắt theo yêu cầu.

**Chưa có:** đối chiếu trọn Q33–34 để áp dụng theo một ngày, Q10 31/31 full-day oracle (đang 0/31), bản thể hiện tương tác cùng D4. Đây là reader nguồn D8 **partial**.
