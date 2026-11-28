# Kế hoạch chuyển Ngày sang kiến trúc theo sách

> **SUPERSEDED / lịch sử** (2026-11-29): bản roadmap triển khai **có hiệu lực**
> là [implementation-roadmap.md](implementation-roadmap.md),
> kèm [system-blueprint.md](system-blueprint.md) và
> [ADR 0014](decisions/0014-product-first-complete-system.md).
> Tài liệu này chỉ giữ để hiểu nguồn gốc quyết định D0.

Status: **CHỐT THỨ TỰ THỰC HIỆN**, chưa sửa code (2026-11-29).

Căn cứ: `docs/research/t1-tong-luan-system-design.md` và
`docs/decisions/0013-book-led-core-flows.md`.
Đây là **một chuỗi phụ thuộc có cổng kiểm tra**, không phải danh sách
38 hay 73 việc nằm ngang. Chỉ chuyển sang bước sau khi bước trước có
bằng chứng chấp nhận được.

## 0. Hiện trạng và cách bảo toàn

- Main tại lúc audit: `f85cdb6` (#173), khoảng 38 Dụng sự có route/
  evaluator/fixture riêng và lịch tháng có lọc theo việc.
- Calendar, factor calculations, source catalogs/oracles, Q10 generic
  resolver (ADR 0008), knowledge mirror, các kiểm thử đang có là tài sản
  **giữ lại**, không viết lại chỉ để đổi sơ đồ.
- Các màn hình/API hiện có được bảo tồn tới khi adapter chung thay thế.
- Worktree `feat/cham-cuu-vertical` nếu còn tồn tại **không merge** trước
  khi kiểm chứng độc lập semantics `血忌`/ `續世` và Q10 `專忌`.
  Đây là rủi ro nguồn riêng, không dùng để đẩy tiến độ coverage.
- Không thêm vertical mới, không sửa quy tắc/expected để chỉ làm CI xanh.

## 1. Cổng A — Khóa nguồn và bản đồ phép luận (P0)

**Mục tiêu:** ánh xạ phần phép luận của sách ra mô hình máy tính;
không biến “tổng luận” hiện đại thành thuật toán thiếu điều khoản Hán.

### Việc phải làm

- Lập **ma trận Q10 `鋪注條例`** từ Hán và Việt:
  từng điều → đối tượng/hoạt động → điều kiện → phép biến đổi
  (giữ/bỏ Nên/Kị/không chú/đổi tên/chuyển việc/giữ chuyên kị)
  → quan hệ chéo → thứ tự → nguồn → fixture.
- Phân biệt rõ hệ `宜忌` và `用事`: raw targets Q11 và
  điều kiện/phép điều chỉnh Q10, không đồng nhất.
- Kiểm thử **sáu đẳng** Q10 từ từng nguồn và các trường hợp ngoại lệ;
  không đưa bảng trọng số tự nghĩ vào code.
- Lập registry các **họ quan hệ giữa Dụng sự**, không mặc định
  mọi mục là độc lập; chú ý khai thị/khế ước/nạp tài, dời nhà/an giường,
  chăn nuôi/nạp súc, an táng/cải táng…
- Lập registry **profile dữ liệu** của các nghiệp vụ: không ai,
  có vai trò người, có giờ, phương vị, công trình/đất, chuyện tang…
  Chỉ thêm required field khi có bằng chứng.
- Đọc kỹ Q33–34 trong Tập II và Hán trước khi khóa domain cho
  các luồng Long–Sơn–Hướng/tương chủ/dụng thời.
- Q36 là **negative source**: lưu quy tắc bị bác và lý do, đảm bảo
  không lọt lại từ lịch vạn niên/truyền khẩu.

### Điều kiện qua cổng A

- Có bảng provenance Việt/Hán đủ cho **toàn bộ rule chung Q10 mà
  production đang tiêu thụ**, kể cả phép liên thông.
- Quy tắc chưa chắc được gắn `BLOCKED_SOURCE`; không để `UNKNOWN`
  bị biến thành “không Kị”.
- Có fixtures minh họa rõ **Nên / Kị / có cả Nên-Kị / không chú do
  cân bằng / thiếu nguồn**, không chỉ một snapshot toàn trang.

## 2. Cổng B — Một kernel và hợp đồng đánh giá có dấu vết (P0)

### Việc phải làm

- Đưa `calendar facts`, `factor facts`, `Q11 raw effects`,
  `Q10 resolver`, `annotation` vào một sơ đồ dependency minh bạch
  nhưng **không đảo ngược dependency hiện hành**.
- Chuẩn hóa `DungSuDefinition`: canonical Hán/VN, aliases, quan hệ
  trực tiếp/chuyên biệt, profile applicability và nguồn.
- Định nghĩa kết quả hai chiều: **mức kiểm chứng/độ đầy đủ** +
  **kết luận Nên/Kị/phô chú**. Khi cần diễn đạt “trung tính” ở UI,
  vẫn truy được đó là cân bằng hay chưa có chứng cứ.
- Q10 shared semantics khai báo theo data, có explicit precedence,
  conditional matching, delegation/loop guard, source trace.
- Chuyển dần các nhánh `danhGia*()` lặp nhau về kernel; custom
  evaluator chỉ giữ phép tính thực sự khác loại và đã có nguồn.
- Thiết kế **cùng một lời gọi luận cho hai hướng**:
  `assess(date, dungSu, context)`, `annotate(date, scope)` và
  `search(dungSu, range, context)` là ba adapters trên cùng kernel.
  Đây là contract khái niệm, không khóa URL public khi chưa migration.

### Điều kiện qua cổng B

- Mỗi kết luận từ engine có thể đi ngược: ngày → yếu tố → rule Q11
  → Q10 → ngoại lệ/phô chú → câu/trang nguồn.
- Cùng ngày/cùng việc/cùng ngữ cảnh, **xem lịch** và **tìm ngày**
  trả cùng hiệu lực Nên/Kị. Không còn mô hình hai bộ máy riêng.
- Regression cho `遇德猶忌`, `專忌`, `吉凶相抵`, chư sự giai kị,
  và các cặp việc liên thông.
- Phân biệt source absence với source silence và balance verified.

## 3. Cổng C — Chuyển 38 Dụng sự đang có (P1)

**Không** viết lại 38 nghiệp vụ một lượt; chọn theo rủi ro và
đặc tính, tăng dần sau mỗi lô đối chiếu.

| Lô                        | Đại diện                                                           | Mục tiêu kiểm chứng                                             |
| ------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------- |
| C1 — ít phụ thuộc         | Nhập học, quét dọn, tắm gội                                        | Ngày/Trực/yếu tố không có người chủ, no-rule không lẫn neutral  |
| C2 — nhiều nhánh Q10      | Khai trương, giao dịch, nạp tài, chuyển nhà, an giường             | Chế hóa/ưu tiên và quan hệ liên thông trên một kernel           |
| C3 — tương chủ            | Cưới hỏi và các mục liên quan đến người; an táng theo đúng chủ thể | Chỉ hỏi đúng người Q10/Q11/Q33 quy định; không ép DOB toàn lịch |
| C4 — công trình, âm trạch | Động thổ, sửa nhà, phá thổ, an táng, cải táng                      | Phân biệt tuyển ngày thông thường và chuyên biệt Q33–34         |

Các mục không nêu tên **không bị xóa**: chuyển theo cùng lô/họ
ngữ nghĩa sau khi kiểm tra nguồn, thay vì mở mỗi mục một công cụ.

### Điều kiện qua cổng C

- Mỗi mục sản xuất đã có canonical ID, profile, source trace,
  outcome states mới và oracle regression độc lập.
- Không so “giống kết quả code cũ” với “đúng sách”:
  kết quả cũ sai phải sửa theo nguồn, ghi decision và test.
- Không có route/API mới chỉ để tăng con số Dụng sự.
- Nhánh Q10 chung không được sao chép thành các bộ if riêng nữa.

## 4. Cổng D — Sản phẩm theo cách người dùng xem lịch (P1)

Chỉ triển khai UI chính **sau** khi backend chịu được hai lối truy vấn.

- **Lịch trước:** mở tháng/ngày không bắt ngày sinh; phần hiển thị
  thông tin lịch không được đánh điểm bằng tổng số vertical.
- **Xem ngày:** Nên/Kị có provenance; biết “chưa kiểm chứng”,
  có thể mở rộng nguồn và tra tác động.
- **Chọn ngày giờ:** tìm việc theo tên/nhóm UX; nhập thời gian;
  chỉ hỏi thêm dữ liệu theo profile source-locked. Khi không đủ
  nguồn chọn **giờ** thì không quảng cáo đã tuyển được giờ.
- **Tuyển trạch theo phương vị:** bước riêng khi thực sự cần;
  phân biệt “sơn/hướng/long” và vai trò chủ sự, không một ô
  “hướng nhà” tùy tiện.
- **Tra cứu:** cung cấp mục lục Q1–36 và Q11 để nghiên cứu;
  73 mục không hiển thị thành 73 nút trên lịch.
- API/route cũ đi qua adapters/redirect khi chắc chắn không mất
  tính năng hay link; công bố migration trước khi xóa.

### Điều kiện qua cổng D

- Một người dùng **không nhập ngày sinh vẫn xem được lịch**.
- Không có hàng chục lựa chọn Dụng sự đặt cùng cấp trên trang chủ.
- Không có câu khẳng định “ngày tốt” do đếm số việc Nên.
- Không gộp “chưa nghiên cứu” thành “trung bình”, không khẳng định
  đang có full 73-section Nên/Kị khi mới xác minh subset.
- Test accessibility, routing, API contract và UI snapshot qua CI.

## 5. Cổng E — Mở rộng phạm vi sách (P2, chỉ sau A–D)

- Hoàn thiện phần giờ/dụng thời và không gian có nguồn của Q32–34.
- Hoàn thiện các factor chung cần cho nhiều nghiệp vụ trước.
- Tiếp tục bổ sung các section Q11 **dưới dạng rule/metadata**;
  vertical riêng chỉ khi bài toán thực sự khác quy trình và có ADR.
- Luôn rà Q36 negative/oracle và cập nhật inventory, test.

## 6. Những điều phải dừng ngay

1. Dừng “mỗi Dụng sự một page/endpoint/evaluator”.
2. Dừng báo tiến độ chủ yếu bằng `38/73`; đó là coverage của Q11,
   không đo mức hoàn thiện phép luận của **36 quyển**.
3. Dừng đánh dấu `TOT/XAU/TRUNG_BINH` khi trạng thái nghiên cứu
   hoặc căn cứ xử lý cát-hung chưa rõ.
4. Dừng bắt ngày sinh ở flow xem lịch.
5. Dừng merge nhánh Dụng sự WIP khi conflict semantics chưa source-locked.
6. Dừng thiết kế menu/flow cho việc có Long/Sơn/Hướng trước khi
   đọc kỹ Q33–34 và đối chiếu nguồn.

## 7. Các tài liệu được ràng buộc

- `docs/architecture.md`: boundaries hiện có và hướng phụ thuộc.
- `docs/domain-contracts.md`: cần versioned amendment sau cổng A.
- `docs/decisions/0008-q10-data-driven-resolver.md`: tái sử dụng.
- `docs/source-policy.md`, `docs/source-catalog.md`: ưu tiên exact scan.
- `docs/roadmap.md`: Phase 5 cũ bị **đóng băng/đổi thứ tự**.
- `docs/research/q10-full-inventory.md`,
  `docs/research/q11-full-inventory.md`: coverage audits, không product IA.

**Không sửa code trong PR tài liệu này.**
