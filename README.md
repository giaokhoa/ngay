# Ngày

> **Giao diện đang chuyển đổi:** Trang chủ là lịch tháng/ngày không cần ngày sinh; /chon-ngay có tra chứng cứ một việc trong 1–31 ngày cùng tháng **hoặc 1–366 ngày qua phân trang (31 ngày/trang)** bằng một kernel Q10/Q11 chung, và **không yêu cầu ngày sinh**; 38 route legacy tồn tại riêng, không còn lồng vào `/chon-ngay`. Liên kết chứng cứ giữ múi giờ IANA. Đây chưa phải chọn ngày tốt/xấu vì oracle Q10 chưa đầy đủ. Xem [báo cáo D5](docs/research/d5-shared-source-range-j1-j2.md).

> **Định hướng hệ thống đã chốt 29/11/2026:** chỉ dùng **một bộ sách
> Hiệp Kỷ Biện Phương Thư (36 quyển)**. Học tổ chức trải nghiệm từ các
> trang Vạn niên lịch Trung Quốc nhưng chỉ dùng Việt/Hán của _Hiệp Kỷ_
> cho mọi phép luận. Xem [thiết kế tổng thể](docs/system-blueprint.md),
> [ADR 0014](docs/decisions/0014-product-first-complete-system.md),
> [roadmap hiện hành](docs/implementation-roadmap.md),
> [kiểm toán code 02/12/2026](docs/current-implementation-status.md) và
> [ma trận nguồn 36 quyển](docs/source-to-system-matrix.md).
> **Không mở thêm Q11 vertical/page/endpoint khi chưa có kernel chung.**

Ứng dụng xem ngày tốt/xấu dựa trên hệ thống quy tắc được nghiên cứu và đối chiếu từ Hiệp Kỷ Biện Phương Thư bản Việt và Hán bản.

## Stack

- Backend: NestJS
- Knowledge/query catalog: PostgreSQL qua `pg` (optional)
- Frontend: React + React Router + Vite
- Package manager: pnpm workspace
- CI: GitHub Actions

## Quy ước đặt tên

Quy ước này được áp dụng cố định cho project:

- Folder và filename: English, kebab-case.
- Class, type, interface, enum, function, biến và hằng nghiệp vụ do project định nghĩa: tiếng Việt không dấu.
- Suffix/kết cấu framework giữ nguyên: Service, Controller, Module, Repository, Dto, Entity, Guard, Pipe, Interceptor.
- API/symbol đến từ thư viện bên thứ ba giữ nguyên tên gốc; không alias sang tiếng Việt chỉ để dịch.
- Text giao diện: tiếng Việt có dấu.
- Hán văn gốc chỉ dùng cho nguồn dẫn, đối chiếu và audit; không dùng làm identifier nghiệp vụ.

Ví dụ file apps/api/src/calendar/calendar.service.ts chứa class TinhLichService và hàm tinhThongTinNgay.

## Production runtime

API production:

```bash
pnpm --filter @ngay/api build
HOST=0.0.0.0 PORT=3000 pnpm --filter @ngay/api start:prod
```

Runtime fail-fast nếu `PORT` ngoài `1..65535` hoặc `HOST` không hợp lệ.
Health probes:

- `/health/live`
- `/health/ready`

Web hiện dùng relative API path, nên deployment baseline là same-origin/reverse proxy.
Không bật CORS wildcard. Chi tiết: `docs/decisions/0009-production-runtime-baseline.md`.

## Internal knowledge catalog

PostgreSQL chỉ phục vụ research/audit nội bộ và không được public qua web edge.
Engine xem ngày vẫn tính in-memory bằng TypeScript. Chi tiết kỹ thuật nằm trong
`docs/decisions/0010-postgres-knowledge-catalog.md`.

Khởi động Postgres cho development/research:

```bash
pnpm pg:up
cp .env.example .env
set -a
. ./.env
set +a
```

Khi `DATABASE_URL` có giá trị, API tự tạo schema và sync knowledge mirror.
Các endpoint knowledge chỉ dành cho mạng/API nội bộ.

Dừng Postgres:

```bash
pnpm pg:down
```

## Production-like full stack

Build artifacts:

```bash
pnpm build
```

Không cần Vite dev server ở production. Web package có static server + same-origin
reverse proxy:

```bash
# API
DATABASE_URL=postgresql://... HOST=127.0.0.1 PORT=3000 \
  pnpm --filter @ngay/api start:prod

# Web
API_ORIGIN=http://127.0.0.1:3000 HOST=127.0.0.1 PORT=8080 \
  pnpm --filter @ngay/web start:prod
```

Docker full stack:

```bash
export POSTGRES_PASSWORD='change-me-demo-password'
pnpm prod:up
```

Mở `http://localhost:8080/`. Chỉ web port được publish; API/Postgres nằm trong
private compose network.

Observability:

- `/health/live`
- `/health/ready`
- API-internal `/metrics` theo Prometheus text format
- `X-Request-Id` + structured JSON HTTP logs

Production exit checklist: `docs/production-readiness.md`.

## Kiểm thử và trạng thái CI

**GitHub Actions CI đang tắt thủ công (`disabled_manually`) theo chỉ đạo chủ repo.**
Không tự bật lại hoặc đòi status `Verify` để merge. Xem
[ADR 0016](docs/decisions/0016-local-verification-while-github-ci-disabled.md).

Mỗi PR cần kiểm tra **đúng commit/tree**. Lệnh `pnpm run verify:local`
trên cây Git sạch chạy frozen install + format/lint/typecheck/tests/build,
in commit/tree và thông báo rõ **GITHUB_ACTIONS=NOT_RUN**.
Muốn kiểm thêm production Compose và hai Docker image, dùng
`pnpm run verify:local --with-docker` tại máy có Docker. Không coi
kiểm thử cục bộ là chứng nhận GitHub CI và không coi test xanh là
oracle chọn ngày của Quyển 10/11. Không merge khi kiểm thử áp dụng thất bại.

## Kiến trúc dự kiến

- calendar: lịch pháp nền, Can Chi, tiết khí, tháng theo tiết khí, 12 trực.
- factors: tính thần sát và các yếu tố của ngày.
- activities: quy tắc Dụng sự theo từng công việc.
- evaluation: Nghi kị, ngoại lệ và xử lý cát/hung.
- date-selection: orchestration/API xem ngày.

## Dành cho Agent

Mọi Agent phải đọc AGENTS.md trước khi sửa code.

Tài liệu bắt buộc:

- docs/architecture.md
- docs/source-policy.md
- docs/research-workflow.md
- docs/testing.md
- docs/implementation-roadmap.md
- docs/current-implementation-status.md
- docs/research-index.md
- docs/decisions/

Nếu task liên quan công thức hoặc quy tắc xem ngày mà chưa có trạng thái VERIFIED trong research index, phải research và ghi nguồn trước khi implement.
