# AGENTS.md

> **QUYẾT ĐỊNH KIẾN TRÚC HIỆN HÀNH (2026-11-29):**
> Chỉ **một** hệ thống dùng _Hiệp Kỷ Biện Phương Thư_, 36 quyển liên kết;
> không thêm sách khác, không tạo một engine/page/API theo quyển hoặc
> theo từng mục Q11. Roadmap thực thi bắt buộc:
> [docs/implementation-roadmap.md](docs/implementation-roadmap.md),
> trạng thái code đã kiểm [docs/current-implementation-status.md](docs/current-implementation-status.md).
> Thiết kế [docs/system-blueprint.md](docs/system-blueprint.md),
> quyết định [ADR 0014](docs/decisions/0014-product-first-complete-system.md).
> **Đóng băng mở Q11 vertical mới**. Mọi PR nghiệp vụ phải nêu capability,
> source scope, dependency, oracle và gate theo roadmap active.

Tài liệu này là hướng dẫn bắt buộc cho mọi Agent làm việc trong repository này.

## Mục tiêu

Xây dựng ứng dụng xem ngày tốt/xấu dựa trên hệ thống quy tắc của Hiệp Kỷ Biện Phương Thư, ưu tiên tính đúng, truy được nguồn và kiểm chứng được bằng test.

## Trước khi sửa code

1. Đọc README.md.
2. Đọc docs/architecture.md.
3. Đọc docs/source-policy.md.
4. Đọc docs/research-workflow.md nếu task liên quan công thức, thần sát, nghi kị hoặc dụng sự.
5. Đọc docs/testing.md trước khi thêm logic.
6. Kiểm tra docs/decisions/ để không mở lại quyết định đã chốt nếu không có lý do mới.
7. Đọc docs/current-implementation-status.md; **mở code/test đúng commit đang dùng** trước khi báo cáo xong/chưa xong, không suy từ issues CLOSED hoặc roadmap lịch sử.

## Quy ước đặt tên

- Folder và filename: English, kebab-case.
- Class, type, interface, enum, function, biến và hằng nghiệp vụ do project định nghĩa: tiếng Việt không dấu.
- Suffix framework giữ nguyên tiếng Anh: Service, Controller, Module, Repository, Dto, Entity, Guard, Pipe, Interceptor.
- Symbol/API của thư viện bên thứ ba giữ nguyên tên gốc.
- Text hiển thị: tiếng Việt có dấu.
- Hán văn chỉ nằm trong dữ liệu nguồn, audit hoặc tài liệu nghiên cứu.

Ví dụ:

- file: apps/api/src/calendar/calendar.service.ts
- class: TinhLichService
- function: tinhThongTinNgay
- enum: ThienCan
- enum value: GIAP

## Luật nguồn

Không được thêm quy tắc xem ngày chỉ từ trí nhớ, kiến thức phổ thông, blog, lịch vạn niên hoặc suy đoán.

Mọi quy tắc nghiệp vụ phải có ít nhất một tham chiếu nguồn đã kiểm tra. Với quy tắc quan trọng hoặc chỗ dịch mơ hồ, phải đối chiếu bản Việt và Hán bản theo docs/source-policy.md.

Nếu source chưa đủ:

- không bịa;
- không tự hòa giải mâu thuẫn;
- ghi rõ điểm chưa xác minh;
- tách task research trước task implementation.

## Luật thuật toán

- Không coi một ngày là tốt/xấu tuyệt đối nếu rule gốc phụ thuộc công việc.
- Không đưa điểm số tùy ý vào engine để thay thế quy tắc cát/hung.
- Không cộng/trừ số lượng thần sát một cách cơ học nếu nguồn không quy định như vậy.
- Các ngoại lệ và quy tắc phối hợp phải được biểu diễn rõ, có test riêng.
- Calculation primitive có thể viết bằng code; knowledge/rule nên data-driven khi phù hợp.
- Không trộn trường phái hoặc nguồn khác vào engine mà không có quyết định kiến trúc được duyệt.

## Luật test

- **Quyết định hiện hành (ADR 0016):** chủ repo chủ động tắt GitHub Actions (`CI: disabled_manually`) và bỏ required check `Verify`; **không tự bật CI**, không giữ PR chỉ vì không có provider check.
- Mỗi PR phải kiểm thử cục bộ **trên đúng commit/tree sẽ merge**: focused tests, TypeScript/typecheck, và các kiểm tra liên quan; ưu tiên `pnpm run ci` toàn bộ khi khả thi. `bash scripts/verify-local.sh` ghi chính xác snapshot và các bước chạy. Không nhận local PASS là GitHub CI PASS.
- Mọi thay đổi logic phải có test; không merge khi kiểm thử áp dụng bị lỗi. Mọi bước chưa chạy phải ghi rõ NOT_RUN.
- Ưu tiên fixture/oracle lấy từ bảng trong sách thay vì test tự suy ra từ implementation.
- Không sửa expected chỉ để làm kiểm thử xanh nếu chưa kiểm tra lại nguồn; CI tắt không làm giảm yêu cầu oracle nguyên thư.

## Phạm vi module

- calendar: lịch pháp nền, không kết luận tốt/xấu.
- factors: sinh thần sát/yếu tố từ dữ liệu lịch pháp.
- activities: quy tắc Dụng sự theo công việc.
- evaluation: Nghi kị, ngoại lệ, phối hợp cát/hung và kết luận nội bộ.
- date-selection: orchestration/API, không chứa công thức nghiệp vụ lõi.

Không đặt logic ở module khác chỉ để đi nhanh.

## Khi hoàn thành một task

PR/commit phải nêu:

- thay đổi gì;
- nguồn nào hỗ trợ;
- test nào chứng minh;
- còn điểm nào chưa chắc;
- kết quả test cục bộ gắn với commit/tree và các bước NOT_RUN; GitHub CI vẫn tắt theo ADR 0016.

Nếu thay đổi kiến trúc hoặc convention, thêm ADR trong docs/decisions/.
