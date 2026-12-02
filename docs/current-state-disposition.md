> **HỒ SƠ LỊCH SỬ / KHÔNG CÒN LÀ AUDIT HIỆN HÀNH.** Snapshot 29/11/2026, trước các thay đổi D2–D9 ngày 30/11–02/12; không dùng bảng dưới đây để phán tiến độ hiện tại. Xem [audit code 02/12/2026](current-implementation-status.md) và [roadmap hiện hành](implementation-roadmap.md).

# Ngày: audit hiện trạng và cách xử lý code đã làm

**Snapshot:** `main@f50d806` (2026-11-29). Không phải kế hoạch xóa 38
Dụng sự; mục tiêu là **chuyển từ 38 feature slices sang một sản phẩm
lịch thư/tuyển trạch với kernel chung**.

## 1. Những gì code đang làm (đã mở đường dẫn thật)

| Đường dẫn                                                  | Hiện trạng đã kiểm tra                                                                                                                       | Vấn đề hệ thống                                                         | Quyết định                                                                        |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `apps/web/src/pages/home-page.tsx`                         | Trang chủ bắt `ngaySinh` để gọi `xemTongQuanThang`; có gần 38 mục `CONG_VIEC`, lọc và thẻ ngày; mỗi ô đếm `thongKe.TOT/XUNG_TUOI/TRUNG_BINH` | Lịch thông thường bị cá nhân hóa bắt buộc, đếm coverage thành chất ngày | **THAY** thông tin trang chủ thành lịch không DOB; ẩn full catalog dưới tìm kiếm  |
| `apps/web/src/routes.ts`                                   | Mỗi mục có constant route riêng                                                                                                              | UX thành menu theo Dụng sự                                              | **GIỮ URL** tới khi migration, chuyển sang canonical selector/redirect            |
| `apps/web/src/pages/*-page.tsx`                            | Nhiều trang chuyên việc lặp lựa ngày/giải thích                                                                                              | Duy trì lặp; UI mỗi page dễ lệch behavior                               | **ADAPT** thành shared selection view theo profile, giữ các subflows thật đặc thù |
| `apps/api/src/date-selection/date-selection.controller.ts` | Nhiều `@Get('/<dung-su>')` với params/validation tương tự; có `tong-quan-thang`, `thang`, `chi-tiet`                                         | URL nở theo một section Q11; request schema thiếu cấp độ context        | **BỌC ADAPTER**, dần thay bằng resource/use-case APIs; không break client ngay    |
| `apps/api/src/date-selection/date-selection.service.ts`    | Khoảng 38 aliases `KetQuaXemNgay...`, 38 `xem...()`, summary `Record<LoaiCongViec,...>` + `thongKe` và `TRUNG_BINH`                          | API/domain truth gộp partial, balance, undefined và UI count            | **REPLACE DTO CONTRACT có version**, giữ tính lịch và orchestration               |
| `apps/api/src/evaluation/evaluation.service.ts`            | Khoảng 1.312 dòng, nhiều `danhGia...` dispatch; có Q10 resolver chung                                                                        | Precedence/exception có nguy cơ fork nhiều nơi                          | **REFACTOR TỪNG LÔ** sang rules registry + shared evaluator                       |
| `apps/api/src/evaluation/*-conflict-rules.ts`              | Nhiều set rule từng việc, số dòng riêng có thể rất lớn                                                                                       | Logic chung Q10 có thể bị copy                                          | **PHÂN LOẠI**: shared/Q11 target/special case; không xóa source verified          |
| `apps/api/src/evaluation/q10-rule-resolver.ts`             | Resolver data-driven + tests, ADR 0008                                                                                                       | Hạt nhân tốt nhưng chưa là đường duy nhất                               | **GIỮ, MỞ RỘNG semantics bằng source**                                            |
| `apps/api/src/activities/*-rules.ts`                       | Q11 raw rules cho 38 sections có Han oracle                                                                                                  | Tài sản nghiên cứu rất lớn, đang trình bày như vertical                 | **GIỮ VÀ CHUYỂN THÀNH DATA** canonical, không bỏ tests                            |
| `apps/api/src/calendar/**`                                 | Can Chi, tiết khí, ranh ngày/timezone, solar calculations                                                                                    | Chưa phải toàn bộ Q12–13/Q32                                            | **GIỮ**, thêm source oracle theo phạm vi dùng                                     |
| `apps/api/src/factors/**`                                  | Nhiều factor verified Q4–7 và bảng tháng                                                                                                     | Spatial Q2/Q3/Q8/annual chưa đủ                                         | **GIỮ**, tạo factor categories (period/spatial/year/month/day/hour)               |
| `apps/api/src/sources/**`                                  | Hán manifest pin, provenance/oracle specs                                                                                                    | Chưa có full-volume oracle                                              | **GIỮ**, thêm source ledger từng capability                                       |
| `apps/api/src/knowledge/**`                                | PostgreSQL knowledge mirror cho research                                                                                                     | DB không nên quyết định hot path                                        | **GIỮ** optional, index source/relationship khi cần                               |
| `apps/api/src/observability/**`, production configs        | Health/metrics/production build/CI                                                                                                           | Chưa đo journey consistency, unknown rate                               | **GIỮ**, mở telemetry không lưu thông tin cá nhân                                 |

Source snapshot: `docs/han-source-completeness.md` ghi **23/36
ORACLE_MOT_PHAN, 13/36 CHUA_IMPLEMENT, 0 full**;
`docs/research/q11-full-inventory.md` ghi **38/73 tested**.
Đây là độ phủ kỹ thuật chứ không phải độ hoàn thiện trạch cát.

**Cập nhật an toàn D5 (29/11/2026):** các adapter API chọn ngày legacy và UI dùng chung giờ [công bố trạng thái chưa đủ nguồn/phô chú](research/d5-legacy-outcome-scope.md) trên mọi kết quả cũ. Nhãn `TOT/TRUNG_BINH/...` vẫn tồn tại để giữ backward compatibility, **không còn được trình bày không có chú thích như verdict toàn sách**. Lịch pháp công khai root không bị thay đổi. Đây chưa phải migration sang common kernel.

## 2. Phần phải sửa trước UI và phần có thể làm song song

**P0 source and domain design — bắt buộc trước refactor semantics:**

- Ma trận Q10 `鋪註條例` điều khoản–điều kiện–phép phô chú–ưu tiên;
  Q11 `DungSuId` canonical và **mối liên hệ**;
  profile role/space/time/scale có nguồn;
  source status bao gồm negative evidence Q36.
- Evaluation outcome 3 chiều (verification, annotation, selection)
  kèm error states và source trace.
- Chặn các trường hợp triển khai hiện tại mà nguồn chưa khóa;
  không sửa Hán oracle expected cho khớp code.

**P1 có thể song song sau khi contract được duyệt:**

- Frontend IA: layout, navigation 3 mục, lịch không DOB, selection
  wizard, source drawer — dùng fixture/tĩnh nhưng **không giả
  quyết định tốt/xấu**, không nhận đã source verified.
- Backend: calendar public API, annotate/evaluate/search adapter
  dùng common kernel và Q10 semantics được source-lock.
- Source team: Q2/Q3/Q8 spatial model research, Q33–34 formulas,
  Q36 negative catalogue; không bật runtime specialized cho tới
  khi oracle đúng.

## 3. Từng tài sản được chuyển ra sao?

### A. Route/page migration — không làm gãy URL cũ

1. Lập bảng 38 `LoaiCongViec` ↔ `DungSuId` canonical ↔ alias
   tiếng Việt ↔ `SelectionProfile` ↔ route cũ, có tình trạng source.
2. Các route cũ dùng shared page `/chon-ngay?mucDich=...` hoặc
   redirect có kiểm tra query/date/person preservation. Giữ alias/deep link.
3. Chỉ xóa page code cũ khi migration regression đạt và đã thông báo
   deprecation; không giữ 38 trang clone vô thời hạn.
4. Các trường hợp thật sự cần wizard riêng (long/sơn/hướng, tang sự)
   không ép vào generic form, mà dùng shared step engine + specialized
   steps có source locks.

### B. Rule migration — giữ nguyên expected độc lập

1. Đánh dấu rule thành **Q11 raw**, **Q10 shared**, **profile specialized**,
   **Q36 rejected** và **unverified/blocked**; không đồng nhất.
2. Migrate từng **cụm quan hệ**, không từng route. Chẳng hạn
   `開市↔立劵交易↔納財` phải kiểm cùng lúc,
   `般移↔安牀`, `牧養↔納畜`, `安葬↔啓攢`.
3. Với mỗi lô, chạy bản cũ và mới cùng fixture;
   khi khác nhau, kiểm tra trực tiếp sách, **không mặc định bản cũ đúng**.
4. Bật kernel mới theo feature flag/canary nhóm route;
   `resultSchemaVersion`, `sourceRevision` trong output;
   rollback được nếu phát hiện sai.
5. Sau khi không còn branch specialized sao chép shared rule
   và tests nguồn vẫn pass, mới được xóa dead code.

### C. Domain/database

- Không đổi sang microservice, GraphQL, hoặc SQL rule evaluator
  trước khi có bằng chứng cần thiết.
- DB knowledge mirror có thể lưu catalog source/activity/relationship,
  nhưng bản rule source-locked và built artifacts có revision độc lập.
- Cần source audit tool hiển thị discrepancy bằng book/section,
  không biến nghiên cứu thành API khách hàng nếu thiếu bảo mật.

## 4. Những vấn đề phải quyết định bằng nghiên cứu, không bằng UX

- `TRUNG_BINH` ở monthly summary có hai ý khác nhau, phải phân tách.
- `nhapNgaySinh` ở trang chủ là lựa chọn UX sai; đồng thời các
  trang con cũng cần kiểm phần “cá nhân hóa” có đúng năm sinh/vai trò.
  Hán Q33 `論相主` không xác nhận mọi phép phải dùng ngày sinh đầy đủ.
- Các ngày đầu năm/tiết giao, địa phương/timezone và giờ Can Chi
  cần fixture oracle; không chỉ test trên ngày bình thường.
- Q10 `專忌` và `遇德猶忌` không thể copy nhánh xóa Kị từ activity
  khác. Xem WIP `feat/cham-cuu-vertical`, **chưa merge khi chưa source-lock
  `血忌` và `續世`**; nhánh chưa merge không phản ánh trạng thái main.
- Q35/36 chứa dữ liệu không nên biến thành “tính năng” mặc định;
  quyển phản bác các phép sai phải tham gia policy guard.

## 5. Quy tắc chuyển đổi không được vi phạm

- **Không xóa 38 vertical và test trước khi có adapter chạy đúng.**
- **Không viết thêm vertical thứ 39 chỉ để điền coverage.**
- **Không giả đã chuyển đổi xong bằng cách đổi menu và giữ engine phân mảnh.**
- **Không cho selection list filter `coNen===true` thay cho toàn bộ phép
  chọn ngày nếu Q10/Q33 có điều kiện thêm.**
- **Không ép `confidenceStatus=VERIFIED` cho ngày vì một subset tốt.**
- **Không nhập source ngoài (Ngọc Hạp, Đổng Công, các trang Trung Quốc) vào
  ruleset Hiệp Kỷ vì họ có traffic lớn.**

## 6. Definition of done cho migration

- Xem lịch tháng/ngày công khai không DOB, không đếm tổng số việc tốt.
- Cùng `date+activity+context+ruleRevision`: lịch, chọn ngày và
  legacy adapter trả cùng annotation/evaluation evidence.
- Kị chuyên biệt và quan hệ Q10 có oracle regression độc lập.
- 38 Dụng sự cũ vẫn tra được nếu đủ nguồn, nhưng danh mục nằm ở search/
  tra cứu, không chiếm 38 mục điều hướng.
- `coverage` và `unknown` thể hiện đúng số trường hợp/source
  đã kiểm, không bị lẫn với `KHONG_CHU`.
- Lỗi và missing context rõ ràng, có release note, CI xanh,
  feature flag rollout/rollback đã thử.

**Roadmap sắp xếp công việc:** [implementation-roadmap.md](implementation-roadmap.md).
