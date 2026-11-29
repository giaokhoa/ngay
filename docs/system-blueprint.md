# Ngày — hệ thống thống nhất theo Hiệp Kỷ (product + domain + platform)

**Trạng thái:** DESIGN BASELINE / CHƯA VIẾT CODE THEO BẢN NÀY (2026-11-29)
**Quyết định đi kèm:** [ADR 0014](decisions/0014-product-first-complete-system.md)
**Roadmap thực hiện:** [implementation-roadmap.md](implementation-roadmap.md)

> **Một câu định nghĩa:** Ngày là **một hệ thống lịch thư và tuyển trạch
> dùng duy nhất Hiệp Kỷ Biện Phương Thư**, với cách dùng dễ hiểu học từ
> các trang Vạn niên lịch Trung Quốc. 36 quyển là các nguồn tri thức
> phối hợp, không phải 36 engine; 38–73 Dụng sự không phải 38–73 app.

## 1. Chứng cứ và nguyên tắc thiết kế

**Lấy _kiến trúc trải nghiệm_ từ thị trường, không lấy thuật toán của họ:**

| Pattern đã khảo sát                                 | Nguồn tham khảo        | Quyết định cho Ngày                                         |
| --------------------------------------------------- | ---------------------- | ----------------------------------------------------------- |
| Lịch tháng, vào ngày, xem chi tiết                  | 2345 / 天气网          | Ngày cụ thể là entrypoint mặc định                          |
| Việc cần làm + tháng → ứng viên → chi tiết ngày/giờ | 2345 吉日查询 / 天气网 | Chọn ngày là entrypoint thứ hai, dùng chung engine          |
| Ít shortcut phổ biến, nhiều việc trong bộ tìm kiếm  | 卜易居 / 2345          | Không có danh sách 38–73 nút trên trang chủ                 |
| Nhóm đời sống, thương mại, xây dựng, tế lễ          | 寿星万年历             | Nhóm **UX**, không gọi là phân loại cổ thư                  |
| Nêu rõ nguồn/phạm vi, giải thích phô chú            | 正黄历 / 黄道吉日      | Trace Việt/Hán và coverage ngay trong kết quả               |
| Mapping việc hiện đại vào tên cổ                    | qqday / chinesehuangli | Alias/mapping có nguồn giải thích và mức tin cậy            |
| Phiên bản sách có thể cho kết luận khác             | 乐测命理               | Pin edition/corpus trên mọi rule; **chỉ Hiệp Kỷ ở bản đầu** |

Bằng chứng quan sát, URL, hạn chế và traffic **toàn domain**:
[benchmark Trung Quốc](research/chinese-almanac-sites-benchmark-2026.md).
Không xưng họ dùng đúng toàn bộ sách hoặc có traffic riêng lịch nếu chưa có chứng cứ.

**Lấy _nguyên tắc luận_ từ sách:**

- Tập I bản Việt, phần tổng luận **tr. 14–25**: hệ thuật số đa lớp,
  thần sát có tính chất và lực khác nhau, **việc nhỏ/việc lớn** có mức xét
  ngày–giờ so với năm–tháng khác nhau, và sáu cách phân xử cát/hung.
- Tổng luận **tr. 23–26**: 36 quyển có vai trò phân biệt
  (Bản nguyên → Nghĩa lệ → Lập thành → Nghi kị → Dụng sự →
  Công quy → Niên/Nguyệt/Nhật biểu → Lợi dụng → Phụ lục → Biện ngụy).
- Hán Q11 `WYG_011-1a–1b`: phân biệt **鋪註萬年書**
  (phô chú theo ngày) và **選擇吉日時** (tuyển ngày giờ **bắt đầu từ việc**).
- Hán Q10 `WYG_010-33b–34a, 73b–76b`: sáu đẳng trong
  phạm vi nêu, `遇德猶忌`, `專忌`, `鋪註條例`, quan hệ chéo giữa việc.
- Hán Q33 `WYG_032-1a, 32b–33a`: thể–dụng, Long–Sơn–Hướng và
  `相主`; ví dụ sửa tạo xét chủ nhà, táng xét người mất; nhấn **năm sinh**
  trong phép bàn này, không mặc định đòi ngày sinh mọi người.

Xem [tổng luận Việt–Hán](research/t1-tong-luan-system-design.md) và
[ma trận 36 quyển](source-to-system-matrix.md). Những **nguyên tắc phần mềm
và pattern UI** bên dưới là thiết kế hiện đại, **không phải lời cổ thư**.

### 1.1. Các invariant bắt buộc

1. Một `date + activity + context + ruleRevision` có **một** kết quả
   luận có thể truy nguồn; màn hình lịch và chọn ngày không tự tính lại.
2. **Không có “ngày tốt tuyệt đối”** tính từ số lượng mục Nên/hung sát;
   chỉ có thông tin ngày và đánh giá có phạm vi cho việc.
3. **Không đủ dữ liệu / chưa đối chiếu ≠ không chú ≠ cát hung cân bằng**.
4. Người, phương hướng, tọa sơn, giờ được yêu cầu **theo nghiệp vụ có
   source**; không ép ngày sinh ở màn hình xem lịch.
5. Q11 là **ontology + raw 宜/忌**, Q10 là **phép luận + điều lệ phô chú**.
   Có thể dùng chúng cùng nhau nhưng **không** biến Q11 thành 73 engine.
   **Mọi câu nguồn có điều kiện phải giữ**: danh tính mục sách → phạm vi
   việc/con/người/phương/thời gian → biểu thức điều kiện có thể UNKNOWN
   → tác động gốc Nên/Kị → phép cân, ưu tiên và ngoại lệ Q10. Phép
   `VA/HOAC` phải là logic ba trạng thái, không phải điểm số;
   **Kiểu dữ liệu không có dòng Nên:** [§37 療目 có đúng chữ 忌閉日 và lời kết 無宜日](research/d4-q11-negative-only-section-37.md); lưu nenHan=null, không ép thành 忌無, NEN, hay ngày được chọn. Hợp đồng nguồn chung hiện 4/73 Q11, Q10 vẫn chưa đủ.
   **Cùng một bộ biên dịch gốc** có thể chứng minh trọn Nên/Kị cho [§17 入學, §59 掃舍宇 và §64 捕捉](research/d4-q11-full-source-mixed-59-64.md), gồm Trực, yếu tố Q5 cố định, yếu tố Q6 theo Chi tháng, biết cả bằng chứng Kị và nguồn KHÔNG có Kị. Nhân rộng bằng cách **thêm hợp đồng nguồn/điều kiện đã kiểm** chứ không thêm engine cho từng mục. 3/73 Q11 source-complete không có nghĩa đã chọn được ngày; Q10 vẫn bắt buộc.
   Chứng nhận **trọn mệnh đề của MỘT mục Q11**, khác với chứng cứ dương tính TỪNG RULE và khác với quyền phán ngày từ Q10. [Mục đầu tiên §17 入學](research/d4-q11-full-source-section-17.md) đã đối chiếu đủ chữ Việt–Hán `宜成日開日/忌無`, dùng cùng Trực và giữ giao tiết UNKNOWN; **1/73 không có nghĩa 1/73 được chọn ngày**.
   **Phô chú theo đúng phạm vi việc con, không phải một ngày chung cho cả vertical:** [Q10 PC09 và PC11](research/d4-q10-pc09-pc11-source-day-scope.md) dùng đúng nguồn ngày Tỵ/Đinh, kết nối §19/§22/§34 và từ chối ghi chú Nên khi chưa có phép cân Q10. Tính một lần, chiếu hai hướng trên cùng kernel. Bài học: điều kiện nguồn TRUE không phải quyền thực thi chú giải.
   Đại số nguồn chung evaluation/source-condition.ts dùng cho cả Q10 và Q11. Phép Không ghi Nên của Q10 là một thao tác LƯỢC CHÚ NÊN, khác KỊ trong nguồn Q11: chỉ khớp Can/Chi mà thiếu chứng minh nguồn Kị và cân Q10 thì **không được phép thực thi**. [PC08 Q10 ↔ §56 Q11](research/d4-q10-pc08-q11-56-source-condition-link.md) dùng cùng Can Chi và một lượt yếu tố/ngày.
   `KHONG_KHOP_DIEU_KIEN` chỉ phủ nhận **một điều kiện nguồn**, không
   suy ra ngày tốt/không Kị của toàn việc. Bốn câu `止宜/止忌` trong
   §8/56/58 là [case-study đã kiểm](research/d4-q11-scoped-source-propositions.md).
6. Rule bị bác trong Q36 không được lọt vào production thông qua
   nguồn bên ngoài; bản Việt/Hán khác nhau phải hiện discrepancy.
7. Các trường phái/phiên bản khác là **nghiên cứu so sánh**, không trộn
   vào output mặc định. Không tự nhận 36 quyển đã kiểm chứng đủ.

## 2. Ai dùng Ngày, cho mục đích nào?

| Vai trò                    | Câu hỏi thật                                                  | Lối vào                    | Độ sâu hợp lệ                                 |
| -------------------------- | ------------------------------------------------------------- | -------------------------- | --------------------------------------------- |
| Người xem lịch thường ngày | Hôm nay âm lịch, tiết khí, Trực gì? Có ghi Nên/Kị gì?         | **Xem lịch**               | Calendar + phần annotation đã kiểm chứng      |
| Người cần chọn ngày        | Trong tháng tới khai trương/chuyển nhà ngày nào có cơ sở?     | **Chọn ngày**              | Khoảng ngày + canonical việc + Q10/Q11        |
| Người làm việc phức tạp    | Động thổ với công trình/hướng/chủ sự này có thể chọn thế nào? | **Chọn ngày → chuyên sâu** | Chỉ mở khi Q2/Q3/Q8/Q33/Q34 đủ dữ kiện        |
| Người nghiên cứu           | Vì sao ngày này ghi Nên, ngày kia Kị? Bản Việt/Hán lệch gì?   | **Tra cứu nguồn**          | Factor → rule → source + coverage/discrepancy |

Mọi tính năng còn ở mức nghiên cứu phải có trạng thái **chưa hỗ trợ đủ**
thay vì âm thầm bỏ bước.

## 3. Kiến trúc thông tin của sản phẩm

### 3.1. Sitemap — không lấy Q11 làm menu

```text
NGÀY  [Xem lịch]  [Chọn ngày]  [Tra cứu]           [Thiết lập]
│
├─ XEM LỊCH  /lich                               (mặc định)
│  ├─ Tháng, chuyển tháng, hôm nay, chọn ngày
│  └─ Ngày /lich/YYYY-MM-DD
│     ├─ Lịch pháp: âm lịch, can chi, tiết khí, trực, yếu tố đã xác minh
│     ├─ Phô chú: Nên / Kị / không chú / độ bao phủ
│     ├─ Xem tại sao: nguyên nhân + điều lệ + nguồn Việt/Hán
│     └─ Chọn ngày khác cho [việc] → vào luồng Chọn ngày
│
├─ CHỌN NGÀY  /chon-ngay
│  ├─ Bước 1: mục đích (search/nhóm đời sống, không 73 nút)
│  ├─ Bước 2: khoảng thời gian và timezone
│  ├─ Bước 3: điều kiện thực sự cần theo profile
│  ├─ Bước 4: ứng viên + trạng thái + lý do (theo tháng/danh sách)
│  ├─ Bước 5: chi tiết ngày; xem giờ **nếu nguồn đã hỗ trợ**
│  └─ Nhánh chuyên sâu: Long/Sơn/Hướng, vai trò người, không gian,
│     quy mô công trình/tang sự… khi đúng profile + đã source-lock
│
├─ TRA CỨU  /tra-cuu
│  ├─ Giới thiệu phương pháp, trật tự 36 quyển
│  ├─ Thuật ngữ ↔ tên cổ ↔ tên phổ thông
│  ├─ Thần sát / Trực / quan hệ Nên-Kị
│  ├─ Quy tắc Q10/Phô chú điều lệ, tranh luận nguồn
│  ├─ Kho Dụng sự Q11 (73 mục là danh mục, KHÔNG top-nav)
│  └─ Sổ kiểm chứng: đã đủ/chưa đủ, bản Việt vs Hán
│
└─ THIẾT LẬP (không bắt buộc để xem lịch)
   ├─ Múi giờ / lịch hiển thị / đơn vị
   └─ Dữ liệu người liên quan lưu cục bộ chỉ khi được phép; xóa được
```

**Điều hướng cấp 1: chỉ 3 mục Xem lịch / Chọn ngày / Tra cứu.**
Các shortcut “Cưới hỏi, Chuyển nhà, Khai trương, Động thổ…” chỉ mở
bước 1 của **Chọn ngày**, không tạo route/evaluator độc lập.
`/lich` phải dùng được khi không nhập ngày sinh, không đăng nhập.

### 3.2. Thiết kế màn hình ở mức hành vi

**Lịch tháng:** lưới 7 cột trên desktop, mobile thu gọn nhưng vẫn chọn
ngày nhanh; điều hướng tháng và “Hôm nay”. Ô ngày ưu tiên dương/âm lịch,
tiết khí/đầu tháng khi có; **không có badge “12 việc tốt, 8 việc xấu”**.
Không dùng “Hoàng đạo = tốt mọi việc”. Trường ngày đang có dữ liệu
partial chỉ có nhãn minh bạch, không phát biểu toàn bộ lịch thư.

**Chi tiết ngày:** thứ tự:
(1) ngày dương/âm + Can Chi/tiet khi; (2) bảng Nên/Kị đã phô chú;
(3) trạng thái xác minh/phạm vi; (4) giải thích liên quan đến từng mục;
(5) dữ kiện chuyên sâu (nếu có); (6) liên kết nguồn và ngày khác.
Không phơi toàn bộ ~38 thẻ ngay đầu trang. Q11 chi tiết có thể mở
bằng tra cứu và tìm kiếm.

**Chọn ngày:** search/alias → chọn tháng/khoảng → wizard động hỏi
đúng dữ kiện. Nếu việc là `開市` thì ánh xạ vào canonical activity;
nếu chưa có quy tắc cho “phỏng vấn” hay “ra mắt phần mềm”, báo mapping
đang nghiên cứu, không tự cho kết luận giống Q11. Kết quả hiển thị
**ngày ứng viên và vì sao**; không giả xếp hạng bằng score.

**Giờ/người/phương:** mỗi thành phần có `sourceScope`; nếu phép giờ
chỉ có bảng chung mà chưa source-lock cách phối hợp với việc/người,
phải gắn “tham khảo giờ” thay vì quảng cáo “giờ đẹp nhất”.

### 3.3. Thiết kế tương tác khi thiếu căn cứ

| Tình huống                                     | Phản hồi UI bắt buộc                                   |
| ---------------------------------------------- | ------------------------------------------------------ |
| Sách ghi và engine kiểm chứng đủ trong phạm vi | Nên/Kị + giải thích + dẫn nguồn                        |
| Cát/hung cân nhau; Q10 phô chú không ghi       | “Không chú Nên/Kị theo điều lệ …”                      |
| Dụng sự chưa source-lock hết yếu tố            | “Chưa đủ căn cứ để kết luận”; không gọi trung bình     |
| Thiếu ngữ cảnh (chủ sự/hướng)                  | Nói rõ trường còn thiếu và **tại sao cần**             |
| Người dùng chọn việc ngoài mapping Q11         | Gợi ý danh mục sát nghĩa, không tự đồng nhất           |
| Không có ngày ứng viên đã kiểm chứng           | Cho thấy phạm vi đã kiểm, không suy cả tháng “đều xấu” |
| Nguồn Việt/Hán mâu thuẫn chưa giải             | Hiển thị bị chặn nguồn, không tự chọn bản tiện hơn     |
| Các mục chữa bệnh                              | Ghi rõ lịch cổ **không thay chỉ định khám chữa bệnh**  |

## 4. Kiến trúc nghiệp vụ và mô hình phụ thuộc

Giữ **modular monolith** NestJS + React/Vite + PostgreSQL knowledge
mirror tùy chọn. Không tách microservices, không thêm DB read vào
hot path chỉ vì “thiết kế lớn”. Các domain và pipeline chuẩn:

```text
                 ONE HIEP-KY SOURCE CORPUS (Việt + Hán pinned)
                 Source references / discrepancies / Q36 rejected
                                    │
                                    ▼
                 Source-backed registry / compile-validate rules
                                    │ versioned immutable
                                    ▼
REQUEST (ngày/việc)              CALENDAR FACTS
   │                       (năm-tháng-ngày-giờ, TZ, tiết khí)
   │                                    │
   │                                    ▼
   │                         FACTOR / POSITION FACTS
   │                  (thần sát, Trực, niên nguyệt nhật, phi cung)
   │                                    │
   └──> ACTIVITY + CONTEXT PROFILE ----┤
        (identity + role + space)      ▼
                 Q11 activity effects + Q10 shared resolution
                 + global/conditional exceptions + Q36 guard
                                    │
                                    ▼
                      RESOLVED EVIDENCE + TRACE
                                    │
                     ┌──────────────┴─────────────┐
                     ▼                            ▼
          ANNOTATE(date, scope)         SELECT(intent, interval, ctx)
          nhật lịch phô chú             duyệt ứng viên, phép chọn theo nguồn
                     │                            │
                     └──────────────┬─────────────┘
                                    ▼
                              PRESENTATION DTO
                      (coverage, explanation, source)
```

**Điểm cần sửa so với sơ đồ cũ ADR 0013:** Q33–34 có thể tham gia
**định nghĩa ngữ cảnh, tính yếu tố và tiêu chuẩn chọn** _trước_ khi
đánh giá ứng viên. Không nối một “specialized post-filter” thuần túy
sau khi Q10 đã kết luận; pipeline là DAG có dependencies theo profile.

### 4.1. Bounded context và trách nhiệm

| Module / package         | Sở hữu                                                                       | Không được sở hữu                                 |
| ------------------------ | ---------------------------------------------------------------------------- | ------------------------------------------------- |
| `calendar`               | Can Chi, âm dương lịch, tiết khí, ranh ngày, timezone, giờ                   | nhãn tốt/xấu, Dụng sự                             |
| `factors`                | Identity, calculator, matching theo năm/tháng/ngày/giờ, spatial facts khi đủ | phán đoán Nên/Kị                                  |
| `activities`             | Canonical Q11 `DungSu`, tên Hán–Việt, mối liên hệ, raw effects, role/profile | route, SEO, quyết định cuối                       |
| `evaluation`             | Q10 resolver, precedence, semantics/annotation, trace và completeness        | quyết định tuổi/ngày sinh vô điều kiện, bịa score |
| `date-selection`         | Ba use cases `calendarDay`, `annotate`, `select`, orchestration + DTO        | công thức, rules copy                             |
| `sources/knowledge`      | Manifest, version, source refs, discrepancies, rejected rules, audit query   | business hot-path database state                  |
| `web`                    | Điều hướng, progressive context, giải thích, tra cứu, accessibility          | tự suy thần sát hoặc kết luận                     |
| `observability/platform` | Health, logs, performance, deploy, security                                  | thay đổi nghiệp vụ                                |

### 4.2. Domain contract định hướng (khóa semantics, chưa khóa TypeScript)

```text
HiepKyRevision
  = VietnameseScanFingerprints + HanPinnedCorpusRevision
  + Q14PinnedFallbackRevision + ruleRevision

SourceReference
  = sourceId + bookNo + section + printedPage? + pdfPage? + HanPage?
  + exactTextAnchor? + discrepancyId? + verificationState

FactorDefinition
  = factorId + kind (year/month/day/hour/spatial/period)
  + calculation + applicability + sourceRefs + status

DungSuDefinition
  = dungSuId + originalHan + displayVi + aliases[]
  + relationships[] + eligibleProfiles[] + sourceRefs

IntentMapping (product-only)
  = intentId + userWording + canonicalDungSuIds[]
  + confidence + explanatoryNote + reviewedStatus

SelectionContext
  = timezone + dateRange + site? + space? + roles[]
  + operationScale? + proposedTime? + profileId

Rule
  = ruleId + sourceRefs + scope + applicability
  + precedence + conditions + operation + conflictPolicy

Evidence
  = factIds[] + matchingRuleIds[] + rawNenKy[]
  + effectiveRuleIds[] + suppressedRuleIds[]
  + annotationDerivation[] + missingInputs[] + sourceRefs[]

Result
  = confidenceStatus + annotationOutcome + selectionDisposition
  + evaluatedScope + evidence + HiepKyRevision
```

**Tách ba câu hỏi trong một kết quả:**
`confidenceStatus` (đã xác minh/thiếu dữ kiện/chưa kiểm chứng/ngoài phạm vi),
`annotationOutcome` (Nên/Kị/cả hai/không chú với lý do),
và `selectionDisposition` (đủ điều kiện / bị loại / cần xét sâu /
không thể kết luận). **Không ép tất cả thành enum `TOT/TRUNG_BINH`.**
`selectionDisposition` không được tự xếp theo điểm nếu sách không có
phép xếp ưu tiên tương ứng.

### 4.3. Hai hướng truy vấn trên cùng evaluator

- `getCalendarDay(date,tz)`: chỉ lịch pháp, **không đòi DOB**.
- `annotateDay(date,tz,scope?)`: các Dụng sự đã source-lock,
  Q10 phô chú, chú thích độ bao phủ. Nhãn **partial** nếu chưa đầy đủ.
- `evaluate(date,canonicalDungSuId,context)`: cùng pipeline cho
  cả detail calendar và candidate selection.
- `searchCandidates(dungSuId,range,context)`: enumerate date/time
  có giới hạn, gọi **cùng evaluate**; trình bày lý do, xử lý ràng buộc
  giờ/người/phương theo profile.

Tên trên là **contract nội bộ**, không quyết định URL public/chưa
phê chuẩn API schema. Adapter REST nên là nguồn lực:
`/calendar/days/:date`, `/annotations/:date`,
`/activities`, `/selection/search`, `/sources/:id`
(chỉ gợi ý, chốt khi thiết kế DTO). Không tạo thêm
`/date-selection/<mỗi tên Q11>`.

### 4.4. Dữ liệu cá nhân, phương vị và thời gian

- `NguoiLienQuan`: `vaiTro` (người chủ sự/chủ nhà/người mất…)
  và `namSinh` khi nguồn cần. `ngaySinh` chỉ hỏi khi phép có căn cứ
  yêu cầu, không suy từ “cá nhân hóa” là bắt DOB.
- `SpatialContext` phải biểu diễn khác nhau **Long / Sơn / Hướng /
  phương thực hiện / tọa hướng / vận** nếu nguồn phân biệt;
  không một field `direction` thiếu nghĩa. Q2/Q3/Q8/Q14–19/
  Q33–34 là dependencies; không dùng Q11 một mình cho chuyên sâu.
- `TimeContext`: giờ dân sự, timezone/IANA, can chi giờ, tiết khí,
  ranh canh/khắc và bảng Q32/Q34. Cấm lẫn “giờ hoàng đạo chung”
  với “giờ được phép cho nghiệp vụ”.
- Hệ thống phải kiểm soát những ranh giới thiên văn và timezone
  (Lập Xuân, tiết giao, ngày dân sự) bằng test nguồn và quyết định
  quy ước; xem ADR lịch pháp hiện hành.

## 5. Chất lượng, vận hành và khả năng phát triển

### 5.1. Độ đúng và kiểm chứng

Một rule được phép chạy chỉ khi có `verifiedScope`, `sourceRefs`,
fixtures độc lập và xử lý discrepancy. Chỉ sau khi **phần cần dùng
của mỗi quyển** đã source-locked mới mở capability liên quan.
Nguồn Việt canonical SHA-256 và Hán revision pin, Q14 fallback:
[Source catalog](source-catalog.md).
Danh mục 36 quyển không tương đương 36 engine độc lập và không
tương đương 36/36 full oracle: [source-to-system-matrix](source-to-system-matrix.md).

### 5.2. UI/product engineering

- Bàn phím, screen reader, tương phản, trạng thái focus; responsive;
  ngày có thể vào bằng URL sâu; không bắt đi qua trang chủ.
- Query chọn ngày có max range/pagination; người dùng thấy đang
  xét tháng nào, bao nhiêu **ngày đã thực sự kiểm**; không lập
  index cát hung vĩnh viễn nếu rules đang thiếu.
- Giải thích phân cấp: tóm tắt 1 câu → điều kiện/ngoại lệ → dẫn
  trang sách; gốc Hán mở rộng theo nhu cầu, không làm rối mobile.
- SEO nếu triển khai: landing theo nhu cầu/tháng chỉ là **presentation
  của cùng kết quả**; canonical URL không tạo luật và không cam kết
  câu “ngày tốt tuyệt đối”. Không nhân 1 trang cho mỗi thuật ngữ Q11.

### 5.3. An toàn, hiệu năng, bảo trì

- Server-side calculation theo hợp đồng; snapshot/contract test hai
  entrypoint, source fixture tests, timezone boundary tests,
  visual/a11y tests và Docker CI.
- Rule registry versioned, tính toán in-memory deterministic,
  không query knowledge DB trong hot-path; cache key phải gồm
  `HiepKyRevision/tz/date/activity/contextFingerprint` khi caching an
  toàn, không cache nhầm thông tin cá nhân.
- Dữ liệu người liên quan chỉ thu khi cần, tránh logging DOB
  hoặc địa chỉ/hướng công trình vào analytics; có cơ chế xóa.
- Telemetry: error rate, latency mỗi usecase, coverage/unknown rate,
  source conflicts, anonymous funnel; không đo “số ngày tốt”.
- Thay đổi source/rule phải có fixture, phiên bản và release note;
  không chỉ cập nhật expected theo output mới.
- Quyết định về thời hạn TTL, p95, rate limit, ngân sách, SEO và
  retention sẽ **đo/khóa bằng ADR vận hành** ở phase sau; không
  giả là thông số có trong sách hay đã benchmark xong.

## 6. Sản phẩm hoàn chỉnh không đồng nghĩa “mọi thứ ngay bản đầu”

**Bản sử dụng được tối thiểu:** lịch công khai không DOB, chi tiết ngày
có thông tin lịch xác minh; chọn ngày có vài mục đại diện **dùng chung
kernel Q10/Q11**, giải thích và nói rõ phạm vi. Đây là một **hệ thống
nhỏ nhưng đúng kiến trúc**, không phải 38 mini-app.

**Các khả năng sau:** giờ và tương chủ có căn cứ, tuyển trạch công trình/
âm trạch Q2/Q3/Q8/Q33–34, Q35 phụ lục tùy phạm vi, Q36 negative rules,
và mở coverage Q11 **sau** khi kernel đủ tin cậy.

Đo tiến độ bằng **capabilities usable + source-verified + kết quả nhất
quán hai luồng + UX thao tác được**, không bằng số page/endpoint/Q11.

## 7. Tài liệu thực thi và đường dẫn

1. [ADR 0014 — product-first / source-exact](decisions/0014-product-first-complete-system.md).
2. [Bản đồ 36 quyển và thứ tự dependencies](source-to-system-matrix.md).
3. [Hiện trạng và định đoạt code](current-state-disposition.md).
4. [Roadmap có exit gates](implementation-roadmap.md).
5. [Tổng luận Tập I và Hán](research/t1-tong-luan-system-design.md).
6. [Benchmark các trang Trung Quốc](research/chinese-almanac-sites-benchmark-2026.md).
7. [Kiến trúc kỹ thuật hiện có](architecture.md), [source policy](source-policy.md),
   [testing](testing.md), [source completeness](han-source-completeness.md).

**D4 source-only PC10:** [Ngày Dậu kị yến tiệc, không chú Nên chúc mừng](research/d4-q10-pc10-banquet-award-source-day-scope.md) đã được đối chiếu bằng cùng kernel PC09/11, không mở quyền chọn ngày.
