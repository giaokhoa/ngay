# D4 — Q4 生氣 (Sinh Khí, Trực Khai) cấp phép ba mệnh đề Kị gốc Q11 §63/65/66

Ngày đọc/đối chiếu: 30/11/2026. Đây là **nguồn quy tắc**, không phải ngày đã chứng nhận toàn bộ.

**Hai chứng bản Q4 chính xác:**

- **Việt Tập I, trang in 326 / PDF trang 333**, bảng “KHAI THỜI DƯƠNG – SINH KHÍ”, xác định **Sinh Khí trên Trực Khai**; đọc trực tiếp ảnh scan, không OCR đại trà.
- **Hán Q4 `KR3g0051_004.txt`, SHA-256 `e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae`**, đúng revision Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a`: **WYG_004-1b** có `開(時陽/)　(生氣/)`; **WYG_004-19b** giải `故平為死神而開為生氣為時陽也`. Tệp Hán archived giữ byte gốc và được test SHA-256 + hai câu chính xác theo từng tờ. Không tự thêm phép xoay Trực riêng.

**Ba vị trí gốc Q11 sử dụng đúng cùng một tên 生氣:**

| Đề mục Q11                    | Chứng chữ Việt/Hán Q11                                                       | Phạm vi đã cấp                                                                            |
| ----------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| §63 `伐木` — chặt cây, đốn gỗ | Việt Tập I **p860/PDF867**; Hán **WYG_011-23b**, câu Kị `忌月建月破月厭生氣` | **Chỉ mệnh đề Kị 生氣** theo Trực Khai; chữ 月厭 Hán không có ở câu dịch Việt vẫn bảo lưu |
| §65 `畋獵` — săn bắn          | Việt T1 **p860/PDF867**, Hán **WYG_011-23b**                                 | Một trong **7 Kị** được đọc true/false ngày không giao tiết                               |
| §66 `取魚` — bắt cá           | Việt T1 **p860–861/PDF867–868**, Hán **WYG_011-23b**                         | Một trong **12 Kị** được đọc true/false ngày không giao tiết                              |

## Dùng lại duy nhất Q4 Trực, không dựng engine lịch mới

- `kiemTraNguonSinhKhiQ4` đối chiếu **đúng Q4, đúng chữ 生氣, bản Việt trang 326, hai nguồn đều verified và đúng một Trực Khai**, thêm SHA manifest pinned. Được gọi lúc bootstrap và trong source build revision.
- `doiChieuSinhKhiQ4TheoTruc(chiThangTheoTiet, chiNgay, yeuToMotLan, coGiaoTiet)` dùng chính `layDacTaYeuToTrucDaKhoaQ11` và `kiemTraYeuToTheoTrucDaKhoa` của bộ nguồn Q4; không tính lại sao bằng công thức tự bịa.
- Ở §63/65/66, mệnh đề `{ chuHan: '生氣', loai: 'YEU_TO', maYeuTo: MaYeuTo.SINH_KHI }` đi qua **cùng** `chungNhanDungYeuToNguon` và source bundle Q10/Q11 đang có. Không tạo vertical săn bắt/câu cá riêng và không sửa metadata 73 đề mục.
- Khi không đổi tháng tiết trong ngày, Trực Khai = **KHOP_DIEU_KIEN**; Trực khác = **KHONG_KHOP_DIEU_KIEN**. Chứng âm tính không lấy từ danh sách sao thiếu một cách mù quáng: validator so trực tiếp danh sách factor với vị trí Q4 đã khóa. Nếu có đổi Chi tháng trong ngày vì giao tiết, trả **CHUA_DU_CHUNG_CU** cho cả ngày, kể cả factor giữa ngày có mặt.
- **Nghi của §63, §65 và §66 vẫn là một mệnh đề KẾT HỢP mùa+Trực+Chi chưa có oracle**, vẫn UNKNOWN. §65/§66 các tháng Thiên Đức/Hợp theo phương quẻ còn UNKNOWN. **Không cấp toàn bộ ngày cát/hung**, `daKhoaToanBoMucQ11TrongNgay=false`, `duocKetLuanNgay=false` và **Q10 vẫn 0/31 oracle whole-day**.

## Kiểm chứng

- Q4 gốc được thử **12 Chi tháng × 60 Can Chi ngày = 720 trường hợp**, gồm 60 đúng Trực Khai và 660 không đúng, kết quả độc lập với chỉ số mười hai Trực. Không dùng so mẫu có thể trùng script.
- Q11 §§63/65/66 mỗi mục thử **720 tổ hợp** xác minh đúng Sinh Khí Trực Khai và toàn bộ các Kị còn lại; **365 ngày dân sự năm 2026** theo luồng bundle, **36 tình huống giao tiết qua 3 múi giờ**, **29 truy vấn hai chiều** dùng đúng một lượt factor/ngày và từ chối giả source certificate. Các mốc biên mùa vẫn không trở thành Nghi theo ngày.
- Khi sửa một trace true/false Sinh Khí, cổng `kiemTraTinhNhatQuanNguonQ10Q11` phải báo sai, thay vì tin trace cũ. Tập tin nguồn Hán Q4 được archive byte-exact và cổng bootstrap kiểm source definition.
- CI GitHub **tắt theo yêu cầu**; chỉ focused Vitest, TypeScript và lint. Chưa mở PR/merge, **chưa nghiệm thu D4/D5**.

Đây là **chuyển một phép nguồn cũ còn UNKNOWN thành điều kiện ngày có chứng cứ trong ba đề mục**, không phải ba bộ chọn ngày đã hoàn thành.
