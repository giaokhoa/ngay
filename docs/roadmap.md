# Roadmap

> **ROADMAP ACTIVE (29/11/2026):** [implementation-roadmap.md](implementation-roadmap.md).
> **SYSTEM BASELINE:** [system-blueprint.md](system-blueprint.md),
> [ADR 0014 — chỉ một sách Hiệp Kỷ](decisions/0014-product-first-complete-system.md),
> [ma trận 36 quyển](source-to-system-matrix.md).
> Phần Phase 0–6 dưới đây là **lịch sử phát triển**, không dùng để
> mở việc mới theo Q11. Giai đoạn ưu tiên hiện hành: D0 → D1 → D2/D3 →
> D4 → D5 → D6 → D7/D8 → D9.

> **Điều chỉnh ưu tiên ngày 2026-11-29:** Phase 5 (Activity Coverage) phía dưới
> mô tả **lộ trình lịch sử** đã dùng để khởi tạo ứng dụng, **không còn là
> thứ tự triển khai được duyệt**. Đóng băng việc nhân rộng các Dụng sự cho tới
> khi hoàn thành các cổng A–D trong
> [book-led-migration-plan.md](book-led-migration-plan.md), theo
> [ADR 0013](decisions/0013-book-led-core-flows.md).
> Giữ nguyên nội dung lịch sử dưới đây để truy vết, không đọc như kế hoạch
> phát triển tiếp theo.

Roadmap ưu tiên vertical slice có thể kiểm chứng, không nhập toàn bộ sách trước khi engine chạy.

## Phase 0 - Foundation

Mục tiêu:

- CI xanh;
- convention cố định;
- AGENTS.md;
- kiến trúc module;
- source/research/testing policy.

Exit criteria:

- Agent mới có thể đọc repo và biết cách làm việc mà không cần hỏi lại convention.

## Phase 1 - Calendar Foundation

Phạm vi:

- Thiên Can;
- Địa Chi;
- vòng 60 Can Chi;
- tiết khí;
- tháng theo tiết khí;
- Thập Nhị Trực.

Không làm:

- thần sát đầy đủ;
- đánh giá tốt/xấu.

Exit criteria:

- API/domain trả được dữ liệu lịch pháp xác định;
- boundary tests ở tiết khí;
- CI xanh.

## Phase 2 - Verified Factors

Chỉ implement các yếu tố đã VERIFIED qua research.

Ưu tiên yếu tố dùng chung cho nhiều công việc.

Exit criteria:

- factor registry có provenance;
- có oracle tests từ sách cho các bảng đã triển khai.

## Phase 3 - One Activity End-to-End

Chọn một công việc có nguồn đủ rõ.

Luồng:
date -> calendar -> factors -> activity rules -> evaluation -> API -> UI.

Exit criteria:

- một công việc chạy end-to-end;
- mọi kết luận có lý do;
- không có score tùy ý;
- có source reference.

## Phase 4 - Conflict and Exceptions

Mở rộng Quyển Nghi kị:

- phối hợp cát/hung;
- ngoại lệ;
- Đức/thần liên quan;
- hard prohibitions khi source quy định.

Exit criteria:

- rule phối hợp có test phân biệt;
- không dùng boolean hoặc score quá thô để thay thế ngoại lệ.

## Phase 5 - Activity Coverage

Mở rộng lần lượt các công việc trong Dụng sự.

Ưu tiên:

- cưới hỏi;
- chuyển nhà/nhập trạch;
- động thổ/sửa chữa;
- khai trương;
- xuất hành;
- an táng.

Danh sách cuối phải bám nguồn, không bám popularity.

## Phase 6 - Production Hardening

- [x] persistence/query catalog khi thực sự cần: PostgreSQL knowledge mirror, không ép hot path;
- [x] source viewer/admin research tooling: `/rules` + SQL-backed filters/provenance;
- [x] performance: in-memory evaluation + indexed PostgreSQL query path;
- [x] observability: request ID, structured logs, health, Prometheus metrics;
- [x] security: security headers, same-origin proxy, non-root containers, private API/PG;
- [x] deployment: production web server, API/web Dockerfiles, full-stack compose, CI image build.

Exit criteria chi tiết: `docs/production-readiness.md`.

## Nguyên tắc phase

Không nhảy phase bằng cách hard-code kết quả.

Nếu một phase bị chặn bởi source chưa rõ, mở research task thay vì đoán.
