# D1.7 — Cổng cấu trúc registry nguồn tại lúc khởi động API

Ngày 30/11/2026. Theo `docs/implementation-roadmap.md`, D1.7 đòi **một validator cho registry thống nhất** và phải thất bại rõ ràng khi rule lạ, thiếu dependency hoặc nguồn mâu thuẫn. Trước bước này, `lapBaoCaoCauTrucHiepKy` mới chạy trong thư viện và test, **không được gọi khi máy chủ Nest khởi động**.

## Đã nối vào runtime

`apps/api/src/bootstrap.ts` gọi `xacNhanRegistryHiepKyTruocKhoiDong()` **trước** `NestFactory.create(UngDungModule)`. Hàm dùng chính `lapBaoCaoCauTrucHiepKy` kiểm chung một registry D1, gồm:

- 36 quyển thuộc **một tác phẩm**, 31 khoản Phô chú Q10 và 73 section dụng sự Q11;
- các validator hiện hữu từ source registry, Q10/11 canonical, Q36 anti-oracle và Q33 (60 cặp Việt–Hán + bốn mệnh đề trước bảng);
- phân hoạch 60 cặp Q33 thành đã đối chiếu Hán/chưa đối chiếu Hán; kết luận ngày không được lớn hơn chứng cứ tương ứng. Kiểm thêm tám mệnh đề tu tạo Q33 (khai sơn/tu sơn/tu hướng/Trung cung), bảo toàn trang Việt và tờ Hán. Đã kiểm thêm tám mệnh đề riêng về phân loại phương, thứ tự năm–tháng–ngày và ngoại lệ tu phương.

Bất kỳ lỗi cấu trúc hay khác số mốc trên đều ném `BOOK_SOURCE_REGISTRY_STARTUP_BLOCKED: ...`; **không dựng server để vẫn trả ra chứng cứ sai**. Không đưa năm sinh/ngữ cảnh người dùng vào thông báo lỗi: đây là gate dữ liệu nguồn tĩnh, không đọc request. API `/book/volumes/33/source-evidence` cũng tự kiểm registry Q33 trước khi trả.

Cổng bootstrap nay cũng kiểm 22 danh tính Hán/Việt Trực Quyển 4 và trạng thái tháng âm/dương, qua [bảng chứng độc lập D2.2](d2-q4-22-original-han-officer-position-matrix.md), không chạy thêm bộ tính lịch mới.

## Giới hạn

Cổng này **không nạp được quy tắc mới** và **không chứng nhận Yi/Ji/cát-hung theo ngày**. Đây là bước bắt buộc cho D1.7 “fail loud” đối với schema nhập nguồn ở thời điểm khởi động, **chưa phải** compiler Q10 D4 đầy đủ hoặc đủ điều kiện triển khai source-based evaluation. Q10 còn 0/31 full-day oracle; Q33 60/60 được so văn bản nhưng 0/60 full-day oracle.

Kiểm thử gồm dữ liệu registry thật sạch, các trường hợp giả số quyển/Q10/Q11/đối chiếu Q33 và chứng nhận oracle vượt số nguồn, cùng một HTTP smoke mở ứng dụng thật qua Nest. Focused Vitest/TypeScript/lint đã đạt. CI GitHub vẫn **tắt theo yêu cầu của người dùng**, không merge trước quy trình Verify khi được bật lại.
