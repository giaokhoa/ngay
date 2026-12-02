# Q11 §§6/12 — phủ định mệnh đề Nghi ghép từ nhóm Mã/Trực Kiến vắng mặt

**Ngày 02/12/2026. Đây là phép xét mệnh đề nguồn, KHÔNG là quyết định Nên/Kị của ngày.**

## Nguyên thư và phạm vi

- Việt bản người dùng cung cấp **Tập I, trang in 845/PDF 852 (Q11 §6, Ban chiếu)** và **trang in 847/PDF 854 (Q11 §12, Tuyên chính sự)**, đã kiểm trực tiếp ảnh scan. Hán WYG_011-7b và 9a đã ghim nguyên văn ở hai mục: **又天恩與驛馬天馬建日併者**.
- Quyển 5, Việt Tập I tr.404–405/PDF411–412 và Hán WYG_005-18b..19a: bảng **15 Can Chi của Thiên Ân**.
- Quyển 6, Việt Tập I tr.481/PDF488 và tr.532/PDF539, Hán WYG_006-8b/51b: hai vị trí **Dịch Mã** (驛馬) và **Thiên Mã** (天馬) độc lập theo tháng.
- Quyển 4: **ngày Kiến** (建日) theo Thập nhị Trực, phải nhất quán tháng theo tiết và Chi ngày. Ngày giao tiết thay đổi Chi tháng không thể lấy Trực giữa trưa làm toàn ngày.

Ngữ pháp của hai nhóm **Thiên Ân** 與 **Dịch Mã, Thiên Mã, ngày Kiến** không cho tự quy định phép VÀ/HOẶC bên trong nhóm sau. Nhưng **toàn bộ nhóm sau đều vắng mặt** thì mệnh đề ghép không thể khớp, bất kể cách giải cấu trúc nội bộ nào. Tương tự, **Thiên Ân không khớp** phủ định riêng mệnh đề ghép này.

## Phép đọc đã triển khai

Trong compiler chứng thư Q11 chung, riêng mệnh đề **又天恩與驛馬天馬建日併者** của §§6 và 12:

- Nếu bảng Q5 xác minh Thiên Ân không có, hoặc cả **ba điều kiện** Dịch Mã, Thiên Mã và Trực Kiến đều được Q6/Q4 chứng minh không có **trọn ngày**, trả `KHONG_KHOP_DIEU_KIEN` cho **một dòng Nghi ghép**.
- Nếu ít nhất một điều kiện cần chưa xác minh, giữ `CHUA_DU_CHUNG_CU`. Có Thiên Ân và một thành viên nhóm sau cũng **không** nâng thành `KHOP_DIEU_KIEN`.
- Giao tiết: vị trí tháng và Trực giữ UNKNOWN; chỉ bảng Can Chi Thiên Ân không phụ thuộc tháng vẫn dùng được để phủ định.
- Không thay quyền phô chú Q10 PC02/PC03, không sửa Kị gốc khác và không tạo ngày nên chọn.

Code: `apps/api/src/evaluation/q11-original-section-closure.ts`. Chứng thư gốc 73 mục được tính **một lượt** qua kernel Q10/Q11 đã có; UI/API cũ đọc cùng chứng thư, không thêm evaluator Q11 riêng.

Đối chứng độc lập: `q11-joined-tianen-horses-negative.spec.ts` chép **15 ngày Thiên Ân Q5 + 12 tháng × 2 bảng Mã Q6** trực tiếp vào test, đối sánh Q4 ngày Kiến; bao phủ 720 tổ hợp Can Chi/tháng cho cả §§6/12 và **240 ngày thật thuộc hai múi giờ**, giữ một lượt factor và không một phán quyết cuối. Ví dụ nguyên tố Thiên Ân có ở **Giáp Tý**, nhưng tháng Dần thì cả hai Mã Q6 ở Thân/Ngọ và ngày Tý không có Trực Kiến, vì thế chính dòng Nghi ghép bị phủ định. `q10-pc02-pc03-priority-source-day.spec.ts` đối chứng riêng phép âm tính này và ranh ngày giao tiết.

**Ngày dân sự thực nghiệm:** Trong 120 ngày đầu 2026 ở `Asia/Ho_Chi_Minh`, có **20 ngày** Thiên Ân hiện diện nhưng cả Dịch Mã/Thiên Mã/Trực Kiến đều không khớp. **07/01/2026** là ngày **Tân Tị**, tháng tiết **Sửu**, Trực **Định**: Thiên Ân Q5 có nhưng hai Mã tháng Sửu ở Hợi/Thìn, nên cả §§6/12 trả `KHONG_KHOP_DIEU_KIEN` cho đúng một câu Nghi ghép. API `day-source-evidence` đã kiểm HTTP 200 cho hai mục và `duocKetLuanNgay=false`.

**Chưa khóa:** giải phép VÀ/HOẶC nội bộ nhóm, điều kiện Nghi dương tính cho hai mục này, phép cân Q10 đầy đủ và các mệnh đề Q11 khác (đặc biệt 15 khoản 土王用事後). Không dùng số mệnh đề nguồn được phủ định để suy ngày xấu hoặc ngày tốt.
