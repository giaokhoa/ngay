# Roadmap hiện hành — Ngày

**Cập nhật: 02/12/2026; cơ sở kiểm toán: `main@9af749a`.** Đây là kế hoạch còn hiệu lực, không phải nhật ký các PR. Báo cáo có đối chiếu mã nguồn và các giới hạn đã kiểm nằm ở [current-implementation-status.md](current-implementation-status.md). Các chứng cứ nghiên cứu và diễn biến lịch sử nằm trong [research-index.md](research-index.md), [research/](research/) và lịch sử Git; **không chép nối nhật ký vào roadmap**.

**Kiến trúc không đổi:** chỉ một tác phẩm _Hiệp Kỷ Biện Phương Thư_ (36 quyển), hai chứng bản Việt/Hán; một registry và một đường đánh giá theo ngữ cảnh. Xem [ADR 0014](decisions/0014-product-first-complete-system.md), [system-blueprint.md](system-blueprint.md), [source-to-system-matrix.md](source-to-system-matrix.md). Không tạo thêm một engine, route, evaluator hay bộ luật riêng cho mỗi quyển/Q11.

## 1. Đã triển khai — không mở lại như việc chưa làm

| Mốc | Phần đã có trong `main`                                                                                                                   | Giới hạn phải giữ                                                                                                                       |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| D0  | Blueprint, ma trận 36 quyển, hợp đồng và ADR kiến trúc                                                                                    | Đã chốt, không phải chỉ “docs-only pending”                                                                                             |
| D1  | Source registry, bản Hán pin, 31 khoản Q10, 73 mục Q11, kiểm cấu trúc/nguồn ở startup, outcome ba trục và cổng kiểm chứng riêng           | Chưa tương đương full semantic compiler/oracle                                                                                          |
| D2  | Lịch pháp/Can Chi/tiết khí/Trực, nhiều factor có nguồn; bảng Q32 đã khóa **60/60 hàng, 720/720 ô** Thần giờ/Ngũ Bất Ngộ **ở phạm vi hẹp** | Không phải 720 ô phép chọn giờ; Q32 Hán thiếu nguyên hàng Nhâm Tý                                                                       |
| D3  | Trang chủ lịch công khai không DOB; route `/lich`, `/lich/:date`, `/chon-ngay`, `/tra-cuu`                                                | UI và accessibility cần kiểm nghiệm thêm bằng trình duyệt                                                                               |
| D4  | Source-day Q10/Q11 cùng đường chứng thư; các chứng cứ/âm tính/ngoại lệ nguồn trong phạm vi riêng                                          | **Q10: 0/31 oracle cân toàn ngày;** không phát Nên/Kị toàn ngày                                                                         |
| D5  | Lịch tháng/ngày; trang chứng cứ theo việc **1–366 ngày, 31 ngày/trang**; deep link hai chiều giữ ngày/mục/múi giờ IANA                    | Đây là _tra chứng cứ ứng viên_, **không** phải xếp hạng/chọn được ngày                                                                  |
| D6  | 38 URL/alias legacy còn được phục vụ; đã gộp một số evaluator legacy, có công bố phạm vi                                                  | 38 route legacy còn hoạt động; `/chon-ngay` không còn lồng UI legacy. Chưa thay evaluator legacy; không lấy `TOT` làm toàn-sách verdict |
| D7  | Nghiên cứu source-only Q2/Q3/Q8, Q33/Q34 và một số contract không gian                                                                    | Chưa có engine chuyên sâu năm–sơn–hướng–giờ có oracle toàn phần                                                                         |
| D8  | Reader nguồn Q10/Q11/Q33, registry 36 quyển, trường hợp dị bản và giới hạn nguồn                                                          | Reader không có quyền tuyên bố phép chọn ngày                                                                                           |
| D9  | Route lazy, API/web production config, kiểm thử unit/integration, baseline quan sát và bảo mật                                            | Không có báo cáo p95 hoặc chứng nhận triển khai thực tế; GitHub Actions CI hiện tắt                                                     |

**Mốc đếm đúng:** 36/36 quyển inventoried; 23/36 có oracle một phần, 13/36 chưa implement toàn quyển; 0/36 full-volume oracle ([han-source-completeness.md](han-source-completeness.md)). 38/73 Q11 được thử theo phạm vi legacy; **73/73 bản văn Q11 có chứng thư** nhưng không đồng nghĩa 73/73 ngày có kết luận. Trên ngày mẫu 29/11/2026, nghiên cứu PC01 gần nhất ghi **56/73 mục khóa được mệnh đề ngày** — khác hẳn chứng nhận Q10 toàn ngày. Không dùng các số này làm “% hoàn thành sản phẩm”.

## 2. Việc còn thiếu, xếp theo dependency

### P0 — Quyết định theo sách, tuyệt đối không suy diễn

1. **Q10 PC01 và toàn bộ thứ tự phô chú:** kiểm chứng độc lập tình huống Nghi/Kị đồng thời, cân nặng/nhẹ, xóa hay giữ Kị, Chuyên Kị, `諸事皆忌`, giao tiết; tạo oracle hai chứng bản cho từng phép. **Giữ `duocKetLuanNgay=false` khi chưa đủ.**
2. **Đóng các phần Q11/source-day còn UNKNOWN:** đặc biệt các mốc `土王用事後`, `母倉`, sai khác hai chứng bản, điều kiện năm/tháng/giờ/chủ sự; không đổi UNKNOWN thành `KHONG_KHOP` chỉ để tăng coverage.
3. **Admission gate thực sự ở đường phát hành:** mọi result Q10/Q11 dùng chung provenance, revision, missing-context và Q36 rejection; test fail-closed, không cho adapter cũ nâng verdict.
4. **Regression độc lập:** cùng `date+activity+timezone+context+revision`, API một ngày, dải ngày và link UI phải giữ cùng chứng thư; test đối chứng với nguyên bản, không tự lấy implementation làm expected.

### P1 — Hoàn tất một hành trình nhất quán, không nhân bản

5. **D6 migration:** phân loại/từng bước thay 38 URL legacy bằng adapter tới luồng chung, bảo tồn deep-link và dữ liệu phù hợp; dỡ legacy verdict/UI sau khi đối chiếu hành vi có nguồn và công bố thay đổi. Tránh `38` UI/evaluator riêng.
6. **D5/D3 trải nghiệm:** kiểm điều hướng bàn phím, focus, loading/error/retry, phân trang, link ngày/ngữ cảnh, mobile và accessibility; không tô màu hay xếp hạng như thể ngày đã được luận.
7. **D8 source UX:** chỉ trình bày bản văn, dị bản, folio, trạng thái điều kiện và thiếu chứng cứ; kiểm anti-tamper và tránh đưa knowledge catalog nội bộ ra public.

### P2 — Chuyên sâu và chất lượng triển khai

8. **D7:** khi Q2/Q3/Q8, Q14–19, Q32, Q33–34 đạt oracle có phạm vi, mới làm chọn giờ/sơn/hướng/chủ sự theo từng profile.
9. **D9:** smoke production web/API/DB và Docker, kiểm an toàn, latency p95, telemetry không PII, rollback/canary. Không công bố release-ready khi chưa chạy thử hệ thống thật.

## 3. Gate để đổi trạng thái

Mỗi capability phải có **source Việt/Hán → điều kiện/ngoại lệ có scope → oracle độc lập → code hợp đồng chung → tests API/web → audit kết quả còn UNKNOWN → kiểm chứng đúng tree**. Pass một bảng nguyên văn, unit test, hoặc một endpoint đọc nguồn **không đủ** để chuyển D4/D5 sang “đã chọn ngày”. Ghi bốn trục riêng: source inventoried, semantics verified, oracle tested, production enabled.

Mỗi PR/ticket ghi `Capability`, `DependsOn`, `SourceScope`, `Inputs`, `Outputs`, `Fixtures`, `Acceptance`, `AffectedModules`, `Rollback`. Khi hoàn tất phải cập nhật [current-implementation-status.md](current-implementation-status.md) theo code và thêm chứng cứ vào [research-index.md](research-index.md); **đừng thêm dòng PR thời gian vào roadmap này**.

GitHub Actions `CI` đang `disabled_manually` theo [ADR 0016](decisions/0016-local-verification-while-github-ci-disabled.md). Kiểm `pnpm run verify:local` trên đúng commit/tree; ghi rõ kiểm thử chạy/không chạy, tuyệt đối không tự bật GitHub workflow hay gọi local PASS là GitHub CI PASS.
