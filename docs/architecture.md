# Architecture

> **Tài liệu kiến trúc hệ thống thống nhất hiện hành:**
> [system-blueprint.md](system-blueprint.md) +
> [ADR 0014](decisions/0014-product-first-complete-system.md).
> Một tác phẩm **Hiệp Kỷ 36 quyển**, một registry/kernel;
> phần dưới đây giữ ranh giới module kỹ thuật, không phải phân engine
> theo quyển hay theo Dụng sự Q11.

> **Kiến trúc nghiệp vụ chốt theo nguồn (2026-11-29):** xem
> [ADR 0013 — Book-led core flows](decisions/0013-book-led-core-flows.md),
> [đối chiếu tổng luận Việt–Hán](research/t1-tong-luan-system-design.md)
> và [kế hoạch migration](book-led-migration-plan.md).
> Các module bên dưới là ranh giới kỹ thuật được **giữ lại**, không phải
> các luồng sản phẩm. Bổ sung Q11 vertical riêng lẻ đang **tạm dừng**.

## Luồng nghiệp vụ chính

- **Xem lịch/phô chú:** ngày hoặc tháng → dữ kiện lịch và thần sát →
  Q11 Nên/Kị theo từng việc → Q10 xét ngoại lệ/phô chú → Nên/Kị có nguồn.
  Không bắt buộc cung cấp ngày sinh chỉ để xem lịch.
- **Chọn ngày giờ:** việc định làm + khoảng thời gian → điều kiện đặc thù
  theo nguồn → kiểm tra ứng viên qua **cùng kernel** Q10/Q11 → danh sách
  thời điểm có giải thích, không chấm điểm tùy ý.
- **Tuyển trạch chuyên sâu:** là **nhánh ngữ cảnh** của chọn ngày, chỉ khi
  việc cần Q33–34, chủ sự, Long–Sơn–Hướng hoặc phép giờ tương ứng. Không
  áp một form và một rule cho mọi việc.

Danh mục Q11 là **dữ liệu tra cứu** không phải danh mục trang chính. Kết quả
phải phân biệt _không chú do cân bằng_, _không thấy rule_ và _chưa xác minh_;
không dùng số hoạt động được implement làm chỉ số chất lượng của ngày.

## Mục tiêu kiến trúc

Tách rõ ba lớp:

1. Lịch pháp: tính dữ liệu khách quan của thời điểm.
2. Tri thức trạch cát: thần sát, Dụng sự, Nghi kị, ngoại lệ.
3. Ứng dụng: tìm ngày, API và giao diện.

Một module không được biết nhiều hơn trách nhiệm của nó.

## Backend boundaries

### calendar

Đầu vào: ngày/giờ, timezone và các tham số lịch pháp cần thiết.

Đầu ra dự kiến:

- Thiên Can, Địa Chi;
- Can Chi năm/tháng/ngày/giờ khi cần;
- tiết khí;
- tháng theo tiết khí;
- Thập Nhị Trực;
- các primitive lịch pháp khác đã được xác minh.

Không được:

- gắn nhãn ngày tốt/xấu;
- biết công việc cưới hỏi, động thổ, an táng;
- áp Nghi kị.

### factors

Nhận dữ liệu từ calendar và sinh các yếu tố có thể kiểm chứng như thần, sát, quan hệ hoặc ngày đặc biệt.

Không được:

- quyết định cuối cùng ngày tốt hay xấu;
- chứa rule UI;
- đọc request HTTP trực tiếp.

### activities

Biểu diễn Dụng sự: một công việc quan tâm đến yếu tố nào, nghi gì, kị gì và điều kiện liên quan.

Một yếu tố có thể có tác động khác nhau với các công việc khác nhau.

### evaluation

Áp dụng:

- quy tắc Nghi kị;
- mức mạnh/yếu nếu nguồn quy định;
- ngoại lệ;
- quy tắc phối hợp;
- điều kiện hóa giải;
- hard prohibition nếu có.

Đây là nơi tạo kết luận nội bộ. Không dùng score tùy ý làm nguồn chân lý.

### date-selection

Orchestration:

- nhận yêu cầu xem ngày;
- gọi calendar;
- gọi factors;
- lấy activity rules;
- gọi evaluation;
- trả DTO/API.

Không chứa bảng thần sát hay công thức Can Chi.

### knowledge

Optional PostgreSQL query/audit catalog:

- mirror Q10/Q11 rule identities;
- mirror target/condition JSONB;
- lưu provenance Việt/Hán dạng relational;
- phục vụ source viewer, research/admin query và audit.

Không được:

- thay arithmetic lịch pháp bằng SQL;
- thêm DB round-trip vào hot path xem ngày;
- trở thành canonical authoring store nếu chưa có migration/validation phase riêng.

Chi tiết: `docs/decisions/0010-postgres-knowledge-catalog.md`.

### observability

Cross-cutting HTTP concern:

- correlation ID;
- structured access logs;
- health/readiness;
- Prometheus-compatible metrics.

Metric labels phải low-cardinality; không đưa raw query string, ngày người dùng chọn hoặc
giá trị nghiệp vụ tự do vào label.

Observability không được đổi kết quả evaluation.

## Frontend

React Router chịu trách nhiệm:

- chọn công việc;
- chọn khoảng ngày;
- hiển thị danh sách;
- hiển thị lý do;
- hiển thị nguồn khi cần.

Frontend không tự tính cát/hung. Backend là nguồn kết quả nghiệp vụ.

## Dependency direction

date-selection -> calendar
date-selection -> factors
date-selection -> activities
date-selection -> evaluation
factors -> calendar domain types
evaluation -> activities/factors domain types
knowledge -> activities/evaluation/source data (mirror/query only)

Không cho calendar phụ thuộc ngược lên evaluation hoặc activities.
Knowledge không được trở thành dependency của date-selection hot path.

## Dữ liệu và code

Ưu tiên:

- công thức toán/lịch ổn định: code;
- bảng ánh xạ có nguồn: data/table;
- Dụng sự/Nghi kị/ngoại lệ: data-driven rule khi có thể;
- custom evaluator chỉ dùng khi rule không biểu diễn sạch bằng schema chung.

Mọi custom evaluator phải có source reference và test.
