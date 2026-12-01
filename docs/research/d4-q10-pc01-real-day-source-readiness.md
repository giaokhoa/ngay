# D4 / D5 — Q10 PC01: đếm chứng cứ Nên/Kị theo ngày, không nhầm 73 mục đã đọc với 73 mục đã đủ phép luận

**Khảo sát trực tiếp nguyên bản ngày 01/12/2026:** Việt Tập I, **trang in 835, PDF trang 842** (ảnh trang có tiêu đề **ĐIỀU LỆ PHỤ CHÚ**) và Hán **KR3g0051_010.txt, WYG_010-73b**, khoản PC01. Cả hai đều đặt **thứ tự xử lý**: trước tra Nghi/Kị gốc theo thứ bậc công việc, kế đến cân cát–hung theo nặng nhẹ rồi **sau đó** mới quyết định ghi hoặc bỏ Nghi/Kị. Không có căn cứ gọi một mệnh đề nguồn đang khớp là ngày “tốt”. Bản Hán và bản Việt là hai chứng bản riêng; nguyên văn/bản dịch không được lấy thay cho oracle tính điều kiện theo ngày.

## Phát hiện định lượng

Cùng kernel Q10/Q11 hiện đã tạo **73/73 hợp đồng VĂN BẢN nguồn Q11**, nhưng việc đánh giá **toàn bộ điều kiện mệnh đề của từng mục trên một ngày dân sự** mới có một phần. Các số dưới đây lấy từ kết quả chạy nguồn thật, có kiểm thử frozen regression:

| Ngày dân sự (Asia/Ho_Chi_Minh)       | Văn bản Q11 có chứng thư | Mục Q11 đã kiểm được toàn điều kiện theo ngày | Mục còn UNKNOWN | Trạng thái phô chú Q10 |
| ------------------------------------ | -----------------------: | --------------------------------------------: | --------------: | ---------------------- |
| 2026-01-01                           |                       73 |                                            20 |              53 | **Chưa cân**           |
| 2026-02-04 (ngày giao tiết Lập Xuân) |                       73 |                                         **0** |          **73** | **Chưa cân**           |
| 2026-05-01                           |                       73 |                                            37 |              36 | **Chưa cân**           |
| 2026-11-29                           |                       73 |                                        **37** |          **36** | **Chưa cân**           |
| 2028-02-29 (ngày nhuận dương)        |                       73 |                                            37 |              36 | **Chưa cân**           |

Đây là **độ đủ của điều kiện nguồn theo một ngày**, không phải tỷ lệ hoàn thiện tác phẩm, tỷ lệ ngày tốt, xác suất hay điểm số. Trạng thái `CHUA_DU_CHUNG_CU` của từng mệnh đề giữ nguyên, không quy thành điều kiện **không khớp**.

## Cơ chế một kernel và chống giả

- `q10-pc01-day-source-readiness.ts` đi qua **73 Q11 certificate đã tính trong cùng bundle**: kiểm danh tính mục 01–73, đủ văn bản, có phép xác nhận toàn mệnh đề của ngày, đếm các clause UNKNOWN; không dùng lại `DanhGiaNgayService` hay tự tính factor. Phân định `soMucQ11DaKhoaVanBan` và `soMucQ11DaKhoaDieuKienTrongNgay`, thêm ID và lý do từng mục chưa đủ. Hai cờ `daKhoaCanCatHungVaNgoaiLeQ10` và `duocQuyetDinhChuNenKy` **luôn false**.
- `q10-remaining-source-day-bridges.ts` nối kiểm tra đó vào **PC01 hiện có**, không mở một nhánh evaluator mới. Dấu trạng thái giao tiết từ Q10 nguồn phải khớp trạng thái từng mục Q11; giả ngày giao tiết thành ngày đủ điều kiện hoặc ngược lại **bị chặn**.
- `q11-dual-source-query.ts` chiếu cùng trạng thái sang hướng tra **ngày → việc**; `book-day-evidence.controller.ts` và tuyến `GET /book/volumes/11/activity-source-pages` xuất **bản tóm tắt cùng ngày** qua cùng factor pass và cổng kiểm toán nguồn. Web kiểm số mục tổng bằng 73, cờ Q10 false và dữ liệu 1–31 ngày/trang trước khi hiển thị.
- Giao diện ghi rõ “**Đã đối chiếu văn bản 73/73 mục; chỉ xác minh đủ điều kiện theo ngày X/73 mục**”; không tô màu, lọc hay tuyển chọn ngày bằng giá trị X.

## Kiểm thử và hạn chế

- Khoá năm ngày mốc trên, **365 lỗi giả chứng thư (73 mục × 5 kiểu giả)**, kiểm giao tiết ngược Q10/Q11, đối chiếu một factor pass, leap day, HTTP Nest thật, phân trang và Web payload tamper. Bài test dùng bản ghi kết quả từ **cùng source-day kernel** làm cơ sở, nên là audit kiến trúc/độ đủ/anti-forgery, **không thay thế độc lập oracle của toàn bộ 31 khoản Q10**.
- Có mục Q11 đã khóa cả chuỗi mệnh đề trong ngày vẫn **không được dùng làm phô chú hay ngày chọn**, vì Q10 PC01 cần phép cân nặng nhẹ, ngoại lệ 遇德猶忌/專忌, các khoản 02–31 và ngữ cảnh thật. **Q10 0/31 full-day oracle**. D4 và D5 vẫn **PARTIAL**; chưa xác nhận 36 quyển đã được biên dịch đủ.
