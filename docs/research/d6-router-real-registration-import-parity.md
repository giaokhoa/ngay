# D6 — Hợp đồng 38 route từ router thực và registry Q11 gốc

**Ngày: 30/11/2026.** Tiếp sau bước đối chiếu catalog 73 mục Q11 với 38 khóa `DUONG_DAN`.

## Lỗ hổng kiểm chứng được đóng

Danh sách `DUONG_DAN` có đủ 38 khóa vertical nhưng một khóa **không tự chứng minh** nó đã được khai báo trong `createBrowserRouter`. Kiểm thử cũ chỉ so registry Q11 với danh sách cấu hình; một route bị xóa hoặc khai báo trùng trong `apps/web/src/router.tsx` có thể trượt qua phép kiểm này.

`apps/web/src/api/canonical-q11-real-router.spec.ts` dùng TypeScript AST đọc **trực tiếp** `apps/web/src/router.tsx` (không build/test một router giả). Mỗi route phải có chính xác một thuộc tính `path: DUONG_DAN.MA`; không chấp nhận tên không tồn tại; phải có đúng một renderer `Component` hoặc `element`. Renderer component phải có **named import** trong chính file router, kể cả hai component lồng nhau ở `/chon-ngay`. Test còn chạy qua **registry backend Q11 thực**, không tạo 73 tiêu đề giả.

## Giới hạn

- **43 route thật** = 5 route điều hướng công khai + **38 route vertical Q11** đã có. 35/73 đề mục nguồn không có vertical không được giả thành trang riêng.
- Test cố tình sửa các trường hợp _trùng route, sai mã route, thiếu path, thiếu import, renderer không hợp lệ_ và đòi fail-closed.
- Không tạo màn hình, backend evaluator, URL redirect hay phán Nên/Kị mới. Không chuyển source-only heading thành chức năng chọn ngày đã xác minh.

## Điểm còn thiếu của D6 gate

Đây là kiểm thử **route registration + import contract**, chưa phải dual-run legacy/canonical đã có độc lập đủ nguồn Q10, cũng chưa có kiểm thử điều hướng bằng browser thật. Các profile không đủ oracle phô chú vẫn phải để trạng thái blocked/partial. **D6 gate CHƯA ĐẠT.**
