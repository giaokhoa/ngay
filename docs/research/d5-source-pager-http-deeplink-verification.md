# D5 — Kiểm chứng phân trang nguồn qua Nest HTTP và deep link

**Ngày:** 01/12/2026. **Phụ thuộc:** [API và UI phân trang nguồn qua nhiều tháng](d5-source-pager-http-multimonth.md); thêm chứng nhận vận hành chứ không thêm quy tắc hay kết luận lịch.

- `book-activity-source-pages-http.spec.ts` mở ứng dụng Nest **thật** bằng `taoUngDung`, gồm startup guard nguồn 36 quyển, dùng `listen(0, '127.0.0.1')` để gửi HTTP `GET /book/volumes/11/activity-source-pages` thật. Hai trang qua năm nhuận 2028 đi đúng 28/02, 29/02, 01/03, 02/03, không lặp hoặc bỏ ngày; kết quả JSON vẫn `CHUA_DU_ORACLE_Q10_Q11`, không có `ngayTot`, `ngayGoiY`, thông tin năm sinh hay khả năng xếp hạng.
- Giới hạn **366 ngày** được chấp nhận ở mức truy vấn nhưng `gioiHan=1` chỉ thực sự xử lý một ngày; 367 ngày, `SECTION_74`, giờ IANA giả, cursor ngoài phạm vi và size 32 đều trả HTTP **400**. HTTP test ngăn sai lệch giữa decorator/controller và request thật.
- `TraChungCuTheoViecTrongKhoang` khởi tạo chế độ nhiều tháng từ deep link có `tuNgay` và `denNgay` khác tháng hoặc tham số rõ ràng `traNhieuThang=1`. Link một tháng cũ giữ chế độ mặc định; bảng nguồn vẫn không chọn ngày. SSR test có checked checkbox đúng và cảnh báo không cần ngày sinh.

**Phạm vi tiếp tục bị chặn:** Q10 0/31 full-day oracles; D4/D5 selection verdict chưa đạt. Điều này là kiểm tra đường HTTP và trình bày UI của nguồn còn thiếu, không phải gia tăng tỷ lệ đã tính xong phép chọn ngày/giờ.
