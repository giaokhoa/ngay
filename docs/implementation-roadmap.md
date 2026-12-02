# Roadmap triển khai Ngày — chuyển tri thức sách thành hệ thống hoàn chỉnh

**Status: ACTIVE / docs-only decision — 2026-11-29.**
**Architectural decision:** [ADR 0014](decisions/0014-product-first-complete-system.md)
**System blueprint:** [system-blueprint.md](system-blueprint.md)
**Mapping 36 quyển:** [source-to-system-matrix.md](source-to-system-matrix.md)
**Current code dispositions:** [current-state-disposition.md](current-state-disposition.md)

> **Không lấy số việc Q11 làm tiến độ.** Mỗi giai đoạn giải quyết một
> năng lực dùng chung có nguồn; 36 quyển là **nguồn đầu vào liên quan
> nhau**, không phải 36 website và cũng không phải 36 engines.
> **Chỉ dùng một tác phẩm: _Hiệp Kỷ Biện Phương Thư_ (36 quyển).**
> Bản Việt và Hán là hai chứng bản đối chiếu, không là hai engine.
> Giao diện tổ chức theo luồng học từ các site lịch Trung Quốc;
> phép tính, bảng và kết luận chỉ lấy từ tác phẩm này.

## 0. Dependency graph và tiến độ thực tế

```text
D0  BLUEPRINT + SOURCE MAP + CONTRACT PROPOSAL    (đang chốt)
 │
 ▼
D1  UNIFIED BOOK REGISTRY + RULE SEMANTICS          (P0)
 │   Q10 鋪註條例, Q11 identities/links, Q36 guard
 ├───────────────┐
 ▼               ▼
D2  VERIFIED     D3  PRODUCT IA + PROTOTYPE
    COMPUTATION      static, no invented day labels
    + TABLES      ─────┐
 └───────────────┬──────┘
                 ▼
D4  SHARED RULESET + EVALUATOR
    Q10/Q11, context requirements, full provenance
                 │
                 ▼
D5  TWO USABLE FLOWS + PUBLIC CALENDAR
    Xem lịch ngày/tháng không DOB ⇄ Chọn ngày theo việc
                 │
                 ▼
D6  MIGRATE EXISTING 38 USES + DEPRECATE CLONE ROUTES
                 │
         ┌───────┴────────┐
         ▼                ▼
D7  SPECIALIZED        D8  RESEARCH / SOURCE EXPLORER
    spatial, years,      glossary + Vietnamese/Han
    hours, role          provenance + Q35/Q36
    Q2/3/8/14–19/32–34
         └───────┬────────┘
                 ▼
D9  COMPLETE QUALITY + EXTEND SOURCE COVERAGE
```

**Đây không phải một hàng dài task độc lập.** Các nhánh nghiên cứu có
thể song song sau khi schema chốt; mỗi milestone có một gate kiểm
chứng đủ điều kiện mới merge và mở bước tiếp. Mọi PR sau D0 phải
đem lại một năng lực runtime hay một mảng source evidence cụ thể,
không tăng số route Q11.

**Mốc sản phẩm:** D5 là phiên bản dùng được **đúng giới hạn nguồn**;
D7 mới là tuyển trạch chuyên sâu được phép quảng bá nếu đạt oracle.
Không phải đợi số hóa 36 quyển rồi mới kiểm thử một kết quả thật.

## D0 — Định hình sản phẩm + ràng buộc nguồn (docs; hiện tại)

**Đầu ra:**

1. [System blueprint](system-blueprint.md): 3 entrypoints, 4 user
   journeys, screens/states, data boundaries, source policy.
2. [Source matrix](source-to-system-matrix.md): 36 quyển → vai trò →
   dependency → trạng thái hiện có → việc còn thiếu.
3. [Existing code audit](current-state-disposition.md): keep /
   adapt / replace / retire của từng phần chính.
4. [ADR 0014](decisions/0014-product-first-complete-system.md):
   **Một bộ sách/36 quyển**, registry nguồn Việt–Hán, một kernel và
   thời điểm tích hợp có kiểm chứng.
5. [Roadmap này](implementation-roadmap.md) + trang root tài liệu trỏ đúng.

**Gate D0 (đã nhập main):** docs và roadmap **ACTIVE**, đường nâng cấp rõ,
issue Q11-by-route bị đóng băng; **chưa có code logic/UI mới** tại mốc D0.
Cổng `Verify` GitHub không còn bắt buộc khi workflow `CI` được chủ repo
chủ động tắt; kiểm thử độc lập trên đúng commit/tree theo [ADR 0016](decisions/0016-local-verification-while-github-ci-disabled.md).

## D1 — Nền móng chuyển nội dung sách thành dữ liệu/công thức (P0)

Thực hiện bằng các PR nhỏ **theo thứ tự dưới đây**, nguồn là bản Việt
canonical upload và Hán bản pin, không copy từ đối thủ.

| Task | Input từ sách                           | Output phiên bản hóa                                                                                          | Exit criteria                                                                      |
| ---- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| D1.1 | T1/T2 exact + Hán manifest/Q14 fallback | Một `HiepKySourceRevision` gồm fingerprints, `SourceRef`, discrepancy registry                                | Mỗi quote/rule trỏ nguồn thật, có `BLOCKED_SOURCE`                                 |
| D1.2 | Bố cục 36 quyển; schema chung           | **Một** `HiepKyRegistry` gồm `Quyen/SectionId`, factor identities, terminology/alias                          | Không nhập trùng Q4 vs Q3, không map số file Hán sang số quyển sai                 |
| D1.3 | Q10/Hán `鋪註條例`; Q11 dùng việc       | **Full clause inventory** Q10: điều kiện, nhóm việc, phép sửa, ưu tiên; Q11 canonical 73 + cross-action graph | Mọi rule chung production dùng đều có source lock; rule còn thiếu explicit blocked |
| D1.4 | Q36 `辨訛`, Q35 `附錄`                  | Registry rejected/uncertain/reference-only claims                                                             | Không active mặc định những điều tác phẩm bác bỏ; không coi mọi phụ lục là rule    |
| D1.5 | Q33–34 cho role/space/time              | `SelectionProfile` / `InputRequirements` với nguồn và scope                                                   | Không bắt ngày sinh mọi flow; không tự gộp Long/Sơn/Hướng                          |
| D1.6 | Q10/Q11 + status trong sách             | `Evidence/Outcome/Annotation` 3 chiều + validation, typed contracts                                           | `NEN/KY/KHONG_CHU/BLOCKED` không bị gộp thành `TRUNG_BINH`                         |
| D1.7 | Tables, definitions, formula snippets   | Validator cho **registry Hiệp Kỷ thống nhất** và bản build `ruleRevision`                                     | Fail loud khi rule conflict/unknown dependency; revision có dấu vết                |

**TIẾN ĐỘ D1 THỰC TẾ (2026-11-29):** [D1.1 registry nguồn & D1.2 schema mục — kết quả triển khai](research/d1-unified-source-registry.md). Đã có mapping 36 quyển, fingerprints, Hán Q14 fallback, validator tham chiếu và mục, kiểm tra nguồn các rule Q11 đang production. D1.2 vẫn **partial** (chưa tạo section catalog thật/alias); D1.3–D1.7 **chưa hoàn thành**. Không nâng trạng thái một quyển từ partial lên full.

**TIẾN ĐỘ D1.4 (29/11/2026):** [Q36 anti-oracle: 27 heading Hán, 26 mục Việt, guard theo mệnh đề có nguồn](research/d1-q36-negative-evidence-guard.md). Hiện chỉ mệnh đề “tháng đại lợi hợp hôn” được khóa nghĩa để bác; 26 heading còn lại chưa được tự động thành rule cấm. Runtime evaluator chưa đổi.

**TIẾN ĐỘ D1.3c / D8 (29/11/2026):** [73 section Q11 Hán đã có mục lục máy, 11 mốc trang WYG được hiệu đính](research/d1-q11-73-han-source-index.md); crosswalk 38 vertical/35 source-only, mở API mục lục tra cứu. Đây **không phải** 73 rules hoặc oracle toàn bộ.

**TIẾN ĐỘ D1.3b (29/11/2026):** [9 Q11 canonical IDs + 12 quan hệ Q10 có hướng, scope và ngoại lệ](research/d1-q10-q11-canonical-links.md) đã nối vào cổng kiểm tra nạp rule, **chưa bật runtime**. Không tăng số vertical và chưa chứng nhận đủ 73 mục Q11.

**BLOCKED_SOURCE D1.3 / Q10 PC23 (29/11/2026):** [Hán WYG_010-76a có khoản giữ Kị chuyên biệt khai kho; bản Việt Tập I p837 (PDF 844) lược câu tương ứng](research/d1-q10-pc23-vietnamese-omission.md). Source registry PC23 chỉ giữ Hán và trạng thái bị chặn; không mạo danh đã đối chiếu đủ hai bản, không dùng làm oracle Q10.

**D1.3/D8 REPLAY SAI KHÁC PC23 (01/12/2026):** [Q10 original-source reader trả mã sai khác chuẩn, Hán WYG_010-76a và hai trang khảo sát Việt T1 p836–837/PDF843–844](research/d1-q10-pc23-vietnamese-omission.md); web đối chiếu đúng nguyên văn chữ Hán và nguồn, hiển thị lời chặn theo phạm vi, không chế dịch Việt hay mở PC23. Cả 30 khoản khác không bị gán nhầm omission. **D1.3/D8 PARTIAL, Q10 0/31 full oracle.**

**TIẾN ĐỘ D1.3 (29/11/2026):** [Ma trận 31 khoản Phô chú Q10 và 15 liên hệ Q11](research/d1-q10-pho-chu-clause-matrix.md) đã được đóng thành **source-backed inventory**, chưa có phép runtime. Đã mở trực tiếp Việt Tập I tr. in 835–837 và Hán pin WYG_010-73b..77a. D1.3 vẫn **PARTIAL**, cần identity/operations/precedence/oracle trước khi bật evaluator.

**TIẾN ĐỘ D1.5–D1.6 (29/11/2026):** [Hồ sơ ngữ cảnh và hợp đồng outcome ba chiều](research/d1-context-outcome-contract.md) đã có type/schema, validation và tests; chưa kết nối evaluator production. Lịch thường không DOB, Q33 tương chủ hỏi đúng năm sinh/vai trò, chuyên sâu còn chặn nguồn; `KHONG_CHU` khác `CHUA_KET_LUAN`.

**D1.7 RUNTIME BOOT GATE (30/11/2026):** [Registry nguồn thống nhất được kiểm tra fail-closed trước Nest startup](research/d1-unified-source-registry-runtime-startup.md): 36 quyển, 31 Q10, 73 Q11, Q36 và Q33 60 cặp/4 mệnh đề cùng phân hoạch Việt–Hán. [Cổng kiểm toán 38 nghiệp vụ di sản tại startup](research/d1-unified-legacy-rule-structural-audit.md) kiểm mỗi rule ID/điều kiện/source/crosswalk mà không sinh oracle Q10. [Fingerprint build cho toàn bộ dữ liệu SOURCE registry + 38 mảng legacy](research/d1-source-registry-build-revision.md) có nhãn riêng, không giả full code-compiler revision. Không cấp phép evaluator D4, không coi kiểm tra cấu trúc là oracle; **D1.7 vẫn PARTIAL**.

**TIẾN ĐỘ D1.7 (29/11/2026):** [Cổng kiểm tra rule trước khi kích hoạt](research/d1-rule-admission-gate.md) nối 36 quyển/Q10/Q36, yêu cầu oracle độc lập và chặn claim bị Q36 bác; đã test nhưng **chưa được gọi bởi runtime compiler/evaluator**. D1.7 vẫn **PARTIAL**, không báo D1 hoàn thành.

**Mẫu cơ chế nạp:** tác giả **không** chép cả PDF vào mã nguồn hoặc
tự OCR toàn bộ rồi coi là luật; mỗi mục nguồn có ID, bản Việt/Hán,
trang, thuật ngữ, statement có thể kiểm chứng, scope, ngày/giờ/phương
nếu liên quan, test độc lập. Form code/data tùy tính chất: calendar
arithmetic là code; bảng và rule là data; công thức không thuần data
là callable có source ref.

**Gate D1:** có mô hình từ một trang nguồn ra definitions, conditions,
relationships, rule transformations, validation + oracle. Cặp
`開市/立劵交易/納財`, `般移/安牀`, `牧養/納畜`,
`安葬/啟攢` được hiểu như **mạng quan hệ**, không 4×N
bộ if. Có fixtures cho 6 cấp trong **scope Q10 thực tế cho phép**,
`遇德猶忌`, `專忌`, `諸事皆忌`, cân bằng/không chú,
chưa có nguồn và thiếu ngữ cảnh. Không tự quy thành trọng số.

**D1/D4 WEB CONTRACT (30/11/2026):** [web kiểm fail-closed trạng thái kết luận sách ba trục nếu API cung cấp field](research/d1-d4-web-book-outcome-guard.md), hiển thị chưa kết luận trong trình tra chứng cứ Q11; giữ backward compatibility cho fixtures cũ, chưa chứng nhận full oracle.

**D1.5–D1.7 CONTEXT→OUTCOME (30/11/2026):** [Cổng đánh giá input Q33 và outcome ba trục source-locked](research/d1-d5-context-outcome-adapter.md) phân biệt lỗi cấu trúc, thiếu ngữ cảnh và thiếu nguồn/oracle; kiểm tra ngày Q11, revision Q10/Q11, chặn vai trò trùng, không chọn ngầm năm sinh. Chưa nối searchCandidates, không mở phán Nên/Kị.

**D1 Q33 60 CẶP NGUYÊN VĂN (30/11/2026):** [Đọc trực tiếp Tập II trang in 739–740/PDF 742–743, chuyển trọn 28+32 dòng bảng cặp Can Chi tương chủ thành dữ liệu nguồn có kiểm tra trang, lục thập hoa giáp, xung chi và fingerprint](research/d1-q33-60-xung-pairs-viet-p739-740.md). Chỉ trả lời bảng có ghi cặp đó hay không, **không** nâng “kị” nguồn thành Kị toàn ngày; đã đối chiếu Hán từng cặp WYG_032-38b..39b SHA256 pinned, chưa oracle ngày. Không OCR đại trà.

**D1.7:** cổng nạp luật kiểm cặp nguồn chỉ ở chế độ NGHIÊN CỨU, từ chối source pair giả/đảo chiều và mọi yêu cầu KÍCH HOẠT; sổ theo dõi 60 dòng Việt và 0 dòng được phán ngày tách biệt.

**D1 Q33 TRƯỚC BẢNG 60 CẶP (30/11/2026):** [Đọc trực tiếp Tập II tr. in 739/PDF742 và Hán WYG_032-38a: hai loại xung không liệt bảng, một điều kiện Nạp âm riêng an táng, và sai khác Việt/Hán 故不列表](research/d1-q33-opening-three-clashes-source.md). Bốn mệnh đề nguồn có scope và ví dụ, nối vào D1.7; source lookup gộp bảng 60 + ví dụ tiền bảng để không mất chứng cứ, **không** coi không thấy trong bảng 60 là ngày an toàn; đủ văn bản ≠ full-day oracle.

## D2 — Chuyển phần tính và bảng sách theo năng lực dùng chung (P0)

**D2.2/D4 BẤT TƯƠNG 12 THÁNG ĐỐI CHIẾU HAI BẢN (30/11/2026):** [Đọc trực tiếp Việt Tập I PDF364–366/in357–359 và Hán Q4 WYG_004-53a..54a: 150 cặp Hán/152 cặp Việt, tháng tám có chữ 癸己 so với Quý Tị và hai cặp Canh Thìn/Canh Ngọ chỉ có Việt; tháng sáu Mậu Ngọ bị nguồn cấm dùng](research/d2-q4-bat-tuong-full-han-viet-12month-discrepancies.md). Kiểm source 12 tháng, Q11 §27 giữ UNKNOWN ở 4 ô bất đồng/cấm; cổng nguồn và source build fingerprint khóa đúng sai khác. **Không phát ngày Nên/Kị, D2.2/D4 PARTIAL.**

**D4/D8 REPLAY SAI KHÁC BẤT TƯƠNG THEO NGÀY (01/12/2026):** [Giữ nguyên 150/152 ô Việt–Hán và ngoại lệ Mậu Ngọ, công khai đúng lý do/folio ở Q11 §27 qua một bundle, cùng dấu vết ngày→việc và việc→ngày](research/d2-q4-bat-tuong-full-han-viet-12month-discrepancies.md). Cổng chống tráo và web source reader không phán ngày; API HTTP kiểm ba ngày đại diện, nhưng **D4/D8 vẫn PARTIAL**.

**Chỉ code phần cần thiết cho D5 trước**, nhưng thiết kế đủ mở
cho 36 quyển. Mỗi task khai báo phụ thuộc và phạm vi source-verified.

| Task | Quyển                      | Năng lực                                                                            | Gate                                                                                     |
| ---- | -------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| D2.1 | Q1/Q9/Q12–13               | Calendar engine, tiết khí, Can Chi, ranh ngày, âm lịch/timezone, giải thích quy ước | Regression độc lập ở tiết giao, TZ boundary; không gắn good-day label                    |
| D2.2 | Q4–7                       | Registry thần sát/Trực/ngày đặc biệt theo niên/nguyệt/nhật                          | Oracle bảng Việt/Hán; mỗi factor kind/applicability rõ                                   |
| D2.3 | Q9, Q20–31                 | Annual/monthly/day reference vectors cho phần đã dùng                               | Test từng tháng, tháng chuyển tiết, representative table cells; không claim 720-row full |
| D2.4 | Q32 (subset)               | Date → hour facts, không phải tự động “giờ tốt”                                     | Các bảng có oracle, flag `DATE_ONLY` nếu giờ chưa đủ                                     |
| D2.5 | Q2/Q3/Q8 (research/schema) | `SpatialContext`, `SpatialTarget`, nine-palace identity                             | Không bật chọn hướng khi chưa có source vectors                                          |

**D2.4 Q32 HAI HÀNG BẢNG GIỜ ĐÃ ĐỌC TRỰC TIẾP (01/12/2026):** [Tập II in p667–668/PDF670–671 (Kỷ Hợi) và in p671–672/PDF674–675 (Nhâm Tý) cùng Hán WYG_031-17a..17b và 23a](research/d2-q32-two-source-hour-rows.md). Độc lập 2×12 ô Thần giờ và Ngũ Bất Ngộ, khóa hai defect transcript Hán (header 巳亥 / thiếu Nhâm Tý) đúng revision SHA; kiểm runtime selected-hour và Nest/sourceRegistryRevision. **Chỉ 24 ô đã đủ oracle hẹp**, không mở 60×12 hay “giờ tốt”; D2.4 PARTIAL.

**D2.4 Q32 NĂM HÀNG ĐẦU CÓ CHỨNG NGUYÊN THƯ (01/12/2026):** [Đọc trực tiếp Tập II in 653–654/PDF656–657; đối chiếu Hán WYG_031-2a..4a đến từng ô Giáp Tý–Mậu Thìn](research/d2-q32-first-five-hour-rows-bilingual-audit.md). Thêm **5×12=60 ô** Thần giờ/5 dấu Ngũ Bất Ngộ; **56 nhãn Hán liền chữ, 3 chữ theo bố cục tách, 1 ô Bính Dần–Tuất có Tư Mệnh chỉ ở Việt, Hán không ghi `司命`**. Tích hợp với 24 ô Kỷ Hợi/Nhâm Tý cũ: **7/60 hàng, 84/720 ô có chứng hẹp**; không biến thành xếp giờ Nên/Kị. **D2.4 PARTIAL, Q10 0/31 oracle toàn ngày.**

**D2.4 Q32 NĂM HÀNG TIẾP THEO ĐƯỢC RA SOÁT (01/12/2026):** [Đọc trực tiếp Tập II in655–656/PDF658–659, Hán WYG_031-4a..6a: Kỷ Tị–Quý Dậu](research/d2-q32-next-five-hour-rows-source.md). Thêm **60 ô** Thần giờ và **7 dấu Ngũ Bất Ngộ**; **56 nhãn Hán liền chữ, 3 ô tách bố cục, 1 ô Canh Ngọ–Dậu Hán 明空 khác Việt Minh Đường**. Tổng đến nay **12/60 hàng, 144/720 ô phạm vi hẹp**; D2.4 PARTIAL, chưa phát giờ Nên/Kị, Q10 0/31 oracle toàn ngày.

**D2.4 Q32 NGÀY 11–15 GIÁP TUẤT–MẬU DẦN (01/12/2026):** [Đọc trực tiếp Việt Tập II in657–658/PDF660–661 và Hán WYG_031-6a..8b](research/d2-q32-hours-11-15-source.md). Khóa thêm **60 ô Thần giờ và 5 Ngũ Bất Ngộ**; **56 chữ Hán liền, 3 vị trí bố cục tách, 1 ô Ất Hợi–Tị Hán 旬陳 không phải Câu Trận 勾陳 trong bản Việt**. Kiểm source gate và build fingerprint; tổng **17/60 hàng, 204/720 ô hẹp**, Q10 **0/31 full-day oracle**, D2.4 **PARTIAL**.

**D2.4 Q32 NGÀY 16–20 KỶ MÃO–QUÝ MÙI (01/12/2026):** [Việt Tập II in659–660/PDF662–663 và Hán WYG_031-8b..10b, đọc trực tiếp 60 ô](research/d2-q32-hours-16-20-source.md). **54 nhãn Hán liền chữ, 5 ô ngắt bố cục, 1 ô Kỷ Mão–Mùi Việt có Bảo Quang mà transcript Hán thiếu `寳光`**. Bảy Ngũ Bất Ngộ, cùng engine giờ, source build fingerprint và Nest boot đều khoá. Tổng **22/60 hàng, 264/720 ô hẹp**; không chọn giờ, Q10 0/31 full-day, D2.4/D4 **PARTIAL**.

**D2.4 Q32 NGÀY 21–25 GIÁP THÂN–MẬU TÝ (01/12/2026):** [Đọc ảnh bản Việt Tập II PDF 664–665 / in 661–662 và đối chiếu 60 giờ với Hán WYG_031-10b..13a](research/d2-q32-hours-21-25-bilingual-source.md). **58 nhãn liền chữ, 2 Hán ngắt bố cục, 5 Ngũ Bất Ngộ**. Đã khóa ledger, kiểm thử 60 ô, source fingerprint và Nest boot; tổng **27/60 hàng, 324/720 ô hẹp**. Q10 vẫn 0/31 full-day oracle, D2.4/D4 **PARTIAL**; không mở phép chọn ngày/giờ.

**D2.4 Q32 NGÀY 26–30 KỶ SỬU–QUÝ TỊ (01/12/2026):** [Đọc bản Việt Tập II PDF666–667/in663–664 và Hán WYG_031-13a..15b](research/d2-q32-hours-26-30-bilingual-source.md). Khóa thêm 60 ô Thần giờ, 7 五不, Hán **57 tên liền, 3 tách bố cục**; dùng guard nguồn/engine chung, không chấm giờ mới. Tổng **32/60 hàng, 384/720 ô hẹp**. D2.4/D4 **PARTIAL**, Q10 0/31 full-day oracle.

**D2.4 Q32 NGÀY 31–35 GIÁP NGỌ–MẬU TUẤT (01/12/2026):** [Đọc ảnh gốc Tập II PDF668–669/in665–666 và Hán WYG_031-15a..17a](research/d2-q32-hours-31-35-bilingual-source.md), 60 ô/5 五不. Hán **55 tên liền, 4 ngắt bố cục, 1 Giáp Ngọ–Sửu thiếu 寶光 dù Việt có Bảo Quang**. Giữ cả hai bản không hòa giải, cổng nguồn và fingerprint cùng kiểm. Tổng **37/60 hàng, 444/720 ô hẹp**, Q10 0/31; D2.4/D4 **PARTIAL**, chưa có phép chọn ngày/giờ.

**D2.4 Q32 NGÀY 37–40 CANH TÝ–QUÝ MÃO (01/12/2026):** [Việt Tập II PDF670–671/in667–668, Hán WYG_031-17b..19b](research/d2-q32-hours-37-40-bilingual-source.md). Kỷ Hợi ở cùng bảng đã kiểm riêng, **không đếm trùng**. Khóa thêm 48 ô/5 五不, Hán 45 tên liền/3 tách bố cục; tổng **41/60 hàng, 492/720 ô hẹp**, Q10 0/31; D2.4/D4 **PARTIAL**.

**D2.4 Q32 NGÀY 41–45 GIÁP THÌN–MẬU THÂN (01/12/2026):** [Đọc Việt Tập II PDF672–673/in669–670/Hán WYG_031-19b..21b](research/d2-q32-hours-41-45-bilingual-source.md), thêm 60 ô Thần giờ, 5 五不, 59 tên Hán liền, 1 Ất Tị–Thân chữ Thiên Hình tách. Shared gate/fingerprint và 60 source-cell test; tổng **46/60 hàng duy nhất, 552/720 ô hẹp**, Q10 0/31; D2.4/D4 **PARTIAL**.

**D2.2/D4 Q5 母倉 SAU THỔ VƯỢNG (01/12/2026):** [Đọc trực tiếp Tập I p415–416/PDF422–423 và Hán WYG_005-26b..27a, source-lock 4 tập Chi mùa, Tị/Ngọ và điểm nghẽn “sau” khác flag legacy “đang”](research/d2-q5-mau-thuong-after-earth-day-boundary.md). Phân biệt ngày mở đầu 18 ngày, sau mở đầu và Lập qua 4 kỳ 2026 × IANA; khóa tại Nest startup và source registry hash. **Không đổi thuật toán legacy, không mở Nghi Q11 §§53/68/69/70, Q10 0/31**; D2.2/D4 **PARTIAL**.

**D4/D8 Q5 RANH THỔ VƯỢNG HIỂN THỊ CHỨNG CỨ (01/12/2026):** [Giữ đúng một Q10/Q11 bundle cho ngày→việc và việc→ngày; giải thích ngày trước/đầu/sau/ngày Lập Q1 từ chính chứng Q5 “土王後”](research/d4-q5-after-earth-source-day-replay.md). Bốn mục Q11 §§53/68/69/70 có witness source-only, mục khác không nhận; reader HTTP + web chống tráo và không phát raw Nên Mẫu Thương; **D4/D8 PARTIAL, 0 oracle Q5 theo ngày**.

**D2.2 Q4 22 VỊ TRÍ THẦN SÁT NGUYÊN HÁN (30/11/2026):** [Đối chiếu độc lập bảng 建除同位異名 tại Hán Quyển 4, WYG_004-1a–2a với 22 định nghĩa Trực và nguồn Việt Tập I](research/d2-q4-22-original-han-officer-position-matrix.md), ghim nguyên chữ, cả hai nhánh âm/dương Thiên Cương/Hà Khôi, bản chứng trong bootstrap admission/source-build revision; test 12×60×22. **Không coi đây là phép chọn ngày toàn sách**, D2.2 còn PARTIAL.

**D2.2 Q4 THIÊN CẨU PHẠM VI RIÊNG (30/11/2026):** [Bản Hán WYG_004-1a liệt 天狗 dưới Mãn nhưng WYG_004-15a/16a **chỉ nhận 申月戌日** và phủ nhận mọi Mãn đều Thiên Cẩu](research/d2-q4-thien-cau-shen-xu-exception.md). Source-aware bootstrap gate và source build fingerprint khóa đúng ngoại lệ, không tạo full-day Ji/Q10. D2.2 tiếp tục PARTIAL.

**D2.2 Q4 NĂM SAO THÁNG ĐỒNG VỊ KHÁC NGHĨA (30/11/2026):** [Đối chiếu nguyên văn Hán WYG_004-47a/49a/50b/51a–51b: Nguyệt Yếm/Địa Hỏa và Yếm Đối/Lục Nghi/Chiêu Diêu cùng vị trí tháng–Chi nhưng không gộp chữ Nên/Kị](research/d2-q4-five-month-groups-original-source.md). Khóa 5 × 12 vector tháng độc lập, 12 × 60 × 5 test, cổng bootstrap và fingerprint build. **D2.2 vẫn PARTIAL**.

**TIẾN ĐỘ D2.1 (29/11/2026):** [API lịch công khai không ngày sinh](research/d2-public-calendar-facts.md) trả Can Chi/ngày âm trong tháng/Trực/tiết khí và phạm vi `CHUA_PHO_CHU`. Chưa có oracle toàn quyển hoặc UI theo API này; D2.1 vẫn **PARTIAL**.

**Gate D2:** có fixture đủ để lấy calendar + factors cho ngày cố định
không phụ thuộc evaluator riêng; tính ở cùng TZ được reproducible;
không còn module factor trả Kị việc thay cho Q10.

## D3 — IA và prototype (có thể song song D2 sau D1)

**Giao diện tham chiếu:** 2345/天气网 (lịch→ngày→chi tiết),
卜易居 (mục phổ biến/search), 寿星 (nhóm thao tác), 正黄历
(provenance). Chỉ học pattern sử dụng, không import output của họ.

| Screen           | Bố cục và interaction được thiết kế                                     | Gate                                                         |
| ---------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| `/lich`          | tháng dương/âm, chọn hôm nay, chuyển tháng, nhìn thông tin không DOB    | Mobile/desktop keyboard, không có số đếm Q11                 |
| `/lich/:date`    | facts → Nên/Kị partial → giải thích → nguồn                             | Có trạng thái thiếu nguồn/thiếu context, không invent status |
| `/chon-ngay`     | mục đích search/quick actions → khoảng → yêu cầu theo profile → kết quả | Không cho mọi việc cùng một form; 73 việc ở catalog          |
| `/tra-cuu`       | thuật ngữ, 36 quyển, xem factor/rule/source/discrepancies               | Canonical route, link source, coverage badge trung tính      |
| Step chuyên biệt | vai trò người/giờ/hướng theo profile                                    | Không show field nếu rule chưa source-locked                 |

**TIẾN ĐỘ D3/D5.1 (29/11/2026):** [Calendar-first UI](research/d3-calendar-first-interface.md) đã dùng API tháng, root là lịch công khai không DOB, có chi tiết ngày và tra cứu nhóm sách. Luồng chọn ngày và reader vẫn là **chuyển tiếp**, D4 core evaluator chưa xong; không tuyên bố hoàn thành D3/D5.

**Gate D3:** user flow Figma/wireframe (hoặc repo design notes) đi qua
4 journeys: (J1) xem lịch không DOB, (J2) chọn khai trương tháng tới,
(J3) động thổ cần chủ sự và hướng → **blocked khi thiếu rule**,
(J4) truy lý do Q10. Không có fake output hoặc CTA chưa hoạt động.
Prototype không thay thế verification của engine.

## D4 — Common kernel và phép ghép trong lõi (P0)

**D4 PHỦ ĐỊNH NHIỀU ĐIỀU KIỆN NỐI §63/65/66 (30/11/2026):** [Kết hợp ba cửa sổ mùa Q11 và điều kiện Trực/Chi cần thiết để chứng minh khi nào một câu Nghi mùa vụ chắc chắn **không khớp**, nhưng không bao giờ tự khẳng định Nên](research/d4-q11-seasonal-negative-necessary-proof.md). Chỉ dùng kernel/nguồn dùng chung, cổng chống sửa, HTTP reader và web; không tăng số full Q10 oracle hay mở chọn ngày. D4 **PARTIAL**.

**D4 Q4 生氣 → Q11 §§63/65/66 (30/11/2026):** [Đối chiếu trực tiếp Việt T1 in p326/PDF333 + Hán WYG_004-1b,19b, archive SHA pinned; xác nhận Sinh Khí = Trực Khai vào ba mệnh đề Kị Q11 từ chung factor kernel](research/d4-q4-sinh-khi-q11-three-source-ji.md). 720 tháng×Can Chi/mục, 365 ngày/36 giao tiết/29 hai chiều; TRUE/FALSE cho riêng Sinh Khí khi không giao tiết, UNKNOWN khi giao tiết, **Nghi ghép và Q10 0/31 full-day chưa chứng minh**. D4 PARTIAL.

**CỔNG CÔNG BỐ D1.7/D4 (30/11/2026):** [Tách validation cấu trúc ba trục khỏi admission phát hành kết luận sách](research/d1-d4-final-outcome-publication-gate.md); fixture giả lập `DA_KHOA` không được coi là oracle, Q10 0/31 và thiếu chứng nhận Q11 theo ngày luôn chặn Nên/Kị/Không chú/tuyển ngày. Chỉ các kết quả explicit chưa kết luận được trả; **chưa tích hợp compiler/evaluator D4**.

**TIẾN ĐỘ D4 READINESS GATE (29/11/2026):** [Một cổng chung Q10/Q11 ghi rõ nguồn và lý do CHƯA ĐỦ để kết luận ở đúng 73 mục](research/d4-q10-q11-source-readiness-gate.md), phân biệt 31 khoản phô chú Q10 chưa oracle, PC23 bị chặn Hán-only và Q11 chưa đủ nguyên văn; áp cho cả tra ngày→việc và việc→ngày, không cấp ngày tốt.

**BLOCKED_SOURCE: Phục/Xã Quyển 12 (29/11/2026):** [Hán `二社` / Việt Tập I trang in 870 = Mậu gần Xuân/Thu phân, khác cách đếm Mậu thứ năm sau Lập Xuân/Lập Thu trong production](research/d4-q12-two-she-source-discrepancy.md). Đã có bộ so sánh source-only theo năm/múi giờ, không bật PHUC_XA thành Q11 verified; [ADR 0015](decisions/0015-q12-she-date-source-discrepancy.md) khóa không sửa production trước khi giải tie/đối chiếu oracle.

1. Registry Hiệp Kỷ được kiểm và đóng `ruleRevision`;
   `Q36` negative/exception checks trước production.
2. Runtime `calendar/factors` tạo facts dùng chung,
   `activities` cung cấp canonical Dụng sự và raw Q11 effects,
   `evaluation` xử lý Q10 shared + specialized policy khi đúng scope.
3. `annotateDay` và `evaluate(date,activity,context)` cùng
   rule evaluator; `searchCandidates` chỉ orchestration ứng viên
   theo context, không filter `coNen` để thay phép tuyển trạch.
4. Result tách `verificationStatus` /
   `annotationOutcome` / `selectionDisposition`, có trace
   fact→Q11→Q10→điều lệ→nguồn, missing context, source revision.
5. REST adapter versioned cho calendar, annotations, lookup, selection
   search, source trace. API con cũ chưa xóa.

**D4 HỢP NHẤT PHẠM VI NGÀY Q10 PC09/PC11 (29/11/2026):** [Dùng cùng AST Can/Chi ngày Q10/Q11 để chứng minh nguyên văn ngày Tỵ Kị xuất hành → không chú Nên xuất sư/khiển sứ, ngày Đinh Kị cạo tóc → không chú Nên chỉnh dung](research/d4-q10-pc09-pc11-source-day-scope.md). 3 liên hệ từ 2 khoản Phô chú, giữ việc con ở §19/22/34, một calendar/factor pass/ngày và chiếu hai chiều. **Không kích hoạt** bỏ chú Nên khi Q10 còn thiếu phép cân/ngoại lệ toàn sách.

**D4 Q11 §66 ĐÁNH BẮT CÁ / 取魚 — MỘT NGHI MÙA VỤ KẾT HỢP, 12 KỊ (29/11/2026):** [Việt T1 p860–861/PDF867–868, Hán WYG_011-24a](research/d4-q11-seasonal-fishing-section-66.md). Không vertical; Nghi `雨水後立夏前執日危日收日` giữ UNKNOWN ở cấp toàn mệnh đề; Kị Sinh Khí chưa đủ phép, Xúc Thủy Long theo Chi ngày vẫn biết khi Jie. 720/365/36 Jie/6 biên mùa/29 hai chiều, một factor pass. **36/73 full-text, 16/73 full-source universal ngày ổn định + 10 conditional, Q10 0/31 full-day**; không chọn ngày.

**D4 PC30 ĐỐI CHIẾU GỐC (02/12/2026):** [Việt T1 p837 Nguyệt kiến khác Hán WYG_010-77a 月厭/Nguyệt Yếm](research/d4-q10-pc30-bilingual-nguyet-kien-yem-conflict.md). Hai thần KHÁC; trước đó registry gắn nhầm đồng thuận. Đổi PC30 BI_CHAN_NGUON; chiếu bất đồng API/Web; WYG_010-48b bổ sung 2/8 cặp 亦不從德願所宜 chỉ ở tầng nguồn, cấm xóa Nên/Kị, **Q10 full-day 0/31**.

**D4 PC29 TIỀN ĐỀ/NGOẠI LỆ NGUYÊN GỐC CHỈ Ở TẦNG TOÁN HẠNG (02/12/2026):** [Ba thần 四廢 Q5, 嵗薄/逐陣 Q4 của Hán Q10 khoản 29](research/d4-q10-pc29-three-original-exceptions-day.md) được chứng riêng theo ngày qua một bundle Q10/Q11; 720 tháng×CanChi, 731 ngày thực, 12 Jie×3 IANA. Chỉ đọc thuộc bảng/không thuộc bảng; chưa có phép Tử/Bại sau cân, không gán Nghi/Kị, **Q10 0/31**.

**TIẾN ĐỘ D4 PC29–31 ỨNG VIÊN NGÀY (30/11/2026):** [Bảng Q4 tám hàng Tuế Bạc/Trục Trận + tám cụm Hán PC31 theo Can Chi ngày](research/d4-q10-pc29-pc31-source-day-candidates.md). Không đồng nhất Chi tháng theo tiết với tháng âm PC31, không suy ngày giao tiết, không bỏ Kị hay đổi tử/bại; 5 test mới/365 ngày, Q10 vẫn 0/31 oracle cuối. **D4 gate CHƯA ĐẠT**.

**D4 Q10 FINAL SIX SOURCE-DAY (30/11/2026):** [PC01/PC23/PC28–31 và sáu đề mục nguồn Q11](research/d4-q10-remaining-six-source-clauses.md). PC23 bị lược Việt, Hán WYG_010-76a và 專忌 chưa oracle; PC31 không bắt đầu 凡, có 8 cặp tháng–CanChi nguyên chữ 九月辛夘 và yêu cầu 德合與赦願, chưa có lịch ngày/ngoại lệ đủ chứng. PC28 giữ 四忌/四窮 và 鳴吠/鳴吠對 riêng. 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA, một factor pass; **31/31 khoản có chứng cứ nguồn, 0/31 được phép chọn ngày cuối**.

**D4 Q10 PC21 SOURCE-DAY (30/11/2026):** [Hán WYG_010-75b–76a/Việt p836, hai nguồn Q11 §44/45 và 14 tên đích ánh xạ 13 heading](research/d4-q10-pc21-construction-group-source-day.md). Giữ đúng bốn dị chữ Hán, §56 khai mương/đào giếng và §58 Bổ viên là scoped Ji; §47/§48 không có Nghi gốc, nhiều mục 土王用事後 vẫn UNKNOWN. Không đoán AND/OR nguồn nhóm, cân cát–hung hoặc ngoại lệ Đức vẫn Kị. 720 tháng×CanChi, 365 ngày, 36 Jie×3 IANA, một factor pass; **không lược Kị/chọn ngày, Q10 0/31**.

**D4 Q10 PC04–06 SOURCE-DAY (30/11/2026):** [Hai tiền đề cát thắng/cân và tám việc PC06 Hán WYG_010-73b–74a/Việt p835](research/d4-q10-pc04-pc06-virtue-ji-exceptions-day.md). 8 mục Q11 §28/31/49/50/51/52/53/54, bảo vệ dị tự 醖釀 Q10 / 醞釀 Q11 và Kị Can Giáp/Canh/Tân/Chi Thân. PC04/05 Đức vẫn Kị, PC06 thêm Theo Kị không theo Nghi. 720 tháng×CanChi, 365 ngày, 36 Jie×3 IANA, một factor pass. Không bỏ Kị/chọn ngày; **Q10 0/31**.

**D4 Q10 PC18 SOURCE-DAY (30/11/2026):** [PC18 Hán WYG_010-75a..75b/Việt p836: §27 Giá thú → sáu việc Q11 kèm ngoại lệ](research/d4-q10-pc18-wedding-exception-source-day.md). Cổng Hán–Việt bảy mục (§18/25/26/27/28/29/31), riêng §27 10 Nghi/20 Kị; năm Kị ngày Hợi/Yếm Đối/Bát Chuyên/Tứ Kị/Tứ Cùng, 不將 và Đức vẫn Kị không bị biến thành phô chú tự động. 720 tháng×CanChi, 365 ngày, 36 Jie×3 IANA; một factor pass, **không lược Kị/chọn ngày**, Q10 **0/31**.

**D4 Q10 PC02/03 SOURCE-DAY (30/11/2026):** [Hán WYG_010-73b/Việt p835, hai cặp Q11 §12/13 và §40/41](research/d4-q10-pc02-pc03-priority-yi-source-day.md). PC02 ưu tiên 宣政事 so với 布政事; PC03 ưu tiên 營建宮室 so với 修宮室, chỉ khi hai Nghi **sau cân** đều tồn tại. §12 9 Nghi/11 Kị (câu tổ hợp UNKNOWN), §13 1/10, §40/41 6/18 với Thổ Vượng **sau** UNKNOWN. 720 tháng×CanChi, 365 ngày, 36 Jie×3 IANA, một factor pass; không lược Nghi/chọn ngày, Q10 **0/31**.

**D4 Q10 PC26 SOURCE-DAY (30/11/2026):** [PC26 Hán WYG_010-76b/Việt p837 ↔ Q11 §58 Bổ viên/Sắc huyệt Hán 22a/Việt p859](research/d4-q10-pc26-scoped-wall-source-day.md). §58 2 Nghi/12 Kị, 止忌補垣 chỉ giới hạn việc con chứ không tạo Kị thứ 13. 土府, 土符, 地囊 riêng; 土王用事後 vẫn UNKNOWN, không đồng nhất Thổ Vượng đang diễn ra. 720 tháng×CanChi, 365 ngày, 36 Jie×3 IANA; một factor pass, không ghi Kị/bỏ Nghi/chọn ngày, **Q10 0/31**.

**D4 Q10 PC22 SOURCE-DAY (30/11/2026):** [Khai thị §51, Lập khế ước §52, Nạp tài §53](research/d4-q10-pc22-commercial-source-day.md) có sáu cạnh nguồn đúng Hán WYG_010-76a / Việt T1 p837. Q11 §§51–53 đều p857 có Nghi/Kị lần lượt 6/19, 7/19, 12/16; Mẫu Thương Q5 ở §53 vẫn UNKNOWN. PC23 Hán-only bị lược Việt không được nhập vào PC22. 720 tháng×60 CanChi, 365 ngày, 36 Jie×3 IANA, một factor pass; không lược Kị/chọn ngày, **Q10 0/31**.

**D4 Q10 PC24/25 SOURCE-DAY (30/11/2026):** [Hai tiền đề cân nguồn Q10 WYG_010-76a–76b/Việt p837](research/d4-q10-pc24-pc25-source-day.md). PC24 §69 Mục dưỡng ↔ §70 Nạp súc cần cân không chú Kị; PC25 §72 An táng ↔ §73 Khải toàn cần cân **có Nghi**. Q11 Hán §§69/70 có 13 Nghi/13 Kị, §72 có 8 Nghi/16 Kị, §73 có 1 Nghi/14 Kị; 鳴吠 và 鳴吠對 không gộp. 720 tháng×CanChi, 365 ngày, 36 Jie×3 IANA; một factor pass; **không phô chú/chọn ngày**, Q10 **0/31** toàn phép.

**D4 Q10 PC19 SOURCE-DAY (30/11/2026):** [Q10 p836/WYG_010-75b, hai chiều §29 般移 ↔ §31 安牀](research/d4-q10-pc19-reciprocal-source-day.md). Q11 Việt p852, Hán 14b/15a; §29 14 Nghi/15 Kị với Dịch Mã khác Thiên Mã, §31 1 Nghi/14 Kị (申日). 720 tháng–CanChi, 365 ngày, 36 Jie×3 IANA; cát–hung và ngoại lệ Đức vẫn Kị chưa có oracle. Không lược Kị/chọn ngày; **Q10 0/31**.

**D4 Q10 PC17/20 SOURCE-DAY (30/11/2026):** [Hán WYG_010-75a/75b, Việt T1 p836](research/d4-q10-pc17-pc20-source-relations.md). PC17 §25 Kết hôn nhân → 4 đích §18/§26/§27/§28; PC20 §32 Giải trừ → 2 đích §34/§35. 8 chứng nhận Q11, không san phẳng sai khác Việt/Hán §18/§32. 365 ngày/36 giao tiết×3 IANA, một factor pass. Chưa oracle cân cát–hung/Đức vẫn Kị, không lược Kị/chọn ngày; **Q10 0/31**.

**D4 Q10 PC13/14 SOURCE-DAY (30/11/2026):** [Q10 Hán WYG_010-74b/Việt p836, Q11 §§8–10 Việt p846](research/d4-q10-pc13-taboo-source.md). Chứng ba mục Hán–Việt theo ngày (Kị 13–14–13), PC13 §9 → §8/§10, PC14 chỉ giao hai Kị §8+§10 đã qua phô chú, không suy OR. Chú Nghi §8 về phong tước và chú kết hợp §9 vẫn UNKNOWN. 720 tháng×CanChi, 365 ngày, 36 giao tiết×3 IANA; không lược Nên/chọn ngày, **Q10 0/31** phép cân đầy đủ.

**D4 Q10 PC10 SOURCE-DAY (30/11/2026):** [Q10 p835/WYG_010-74b, Kị Yến hội ngày Dậu → không Nên Khánh thưởng](research/d4-q10-conditional-no-nen.md). Q11 §16 18 Nghi/13 Kị (Kị 酉日 cuối cùng), §15 15 Nghi/12 Kị, Việt p848/Hán 10b/10a. Ngày Dậu được đọc chính xác cả ngày Jie; không thêm rule, không cấp phép lược Nên khi chưa đủ toàn bộ Q10. Kiểm 720 tháng ×60 CanChi, 365 ngày và 36 Jie ×3 múi giờ; **Q10 0/31** phép cân đầy đủ.

**D4 Q10 PC07 SOURCE-DAY (30/11/2026):** [Thiên Cẩu–ngày Dần trong Q10 p835, Hán WYG_010-74a](research/d4-q10-conditional-no-nen.md). Liên kết Kị Q11 §1 Tế tự đến §2 Cầu phúc/§3 Cầu tự, nhưng giữ 天狗 Q4 tháng Thân/ngày Tuất **tách khỏi** 寅日. Không phán AND/OR từ câu Hán không có dấu, giao tiết giữ UNKNOWN cho Thiên Cẩu, duocPhepBoChuNen=false, không chọn ngày. Kiểm 720 tháng ×60 Can Chi, 365 ngày, 36 giao tiết; **Q10 0/31** phép đầy đủ.

**D4 Q10 PC12 SOURCE-DAY (30/11/2026):** Một bundle chứng cứ ngày cho Hán 凡吉凶相抵不註忌祈福亦不註忌求嗣 (Q10 WYG_010-74b / Việt p836) với Q11 §2/§3 đều p844, giữ §2 đúng **14 Kị nguyên tử + 1 phụ chú UNKNOWN** (không ghi 15 Kị gốc). 365 ngày, 36 giao tiết ×3 múi giờ, một factor pass, chống giả nguồn. Đây **không phải oracle cân cát–hung**: duocPhepPhoChu=false; Q10 **0/31**, không chọn ngày. [Biên bản PC12](research/d4-q10-pc12-cau-phuc-cau-tu.md).

**D4 Q11 HOÀN TẤT 73/73 VĂN BẢN NGUYÊN THƯ (30/11/2026):** [Ba mục cuối §2 Cầu phúc, §3 Cầu tự, §36 Cầu thầy chữa bệnh](research/d4-q11-final-sections-02-03-36.md). Nguồn Việt T1 p844/p853, Hán WYG_011-6a/6b/16a; §2 **16/14 + chú Q10 UNKNOWN**, §3 **12/14**, §36 **15/22** với Thiên Hậu = Dịch Mã, Thiên Y Q4 p323 và Sóc–Huyền–Vọng UNKNOWN. 765 rule code cũ không tăng, Q10 0/31 phép phô chú đầy đủ; **73/73 nguồn văn bản không đồng nghĩa ngày nào cũng có đủ phép đọc**. **Không được chọn ngày hay kết luận cát/hung**.

**D4 Q11 §19 XUẤT HÀNH VỚI NGUYỆT YẾM CHỈ CÓ HÁN Q11 (30/11/2026):** [Việt p849/PDF856, Hán WYG_011-11a, Việt Q10 p806](research/d4-q11-travel-section-19.md). Hán 16 Nghi/16 Kị, Việt Q11 16 Nghi/15 Kị lược 月厭; giữ đủ 1 ref Hán Q11 +2 ref Q10 Việt/Hán, không fake Việt Q11. Dịch Mã ≠ Thiên Mã, 720/365/36 Jie/29 hai chiều, Q10 không đủ phép chọn ngày. **70/73 full-text Q11 sau merge, 20 stable-day universal +16 conditional; audit 765 rule 759 khóa nguồn/749 đọc được/6 ngoài/10 chưa đủ**, Q10 0/31.

**D4 Q11 §27 CƯỚI HỎI NGUYÊN VĂN 10 NÊN/20 KỊ (30/11/2026):** [Việt p851/PDF858, Hán WYG_011-14a, Q4 不將/厭對, Q5 八專](research/d4-q11-wedding-section-27.md). Bất Tương là tập CanChi theo tháng, không rút thành Chi ngày; Nguyệt Yếm ≠ Yếm Đối; Bát Chuyên 5 CanChi và ngày Hợi cố định vẫn có true/false ở Jie. 720/365/36 Jie/29 hai chiều, đúng 30 rule đã có, không thêm code rule. **69/73 Q11 full text sau merge, 20 universal +15 conditional, Q10 0/31**; kiểm toán 765 code rules **727 source-locked/717 readable/38 outside/10 unresolved** giữ nguyên.

**D4 Q11 §29 DI CHUYỂN NGUYÊN VĂN 14 NÊN/15 KỊ (30/11/2026):** [Việt T1 p852/PDF859, Hán WYG_011-14b, Q6 Dịch Mã/Thiên Mã/Quy Kị](research/d4-q11-relocation-section-29.md). Dịch Mã đầu tháng Dần Chi Thân, Thiên Mã tháng Dần Chi Ngọ, Quy Kị tháng Dần Chi Sửu; nguồn bảng riêng 12 tháng, không alias thần. 720/365/36 Jie/29 hai chiều, dùng một phép tính factor/ngày, Q10 ưu tiên chưa khóa. **68/73 Q11 full text sau merge, 20 stable-day universal +14 conditional, Q10 0/31**. Số rule production 765 giữ nguyên; kiểm toán chuyển **698→727 source-locked, 688→717 readable, 67→38 outside, 10 unresolved** do 29 rule Di chuyển nay được khóa nguồn gốc.

**D4 Q11 §68 TRỒNG TRỌT NGUYÊN VĂN 13 NÊN/21 KỊ (30/11/2026):** [Việt T1 p861/PDF868; Hán WYG_011-24a](research/d4-q11-sowing-section-68.md). Bảng Q4 Địa Hỏa p347 độc lập mặc dù cùng vị trí Nguyệt Yếm; Thổ Phủ Q4 ≠ Thổ Phù Q6, Tử Thần Bình ≠ Tử Khí Định, ngày Ất ổn định. **Mẫu Thương Q5** và **sau Thổ Vượng Q1/Q10** chưa đủ phép, giữ UNKNOWN. 720/365/36 Jie/29 hai chiều, không đổi 765 rules. **67/73 Q11 full text sau merge, 20 universal +13 conditional, Q10 0/31**, không chọn ngày.

**D4 Q11 §71 PHÁ, VỠ ĐẤT NGUYÊN VĂN 2 NÊN/18 KỊ (30/11/2026):** [Việt p862/PDF869 và Hán WYG_011-25a](research/d4-q11-excavation-section-71.md). Hai Nghi 鳴吠 13 CanChi và 鳴吠對 11 CanChi Q5; 18 Kị có `土王用事後` (SAU Thổ Vượng) luôn UNKNOWN, không được tráo cờ Q1 ĐANG Thổ Vượng. 720/365/36 Jie/29 hai chiều, đủ văn bản gốc nhưng không đủ phép đọc ngày §71. **66/73 Q11 full-text sau merge, 20 stable-day universal +13 conditional, Q10 0/31**, không thay 765 rule và không chọn ngày.

**D4 Q11 §72 AN TÁNG 8 NÊN/16 KỊ NGUYÊN VĂN (30/11/2026):** [Việt p862/PDF869, Hán WYG_011-25b, Q5 Ô Phệ 13 Can Chi](research/d4-q11-burial-section-72.md). Đúng Ô Phệ `鳴吠` 13 Can Chi, khác Ô Phệ Đối `鳴吠對` 11 của §73; riêng §72 có hai Kị Tứ Kị/Tứ Cùng so với §73; Phục Nhật ≠ Trọng Nhật. 720/365/36 Jie/29 hai chiều, không thêm 765 code rules. **65/73 Q11 full-text trên merge, 20 stable-day universal +13 conditional, Q10 0/31** — tuyệt đối không kết luận ngày an táng.

**D4 Q11 §73 CẢI TÁNG/KHAI TOẢN NGUYÊN THƯ 1 NÊN/14 KỊ (30/11/2026):** [Việt p862/PDF869, Hán WYG_011-26a](research/d4-q11-reinterment-section-73.md). Giữ Ô Phệ Đối `鳴吠對` **11 CanChi Q5 Lập thành sửa**, không trộn Ô Phệ `鳴吠` 13 CanChi; Phục Nhật theo Can tháng ≠ Trọng Nhật Tỵ/Hợi cố định. 720/365/36 Jie/29 hai chiều, kiểm chống nguồn giả, không thêm rule code. **64/73 Q11 full-text, 20/73 stable-day universal +12 conditional, Q10 0/31**, tuyệt đối không chọn ngày cải táng.

**D4 Q11 §32 GIẢI TRỪ NGUYÊN VĂN 12 NÊN/15 KỊ (30/11/2026):** [Việt p852–853/PDF859–860, Hán WYG_011-15a, Q6 遊禍 và Q10 Thiên Nguyện](research/d4-q11-release-section-32.md). Giữ **Thiên Nguyện chỉ có Việt**, Hán Q11 và Q10 loại, không thêm rule Yi; sửa anchor gốc §32 15a. Phân biệt 死神 Bình vs 死氣 Định, Q6 遊禍 bảng 12 tháng p499. 720/365/36 Jie/29 hai chiều, không tạo phương pháp chọn ngày. **63/73 Q11 full-text khi merge, 19 stable-day universal +12 conditional, Q10 0/31**, không đổi 765 rule code.

**D4 Q11 §34–35 CẮT TÓC/SỬA MÓNG THEO NGÀY ÂM CÓ CHỨNG CỨ SÓC (30/11/2026):** [Việt p853/PDF860 và Hán WYG_011-15b/16a](research/d4-q11-grooming-sections-34-35.md). Hai mục đều **3 Nghi**, lần lượt **10/13 Kị**; ngày âm §34 **12/15**, §35 **1/6/15/19/21/23**, thêm Can Đinh chỉ §34. Trừ Thần `除神=五離` Q5 fixed Chi khác Trực Trừ; một Sóc/lịch dùng chung xuyên nguồn raw/Q11/crosswalk, fail closed nếu giả hoặc thiếu. 720/365/36 Jie/29 hai chiều, không thay 765 code rules. **62/73 Q11 full text khi merge, 19/73 universal stable-day +11 conditional, Q10 0/31** — không chọn ngày.

**D4 Q11 §1 CÚNG TẾ / 祭祀 — 16 NGHI HÁN, 15 NGHI VIỆT, 2 KỊ (30/11/2026):** [Việt I p844/PDF851; Hán Q11 WYG_011-6a; Q6 Phúc Sinh p517 và WYG_006-40b..41a](research/d4-q11-ritual-section-01.md). Nghi Phúc Sinh Hán-only bị Việt lược, **không fake Việt provenance**, cổng Q11+Q6 hẹp; Thiên Vu Q4 Mãn, Thiên Cẩu Q4 chỉ 申月戌日, 5 cát thần Q6 có bảng riêng. 16 Nghi/2 Kị được chứng nhận nguồn điều kiện 480/720 tháng×CanChi không giao tiết, còn 240/720 UNKNOWN trigram, không phán ngày. 365 ngày thực/36 Jie/29 hai chiều, 18 rule production Cúng tế giữ nguyên. Audit **698/688/67/10 trên 765**, sau merge **60/73 Q11 full text, 17 universal stable-day +11 conditional, Q10 0/31 full-day**.

**D4 Q11 §20–22 PHỦ DỤ BIÊN ẢI, KÉN TƯỚNG LUYỆN QUÂN, XUẤT QUÂN (30/11/2026):** [Việt T1 p849–850/PDF856–857, Hán WYG_011-11b/12a](research/d4-q11-military-sections-20-21-22.md). Khóa Hán–Việt **13/25, 11/25, 7/26 Nghi/Kị**; §21 bỏ 守日/成日, §22 thêm Kị riêng 閉日, ba chữ `八專`/`專日`/`伐日` không đồng nhất. Tử Thần Q4 Bình ≠ Tử Khí Q4 Định; quân sự chưa có source-day oracle giữ UNKNOWN. Ba source-only không military vertical, không thêm production rule, 720/365/36 Jie/29 hai chiều. **59/73 Q11 full-text trên merge, 17 universal stable-day +10 conditional, Q10 0/31**, không phán ngày quân sự.

**D4 Q11 §6/8/9/12 BAN CHIẾU, RA ÂN PHONG CHỨC, CHIẾU CÔNG KHANH, TUYÊN CHÍNH SỰ (30/11/2026):** [Việt T1 p845–847/PDF852–854; Hán WYG_011-7b/8a/9a](research/d4-q11-edict-sections-06-08-09-12.md). §6/9/12 **ba câu `又…與…併者` Nghi ghép UNKNOWN**, §8 **`官日守日相日止宜襲爵受封` chỉ Nghi việc con**, không thêm Nghi phổ quát. Khóa chính xác 8+1/11, 14+1/13, 9+1/14, 8+1/11 nguyên bản, 0 vertical, 0 production rule mới. 720 tháng×CanChi/365/36 Jie/29 hai chiều, nguồn Hán–Việt cụ thể, chống giả. **56/73 Q11 full text, 17/73 universal stable-day +10 conditional; Q10 0/31 full-day**. Không phán ngày.

**D4 Q11 §46 SỬA KHO TÀNG + §56 KHAI MƯƠNG, ĐÀO GIẾNG (30/11/2026):** [Việt I p856/PDF863 & p858/PDF865; Hán WYG_011-19a/21b](research/d4-q11-storehouse-waterworks-sections-46-56.md). §46 **8 Nghi +1 Nghi ghép Hán `又…與…併者`** phải giữ UNKNOWN, **24 tên Kị** gồm 月煞/月虚 cùng một Q6 vị trí; §56 **1 Nghi +14 Kị chung**, riêng `壬日止忌開渠` / `卯日止忌穿井` chỉ Kị từng việc con, không tính Kị #15/16. Kị cuối `土王用事後` SAU Thổ Vượng UNKNOWN cả hai, không dùng Q1 DURING. Không vertical, 0 rule mới, 720/365/36 Jie/29 hai chiều. **52/73 Q11 full text, 17/73 full-source stable-day universal +10 conditional; Q10 0/31 full-day.** Không chọn ngày.

**D4 Q11 §41 SỬA CUNG THẤT + §44 KHỞI TẠO ĐỘNG THỔ/TU TẠO (30/11/2026):** [Việt T1 p854–855/PDF861–862; Hán WYG_011-17b/18a](research/d4-q11-palace-repair-earthwork-sections-41-44.md). Khóa 6 Nghi/18 Kị §41, 11 Nghi/18 Kị §44, tên gốc Hán §44 `興造動土(修造同/)` ≠ display `興造動土`. `土王用事後` SAU Thổ Vượng UNKNOWN, không dùng Q1 DURING. Chuẩn hóa đúng 53 reference legacy rule, vẫn **765 code rules**; audit **697 nguồn khóa/687 có phép đọc/68 ngoài nguồn/10 chưa đọc**. 720/365/36 Jie/29 hai chiều, không thêm engine. **50/73 Q11 full text, 17/73 stable-day universal +10 conditional; Q10 0/31 full-day**, không chọn ngày.

**D4 Q11 §40/42/43 XÂY DỰNG CUNG THẤT / TU BỔ THÀNH QUÁCH / TU BỔ ĐÊ ĐIỀU (30/11/2026):** [Việt I p854–855/PDF861–862, Hán WYG_011-17a/17b/18a](research/d4-q11-earthworks-sections-40-42-43.md). Ba văn bản nguồn no-vertical: §40 6 Nghi/18 Kị, §42 12 Nghi/17 Kị (bỏ đúng 閉日), §43 2 Nghi Trực Thành/Bế và 15 Kị (bỏ 月建/閉日/五墓). Kị cuối `土王用事後` SAU Thổ Vượng UNKNOWN, không nội suy từ 18 ngày DURING Q1; giữ ranh giới Q5 trigram, giao tiết. 720×CanChi/365/36 Jie/29 hai chiều, đúng 1 factor pass/ngày, 0 production rule thêm. **48/73 Q11 full text, 17/73 universal source-complete stable-day +10 conditional; Q10 0/31 full-day.** Không chọn ngày.

**D4 Q11 §60 TRANG TRÍ TƯỜNG / 修飾垣墻 — MỘT NGHI HÁN, 11 KỊ; VIỆT LƯỢC NÊN (30/11/2026):** [Việt I p859/PDF866, Hán Q11 WYG_011-22b..23a và Hán Q10 WYG_010-19a](research/d4-q11-wall-decor-section-60.md). Bản Việt chỉ có Kị; Nghi Bình được **hai Hán chứng nhận**, không chế dòng Việt. Kị `土王用事後` SAU Thổ Vượng UNKNOWN, khác Q1 DURING. 12 rule cũ không tăng, 720/365/36 Jie/29 truy vấn nguồn, kiểm giả Hán–Việt. Audit **668/658/97/10 trên 765**; **45/73 source text Q11, 17/73 universal stable-day full-source +10 conditional; Q10 0/31 full-day**. Không phán ngày.

**D4 Q11 §54 MỞ KHO, XUẤT HÀNG TIỀN / 開倉庫出貨財 — 5 NGHI, 23 TÊN KỊ, 22 RULE KỊ (30/11/2026):** [Việt I p858/PDF865, Hán WYG_011-21a](research/d4-q11-warehouse-section-54.md). Nguyệt Sát 月煞 và Nguyệt Hư 月虚 phải giữ nguyên hai tên, nhưng Q10 xác nhận 月煞(月虛/) cùng vị trí; đúng 1 rule/1 raw contribution. Q6 Thiên Tặc p510, Q5 Ngũ Hư p444–445 (3 Chi/mùa), Giáp Can cố định giao tiết. Hai cổng witness/consistency dùng chung gộp dị danh chặt; 720/365/36 Jie/29 hai chiều. **44/73 Q11 source text, 17/73 đủ phép nguồn trên ngày ổn định phổ quát (+1), 10 conditional; Q10 0/31 full-day**, không chọn ngày.

**D4 Q11 §55 BỐ TRÍ, SỬA SANG BUỒNG SẢN PHỤ / 修置産室 — 1 NGHI/21 KỊ, THỔ VƯỢNG HẬU UNKNOWN (30/11/2026):** [Việt I p858/PDF865, Hán WYG_011-21b](research/d4-q11-maternity-room-section-55.md). Giữ 22 rule cũ. Q4 Tử Thần 死神 Trực Bình khác Tử Khí 死氣 Trực Định; Q4 土府 khác Q6 土符, Địa Nang Q6 theo bảng 按. 20 Kị đã có phép ngày ổn định; Kị 土王用事後 SAU Thổ Vượng **UNKNOWN**, không lấy Q1 DURING. Kiểm 720/365/36 Jie/29 hai chiều; **43/73 Q11 full text, 16/73 full-source stable-day universal +10 conditional; Q10 0/31 full-day**. Không chọn ngày.

**D4 Q11 §58 VÁ TƯỜNG, LẤP HẦM HỐ / 補垣塞穴 — 2 NGHI, 12 KỊ VÀ 止忌補垣 CÓ PHẠM VI (30/11/2026):** [Việt I p859/PDF866, Hán WYG_011-22a](research/d4-q11-wall-repair-section-58.md). Không có vertical, không tạo rule. Giữ nguyên 2 Nghi Trực Mãn/Bế Q4, 11 Kị Q4/Q5/Q6/Q20 đã có phép ngày ổn định; **土王用事後 = sau Thổ Vượng** UNKNOWN; `止忌補垣` chỉ riêng vá tường chưa có phép ngữ nghĩa, KHÔNG biến thành Kị thứ 13 hoặc áp cho lấp hố. 720/365/36 Jie/29 hai chiều; **42/73 Q11 full text, 16/73 universal stable-day +10 conditional; Q10 0/31 full-day**, không chọn ngày.

**D4 Q11 §57 ĐẶT CỐI XAY, GIÃ / 安碓磑 — 2 NGHI, 11 KỊ; SAU THỔ VƯỢNG UNKNOWN (30/11/2026):** [Việt I p859/PDF866, Hán WYG_011-22a](research/d4-q11-millstone-section-57.md). Nghi 三合 Tam Hợp Q6 (hai Chi/tháng) và 開日 Trực Khai Q4 độc lập; 10 Kị Q4/Q5/Q6/Q20 đã có phép ngày ổn định, đặc biệt 土府 ≠ 土符 và 地囊 theo Q6 按. **土王用事後** không suy từ Q1 DURING, giữ UNKNOWN. Không thêm rule/vertical, kiểm 720/365/36 Jie/29 hai chiều; **41/73 Q11 full text, 16/73 phổ quát đủ ngày ổn định +10 conditional; Q10 0/31 full-day**. Không kết luận ngày.

**D4 Q11 §62 PHÁ NHÀ, HỦY TƯỜNG / 破屋壊垣 — 1 NGHI, 10 KỊ (30/11/2026):** [Việt T1 p860/PDF867, Hán WYG_011-23a](research/d4-q11-demolition-section-62.md). Khóa glyph Hán Q11 **壊** khác variant legacy **壞**. Nguyệt Phá Q20 là Nghi nguyên thư; Kị Nguyệt Kiến Q4, 土府 Thổ Phủ Q4 ≠ 土符 Thổ Phù Q6, Địa Nang Q6 theo bảng 按, bốn sát Q6 và Nguyệt Yếm Q4. **土王用事後 = sau Thổ Vượng UNKNOWN**, không dùng Q1 DURING. 720 tổ hợp/365 ngày/36 giao tiết/29 truy vấn hai chiều, không thêm code rule. Audit **667/657/98/10 trên 765 legacy rule**; **40/73 source-text Q11, 16/73 phổ quát đủ ngày ổn định + 10 conditional; Q10 0/31 full-day**. Không kết luận ngày.

**D4 Q11 §61 SỬA SANG ĐƯỜNG SÁ / 平治道塗 — 1 NGHI BÌNH/5 KỊ, SAU THỔ VƯỢNG UNKNOWN (30/11/2026):** [Việt I p859/PDF866, Hán WYG_011-23a](research/d4-q11-road-level-section-61.md). Dùng 6 rule cũ; giữ 土府 Q4 khác 土符 Q6; 地囊 Q6 theo 按 đính chính. `土王用事後` không phải Q1 DURING 18 ngày trước Lập, vẫn UNKNOWN; 1 Nghi Bình và 4 Kị khác có công thức được chứng ngày ổn định. 720/365/36 Jie/29 hai chiều. **39/73 Q11 full text, 16/73 đủ ngày ổn định phổ quát + 10 mục conditional; Q10 0/31 full-day.** Không phán ngày.

**D4 Q11 §33 TẮM GỘI / 沐浴 — 5 NGHI, 1 KỊ VẪN UNKNOWN (30/11/2026):** [Việt T1 p853/PDF860; Hán WYG_011-15b](research/d4-q11-bathing-section-33.md). Trực Trừ và Giải Thần Q5 theo tháng tiết khí, Trừ Thần/五離 Q5 là Chi Thân/Dậu cố định, `亥子日` hai Chi Hợi/Tý. Kị Phục/Xã không dùng ngày legacy vì Q12 Hai Xã thiếu tie-break, giữ UNKNOWN mọi ngày. Không thêm rule/engine. 720/365/36 Jie/29 hai chiều; **38/73 full text, 16/73 phổ quát ổn định + 10 conditional; Q10 0/31 full-day**. Không chọn ngày.

**D4 Q11 §63 CHẶT CÂY, ĐỐN GỖ / 伐木 — NGHI GHÉP MÙA VỤ, 4 KỊ HÁN (30/11/2026):** [Việt T1 p860/PDF867, Hán WYG_011-23b](research/d4-q11-woodcut-section-63.md). `立冬後立春前危日午日申日` là mệnh đề gắn mùa không thể tách thành ba Nghi; `生氣` UNKNOWN, thêm 月厭 ở Hán nhưng Việt không ghi, bảo lưu sai khác. Không thêm vertical/rule; Q4 月建 và 月厭, Q20 月破 source-only, 720/365/36 Jie/29 hai chiều, 6 biên mùa. **37/73 Q11 full-text, 16/73 full-source ngày ổn định phổ quát + 10 conditional; Q10 0/31 full-day.** Không phán ngày.

**D4 Q11 §65 SĂN BẮT / 畋獵 — 1 NGHI THỜI VỤ KẾT HỢP, 7 KỊ (29/11/2026):** [Việt I p860/PDF867; Hán WYG_011-23b](research/d4-q11-seasonal-hunting-section-65.md). Không có vertical; khóa trọn chữ, nhưng điều kiện `霜降後立春前執日危日收日` UNKNOWN ở cấp toàn mệnh đề, không tách các Trực thành Nghi vô điều kiện. Sinh Khí Kị thiếu oracle, Thiên Đức/Hợp quẻ phương giữ UNKNOWN bốn tháng; ngày đổi tháng không có phán đoán cả ngày. 720/365/36 giao tiết/6 biên mùa/29 hai chiều. **35/73 full-text, 16/73 đủ nguồn universal ngày ổn định + 10 conditional, Q10 0/31 full-day.** Không chọn ngày.

**D4 Q11 §70 NHẬN, NẠP GIA SÚC / 納畜 — 13 NGHI/13 KỊ (29/11/2026):** [Việt T1 p861–862/PDF868–869; Hán WYG_011-25a](research/d4-q11-livestock-section-70.md). Dùng 26 legacy `NHAN_NAP_GIA_SUC` rules, 13 Nghi riêng Tam Hợp/Thu/Lục Hợp/Thiên Thương, khác §69. Giữ 1 Nghi Mẫu Thương Q5 UNKNOWN, 4 tháng thêm Thiên Đức/Hợp quẻ phương UNKNOWN; ngày đổi tiết 26 mệnh đề tháng UNKNOWN. 720/365/36/29 tests cùng kernel, không phát sinh oracle mới. **34/73 đủ chữ, 16/73 đủ phép nguồn phổ quát + 10 điều kiện, Q10 0/31 full-day.** Không chọn ngày.

**D4 Q11 §69 CHĂN THẢ GIA SÚC GIA CẦM / 牧養 — 13 NGHI/13 KỊ (29/11/2026):** [Việt T1 p861/PDF868, Hán WYG_011-24b..25a](research/d4-q11-herding-section-69.md). Một contract nguồn gốc đủ 13/13 dùng 26 rule đang có; Mẫu Thương Q5 `土王後` giữ UNKNOWN, Thiên Đức/Hợp phương quẻ cũng UNKNOWN trong 4 tháng. 720/365/36 Jie/29 hai chiều. **33/73 full-text, 16/73 full-source universally stable + 10 conditional; Q10 0/31 full-day.** Không phán ngày.

**D4 Q11 §53 NẠP TIỀN CỦA / 納財 — 12 NGHI, 16 KỊ (29/11/2026):** [Việt T1 p857–858/PDF864–865; Hán WYG_011-20b..21a](research/d4-q11-funds-section-53.md). Khóa cả hai bản, sửa anchor Hán 21a → **mở đầu 20b**, không thay rule sản phẩm. Q11 Thu nhật là Nghi, Bế/Ngũ Mộ không Kị; riêng 母倉 Q5 “sau Thổ Vượng” khác legacy “đang Thổ Vượng”: **UNKNOWN toàn ngày**, không suy từ danh sách factor. 720 tổ hợp/365 ngày/36 giao tiết/29 hai chiều; 28 legacy rule, Mẫu Thương chưa đủ phép đọc. **32/73 Q11 full-text, 16/73 nguồn universal ổn định + 10 conditional, Q10 0/31 full-day; audit 656/646/109/10.** Không phán ngày.

**D4 Q11 §§18 + 39 HỢP NHẤT (29/11/2026):** [§18 冠帶 / Quan đới](research/d4-q11-ceremony-section-18.md), [§39 裁製(裁衣同/) / May đo](research/d4-q11-tailoring-section-39.md). Hai mục được chứng nhận nguyên văn qua cùng Q10/Q11 kernel, vẫn không có oracle phán ngày. §18 Hán 1 Nghi/13 Kị, bản Việt thêm Bế không có ở Hán, giữ discrepancy, Kị 丑日 có chứng cứ Q10 百忌日 riêng. §39 Hán 14 Nghi/9 Kị, 復日 Q5 Can theo Chi tháng, Thiên Đức/Hợp còn UNKNOWN bốn tháng phương quẻ. 720 tổ hợp/365 ngày/36 giao tiết/29 hai chiều mỗi mục. **31/73 mục Q11 khóa văn bản, 16/73 đủ phép nguồn ngày ổn định phổ quát + 10/73 đủ có điều kiện tám tháng; audit 656/646/109/10 trên 765 rule code; Q10 0/31 full-day.** Không chọn ngày.

**D4 Q11 §18 QUAN ĐỚI 冠帶 — 1 NGHI, 13 KỊ HÁN (29/11/2026):** [Việt I p848/PDF855, Hán WYG_011-11a](research/d4-q11-ceremony-section-18.md). Việt có Kị Bế nhưng Hán Q11 và Q10 Bế không có; tuyệt đối không thêm Bế vào quy tắc gốc. Kị 丑日 Sửu có Q10 百忌日 độc lập; ngày đổi tiết chỉ Sửu giữ true/false, mọi phép theo tháng UNKNOWN. 720 tổ hợp/365 ngày/36 giao tiết/29 truy vấn hai chiều. Không chọn ngày.

**D4 Q11 §39 MAY ĐO / 裁製(裁衣同/) — 14 NGHI/9 KỊ (29/11/2026):** [Việt T1 p854/PDF861, Hán WYG_011-17a](research/d4-q11-tailoring-section-39.md). Chính vertical MAY_DO đã có 23 rule, khóa title Hán đầy đủ kèm ngoặc, Phục Nhật Q5 p464 theo Can ngày–Chi tháng, Tam Hợp Q6, hai Trực, 9 Kị Q4/Q5/Q6/Q20. 480/720 tổ hợp full-Q11, 240/720 còn hai Nghi Thiên Đức/Hợp phương quẻ UNKNOWN; 365 ngày/36 giao tiết/29 dual queries. Không phán ngày.

**D4 Q11 §§15–16 CHÚC MỪNG BAN THƯỞNG / YẾN TIỆC — 15/18 NGHI, 12/13 KỊ (29/11/2026):** [Việt T1 p848/PDF855, Hán WYG_011-10a/10b](research/d4-q11-celebrations-sections-15-16.md). Giữ 38 production vertical, chứng source nguyên bản với Q5 Thiên Ân fixed, Q5 五合 Dần/Mão, 五離 Thân/Dậu, riêng 酉日 §16; qua Jie các phép ngày cố định vẫn biết. Bốn tháng Q5 quẻ phương Thiên Đức/Hợp giữ UNKNOWN; Q10 PC10 chỉ liên hệ nguồn, không tự xóa Yi §15. 720 tổ hợp/365 ngày/36 Jie/29 dual queries. **29/73 full text, 15/73 universal stable-day + chín conditional; Q10 0/31 full-day**. Không tuyển ngày.

**D4 Q11 §§51–52 KHAI TRƯƠNG / LẬP KHẾ ƯỚC — 6/7 NGHI, 19 KỊ (29/11/2026):** [Việt T1 p857/PDF864, Hán WYG_011-20a/20b](research/d4-q11-commerce-sections-51-52.md). Chính hai vertical đang có dùng chung original compiler Q11. Q4 大耗 Phá/小耗 Chấp, Q5 四耗 Can Chi mùa; §52 五合 Dần/Mão và 五離 Thân/Dậu vẫn biết khi Jie, còn các predicate theo tháng UNKNOWN. 720 tổ hợp/365 ngày/36 Jie, 29 dual queries. **27/73 Q11 full-text, 15/73 universal stable-day + bảy conditional; Q10 0/31 full-day**. Không tuyển ngày.

**D4 Q11 §§4/5 DÂNG SỚ VÀ DÂNG BIỂU CHƯƠNG — TRỌN CHỮ, CHƯA CÓ LÂM NHẬT (29/11/2026):** [Việt T1 p845/PDF852, Hán WYG_011-6b/7a](research/d4-q11-memorials-sections-04-05.md). §4 nhan đề Hán có ngoặc nguyên gốc; §5 có thêm 月空 Q5 p402 và 解神 Q5 p462. 福徳 Q4 p308 ứng Mãn nhưng là danh tính riêng, **臨日 giữ UNKNOWN**, không mượn 王日. 720 tổ hợp/365 ngày/36 giao tiết, source-only. **25/73 Q11 đủ chữ, 13/73 universal stable-day + bảy conditional; Q10 0/31 full-day**, không phán ngày.

**D4 Q11 §45 DỰNG CỘT, CẤT XÀ — 11 NGHI/14 KỊ (29/11/2026):** [Việt T1 tr.855–856/PDF862–863, Hán WYG_011-18b](research/d4-q11-raise-beams-section-45.md). Một source contract compiler Q11; reuse 9 Nghi Q5 §10, Tam Hợp Q6 hai Chi/tháng, Trực Khai và 14 Kị Q4/Q5/Q6/Q20 gồm Ngũ Mộ Can Chi theo tháng. 480/720 tổ hợp đủ Q11, 240/720 thiếu hai Nghi Thiên Đức/Hợp phương quẻ; 365 ngày/36 giao tiết. **23/73 Q11 full-text, 13/73 universal stable-day + bảy mục conditional; Q10 0/31 full-day**, không phán ngày.

**D4 Q11 §28 TĂNG THÊM NHÂN KHẨU — 7 NGHI/17 KỊ (29/11/2026):** [Việt T1 p851–852/PDF858–859, Hán WYG_011-14a; Q4 死神 p312, Q6 天倉 p508, Q5 九空 p432](research/d4-q11-family-growth-section-28.md). Các mệnh đề đọc được ở mọi tháng trên ngày không giao tiết, 24 UNKNOWN khi giao tiết; tách 平日 và 死神 nhưng cùng vị trí Bình. 720 tổ hợp/365 ngày/36 giao tiết; **22/73 Q11 đủ chữ, 13/73 đủ nguồn ngày ổn định phổ quát + 6 mục điều kiện; Q10 0/31 full-day**. Không sinh vertical hoặc ngày tuyển trạch.

**D4 Q11 §§25/26 HÔN NHÂN/DẠM HỎI — 14/12 NGHI, 20 KỊ (29/11/2026):** [Việt T1 p850–851/PDF857–858, Hán WYG_011-13a/13b](research/d4-q11-marriage-sections-25-26.md). Q4/Q5/Q6/Q20; 四忌/四窮 Can Chi–mùa, 五墓 Can Chi–tháng, 五離 Thân/Dậu và 八專 năm cặp Can Chi cố định; riêng §25 五合 Dần/Mão. Qua Jie các phép ngày cố định vẫn biết. **21/73 Q11 full-text, 12/73 đủ ngày ổn định phổ quát + sáu mục có điều kiện; Q10 0/31 full-day.** Không được chọn ngày.

**D4 Q11 §§23/24 LÊN QUAN NHẬM CHỨC/LÀM CHÍNH SỰ THÂN DÂN (29/11/2026):** [Việt T1 p850/PDF857, Hán WYG_011-12b](research/d4-q11-official-posts-sections-23-24.md). Hai source-only headings 18/19 Nghi + 15 Kị; §24 thêm Q4 六儀 p353, Kị thêm Q5 五墓 p435 và Q6 往亡 p550. **Bốn Nghi 官/守/相/臨日 CHUA_KHOA**, không mượn 王日. 720 tổ hợp/365 ngày/36 giao tiết; **19/73 Q11 full-text, 12/73 day-stable universal + 4 conditional, Q10 0/31 full-day**.

**D4 Q11 §10 CỬ NGƯỜI CHÍNH TRỰC — 14 NGHI/13 KỊ (29/11/2026):** [Việt T1 p846/PDF853, Hán WYG_011-8b, Q4/Q5/Q6/Q20](research/d4-q11-upright-section-10.md). Nguyệt Ân/Tứ Tướng/Thời Đức Q5 source-proof; Cát Kỳ/Thiên Hỷ Q4 Trực Trừ/Thành; bốn tháng phương quẻ Thiên Đức/Hợp UNKNOWN. 720 tổ hợp, 365 ngày, 36 giao tiết. **17/73 Q11 đủ chữ, 12/73 ổn định phổ quát, thêm 4 mục đủ theo tám tháng; Q10 0/31 full-day**. Không sinh vertical, engine hoặc ngày tuyển trạch.

**D4 Q11 §§49/50 ĐAN DỆT/Ủ MEN — 5/4 NGHI, 11 KỊ (29/11/2026):** [Việt T1 p856–857/PDF863–864, Hán WYG_011-19b/20a, nguồn Q4/Q5/Q6/Q20](research/d4-q11-weaving-fermentation-sections-49-50.md). Hai source-only contract trong compiler chung, mười Kị tháng/mùa và **庚日/辛日 theo Can ngày cố định**; 720 tổ hợp/365 ngày/36 giao tiết. **16/73 Q11 đủ văn bản, 12/73 đủ mệnh đề ổn định phổ quát, thêm ba mục đủ ở tám tháng; Q10 0/31 full-day**. Không thêm vertical hoặc phán ngày.

**D4 Q5 BẢY NGHI THIÊN/NGUYỆT ĐỨC, XÁ/NGUYỆN, VƯƠNG NHẬT (29/11/2026):** [Việt T1 in 387/395/398/400/407/411/426, Hán Q5; Q11 §§7/11/14](research/d4-q5-seven-yi-original-oracles.md). Một original source compiler Q11 và Q5 verifier; **bốn tháng Mão/Ngọ/Dậu/Tý chỉ có phương quẻ Thiên Đức và không có Can Thiên Đức Hợp, UNKNOWN thay vì false**. **14/73 Q11 đủ chữ; 10/73 đủ mệnh đề ngày ổn định ở mọi tháng; 13/73 theo ngày ở tám tháng; Q10 0/31 full-day**, không phán ngày.

**D4 Q6 DƯƠNG ĐỨC/ÂM ĐỨC — HAI ORACLE NGÀY NẠP GIÁP CÀN/KHÔN (29/11/2026):** [Việt T1 p527/PDF534, p529/PDF536, Hán WYG_006-48b..50a](research/d4-q6-yang-yin-virtue-original-oracles.md). Hai bảng 12 tháng–ngày riêng, cùng factor pass và nguồn Q11 §§11/14; 720 tổ hợp/365 ngày/36 giao tiết. 7 Nghi khác vẫn UNKNOWN, không tăng Q11 full-day: **14/73 đủ chữ, 10/73 đủ ngày ổn định, Q10 0/31**.

**D4 Q11 §7 ÂN SÂU, ĐẠI XÁ — ĐÚNG 9 NGHI VÀ VÔ KỊ (29/11/2026):** [Việt T1 tr.845/PDF852, Hán WYG_011-7b](research/d4-q11-amnesty-section-07.md). Dùng subset chữ gốc từ source §11/14 nhưng không thêm Dương Đức/Âm Đức; Thiên Ân cố định và Khai Nhật có nguồn, 7 Nghi khác UNKNOWN; 720 tổ hợp, 365 ngày, 36 giao tiết. **14/73 Q11 đủ văn bản, 10/73 Q11 đủ ngày ổn định, Q10 0/31 full-day**, không tự phán ngày.

**D4 Q11 §§11/14 — 11 NGHI, VÔ KỊ TRONG CẢ HAI CHỨNG BẢN (29/11/2026):** [Việt T1 tr.847/PDF854, Hán Q11 WYG_011-9a/9b](research/d4-q11-no-ji-headings-11-14.md). Một mảng 11 Nghi dùng chung, không Kị; 720 tổ hợp/365 ngày/36 giao tiết. Q5 Thiên Ân, Q4 Khai Nhật và hai Nghi Dương/Âm Đức Q6 có phép đọc; **7 Nghi khác UNKNOWN**. **13/73 Q11 trọn văn bản, 10/73 đủ điều kiện Q11 trên ngày ổn định, Q10 0/31 full-day**. Không tự sinh Nên hoặc verdict.

**D4 Q11 §31 KÊ GIƯỜNG — NGHI TRỰC NGUY, 14 KỊ NGUỒN (29/11/2026):** [Việt T1 tr.852/PDF859, Hán WYG_011-15a, Thiên Lại Q6 p500, Ngũ Mộ Q5 p435](research/d4-q11-bed-placement-section-31.md). 15 legacy rules khớp chữ Hán gốc, một compiler chung, 720 tổ hợp/365 ngày/36 giao tiết; Chi ngày Thân độc lập khỏi tháng, raw CHI_NGAY chung kiểm provenance. **11/73 Q11 đủ chữ, 10/73 đủ điều kiện ngày không giao tiết, Q10 0/31 full-day**. Không thêm vertical hay verdict.

**D4 Q11 §13 BAN BỐ CHÍNH SỰ — 1 NÊN THIÊN ÂN CỐ ĐỊNH, 10 KỊ (29/11/2026):** [Việt T1 tr.847/PDF p854 và Thiên Ân p404/PDF p411, Hán Q11 WYG_011-9b/Q5 WYG_005-18b..19a](research/d4-q11-government-section-13.md). Một source compiler Q11, 720 tổ hợp, 365 ngày, 36 giao tiết ba múi giờ; Thiên Ân fixed Can Chi vẫn biết, mười Kị UNKNOWN trong ngày đổi tháng. **10/73 Q11 đủ chữ, 9/73 đủ điều kiện ngày không giao tiết; Q10 0/31 full-day**. Không tạo raw Yi, engine hoặc verdict.

**D4 Q11 §47 ĐÚC ĐỒ — MƯỜI KỊ Q4/Q5/Q6/Q20 (29/11/2026):** [Việt T1 tr.856/Hán WYG_011-19b, mười điều kiện Kị, không Nên, khác tên 九焦/九坎](research/d4-q11-casting-section-47.md). Cùng compiler Q11, verifier Q4 12 Trực, Q5 Tứ phế/Cửu Khảm, Q6 Kiếp/Tai/Nguyệt sát/Nguyệt hình, Q20 Nguyệt phá; 720 tổ hợp, 365 ngày, 36 giao tiết. **9/73 full Q11 text, 8/73 full stable-day predicates, Q10 0/31 full-day**. Không tạo vertical/verdict.

**D4 Q11 §67 ĐI THUYỀN — NĂM KỊ NGUỒN Q4/Q5/Q6 (29/11/2026):** [Việt T1 tr.861/Hán WYG_011-24a, Kị 招搖/咸池/八風/九坎/觸水龍, không Nên](research/d4-q11-cross-water-section-67.md). Một compiler Q11, năm bảng source-verified, 720 tổ hợp/365 ngày/36 giao tiết; Xúc Thủy Long fixed Can Chi vẫn biết qua giao tiết, bốn yếu tố tháng/mùa UNKNOWN. **8/73 Q11 đủ văn bản; 7/73 đủ điều kiện ngày ổn định; Q10 0/31 full-day**. Không thêm engine, vertical hay verdict.

**D4 PC10 NGÀY DẬU KỊ YẾN TIỆC (29/11/2026):** [Việt T1 tr.835/848, Hán Q10 74b và Q11 §§15/16](research/d4-q10-pc10-banquet-award-source-day-scope.md). Cùng kernel PC09/10/11, bốn quan hệ từ ba khoản, 60 Can Chi và 365 ngày; chưa thực thi phô chú. Q11 7/73 full text; 6/73 full dated stable; Q10 0/31 full-day.

**D4 §48 DỌI, LỢP NÓC NHÀ TRANH — CHỨNG MINH Q10/Q6/Q11 (29/11/2026):** [Q11 Việt T1 tr.856/Hán WYG_011-19b: Kị 天火 + 午日, không Nên; Q10 Tai Sát–Thiên Hỏa Việt p800/Hán WYG_010-40b, Q6 Tai Sát Việt p486](research/d4-q11-roof-cover-section-48.md). Một compiler nguồn chung thêm điều kiện `CHI_NGAY`; 720 tổ hợp, 365 ngày, 36 mốc giao tiết theo 3 zone; mọi Kị nguyên gốc không nâng thành phán ngày. **7/73 full Q11 text, 6/73 full dated Q11 predicates ổn định, Q10 0/31 full-day oracle**.

**D4 §30 TỪ XA VỀ — CÙNG MỘT COMPILER ĐÃ ĐỦ NGUỒN Q11 (29/11/2026):** [Việt T1 tr.852, Hán Q11 WYG_011-15a: không Nên, Kị 月厭 Q4/歸忌 Q6; đối chiếu nguồn bảng hai quyển](research/d4-q11-return-home-section-30.md). 720 cặp tháng×Can Chi, 365 ngày, giao tiết 3 zone; 0 raw rule/vertical giả, 0 ngày phán. **6/73 Q11 đủ song bản**, **5/73 đủ ngày ổn định**, **Q10 0/31 full-day oracle**.

**D4 §38 KHÔNG CÓ VERTICAL VẪN ĐỌC NGUỒN, KHÔNG ĐƯỢC PHÁN NGÀY (29/11/2026):** [§38 針刺 Châm cứu, Việt T1 tr.854/Hán WYG_011-16b không có Nên, Kị 血支/血忌; Huyết Chi đọc theo Bế Q4, Huyết Kị giữ UNKNOWN do thiếu công thức nguồn](research/d4-q11-unmapped-source-only-section-38.md). **5/73 full bilingual TEXT**, **4/73 đầy đủ Q11 dated predicates**, 35 heading chưa có vertical, không cộng sai thành 39. 31 khoản Q10 vẫn chưa full-day oracle, chưa có ngày đáng chọn.

**D4 TÍCH HỢP KHOẢNG TIẾT KHÍ TRONG BUNDLE (29/11/2026):** [§63/65/66 đi qua một bundle Q10/Q11/73 mục, API hiện có và web tra cứu hai chiều](research/d4-q11-seasonal-bundle-integration.md). Giữ `KHOP/KHONG_KHOP/UNKNOWN` chỉ cho khoảng, không phát raw Nên, bảo toàn Q10 blockers; 5/73 full text và 4/73 full dated predicates không đổi.

**D4 KHOẢNG TIẾT KHÍ SOURCE-ONLY (29/11/2026):** [§63/65/66 sau/trước Lập Đông/Lập Xuân, Sương Giáng/Lập Xuân, Vũ Thủy/Lập Hạ](research/d4-q11-seasonal-source-intervals.md); đã đọc ảnh exact Việt T1 tr.860/Hán Q11 WYG_011-23b/24a, mở phép chứng minh cửa sổ tiết qua năm và ba trạng thái trên ngày/múi giờ. Chưa nối API/bundle, chưa suy Nên từ các Trực/Chi còn kèm theo, 5/73 full text và 4/73 full dated predicates không thay đổi.

**D4 CẤU TRÚC CÂU GHÉP Q11 (29/11/2026):** [Đã đọc trực tiếp trang Việt T1 in 845/846/847/856 và Hán WYG 7b/8a/9a/19a cho bốn câu `又…與…併者` §6/9/12/46](research/d4-q11-compound-source-clauses.md). Một parser giữ đúng hai nhóm/offset/toán tử cùng ghép, AST hai nhóm UNKNOWN vì thiếu oracle phép gộp nội bộ; kiểm hai chiều và web/API fail-closed. Không sinh raw Nên mới; **4/73 đủ điều kiện theo ngày** và **5/73 khóa đủ văn bản nguồn Q11**, Q10 0/31.

**D4 CÚ PHÁP NGUỒN KHÔNG CÓ NÊN (29/11/2026):** [§37 療目 được kiểm trọn nguyên văn Việt/Hán: không có Nên (Hán lời kết 無宜日), chỉ có Kị 閉日, bản Việt T1 tr.854; cùng Q4/10/11 Trực và cổng ba trạng thái](research/d4-q11-negative-only-section-37.md). Tổng 4/73 original Q11 sections đủ source-only, 69 chưa đủ; không tạo Nên khi hết Kị, 31 Q10 vẫn chưa đủ để khuyên chọn ngày.

**D4 MỘT COMPILER NÊN/KỊ TOÀN MỤC (29/11/2026):** [3/73 mục §17 入學, §59 掃舍宇, §64 捕捉 chứng minh toàn nguyên văn Q11 hai bản và oracle 12×60 của Trực, Q5 除神, Q6 往亡](research/d4-q11-full-source-mixed-59-64.md). Cả Nên lẫn Kị phải khớp chính xác toàn bộ mệnh đề, tháng giao tiết UNKNOWN. Nền tảng hai luồng dùng chung, chưa có ngày đủ Q10 để kết luận. 70 mục còn chưa đủ, không lấy rule-code làm book coverage.

**BƯỚC ĐẦU ĐỦ NGUYÊN MỆNH ĐỀ Q11, KHÔNG SAN PHẲNG 73 VIỆC (29/11/2026):** [Một hợp đồng nguồn trọn mục Q11 đã gắn vào 73 mục trong cùng kernel, hiện §17 入學 là 1/73 có đủ song bản Việt/Hán, toàn văn 宜成日開日/忌無, oracle Trực Thành/Khai và chặn ngày giao tiết](research/d4-q11-full-source-section-17.md). Mở khả năng chứng minh toàn mệnh đề riêng mục; 31 khoản Q10 chưa full oracle nên vẫn không chọn ngày. 72 mục Q11 còn chưa đủ toàn mệnh đề, không lấy 614/624 rule có method làm tỷ lệ sách.

**SỬA D4 Q10: NGĂN NGOẠI LỆ PHÔ CHÚ MƯỢN SAI KHOẢN (29/11/2026):** [PC25 chỉ nói có Nên an táng/khai toàn, không chứa Đức vẫn Kị; khoản 04/05 mới có ngoại lệ tương ứng. Chặn nhánh cân có Nên + Đức vẫn Kị ở UNKNOWN và khóa từng trace thao tác bằng đúng chữ Hán của khoản; PC06 chỉ khi có trigger PC06](research/d4-q10-annotation-action-source-proof.md). Giữ SHADOW, không bật chọn ngày.

**D4 LIÊN THÔNG Q10 PC08 ↔ Q11 §56 (29/11/2026):** [Một đại số nguồn ba trạng thái áp dụng cho hai câu Q10 về không ghi Nên và hai mệnh đề Kị có phạm vi Q11 §56](research/d4-q10-pc08-q11-56-source-condition-link.md). Chỉ chứng nhận điều kiện nguồn, không thực thi lược chú Nên khi Ji toàn mục và cân Q10 chưa có oracle. Một bundle/ngày, hai hướng, không thêm engine Q10.

**CƠ CHẾ D4 MỆNH ĐỀ Q11 CÓ PHẠM VI (29/11/2026):** [Một bộ giải điều kiện nguồn ba trạng thái trên Can/Chi ngày, VA/HOAC/UNKNOWN và đúng bốn câu `止宜/止忌` §8/56/58; giữ danh tính việc con, không suy Nên/Kị khi thiếu toàn mệnh đề](research/d4-q11-scoped-source-propositions.md). Cùng một source bundle cho cả hai luồng ngày→việc/việc→ngày, 1 factor pass/ngày; không thêm vertical/route theo công việc.

**SỬA NGỮ NGHĨA D4 Q11: CHẶN WITNESS SAI (29/11/2026):** [Cổng raw-witness phải bảo toàn 又/止/後/mốc tiết khí; ngăn lấy cờ Q1 _đang Thổ vượng_ để cấp Kị nguyên sách Q11 土王用事後 _sau Thổ vượng_](research/d4-q11-source-grammar-boundary.md). Cùng một kernel Q10/Q11 và consistency fail-closed; không giảm rule count, không nâng verdict.

**TIẾN ĐỘ D4 CÚ PHÁP NGUYÊN THƯ Q11 CẢ 73 MỤC (29/11/2026):** [Một ledger source-only nhận diện các cấu trúc điều kiện tổ hợp, chỉ giới hạn việc, mốc 土王用事後, khoảng tiết khí, sáu mục không có dòng Nên và phụ chú Q10, kèm chữ Hán/offset gốc](research/d4-q11-original-han-grammar-ledger.md). Cổng Q10/Q11 thêm lý do theo đúng mục kể cả 35 mục không có crosswalk; KHÔNG nâng trạng thái đủ nguyên văn/đủ oracle.

**TIẾN ĐỘ D4 Q11 ĐỐI CHIẾU CHỮ HÁN TỪNG RULE (29/11/2026):** [Từng witness Q11 phải có đoạn Hán gốc đúng phía 宜/忌, đúng chữ/alias có nguồn và vị trí text](research/d4-q11-original-han-lexeme-guard.md). Corpus 614 code rule có phương pháp đã kiểm phép đối chiếu; không nâng thành full mệnh đề khi còn 又/與/併/止/後, 35 mục chưa crosswalk và Q10 full 0/31.

**TIẾN ĐỘ D4 Q10/Q11 MỘT DANH TÍNH MỤC NGUYÊN THƯ (29/11/2026):** [Bỏ lớp alias Q11:CAU_PHUC/Q11:KHAI_THI khỏi mọi pass của kernel phô chú; 11 mã cũ chiếu về 11 mục nguồn, 13 quan hệ đi bằng Q11:SECTION_XX và Hán Q10 PC12/19/22/24/25](research/d4-q10-q11-original-section-identity.md). Giữ Q10 SHADOW và source readiness; không tạo thêm một bộ luận/việc.

**TIẾN ĐỘ D1/D4/D8 HÁN Q10 31 KHOẢN ĐIỀU LỆ (29/11/2026):** [Checksum WYG gốc, kiểm từng chữ cả 31 khoản/30 凡 + một đoạn kết, ghi rõ PC23 Hán-only, form đọc nguồn dưới nhóm Nghi kị](research/d1-q10-31-verbatim-han-integrity.md). **Không** nâng 0/31 Q10 full-oracle thành hoàn thành vì chỉ xác minh chữ Hán; không đổi shadow/runtime.

**TIẾN ĐỘ D1/D4/D8 NGUYÊN VĂN HÁN Q11 73 MỤC (29/11/2026):** [Bản chép nguồn Hán 73/73 mục Nên/Kị với checksum, trang WYG, sáu mục không có dòng 宜 riêng và lời kết chung; một API + form đọc chữ gốc không cần ngày](research/d1-q11-73-verbatim-han-clauses.md). Đây là độ đủ **chữ Hán**, không phải full oracle Việt–Hán từng mệnh đề hay Q10. Cả 73 vẫn chặn verdict.

**TIẾN ĐỘ D4 Q4 ÂM DƯƠNG BẤT TƯƠNG + 10 RULE CÒN BỊ CHẶN (29/11/2026):** [Âm Dương Bất Tương Q4 là tập Can Chi theo tháng, không phải Chi ngày; 10 rule code còn thiếu có 5 nhóm nguyên nhân nguồn, hiển thị đúng mục tra ngày Q11](research/d4-q4-yinyang-set-unread-source-gates.md). Một phương pháp source-witness chung 613→614/624; không thăng cấp Mẫu Thương, Phục/Xã, Vô Lộc, Thượng Sóc, Sóc–Huyền–Vọng khi chưa qua oracle.

**TIẾN ĐỘ D4 Q4/Q5 8 YẾU TỐ THÁNG–MÙA (29/11/2026):** [Thiên Cẩu (chỉ ngày Tuất tháng Thân), Địa Hỏa, Yếm Đối, Chiêu Diêu, Cửu Khảm, Bát Phong theo bảng hiệu đính, Xúc Thủy Long và Ngũ Hư](research/d4-q4-q5-month-season-families.md). Dùng chung nguồn verifier và một lần factor/ngày; thêm 9 rule code source-read 604→613, chưa đủ nguyên sách/Q10.

**TIẾN ĐỘ D4 Q5 7 CÔNG THỨC (29/11/2026):** [Dân/Vương Nhật theo mùa, Phục Nhật theo Can tháng, Tứ Hao theo Can Chi mùa, Cửu Không theo Chi tháng và hai ngày cố định Trọng Nhật/Ngũ Hợp](research/d4-q5-seven-formulas-source.md). Mở thêm 24 code rule nguồn Q11 580→604, còn 20; KHÔNG đồng nhất code với toàn bộ sách.

**TIẾN ĐỘ D4 Q6 ĐỊA NANG 按 ĐÍNH CHÍNH (29/11/2026):** [Hán Q6 55a–58a / Việt T1 pp540–541: dùng bảng hai Can Chi theo tháng đã hiệu đính, không lấy bảng Lịch lệ 23 chữ sai](research/d4-q6-dianang-corrected-monthly.md). 573→580 code rule nguồn Q11 có method; chưa đủ Q10/73 mục để chọn ngày.

**TIẾN ĐỘ D4 Q6 7 BẢNG CHI THÁNG (29/11/2026):** [Phổ Hộ/Phúc Sinh/Thánh Tâm/Ích Hậu/Tục Thế, Du Họa, Thổ Phù](research/d4-q6-ritual-branch-monthly.md). Cùng registry và source-witness Q11, 551→573 rule trong code có method; còn 51, không phô chú/ngày chọn.

**TIẾN ĐỘ D4 Q5 10 PHƯƠNG PHÁP NGUỒN (29/11/2026):** [Thiên Đức & 4 quẻ không có ngày, 4 thần theo Can tháng, Thiên Nguyện/Xá/Ân, Tứ Tướng, Thời Đức](research/d4-q5-multiformula-provenance.md). Trên cùng verifier Q11 và gate Q10 consistency, 441→551 code rule có method, còn 73; không tự thăng nguồn thành verdict.

**TIẾN ĐỘ D4 Q6 ĐẠI THỜI/THIÊN LẠI (29/11/2026):** [Hai công thức Q6 Tứ Trọng, không phải 11 bảng thần sát Q6 trước đó](research/d4-q6-four-middle-branches.md). Nạp qua cùng monthly registry và oracle Hán/Việt, kiểm đủ 12×12, 365 ngày thật và 3 TZ; số rule code đọc được 408→441, chưa phô chú.

**TIẾN ĐỘ D4 Q20 NGUYỆT PHÁ LIÊN QUYỂN (29/11/2026):** [Nguyệt Phá theo Q4, Hán Q10 và Việt/Hán Nguyệt biểu Q20; một source proof cho Q11](research/d4-q11-q20-nguyet-pha-cross-volume.md); mở phương pháp đọc 385→408 rule code có nguồn, còn 216 chưa method; không biến Kị nguồn thành ngày xấu khi Q10 có ngoại lệ.

**TIẾN ĐỘ D4 Q5 CAN-CHI 5 HỌ (29/11/2026):** [Tứ Phế/Tứ Kị/Tứ Cùng, Ngũ Mộ, Bát Chuyên source-proof trên cùng Q11 73 mục](research/d4-q11-q5-can-chi-families.md); 338→385 rule code đọc được, còn 239 chưa method; giữ UNKNOWN giao tiết, không phán ngày.

**TIẾN ĐỘ D4 Q5 NGUỒN (29/11/2026):** [Giải Thần Q5 theo tháng và Ngũ Ly/Trừ Thần Q5 theo Chi ngày trên một Q11 reader; §33 Tắm gội đối chiếu 6 mệnh đề](research/d4-q5-shared-witness.md); thêm 13 phương pháp đọc rule code sau Q4, Phục/Xã/Q10 vẫn chặn.

**TIẾN ĐỘ D4 Q4 TRỰC-FACTOR (29/11/2026):** [22 factor Quyển 4 theo Thập nhị Trực, cùng Q11 source-witness và Q10 consistency gate](research/d4-q11-q4-officer-factor-witness.md), nâng số rule code đọc được 286→325 trước bước Q5; không phải phần trăm hoàn tất sách.

**TIẾN ĐỘ D4 Q6 REGISTRY (29/11/2026):** [11 bảng Q6 12×12 có oracle Hán, dùng cùng một source-witness registry cho Q11](research/d4-q11-q6-monthly-registry-witness.md), mở phép đọc 147→286 rule code đã source-lock, còn 338 rule chưa có method; không tính phần trăm hoàn tất sách.

**TIẾN ĐỘ D4 KIỂM KÊ Q11 (29/11/2026):** [Kiểm kê rule đã có theo 73 mục, source Q11 đã khóa/nguồn ngoài Q11 và method được đọc/chưa được đọc](research/d4-q11-rule-implementation-coverage-audit.md); không suy số rule code thành phần trăm hoàn tất sách.

**TIẾN ĐỘ D4 SOURCE TRACE HAI CHIỀU (29/11/2026):** [Cả tra ngày→việc và việc→ngày cùng mang theo chứng cứ từng rule Q11 Việt–Hán](research/d4-q11-dual-source-views.md), chỉ lọc cùng kết quả nguồn đã tính; một lần factor/ngày, không cấp ngày tốt khi thiếu Q10.

**TIẾN ĐỘ D4 HAI CHIỀU TRA NGUỒN Q11 (29/11/2026):** [Hai cách tra cùng index 73 mục/1 factor pass cho mỗi ngày](research/d4-q11-dual-source-views.md); nguồn raw từng rule không được biến thành ngày chọn.

**TIẾN ĐỘ D4 CONSISTENCY (29/11/2026):** [Cổng từ chối chứng cứ Q10/Q11 mâu thuẫn về ngày, múi giờ, thần sát, Trực, Sóc và Thổ vượng](research/d4-q10-q11-source-consistency-gate.md); không thăng cấp Q11 chưa đủ nguồn.

**TIẾN ĐỘ D4 Q11 THỔ VƯỢNG (29/11/2026):** [SỬA ĐÍNH: Q1 4×18 ngày TRƯỚC Tứ Lập không được phép nhận là raw Kị Q11 土王用事後 (SAU Thổ vượng)](research/d4-q11-earth-reign-witness.md). Giữ phép tính lịch và chống nguồn giả, nhưng chặn witness sai ngay tại source kernel cho đến khi có oracle mốc “後”.

**TIẾN ĐỘ D4 Q11 NGÀY ÂM (29/11/2026):** [Q11 NGAY_AM theo Sóc địa phương từ lịch hiện có, §34/35 và guard ngày âm–Sóc](research/d4-q11-lunar-day-witness.md); một source bundle chung, chưa kích hoạt verdict Q10.

**TIẾN ĐỘ D4 Q11 CAN/CHI NGÀY (29/11/2026):** [Đọc rule Q11 nguồn theo Chi ngày và Can ngày trong cùng chỉ mục 73 mục](research/d4-q11-day-stem-branch-witness.md), không suy ngày thiếu witness là xấu; không tính lại lịch hoặc mở vertical.

**TIẾN ĐỘ D4 Q11 TRỰC (29/11/2026):** [Chứng cứ nguồn Q11 theo Thập nhị Trực 建除 Q4, chung index 73 mục](research/d4-q11-twelve-officer-witness.md), không xác minh cả ngày giao tiết đổi Chi tháng; chưa dùng làm verdict.

**TIẾN ĐỘ D4 Q10/Q11 ONE-DAY SOURCE (29/11/2026):** [Một ngày, một lần tính thần sát Q4/5/6, cấp đồng thời Q10 context và 73 Q11 source witnesses](research/d4-q10-q11-one-day-source-bundle.md), không đưa trạng thái raw chưa cân vào production.

**TIẾN ĐỘ D4 Q11 THÁNG/TIẾT (29/11/2026):** [Nguồn Kị Q11 thực từ 月厭 Q4 và 往亡 Q6, cùng verifier neutral với Q10](research/d4-q11-month-factor-witness.md), ngày giao tiết chưa khẳng định cả ngày, Q11 source refs không được pha supplement Q10.

**TIẾN ĐỘ D4 Q11 ONE-BOOK INDEX (29/11/2026):** [Chỉ mục chung 73 section Q11 cho hai chiều tra cứu witness nguồn](research/d4-q11-one-book-index.md), 38 crosswalk + 35 chưa có rule, không phát minh status ngày tốt/xấu.

**TIẾN ĐỘ D4 Q11 RAW FACTS (29/11/2026):** [Chứng cứ positive từ rule Q11 có nguồn Việt–Hán cho §71/72/73, chỉ factor Minh phệ/đối Q5](research/d4-q11-native-positive-witness.md); tuyệt đối không mượn coNen/coKy đã qua conflict Q10 làm raw, chưa chuyển thành verdict/phô chú hoàn chỉnh.

**TIẾN ĐỘ D4 NGÀY THỰC PC16 (29/11/2026):** [Nguyệt yếm Q4 ngày dân sự theo tiết + bảng thần sát có oracle → điều kiện phô chú Q10 PC16](research/d4-q10-pc16-real-day-evidence.md), giữ provenance, ngày giao tiết chưa xác minh cả ngày; không sinh Nên Q11.

**TIẾN ĐỘ D4 NGÀY THỰC PC15 (29/11/2026):** [Chứng cứ Vãng vong Q6 từ factor service thực → PC15 đổi nhãn Tuyên/Bố trong cùng Q10 context](research/d4-q10-pc15-real-day-evidence.md), nguồn Hán–Việt verified + guard tiết khí, không sinh Q11 Nên thực.

**TIẾN ĐỘ D4 NGÀY THỰC PC27 (29/11/2026):** [Trực Khai từ chính bộ lịch đang có + guard ngày giao tiết đổi Chi tháng](research/d4-q10-pc27-real-day-evidence.md), cấp nguồn vào Q10 context, không dựng ngày tốt hay synthetic Q11 facts cho production.

**TIẾN ĐỘ D4 PC28 PARTIAL (29/11/2026):** [Tứ kị/Tứ cùng gặp Minh phệ/đối: điều kiện tổ hợp đã kiểm mới không chú Nên §71/§73](research/d4-q10-pc28-partial-bark.md), không tùy ý đổi Kị an táng, chưa date oracle.

**TIẾN ĐỘ D4 PC14 PARTIAL (29/11/2026):** [Khoản 14 chỉ biên dịch tập con giao hai Kị §8/§10 đã khóa → không chú Nên §9](research/d4-q10-pc14-conservative-intersection.md), chưa hiểu OR/AND cho từng Kị riêng, không bật production.

**TIẾN ĐỘ D4 CONTEXT (29/11/2026):** [Chuẩn hóa một context có kiểu cho tất cả chứng cứ Q10 PC07/15/16/27](research/d4-q10-single-context-contract.md), bỏ kiểu tăng tham số positional, 2 synthetic tests liên hợp; vẫn SHADOW.

**TIẾN ĐỘ D4 PC27 PARTIAL (29/11/2026):** [Ngày Khai hạn chế chú Nên §71/72/73, chưa động Kị theo 遇忌則註](research/d4-q10-pc27-open-day-partial.md); phải có oracle riêng cho Kị và ngày Khai, không bật production.

**TIẾN ĐỘ D4 PC16 (29/11/2026):** [Phô chú Nguyệt yếm: bốn Nên công vụ + đổi nhãn Tuyên/Bố trong một nguồn](research/d4-q10-pc16-nguyet-yem.md), phân biệt UNKNOWN/VERIFIED_NO/VERIFIED_YES, chưa có oracle ngày.

**TIẾN ĐỘ D4 PC17/20 (29/11/2026):** [Phô chú liên thông 1→N theo source-section Q11 cho kết hôn nhân / giải trừ](research/d4-q10-pc17-pc20-source-relations.md), giữ Kị chuyên biệt; PC18/21 vẫn blocked, chưa chạy production.

**TIẾN ĐỘ D4 PC13 (29/11/2026):** [Phô chú Kị nguồn §9 → không chú Nên §8/§10 theo Q10 PC13](research/d4-q10-pc13-taboo-source.md), không suy PC14 chiều ngược; source-only shadow.

**TIẾN ĐỘ D4 PC15 (29/11/2026):** [Phép đổi nhãn Nên Tuyên → Bố khi Vãng vong có nguồn đã khóa](research/d4-q10-pc15-annotation-rename.md), giữ nguyên fact Q11/nguồn, không phán ngày; PC16 là scope khác chưa giải.

**TIẾN ĐỘ D4 PC12 (29/11/2026):** [Bổ sung Cầu phúc → Cầu tự một chiều theo Hán Q10 WYG_010-74b](research/d4-q10-pc12-cau-phuc-cau-tu.md), 11 canonical Q11 IDs/13 link, cổng nguồn và test kernel, **chưa chạy production**.

**TIẾN ĐỘ D4 SHADOW KERNEL (29/11/2026):** [Một lượt pipeline phô chú chung PC02–11/19/22/24/25 có dấu vết](research/d4-unified-annotation-shadow.md), source-section Q11 → canonical link, không xóa Nên/Kị gốc; chỉ synthetic tests, **chưa nối production**.

**TIẾN ĐỘ D4 PC07–11 (29/11/2026):** [Source-locked shadow quan hệ Kị nguồn → không chú Nên PC07/10, chặn PC08/09/11 khi chưa tách sub-action](research/d4-q10-conditional-no-nen.md). Trigger vẫn phải có nguồn độc lập; không chạy selection production.

**TIẾN ĐỘ D4 PC02–06 (29/11/2026):** [Shadow proof ưu tiên Nên/Kị Q10, 8 việc khoản 6 và trạng thái cân bằng Có Nên riêng khoản 25](research/d4-q10-priority-proof.md); đã test cú pháp/ngoại lệ với bản Việt-Hán, chưa được nối runtime hay có independent date oracle.

**TIẾN ĐỘ D4 SHADOW PROOF (29/11/2026):** [Bộ thử Phô chú Q10 liên thông Q11: giữ Kị gốc, chỉ lược chú khi đủ điều kiện](research/d4-q10-annotation-relation-proof.md). Đã có phép xử lý và synthetic tests cho PC19/22/24/25; **chưa nối runtime**, chưa đạt oracle độc lập, chưa qua cổng D4 toàn bộ 31 khoản.

**Gate D4:**

- Cùng ngày/việc/ngữ cảnh/ruleset, lấy qua annotate vs selection vs
  legacy adapter phải khớp verdict và source evidence.
- Có test quan hệ Q10, Kị chuyên biệt, cân bằng phô chú, hard ban,
  thiếu nguồn, thiếu context, timezone và source discrepancy.
- Mỗi kết luận **verified** có test độc lập với runtime; không tự
  tạo expected bằng chính ruleset đang test.
- Không còn hard-code một sơ đồ Q10 riêng cho ba luồng.

**D4/D5 ADAPTER THEO NGÀY (30/11/2026):** [API Q11 nguồn theo ngày trả thêm outcome ba trục canonical nhưng CHƯA_KET_LUAN](research/d4-canonical-undecided-book-api.md), lấy đúng gate ngày và SHA256 Q10/Q11, gọi publication gate D1.7; không thêm factor pass, không mở date verdict.

**D4/Q10 KIỂM CHỨNG KỊ CHUYÊN BIỆT TRÊN NGÀY (02/12/2026):** [Binh Cấm, Đại Sát, Huyết Kị theo đúng ba việc quân sự và §38 châm cứu; bảy cặp nhân tố×mục trong cùng kernel ngày, dùng hai hướng API và UI, không xóa Kị khi gặp Đức](research/d4-q10-scoped-nonwaivable-original-source-day.md). Kiểm ranh Jie và điều kiện nguồn theo ngày; không tự gộp Xá/Nguyện Đại Sát, không trộn Tục Thế với Huyết Kị. **Đây là chứng cứ Kị có phạm vi, KHÔNG phải phép cân/annotation Q10 toàn ngày; Q10 vẫn 0/31 full-day, D4/D5 CHƯA ĐẠT.**

**D4/Q10 BÌNH NHẬT THÁNG HỢI — NHÁNH CÂN CÁT–HUNG RIÊNG NHÂN TỐ ĐÃ XÁC MINH (02/12/2026):** [Tập I trang in 790–793/PDF797–800, Hán Q10 WYG_010-31a..33b](research/d4-q10-ping-hai-month-balanced-ji-source-day.md). Trực Bình tháng Hợi có Tướng/Thời Đức/Lục Hợp: `其吉已足勝凶` nhưng vẫn Kị **§20/§21/§22 quân sự và §36 求醫療病**. Từ cùng 73 chứng thư Q11, theo dõi **chỉ các Kị gốc 平日/死神** được giải riêng hay vẫn giữ; không xóa Kị các nhân tố khác. Cổng nguồn từng việc, API/Web hai chiều, 365+366 ngày thực, 12 Jie×3 IANA, chống giả verdict. Tháng khác Hợi/Jie vẫn UNKNOWN; chưa gán hệ sáu đẳng tổng quát, Q10 PC01–31 **0/31 oracle cả ngày**, **D4/D5 CHƯA ĐẠT**.

## D5 — Ra một sản phẩm dùng được, thay vì 38 trang rời (P0)

**TIẾN ĐỘ D5 SOURCE-RANGE J1/J2 (30/11/2026):** [Một kernel Q10/Q11 cho việc→khoảng và mở lại ngày→nguồn](research/d5-shared-source-range-j1-j2.md). API chung Q11 73 mục, 1–31 ngày cùng tháng, một factor pass/ngày; UI /chon-ngay có form nguồn trước legacy, không DOB, 6 API + 7 web tests. Không lọc ngày ứng viên hay phán tốt/xấu; 0/31 oracle Q10, **D4/D5 gate CHƯA ĐẠT**.

**TIẾN ĐỘ D5 LEGACY SAFETY (29/11/2026):** [Mọi API chọn ngày cũ gắn nguồn đánh giá `LEGACY_RULES_NOT_FULL_HIEP_KY_PHO_CHU` và trạng thái thiếu chứng cứ, một cảnh báo UI chung trên 38 route/tổng quan](research/d5-legacy-outcome-scope.md). Không xóa điểm số/route cũ, không gọi chúng là kết luận đã qua Q10/Q11 đầy đủ; lịch công khai không ngày sinh tiếp tục độc lập.

**D5.1** Đưa calendar API và giao diện lịch tháng/ngày không DOB
vào root. Người dùng mở được hôm nay/chọn ngày bất kỳ. Dữ kiện lịch
vẫn có kể cả khi phần phô chú mới kiểm được một số việc.

**D5.2** Đưa annotation với mức kiểm chứng thật lên trang ngày:
Nên/Kị/không chú/unknown và nút xem nguồn. Không gắn ngày “tốt”
vì nhiều việc Nên.

**D5.3** Luồng Chọn ngày theo việc: canonical search → tháng/khoảng
→ context → ngày ứng viên (explain), dùng **chung** D4.
Nếu sách chưa hỗ trợ phép chọn giờ, ghi `DATE_ONLY`.

**D5.4** Tra cứu ban đầu cho rule source-locked và giải thích
được cách đọc lịch, dẫn về Q10/Q11; chưa tuyên bố toàn bộ 36 quyển.

**Gate D5 (bản đầu đủ dùng):**

- J1 xem lịch ngày/tháng không cần DOB, nhận Can Chi, tiết khí,
  ngày dương/âm và provenance theo scope.
- J2 tìm một việc đã kiểm chứng (vd. khai trương) theo khoảng,
  click ngày được kết luận nhất quán với J1.
- Người dùng đọc lý do, biết kết quả nào partial/blocked.
- Performance/a11y/security/CI, deep links, no-DOB UX có test;
  không yêu cầu công trình chuyên sâu đã sẵn sàng.
- Không làm mất link trang Q11 hiện tại.

**D5 CANDIDATE EVIDENCE PAGINATION (30/11/2026, code library):** [Phân trang ngày nguồn Q11 không lọc hay xếp hạng tốt/xấu, fingerprint và publication gate fail-closed](research/d5-book-source-candidate-pagination.md); chỉ component hạ tầng, chưa ghép API route hoặc full Q10 kernel.\n\n## D6 — Chuẩn hóa 38 mục Q11 đang có thành dữ liệu chung (P1)

**TIẾN ĐỘ D6 Q11 CATALOG INGRESS (30/11/2026):** [Một cổng validate 73 IDs và 38 unique route identities ở cả API import lẫn legacy source adapter](research/d6-q11-ingress-catalog-validation.md); kiểm payload giả, thiếu tên Hán, sai trang nguồn, route trùng. Không thêm evaluator, **D6 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D6 ROUTER REGISTRATION (30/11/2026):** [Kiểm khai báo createBrowserRouter thật qua AST, 43 đường dẫn gồm 38 Q11 vertical + 5 điều hướng, renderer/import hợp lệ](research/d6-router-real-registration-import-parity.md). Test chống route thiếu/trùng, component không import hoặc sai mã Q11. Không chứng nhận evaluator, **D6 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D6 REAL-CATALOG PARITY (30/11/2026):** [3 integration tests đối chiếu trực tiếp registry 73 mục Q11 backend với 38 route frontend thực](research/d6-real-backend-q11-catalog-parity.md), 35 mục không vertical giữ nguồn-only; chống gán nhầm vertical không chỉ giả lập 38 mục đầu. Không chuyển evaluator, **D6 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D6 CANONICAL LEGACY LINK (30/11/2026):** [Cùng một catalog 73 Q11 để ánh xạ 38 legacy routes tới source-only J1/J2](research/d6-legacy-canonical-source-links.md). Giữ URL cũ, deep link tháng/ID nguồn không DOB, tháng 28/29/30/31 ngày. Chặn mã trùng/không có route và tuyệt đối không chấm ngày từ source match. Đây là bước liên kết, **D6 Gate vẫn CHƯA ĐẠT** vì chưa có shared production evaluator và dual-run oracle.

Không sửa 38 mục cùng lúc. **Chuyển theo nhóm phụ thuộc Q10**:

| Lô  | Nhóm                                         | Bài test khó                                         |
| --- | -------------------------------------------- | ---------------------------------------------------- |
| L1  | Ít quan hệ: nhập học, quét dọn, tắm gội…     | Ngày được Nên, chỉ Kị, không chú, source absent      |
| L2  | Khai thị–khế ước–nạp tài, dời nhà–an giường  | Q10 cross-action transformations và ngoại lệ         |
| L3  | Cưới hỏi, vai trò người, tang sự             | Role-specific input, không ép DOB hiện đại           |
| L4  | Công trình, đất, phương và các mục liên quan | `DATE_ONLY` vs specialized blocked, không fake hướng |

- Mapping **38 routes cũ** → canonical ID + shared screen, preserving
  query parameters/deep links bằng adapters/redirects.
- Dựng dual-run oracle cũ/mới; khác nhau phải kiểm bản Việt/Hán,
  không mặc định output cũ đúng. Release note rõ nếu sửa kết luận.
- Chỉ xóa cloned page/evaluator sau regression đầy đủ + CI pass;
  không mất 38 section source-tested.
- Lượt QA đếm theo **tính nhất quán, context và độ phủ source**,
  không theo số trang/endpoint.

**Gate D6:** tất cả canonical mục đang production accessible qua
một catalog/search và shared backend; route cũ hoạt động/redirect;
không có thêm 38 bộ logic riêng mới. Các hoạt động có nguồn chưa chắc
được gắn partial/blocked, không ép passed.

## D7 — Specialized selection theo sách (P1/P2 theo source readiness)

**D1.3/D7 Q33 BA LOẠI TU PHƯƠNG (30/11/2026):** [Đọc trực tiếp Việt Tập II trang in 744–746/PDF747–749 và Hán 論修山 WYG_032-40b..42a: định Trung cung, theo thứ tự năm–tháng–ngày, ba loại phương cùng điều kiện ngoại lệ](research/d1-q33-three-spatial-direction-classes.md). Tám mệnh đề typed có hai bản chứng, cổng bootstrap, fingerprint build, API book và client reader chống sửa giả cùng kiểm. Không sinh hướng/ngày cát-hung, D7 vẫn PARTIAL.

**D1.5/D7 Q33 SCOPE TU TẠO (30/11/2026):** [Đọc trực tiếp Việt Tập II tr. in 742–743/PDF 745–746, Hán WYG_032-39b..40b: tám mệnh đề phân biệt làm mới, tu sơn, tu hướng và Trung cung](research/d1-q33-construction-orientation-scope.md). D1.5 classifier chỉ nhận diện phạm vi mệnh đề; API book và reader Q33 cùng hiển thị tám chứng cứ với client anti-forgery; bootstrap gate và sourceRegistryRevision chứa nguồn này. **Không kích hoạt chọn ngày** khi thiếu Q2/Q3/Q8/Q10/Q33–34; D7 còn PARTIAL.

**D1.5/D7/D8 Q33 TRA NGỮ CẢNH XÂY/SỬA (30/11/2026):** [Từ 8 câu gốc Việt–Hán Q33, POST nguồn `/book/volumes/33/construction-source-scope` phân biệt làm mới / tu sơn sau nhà / tu hướng trước nhà / Trung cung, hoặc báo thiếu vị trí](research/d1-q33-construction-context-source-reader.md). Reader có form chỉ tra mệnh đề, client kiểm lại nguồn và từ chối giả phán ngày; không nhận năm sinh, ngày lịch, góc hướng, không chạy evaluator Q10. **D1.5/D7/D8 PARTIAL**.

**TIẾN ĐỘ D7 Q3 HOÀNG PHAN/豹尾 ALIAS (30/11/2026):** [Việt T1 p254–256 / Hán WYG_003-36b..38a, 4 tam hợp và đối xung, không đếm lặp niên thần cùng ô](research/d7-q3-huangfan-baowei-source-aliases.md). Bảo tồn sai khác chữ Hán 豹尾 / Việt CẨU VĨ và Hán 己 / chi 巳, không tự hiệu đính; 6 test mới, không sinh Kị ngày. **D7 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D7 Q3 QUAN PHÙ/SÚC QUAN/BẠCH HỔ (30/11/2026):** [Hán WYG_003-33b..35b và Việt T1 p250–253: niên thần trước +4, sau −4 chi](research/d7-q3-guanfu-sucquan-baihu-source-only.md). 12 × 24 ô nguồn; cùng vị trí Quan Phù/Súc Quan không đồng nghĩa cùng việc, KHÔNG trộn lớp thần sát ngày Q4. 6 test mới; **D7 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D7 Q3 TANG MÔN/THÁI ÂM–ĐIẾU KHÁCH (30/11/2026):** [Hán WYG_003-28b..30b và Việt T1 p243–244: trước hai chi/sau hai chi](research/d7-q3-tang-mon-thai-am-dieu-khach-source.md). 12×24 kiểm tra ô sơn, KHÔNG trộn Thái Âm Q3 với 四利三元 vì cùng tên khác vị, thiếu phương giữ UNKNOWN. Chưa định năm dân sự/độ/Q10 verdict. 5 test, **D7 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D7 Q3 THÁI TUẾ/TUẾ PHÁ (30/11/2026):** [Hán WYG_003-13b..17a SHA pin và Việt T1 p222–227, 12 chi năm → cặp sơn đối Q2](research/d7-q3-thai-tue-sue-pha-annual-spatial-source.md). Đúng layer annual/spatial; không bịa ranh đổi năm, không DOB/độ, 5 test mới. Q3 mới source-lock hai mục, **D7 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D7 Q2 TÁM CUNG BA SƠN HÁN–VIỆT (30/11/2026):** [WYG_002-2b..3a nguồn Hán Kanripo SHA256 pin + Việt T1 PDF148–149/p147–148](research/d7-q2-eight-palaces-dual-original.md). Đã kiểm trực tiếp 8 cung ×3 sơn và đối hướng, bảo toàn đúng chênh lệch Hán 戊巳 / Việt Mậu Kỷ, không tự sửa nguồn. 12 test cho 24 sơn+8 cung, không tính độ hay hiệu lực ngày. **D7 Gate CHƯA ĐẠT**.

**TIẾN ĐỘ D7 Q2 24 SƠN / NGỮ CẢNH KHÔNG GIAN (30/11/2026):** [Đọc trực tiếp hình Quyển 2 Việt T1 PDF148/trang in147](research/d7-q2-24-mountain-source-only-context.md). Đã thêm mô hình 24 sơn, 12 đối hướng, 4 duy/8 can/12 chi và fail-closed khi thiếu hướng, sai chữ, cặp không đối; không gán độ, date factor hoặc ngày tốt/xấu. Hán Q2 chưa đối chứng từng cặp, Q3/Q8/Q14–19/Q32–34 chưa đủ. **D7 Gate CHƯA ĐẠT**.

D7 là **năng lực phức hợp**, không phải “Q11 động thổ + một field
hướng”. Đi theo dependency thật:

1. **Spatial primitives:** Q2 (24 sơn, địa lý) → Q3 (niên thần
   định vị), Q8 (phi cung), source identity;
2. **Annual/spatial oracle:** Q14–19, 60 bảng Can Chi năm,
   fallback Q14 explicit; kết hợp các nguồn năm/tháng tương ứng;
3. **Hour selection:** Q32 + Q34, phân biệt ngày/giờ dân sự,
   giờ Can Chi, giờ hợp dùng và ranh tiết; `useHour` riêng;
4. **Role compatibility:** Q33 `論相主` và chỗ áp dụng đúng
   người: chủ nhà/người mất/người chủ sự; không mặc định lấy DOB
   người mở app;
5. **Integrated context plan:** luận long/sơn/hướng,
   quy mô/công trình/âm trạch và việc cần làm theo Q33–34,
   rồi ghép Q10/Q11 khi điều khoản có yêu cầu.

**Gate D7:** có case độc lập từ cả hai nguồn với tọa-hướng, năm/tháng,
ngày/giờ và đúng vai trò, giải thích được từng yếu tố; khi thiếu hướng
không kết luận công trình. Chỉ công bố “tuyển trạch chuyên sâu” cho
profile đạt gate, còn lại hiển thị nghiên cứu/chưa hỗ trợ.

## D8 — Tra cứu nguồn, Phụ lục và Biện ngụy (P1/P2)

**D1/D8 Q33 NGUYÊN THƯ PUBLIC (30/11/2026):** [Một endpoint có kiểm toán nguồn Việt–Hán để tra đầy đủ 60 cặp và 4 mệnh đề tiền bảng, giữ 0 full-day oracle](research/d1-d8-q33-public-source-evidence.md). Tái dùng book controller, giao diện Tra cứu/Lợi dụng/Q33 có client tự kiểm SHA 60 dòng và bốn mệnh đề tiền bảng; không thu năm sinh hoặc giả Nên/Kị. D8 vẫn PARTIAL; GitHub CI tắt thủ công theo yêu cầu; kiểm thử local đúng commit/tree theo [ADR 0016](decisions/0016-local-verification-while-github-ci-disabled.md), không lấy Verify tắt làm lý do giữ PR.

**TIẾN ĐỘ D8 ORIGINAL SOURCE DEEP LINK (30/11/2026):** [J2 việc/khoảng → đúng mục nguyên thư Q11](research/d8-q11-source-deep-link-j1-j2.md). Query chỉ định 01–73 được đối chiếu với catalog, preselect reader Hán không gọi API cho đến khi bấm đọc; không chuyển chữ gốc thành kết luận Q10, không DOB, không fabricated ID. D8 Gate **CHƯA ĐẠT**.

**TIẾN ĐỘ D8 TRA NGÀY CHỨNG CỨ GỐC (29/11/2026):** [Một ngày → các mục có witness nguyên bản, chọn mục → trace điều kiện và tham chiếu Việt–Hán cùng lý do Q10/Q11 chưa kết luận](research/d8-q11-one-day-original-source-explorer.md). API chỉ tra source-only, gắn vào trang Tra cứu nguyên thư, 1 factor/ngày, không thêm bộ luận chọn ngày.

**TIẾN ĐỘ D8 IMPLEMENTATION EVIDENCE (29/11/2026):** [Tra cứu công khai 73 Q11 bằng dữ kiện kiểm kê code/tham chiếu nguồn, Q10 31 khoản và trạng thái bị chặn](research/d8-q10-q11-public-implementation-evidence.md). Dùng cùng registry nguồn, 1 API metadata mới, không mở 73 evaluators hay hứa hẹn ngày tốt khi nguồn chưa đủ.

- Q1–36 có reader/index thuật ngữ, provenance và disclosure, nhưng
  không commit scan PDF có bản quyền vào public repo.
- Q35 tagged **phụ lục**, phân biệt tham khảo vs hiệu lực khi source
  xác nhận; Hán có `竒門三元` bản Việt bỏ nên phải hiển thị gap.
- Q36 negative-source registry phân tích điều bị tác phẩm bác bỏ,
  làm validation guard cho D1/D4 chứ không chỉ trang UI.
- Công cụ audit dev: tra “vì sao hôm nay Nên mở hàng”, từ
  `DungSu` → matching factors → raw effects → resolved Q10 →
  nguồn Việt/Hán và conflict decision.
- Bản Việt và Hán được hiển thị song song khi có discrepancy
  về cùng điều khoản; **không có tính năng đổi bộ sách**.

**TIẾN ĐỘ D8 PUBLIC BOOK REGISTRY (29/11/2026):** [Tra cứu 36 quyển trực tiếp từ HiepKyRegistry](research/d8-public-source-registry.md), API đọc metadata, trạng thái Q14 fallback và từng quyển; chưa có reader từng điều khoản hay full oracle. `/knowledge` tiếp tục private.

**Gate D8:** source deep link và discrepancy replay hoạt động,
không có citation giả, source version/log. Không phát sinh quyền truy
cập public tới internal knowledge DB hay thông tin cá nhân.

## D9 — Production quality, mở rộng theo nhu cầu (P2)

**TIẾN ĐỘ D9 TÁCH CODE ROUTE (02/12/2026):** [Tải theo tuyến 43 route dùng lại 39 module, kiểm AST và nguồn đích](research/d9-lazy-43-routes-source-safe-build.md). Build index JS 511,91→329,34 kB/gzip 152,28→103,55 kB, không gán này thành p95/LCP; **D9 PARTIAL**, D4 Q10 0/31 nguyên trạng.

- p95/latency và concurrency đo thực tế; cache an toàn với source
  revision+timezone+context fingerprint; rate limit truy vấn dài.
- Contract/visual/a11y/security tests, telemetry anonymous theo
  journeys, CI build và rollback. Không lưu DOB/địa chỉ trong log.
- Book coverage dashboard **bốn trục độc lập**:
  `inventoried`, `semantic source-locked`, `oracle-tested`,
  `production-enabled`. Ghi từng quyển không ép thành 1 %.
- Product acceptance: J1/J2/J3/J4, unknown rate, semantic consistency,
  source coverage, chất lượng điều hướng, API compatibility.
- Mở **thêm Q11 data** hoặc thêm quyển/Work mới **chỉ khi** dependency
  đủ, có nhu cầu thật và một PR không tạo UI/backend clone.
- Mở rộng **chỉ trong Hiệp Kỷ** ở quyển/mục chưa kiểm chứng;
  không thêm sách khác, không lấy site Trung Quốc làm oracle.

## 10. Nguyên tắc quản lý thay đổi và giao việc

**Mỗi ticket bắt buộc:** `Capability`, `DependsOn`,
`SourceScope`, `Inputs`, `Outputs`, `Fixtures`,
`Acceptance`, `AffectedModules`, `Rollback`.

**DoD áp dụng cho mọi PR logic:** source-lock exact Việt/Hán
tại đúng trang/mục → typed semantics → independent oracle →
code → API/UI contract tests → kiểm thử phù hợp trên **đúng commit/tree**
(cục bộ khi GitHub CI `disabled_manually`) → provenance và documented unknowns.
[ADR 0016](decisions/0016-local-verification-while-github-ci-disabled.md)
cấm lấy CI tắt làm cớ chặn merge nhưng **không** miễn kiểm thử nguồn;
không sửa expected chỉ để làm pipeline xanh.

**Được song song:** research Q2/Q3/Q8, công cụ validate,
frontend shell sau khi schema/contract đóng; không được để hai
agents phát minh một `RuleSet` hoặc `Outcome` khác nhau.

**Cấm lập roadmap mới theo số Q11**. Phase 5 cũ trong
[roadmap lịch sử](roadmap.md) bị thay bằng tài liệu này.
Các nhánh Q11 WIP đang blocked-source (vd. `血忌` vs `續世`)
không được merge trước source verification. Xem
[ADR 0013](decisions/0013-book-led-core-flows.md)
và [ADR 0014](decisions/0014-product-first-complete-system.md).

## 11. Chuỗi PR đầu tiên sau khi M0 được chấp thuận

| Thứ tự | PR/ticket đề xuất                                                                                  | Không làm trong ticket                 |
| ------ | -------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 1      | Khóa **một `HiepKyRegistry`**, `SourceRef`, `Quyen/Section` và revisions; migration docs/contracts | Không chuyển 38 rules, không UI        |
| 2      | Q10 `鋪註條例` clause-by-clause inventory và linked Q11 graph + source fixtures                    | Không thêm vertical                    |
| 3      | `Outcome` semantics 3 chiều + `ContextRequirements` schema + API contract                          | Không sửa một rule sai bằng workaround |
| 4      | Calendar/day public API không DOB, independent oracle                                              | Không xếp hạng ngày tốt                |
| 5      | Common kernel + annotate/select parity fixtures                                                    | Không build route theo Q11             |
| 6      | Product IA + first 2 journeys + source drilldown                                                   | Không fake chuyên sâu                  |
| 7      | Migration lô Q11 theo nhóm quan hệ; spatial research path khác                                     | Không chuyển all-at-once               |

**Cổng quan trọng nhất của cả roadmap:** mỗi bước phải làm giảm
khoảng cách giữa **đúng sách, đúng kiến trúc, dùng được**, thay vì
chỉ tăng dòng code Q11.

**D2.4 Q32 KỶ DẬU–QUÝ SỬU KHÔNG ĐẾM NHÂM TÝ LẠI (01/12/2026):** [Bản Việt Tập II PDF674–675/in671–672, Hán WYG_031-21b..23b](research/d2-q32-hours-46-50-bilingual-source.md): 4 hàng/48 ô mới, 6 五不; Hán 41 tên liền, 3 bố cục tách, 4 sai khác/thiếu không hòa giải (Tân Hợi–Tuất/Hợi, Quý Sửu–Ngọ/Mùi). Tổng **50/60 hàng, 600/720 ô hẹp**. Không có quyền chọn ngày/giờ, Q10 0/31 full-day, D2.4/D4 **PARTIAL**.

**D2.4 Q32 GIÁP DẦN–MẬU NGỌ (01/12/2026):** [Tập II PDF676–677/in673–674, Hán WYG_031-23b..25b](research/d2-q32-hours-51-55-bilingual-source.md): 60 ô/5 五不; Hán 57 tên liền, 2 tên tách và 1 dị chữ Ất Mão–Dậu `王堂` khác Việt Ngọc Đường. Source gate/fingerprint tăng đến **55/60 hàng duy nhất, 660/720 ô hẹp**. Không phát giờ tốt/ngày tốt, Q10 0/31, D2.4/D4 **PARTIAL**.

**D2.4 Q32 NGÀY 56–60 KỶ MÙI–QUÝ HỢI, KẾT THÚC PHẠM VI HẸP (01/12/2026):** [Tập II PDF678–679/in675–676, Hán WYG_031-25b..28a](research/d2-q32-hours-56-60-bilingual-source.md): thêm 60 ô Thần giờ + 7 五不, 53 Hán liền, 6 tách, 1 Canh Thân–Mùi thiếu tên Ngọc Đường trong Hán. **60/60 hàng duy nhất, 720/720 ô Thần giờ/Ngũ Bất Ngộ** đã khóa; **KHÔNG đồng nghĩa hoàn thành Quyển 32 toàn diện**. Nhật Lộc/Mã/Hình/Không, quyết định giờ, Q10 0/31 full-day và D2.4/D4 vẫn **PARTIAL**, tuyệt đối không kết luận ngày/giờ tốt.

**D5 PAGINATED SOURCE HTTP + UI Q11 (01/12/2026):** [Một endpoint chung, một kernel Q10/Q11, tra 1–366 ngày qua nhiều tháng bằng từng trang 1–31 ngày](research/d5-source-pager-http-multimonth.md); `/chon-ngay` có tùy chọn tra nhiều tháng và xem tiếp, không ảnh hưởng luồng tra 1 tháng. Không có danh sách ngày được chọn, xếp hạng, DOB hoặc engine mới. Source publication gate chặn forged Yi/Ji trước khi render; **D4/D5 chưa đạt oracle kết luận**.

**D5 HTTP/DEEP LINK SOURCE PAGER (01/12/2026):** [E2E qua Nest HTTP thật cho `activity-source-pages`, 366-day query/31-day page, ngày nhuận/cursor/HTTP400; khôi phục chế độ tra nhiều tháng từ URL](research/d5-source-pager-http-deeplink-verification.md). Chứng cứ Q11 source-only chưa kết luận, không thêm DOB hay suy ngày tốt. D4/D5 gate **PARTIAL**.

**D5 SOURCE-ONLY WITNESS IN MULTI-MONTH PAGES (01/12/2026):** [Trang chứng cứ 366 ngày/31 ngày mỗi trang nay hiển thị đúng số mệnh đề Nên/Kị Q11 gốc khớp theo từng ngày](research/d5-source-pager-original-witness-summary.md). Reuse đúng một lượt source/factor cho mỗi ngày, nguồn biến đổi bị chặn cả trang; UI nói rõ đây không phải điểm số hoặc lời khuyên ngày tốt. Q10 0/31 full-day oracle, **D4/D5 verdict PARTIAL**.

**D6 LEGACY RESOLVER DEDUP (01/12/2026):** [36 hàm đánh giá phi-cưới-hỏi lặp lại được thay bằng một hàm dùng chung + 37 cấu hình exhaustively typed; 2.280 vectors frozen từ `main` cũ đối chiếu không đổi hành vi](research/d6-legacy-evaluator-shared-resolver-regression.md). Có 2 ngoại lệ compatibility NHAP_HOC/QUET_DON_NHA_CUA giữ nguyên, **không coi là oracle**. Cưới hỏi và Q10/Q11 canonical chưa được migrate; **D6 PARTIAL / D4 verdict blocked**.

**D2.4 Q32 INDEPENDENT CORPUS MUTATION (01/12/2026):** [Oracle đọc bytes Hán pin, không lặp expected production; bắt lỗi 708/708 đảo Ngũ Bất Ngộ và 661/661 tráo tên Thần giờ](research/d2-q32-independent-han-corpus-mutation-audit.md). Hán chỉ có 59/60 ngày (己亥 ghi sai nhãn 巳亥, 壬子 bị lược); 47 tên không nguyên chữ và 12 ô hàng vắng Hán **không được nâng thành chứng nhận song ngữ**. 720/720 vẫn chỉ là bảng chứng hẹp, không cấp phán giờ/ngày.

**D6 LEGACY HOUR FAIL-CLOSED (01/12/2026):** [12 ô giờ của route chi tiết legacy có scope và cờ `duocKetLuanGioTheoSach:false` ngay từng ô; cả API và Web chặn giả quyền kết luận](research/d6-legacy-hour-source-scope.md). Web dùng nhãn dấu hiệu tham khảo thay vì "Nên dùng", 720/720 ô kiểm scope và 1.440 đột biến giả kết luận bị phát hiện; **không thêm oracle giờ/Q10**, D6 tiếp tục PARTIAL.

**D6 LEGACY DAY NEUTRAL UI (01/12/2026):** [Lịch tháng và trang tổng quan chỉ còn các nhãn dấu hiệu tham khảo; một bảng nhãn dùng chung, không tô xanh/đỏ theo kết quả TOT/DAI_KY legacy](research/d6-legacy-date-neutral-presentation.md). Giữ nguyên data/API và cổng source, không tạo engine hoặc tăng phép oracle Q10; thử SSR cả 5 nhãn và nhiều hướng hiển thị. D6 **PARTIAL**.

**D4/D5 Q10 PC01 SOURCE READINESS (01/12/2026):** [Phân biệt 73/73 chứng thư **văn bản** Q11 với X/73 chứng thư **điều kiện trọn ngày**](research/d4-q10-pc01-real-day-source-readiness.md). Dữ liệu gốc 2026-11-29: **37/73**; ngày giao tiết 2026-02-04: **0/73**; 365 mutation giả chứng thư theo mục bị chặn. Một bundle factor/ngày, API + Web source pages xem được cặp số, không xếp ngày và **không mở Q10 PC01 phán quyết**. Q10 full-day oracle vẫn **0/31**, D4/D5 **PARTIAL**.

**D4 Q10 PC01 NGUYÊN NHÂN THIẾU CHỨNG CỨ (01/12/2026):** [Ledger mệnh đề Hán UNKNOWN theo đúng chữ/loại, 73 mục Q11 dùng cùng kernel một ngày; ngày 2026-11-29 có 25 nhóm/66 lá UNKNOWN, nổi bật 土王用事後 15 mục, 母倉 và 臨日 4 mục; ngày giao tiết 2026-02-04 có 113 nhóm](research/d4-q10-pc01-original-source-blocker-ledger.md). Page nguồn cho mở tối đa 5 nhóm và folio/trang Việt; **không cộng điểm, không chọn ngày**, Q10 0/31 oracle đầy đủ, D4/D5 vẫn PARTIAL.

**D4 Q11 QUÂN SỰ VỊ TRÍ KHÁC NÊN (01/12/2026):** [Xác minh nguồn Việt–Hán Quyển 4: 兵福/Binh Phúc = Trực Kiến, 兵寶/Binh Bảo = Trực Trừ; 4.320 kiểm tra vị trí trong 3 mục Quân sự Q11 §§20/21/22, 36 giao tiết UNKNOWN](research/d4-q11-military-q4-position-not-yi.md). Lời Thích ý Q4 còn điều kiện hướng quân địch, vì vậy **mệnh đề Nên quân sự Q11 vẫn UNKNOWN**; 兵吉 không mượn tên, Q10 **0/31**. Một kernel 73 mục, không mở kết luận ngày.

**D4/D5 Q10 PC01 RIÊNG MỖI VIỆC (01/12/2026):** [Một bộ chứng cứ theo chính § Q11 đang tra, ngoài tỷ lệ 73 mục toàn ngày](research/d4-q10-pc01-selected-activity-day-readiness.md). Cùng 29/11/2026 §17 đủ điều kiện Q11 nhưng §20 chưa đủ; 04/02/2026 giao tiết cả hai chưa đủ. Một source kernel/ngày, API/HTTP/Web chặn 365 giả chứng thư, không đổi cổng **Q10 0/31 full-day oracle**, không khuyên ngày/giờ.

**D4 Q5 MẪU THƯƠNG CHỈ BẢNG CHI MÙA (01/12/2026):** [Đọc nguyên bản Việt T1 pp415–416/PDF422–423 và Hán Q5 WYG_005-26b..27a; 4 mùa thành bảng Chi nguyên thư, 2.880 phép xác nhận vị trí cho §§53/68/69/70](research/d4-q5-mau-thuong-seasonal-operand-not-yi.md). `土王後` **vẫn UNKNOWN**, 12 giao tiết UNKNOWN, lời Nên Q11 và kết luận ngày đều **không được kích hoạt**. Một kernel, không dùng boolean _đang Thổ vượng_ thay chữ _sau_. Q10 full-day oracle 0/31, D4/D5 **PARTIAL**.

**D4 Q5 四擊 CHỨNG MINH KỊ QUÂN SỰ CÓ GIỚI HẠN (01/12/2026):** [Xuân Tuất/Hạ Sửu/Thu Thìn/Đông Mùi — chứng từ Việt I 430–431 và Hán WYG_005-38b..39a, 720 tổ hợp tháng×CanChi, dùng chung đúng ba mục quân sự Q11 §20/§21/§22](research/d4-q5-four-strikes-military-source-day.md). Bản ổn định ngày 2026-11-29 giảm UNKNOWN 25 nhóm/66 lá xuống **24 nhóm/63 lá**; 73 mục Q11 trọn điều kiện vẫn **37/73**; Q10 **0/31** full-day oracle nên không công bố ngày xuất quân.

**D4 Q5 守日 HIỆU ĐÍNH GỐC (01/12/2026):** [Phân biệt bảng trích lịch cổ Xuân Dậu/Hạ Tý/Thu Mão/Đông Ngọ (bị bác) và bảng **chính tác giả xác nhận** Xuân Thìn/Hạ Mùi/Thu Tuất/Đông Sửu](research/d4-q5-guard-day-author-correction.md). 720 tháng×CanChi, bảng độc lập 60 phản ví dụ cũ, Q11 chính xác §§20/23/24, giao tiết UNKNOWN. Ngày 2026-11-29 còn **23 nhóm/60 lá UNKNOWN**, 37/73 đủ chứng cứ Q11 nhưng vẫn **không chọn ngày** do Q10 0/31 full-day oracle.

**D4 Q5 官日 vs 王日, NGĂN ĐẢO TÊN (01/12/2026):** [Khóa Hán WYG_005-34b..36a và Việt I p426–429: 官日 Xuân Mão/Hạ Ngọ/Thu Dậu/Đông Tý nguyên bản, không mượn Vương nhật Dần/Tỵ/Thân/Hợi của bảng tên đảo sau này](research/d4-q5-official-day-original-not-swapped.md). 720 tháng×CanChi oracle riêng + 60 phản ví dụ, chỉ mệnh đề Q11 §§23/24; giao tiết UNKNOWN, không mở §8 hay Q10. Ngày 2026-11-29 còn **22 nhóm/58 lá UNKNOWN**, Q11 37/73 đủ chứng cứ, Q10 **0/31**.

**D4 Q5 相日 KHÁC 民日 (01/12/2026):** [Chính nguyên thư hỏi vì sao không lấy Ngọ/Dậu/Tý/Mão làm Tướng, sau đó xác nhận Tướng là Tị/Thân/Hợi/Dần và Dân là Ngọ/Dậu/Tý/Mão](research/d4-q5-minister-day-not-commoner-day.md), Việt I p427–429, Hán WYG_005-34b..37a. Một bảng mùa×Chi ngày cho đúng nguồn Q11 §§23/24, 720 oracle và 60 phản ví dụ, Jie UNKNOWN, không mở câu ghép §8 hay verdict Q10. Mốc 2026-11-29 còn **21 nhóm/56 lá UNKNOWN**, 37/73 Q11 đủ điều kiện, Q10 **0/31**.

**D4 Q5 PURE PREDICATE KERNEL (01/12/2026):** [Gộp đúng **một** thuật toán mùa×Chi ngày cho bốn bảng **nguồn gốc riêng** 四擊/守日/官日/相日](research/d4-q5-single-source-seasonal-predicate-kernel.md): 2.880 ca oracle độc lập (bốn bảng, 12 tháng×60 CanChi), 1.152 trường hợp thiếu ngữ cảnh/Jie, giữ riêng nghĩa Nghi/Kị, chữ nguồn/bản hiệu đính, không tạo `day verdict`. Q11 37/73 có chứng thư toàn ngày ổn định; 21 nhóm/56 lá UNKNOWN trên 2026-11-29, Q10 **0/31** full-day oracle, hệ thống vẫn PARTIAL.

**D2 LUNISOLAR MONTH/Pc31 PREREQUISITE — THAM KHẢO (01/12/2026):** [Từ ngày Sóc + 12 trung khí + tháng chứa Đông chí để **tính** số tháng âm/năm âm/tháng nhuận, không hardcode ngày](research/d2-lunisolar-month-modern-astronomy-source-boundary.md). QA độc lập HKO 365 ngày 2026, nhuận 2023/2025/2028, trường hợp 2033 có **hai tháng thiếu trung khí** và nhuận tháng 11 theo quy tắc _tháng thiếu đầu tiên_. HKO **ngoài sách chỉ làm kiểm máy thiên văn**. Q10 PC31 tháng gốc, Đức Hợp/Xá/Nguyện cùng hội **chưa có oracle nguyên thư**, không kết luận ngày; toàn Q10 **0/31** full-day oracle, D2/D4/D5 PARTIAL.

**D4 Q10 PC31 SOURCE CANDIDATE — KHÔNG PHẢI QUYẾT ĐỊNH (01/12/2026):** [Một phép so **tám cặp tháng–Can Chi Hán nguyên bản** với tháng âm **hiện đại** từ Sóc/Đông chí](research/d4-q10-pc31-lunar-candidate-bridge-not-book-verdict.md), kiểm 365 ngày thật 2026 bằng HKO và 4 tháng nhuận. Đây chỉ là projection ứng viên, không thể thay thế chứng thư lịch gốc hoặc phép đồng hội **Đức Hợp/Xá/Nguyện**. Các kết luận `duocXacNhanKhopQuyTacPC31`, `duocBoTatCaKy` và `duocKetLuanNgay` **luôn false**, PC31 không thay đổi trạng thái Q10 **0/31** full-day oracle.

**D4 PC31 Q5 FOUR OPERANDS — NGUỒN CÓ GIỚI HẠN (01/12/2026):** [Bốn thần Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện](research/d4-q10-pc31-four-q5-factor-presence-not-conjunction.md) được chứng bằng bảng Hán/Việt Q5 độc lập (2.880 vị trí, 365 ngày thực, 108 giao tiết); chưa chứng minh ngữ pháp đồng hội Q10, không bỏ Kị. **Phát hiện Hán Q10 có 8 cặp tháng–CanChi, Việt p837 chỉ 7**, thiếu tháng bảy Mậu Thân — cần xử lý như khác biệt nguồn. Q10 0/31 oracle ngày.

**D4 Q10 PC31 BILINGUAL SOURCE MISMATCH — ĐÃ KIỂM NGUYÊN SCAN (01/12/2026):** [Quyển 10 Hán WYG_010-77a 8 cặp vs Việt Tập I in p837/PDF844 chỉ 7 cặp](research/d4-q10-pc31-seven-eight-bilingual-discrepancy.md), cụ thể Việt **lược tháng bảy Mậu Thân `七月戊申`**. Đưa sai khác vào registry/HTTP/Web, giữ nguồn PC31 `BI_CHAN_NGUON`, chỉ rõ nhóm ứng viên có ở cả hai bản so với Hán-only. Không sửa bản dịch giả, không tuyên bố Đức Hợp/Xá/Nguyện hội hoặc bỏ Kị; Q10 **0/31** full-day oracle.

**D4 AFTER EARTH REIGN SOURCE SAFETY FIX (01/12/2026):** [Đính chính nghiên cứu vertical xây dựng cũ từng khẳng định **sai** Q11 `土王用事後` có nghĩa trọn 18 ngày Q1 `dangThoVuong=true`](research/d4-q11-all-15-after-earth-source-boundaries.md). Q1 chỉ chứng DURING; Q5 `土王後` / Q11 AFTER trên ngày dân sự **chưa có phép nguồn**. Regression kiểm nguyên văn ở **15 mục Q11** khi trước/đầu/giữa/cuối kỳ và ngày Lập trên ba IANA zones, đúng **một factor pass/ngày**, không mở 1 Nghi/Kị hay kết luận ngày. Q10 **0/31**.

**D4 Q6 臨日 NGÀY LÂM — BỐN LÁ Q11 GỐC (01/12/2026):** [Đã khóa nguyên văn Hán Q6 WYG_006-6b..7a SHA và Việt Tập I p479–480/PDF486–487, 12 tháng→Chi ngày](research/d4-q6-lam-nhat-author-corrected-four-q11-yi.md). Chữ chính tác giả `是宜...忌者蓋誤也` bác Kị lịch cổ; riêng Nghi §§4/5/23/24 dùng đúng bảng Q6, không nhầm Quan/Thủ/Tướng Q5. 720 tổ hợp độc lập, 365 ngày và 144 lá Jie UNKNOWN, không thêm `MaYeuTo` hay lượt factor. Q11 **41/73** trọn source-day, **20 nhóm/52 lá** UNKNOWN ngày 29/11/2026; Q10 **0/31** full-day oracle, **không** chọn ngày.

**D4 Q6 兵吉 BINH CÁT — BA LÁ QUÂN SỰ Q11 (01/12/2026):** [Đối chiếu trực tiếp Việt I in504–505/PDF511–512 và Hán WYG_006-28b..29a, 12 tháng tiết khí ×4 Chi ngày](research/d4-q6-binh-cat-four-branches-three-military-yi.md) (240 KHOP/480 KHÔNG KHOP trong 720 vị trí, 365 ngày 2026, 108 Jie×3 IANA leaves UNKNOWN). Chỉ ba lá Nên Q11 §§20/21/22 có thể kiểm nguồn; Binh Phúc/Bảo Q4 vẫn cần hướng quân địch, không gộp tên và không mở ngày xuất quân. Q11 41/73 hoàn toàn predicate, **19 nhóm/49 lá UNKNOWN** trên 29/11/2026; Q10 **0/31** oracle cân cát hung, D4/D5 PARTIAL.

**D4 Q6/Q10 兵禁 BINH CẤM — NGUYÊN TẮC VẪN KỊ (01/12/2026):** [Q6 Hán WYG_006-52b..53a/Việt I in534–535 và Q10 Hán WYG_010-62b/Việt I in821](research/d4-q6-binh-cam-q10-still-ji-with-virtue-no-date-verdict.md) khóa sáu Chi dương nghịch hành theo tháng tiết khí (60/720 Kị dương tính). Q10 nguyên văn `與德合赦願併猶忌`, **không** mượn ngoại lệ khác của Đại Sát; ba lá Kị quân sự Q11 §§20–22 có chứng theo ngày ổn định, 365 ngày, 108 Jie UNKNOWN. Q11 **41/73** trọn conditions, **18 nhóm/46 lá UNKNOWN** trên 29/11/2026, nhưng Q10 **0/31** hoàn chỉnh; không kết luận ngày quân sự hay giờ.

**D4 Q6/Q10 大煞 ĐẠI SÁT — BA KỊ QUÂN SỰ, BỎ KỊ CŨ DÂN SỰ (01/12/2026):** [Q6 Hán WYG_006-61b..62a/Việt I in545–546 & Q10 Hán WYG_010-62b..63a/Việt I in821](research/d4-q6-dai-sat-q10-virtue-still-ji-no-xa-nguyen.md). 12 tháng×Chi nguồn (60/720 KHOP), đúng ba Kị Q11 §§20–22; **gặp Đức Hợp vẫn Kị, Xá/Nguyện không thể đồng hội**, tác giả `故刪` bỏ Kị Nạp Tài/Dựng Cột/Lên Xà của lịch cổ. 365 ngày +108 Jie UNKNOWN, giữ 1 factor pass. Q11 **41/73** đủ source-day, **17 nhóm/43 lá** UNKNOWN 29/11/2026; Q10 **0/31** full-day oracle, không chọn ngày quân sự.

**D4 Q5 專日/伐日 CHUYÊN–PHẠT NHẬT NGUỒN QUÂN SỰ (01/12/2026):** [Việt I in450–452/PDF457–459, Q10 in825/PDF832, Hán Q5 WYG_005-51b..52b/Q10 WYG_010-66b](research/d4-q5-chuyen-phat-24-fixed-day-pairs-q10-military-ji.md). Hai bảng **12+12 Can Chi ngày** độc lập; không gộp với Bát Chuyên, chính tác giả `專日所忌止在行軍` không phải Kị chung, Q10 `與德合赦願併猶忌` giữ Kị ba việc quân. 60 Can Chi×12 tháng (không phụ thuộc tháng), 365 ngày, 216 lá ngày giao Jie **VẪN có chứng đúng Can Chi**, một factor pass. Q11 **41/73** nguồn ngày, UNKNOWN **15 nhóm/37 lá** ngày 29/11/2026; Q10 **0/31** full-day oracle, không chọn ngày quân sự.

**D4 Q10 PC01 SỔ ĐIỀU KIỆN Q11 CÒN CHẶN (01/12/2026):** [Đối chiếu toàn bộ 15 nhóm/37 lá nguyên Hán Q11 ngày 29/11/2026](research/d4-q11-15-unresolved-original-clause-ledger.md), có tập mục gốc độc lập và ưu tiên khảo chứng cho ranh sau Thổ Vượng, Mẫu Thương, ngữ cảnh binh, câu ghép; khóa regression chống rơi âm thầm các điều kiện chưa đủ nguồn. Đây **chỉ** là sổ điều tra, không nâng 41/73 mục có phép ngày hoặc 0/31 oracle cân cát–hung Q10. D4/D5 **PARTIAL**, không thêm vertical hay verdict.

**D4 PC01 — PHỦ ĐỊNH NÊN MÙA VỤ VÀO SOURCE COMPILER (01/12/2026):** [Cùng Q1 calendar/Q4 Trực, một factor pass và ba Nghi nguyên gốc Q11 §§63/65/66](research/d4-q11-seasonal-original-negative-integration.md) chỉ dùng điều kiện cần để khẳng định Nghi **không khớp**, giữ UNKNOWN khi mọi toán hạng khớp. Ngày 29/11/2026: **44/73** nguồn Q11 đủ điều kiện (41 cũ), **12 nhóm/34 lá** UNKNOWN (15/37 cũ); đây là **source predicate**, không phải kết luận ngày. Q10 **0/31** full-day oracle, D4/D5 PARTIAL.

**D4 PC01 — THIÊN ÂN Q5 CHỈ PHỦ ĐỊNH CÂU GHÉP (§§6/12, 01/12/2026):** [Bằng chứng Q11 Việt p845/847 + Hán WYG_011-7b/9a và 15 Can Chi Thiên Ân Q5 Việt p404–405](research/d4-q11-joined-tianen-necessary-negative.md). Single source compiler chỉ cho phép `KHONG_KHOP_DIEU_KIEN` khi **không có Thiên Ân**, khác trường hợp đã có Thiên Ân nhưng câu ghép vẫn UNKNOWN, không có Nghi. Snapshot 29/11/2026 **46/73** Q11 source-day complete (**41→44→46**), còn **11 nhóm/32 lá** UNKNOWN (**15/37→12/34→11/32**), **không mở Q10 (0/31)** hay ngày/giờ đề nghị; D4/D5 PARTIAL.

**D4 PC01 — CHẶN NÊN GHÉP THEO NHÓM NGUỒN Q11 §§9/46 (01/12/2026):** [Một source compiler với Q6 hai Mã, Q5 ba yếu tố và Q4 Trực Khai](research/d4-q11-joined-right-group-negative.md). Chỉ phủ định **cả nhóm B** khi tất cả thành phần chắc chắn vắng, giữ UNKNOWN trên Jie và khi nhóm có thành phần, không suy Q10 Nên. Snapshot 29/11/2026: **47/73** Q11 source-day complete, **9 nhóm/30 lá** UNKNOWN (trước PR #379: 46/73, 11 nhóm/32 lá). Q10 **0/31** full-day oracle; D4/D5 PARTIAL, không kết luận ngày/giờ.

**D4 PC01 — PHỦ ĐỊNH NGHI CON Q11 §8 (01/12/2026):** [Kiểm độc lập Q5 Quan/Thủ/Tướng hiệu đính và phạm vi `止宜襲爵受封` của Q11](research/d4-q11-scoped-official-negative.md), dùng cùng phép Q5 source validator và một Q11 compiler, 720 Can Chi-tháng/365 ngày/Jie×3 múi giờ/29 tra hai chiều/anti-tamper. Chỉ chứng Nghi riêng việc con **sai khi cả ba ngày Q5 không khớp**; không gắn Nghi chung. Snapshot 29/11/2026 **48/73** source-day complete, **8 nhóm/29 lá** UNKNOWN (47/73, 9/30 trước đó); Q10 **0/31** và D4/D5 PARTIAL, không chọn ngày/giờ.

**D4 PC01 — Q4 KHÔNG TRÙNG KIẾN/TRỪ PHỦ ĐỊNH Q11 兵福/兵寶 (01/12/2026):** [Hai chứng bản Hán–Việt và 4.320 phép đối chiếu vị trí trong cùng chứng thư 73 mục](research/d4-q11-military-q4-source-negative.md). Chỉ phủ định 6 Nghi nguồn §20–22 ở ngày không có vị trí Q4 tương ứng, giữ UNKNOWN trên ngày giao Jie hoặc có Trực đúng, tuyệt đối không phát Nghi xuất quân. Ngày mẫu 29/11/2026 **51/73** source-day predicates (**48→51**), **6 nhóm/23 lá** UNKNOWN (**8/29→6/23**), **Q10 0/31**, D4/D5 PARTIAL.

**D4 PC01 — §33 KỊ PHỤC XÃ: ÂM TÍNH NGOÀI VÙNG Q12 (01/12/2026):** [Nguyên bản Việt Quyển 12 in870/PDF877, Hán WYG_012-10b và tình trạng hai ngày Mậu gần Xuân phân](research/d4-q11-q12-fu-she-source-exclusion.md). Giữ nguyên production Tam Phục/Hai Xã và bảng Q12 shadow; chỉ dùng solar terms từ **cùng Q1 calendar** để dựng siêu khoảng loại trừ rất rộng, không oracle dương tính hay ngày tốt. Ngày mẫu 29/11/2026 **52/73** Q11 source-day complete (**51→52**), còn **5 nhóm/22 lá** UNKNOWN (**6/23→5/22**); Q10 **0/31**, D4/D5 PARTIAL.

**D4 PC01 — Q10/Q11 §36 `朔弦望` ÂM TÍNH CHỈ XA PHA TRĂNG (01/12/2026):** [Hai chứng bản và giới hạn lịch thiên văn cùng nguồn](research/d4-q11-q10-lunar-phase-necessary-negative.md). Không biến `十五日` thành `朔弦望`; lấy đủ 0/90/180/270° từ **cùng ephemeris**, giữ UNKNOWN trong cửa sổ quá rộng ±3 ngày mỗi pha, chỉ ngoài toàn bộ mới chứng âm tính; không một Ji-positive/permission mới. Năm ngoài 1900–2100 giữ UNKNOWN. Ngày 29/02/2028 Q11 predicates **51→52/73**, ngày 29/11/2026 giữ **52/73**, **5 nhóm/22 lá** UNKNOWN; Q10 **0/31** và D4/D5 PARTIAL.

**D4 PC01 — Q5 MẪU THƯƠNG ĐIỀU KIỆN CẦN ÂM TÍNH (01/12/2026):** [Nguồn Hán–Việt hai tập Chi mùa và `巳午` sau Thổ Vượng, 2.880 đối chiếu tháng×CanChi×4 mục](research/d4-q11-q5-mau-thuong-union-necessary-negative.md). Cùng compiler 73 mục, cùng factor pass, không engine/vertical mới. Mệnh đề `母倉` nguyên Q11 §§53/68/69/70 chỉ FALSE khi ngoài **cả hai** tập, không dương tính khi trùng; ranh `土王後` vẫn chưa có oracle. Snapshot 29/11/2026 **55/73** Q11 source predicates (**52→55**), **4 nhóm/18 lá** UNKNOWN (**5/22→4/18**); Q10 **0/31**, D4/D5 PARTIAL.

**D4/PC01 Q6/Q9 THƯỢNG SÓC / `上朔` NGÀY THEO 10 CAN NĂM (01/12/2026):** [Hai trang Việt Q6 và bản Hán Q6/Q9/Q10/Q11 đã ghim](research/d4-q11-q6-q9-shangshuo-year-source-operand.md). Mã chỉ nối toán hạng chứng thư Q9 vào **một bundle Q10/Q11** và liên thông Q10 PC12; theo Can năm lịch Lập Xuân **CHỈ THÁNG 3–12**; **TOÀN THÁNG 1–2 UNKNOWN** vì Q6/Q9 không chốt mốc đổi Can năm, không đếm nhầm ngày 01/01 hoặc Tết âm. Bảng 10×60, 365+366 ngày, 12 năm Lập Xuân×3 IANA, 29 ngày và chống giả chứng thư. **Q11 §2 phụ chú có chữ `等日` vẫn UNKNOWN**, không nâng 55/73 mẫu, Q10 **0/31**, D4/D5 PARTIAL.

**D4/PC01 Q5/Q9 `無禄` VÔ LỘC — CHỈ PHỦ ĐỊNH NGOÀI 10 CẶP CAN CHI GỐC (01/12/2026):** [Đọc lại ảnh T1 Quyển 5 in455–456/PDF462–463 và Hán Q5 WYG_005-54b..55b, Q9 WYG_009-33a, Q10 WYG_010-67a..68b và Q11 §2 WYG_011-6b](research/d4-q11-q5-q9-vo-loc-ten-candidate-necessary-negative.md). Ngày ngoài 10 cặp Vô Lộc nguyên thư mới được nguồn **KHONG_KHOP**; ngày thuộc 10 cặp vẫn UNKNOWN vì phép điền thực theo Đức/năm/tháng/trung khí chưa đủ, kể cả Quý Hợi không nâng verdict. Cùng PC12 bên cạnh Thượng Sóc, một factor pass/ngày, bảo vệ cổng Q10; ngày mẫu Q11 vẫn **55/73**, 4 nhóm/18 lá UNKNOWN, Q10 **0/31**, D4/D5 PARTIAL.

**D4/PC01 — Q6/Q9 HUYẾT KỊ NGUỒN ĐƯỢC KHÓA VỊ TRÍ (01/12/2026):** [Chứng thư Việt/Hán bảng `Tục thế – Huyết kị` và Q10 `血忌忌針刺`](research/d4-q11-huyet-ki-q6-q9-original-alias-position.md). §38 gốc Q11 `忌血支血忌` giờ có hai điều kiện nguồn FALSE/TRUE trên ngày ổn định; trên ngày Jie chuyển tháng UNKNOWN, không nhân bản positive factor Tục Thế, không thêm vertical, không tăng factor pass. Ngày mẫu nguồn **56/73**, **3 nhóm/17 leaf** còn UNKNOWN, Q10 **0/31** phép cân/ngoại lệ nguyên thư, D4/D5 PARTIAL, chưa chọn ngày/giờ.

**Q12 `三伏` MỐC BẮT ĐẦU — NỘI BỘ NGUỒN, KHÔNG NHẬP KỊ Q11 (01/12/2026):** [Hai chứng bản T1 in870/PDF877 và Hán WYG_012-10b](research/d4-q12-three-fu-original-onsets-no-ji.md). Tách riêng ba khởi điểm Canh thứ 3/4 kể từ Hạ chí và Canh đầu kể từ Lập thu; phép đếm **có ngày chứa tiết khi ngày ấy Canh**, dùng lịch chung, không từ production Vô Lộc/Phục Xã lấy expected. Chứng thư có `duocPhepNhapKyQ11=false` và `duocKetLuanNgay=false`, bảo vệ mã nguồn/ngày/năm+múi giờ từ request độc lập, không suy thời lượng Phục hoặc giải Hai Xã gần Mậu. D4/D5 vẫn PARTIAL: Q11 mẫu **56/73**, Q10 **0/31**, không chọn ngày/giờ.

**D4/Q10 MẪU THƯƠNG: LỜI BÌNH PHÂN BẬC TƯƠNG ĐỐI, KHÔNG PHÁN NGÀY (02/12/2026):** [Trực tiếp Việt T1 tr.in771–772/PDF778–779; Hán Q10 WYG_010-10b..11a/Q5 WYG_005-26b](research/d4-q10-mau-thuong-relative-strength-bilingual-glyph-conflict.md). Thứ tự nguồn Hợi>Tý (Xuân), Dần>Mão (Hạ), Thân>Dậu (Đông), mùa Thu UNKNOWN, giao Jie UNKNOWN. Hán Q10 己午 khác Hán Q5 巳午 và Việt Tị Ngọ, giữ dị bản. Truyền qua Q10/Q11 duy nhất, chi tiết nguồn 4 mục Q11 + Nest HTTP + Web fail-closed; không cho phép kết luận Yi/Ji, Q10 0/31, #377/#388 OPEN.

**D4/Q12 BẢO TOÀN HAI CÁCH ĐỌC CHÚ THÍCH NĂM NGÀY (02/12/2026):** [Việt Tập I p870/PDF877, Hán WYG_012-10b](research/d4-q12-hai-xa-chu-thich-nam-ngay-hai-cach-doc.md): shadow Q12 độc lập giữ Mậu gần hai phân, thêm Mậu trong ±5 ngày Lập xuân / 0..5 sau Lập thu và đối chiếu Mậu thứ năm legacy **chỉ là giả thuyết**. 201 năm 1900–2100 ×3 IANA: mọi ứng viên vẫn UNKNOWN ở Q11 §33, chống giả nguồn; không đổi factor, Kị, ngày tốt; #395 OPEN, Q10 0/31.

**D4/PC01 — SỬA GUARD PHỦ ĐỊNH PHỤC/XÃ Q12 TỪ CHÚ THÍCH VIỆT (01/12/2026):** [Nguyên ảnh Việt Tập I in870/PDF877 và Hán Q12 WYG_012-10b](research/d4-q12-two-she-viet-editorial-alternative-negative-guard.md). Nguồn Việt có **ngoặc chú thích** Mậu quanh Lập xuân/Lập thu và “Cần khảo cứu thêm”; bản Hán chính văn chỉ Mậu gần Xuân/Thu phân. Nới **UNKNOWN** thêm ±8 ngày mỗi Lập để không loại Phục/Xã sai trên ngày 04/02/2026; không hề thêm ngày Kị tích cực, không sửa Hai Xã legacy hoặc phép cân Q10, một factor pass/ngày, guards và mutation. Q11 73/73 **văn bản**; mẫu **56/73 ngày nguồn**, **3 nhóm/17 lá**, Q10 **0/31 full-day**, D4/D5 PARTIAL, không tuyển trạch.

**D4/PC01 — Q20–Q31 12 ĐẦU THÁNG (01/12/2026):** [Chứng bốn dòng `土王用事後` ở tháng 3/6/9/12, kiểm ảnh Việt Tập II p367/451/535/622 và Hán WYG_021/024/027/030](research/d4-q20-q31-four-after-earth-month-headers-book-only.md). Giữ đúng sai khác Hán tháng 9 **己午** / Việt Tị Ngọ, không tự suy mốc `後`, không lấy thiếu ghi chú tám tháng làm ngày hết Kị. Đưa nguồn header theo chi tháng/khóa Jie vào cùng day bundle và independent consistency, **15 Kị Q11 vẫn UNKNOWN**, không có phép cân Q10. Q11 **73/73 văn bản**, mẫu **56/73 các mục có đủ phép nguồn ngày**, Q10 **0/31 full-day**, D4/D5 PARTIAL.

**ĐÍNH CHÍNH KIỂM ẢNH VIỆT CHÍNH XÁC 01/12/2026 (phân biệt với ghi chú lịch sử ở trên):** Trong 4 đầu tháng Việt T2 Q22/Q25/Q28/Q31, **chỉ tháng 3 và tháng 6** in dòng "Ngày Tị Ngọ thêm Mẫu thương". **Tháng 9 in535/PDF538 và tháng chạp in622/PDF625 không in dòng Mẫu Thương** dù Hán WYG_027-2a và WYG_030-2b có **添母倉**. Bản Hán tháng 9 lại ghi **己午** khác ba Hán còn lại **巳午**; Việt tháng 9 **không có "Tị Ngọ" để so glyph từng chữ**. Dữ liệu nguồn phân biệt trường Việt null và hai mã sai khác riêng, không bịa ngày Nghi/Kị. [Chứng bản/ảnh trang gốc và phép kiểm](research/d4-q20-q31-four-after-earth-month-headers-book-only.md).

**D8 — SOURCE TRANSPARENCY Q20–Q31 (01/12/2026):** [GET /book/volumes/11/day-source-evidence và Web Q11 hiển thị nguyên sự có/không dòng tháng](research/d8-q20-q31-four-month-public-source-discrepancy.md). Bốn tháng có dòng Thổ Vượng hậu ở Hán, nhưng Việt tháng 9/12 chỉ có câu Kị tu tạo/động thổ, KHÔNG có Mẫu Thương; Hán tháng 9 viết 己午. Server đảm bảo lịch ngày/Jie, client kiểm chính xác source page/glyph/omission + luôn false; không nâng 15 câu 土王用事後, Q11 73/73 văn bản, ngày mẫu 56/73 source, Q10 0/31.

**D2 SOURCE STARTUP GUARD Q20–31 (sau merge PR #376, 01/12/2026):** [Thêm kiểm bản gốc Hán/Việt tại Nest boot và sourceRegistryRevision, có bốn Nguyệt biểu Q22/25/28/31](research/d2-q20-q31-four-after-earth-month-headings.md). Khóa riêng việc Việt **không có** dòng Mẫu Thương tháng 9/Chạp và Hán Q28 **己午** khác ba Hán dùng **巳午**. Kết quả chỉ kiểm tính nhất quán nguồn khi khởi động, không phải oracle Kị ngày: 15 mệnh đề `土王用事後` Q11 vẫn UNKNOWN, Q10 0/31.

**02/12/2026 — Q10 PC31 source-only CAN CHI NECESSARY NEGATIVE:** [Hai chứng bản, nguyên chữ WYG_010-77a](research/d4-q10-pc31-day-can-chi-necessary-negative-bilingual.md) chứng minh ngoài sáu Can Chi Hán thì không thể khớp ngoại lệ tháng–ngày, bảy cặp Việt thiếu Mậu Thân được giữ riêng. Bộ 12×60, 731 ngày, 12 Jie×3 múi giờ, 29 tra Q11 hai chiều và anti-forgery không cấp Kị hay phép cân. D5/Q10 0/31 vẫn PARTIAL, #388 mở; Q11 56/73 mẫu. Không gọi ngày tốt.

**02/12/2026 — Q6/Q9 上朔 HAI KHẢ NĂNG CAN NĂM LIỀN KỀ, CHỈ COUNTERFACTUAL:** [Q6 Việt in556/PDF563 THƯỢNG SÓC được mở trực tiếp, Hán WYG_006-70b..71a, Q9 WYG_009-33a..33b](research/d4-q6-q9-shangshuo-year-stem-epoch-counterfactual.md). Kernel Q10/Q11 một lượt thêm nguồn giả thuyết tháng 1–2 và independent consistency, đánh dấu ngày hai giả thuyết cho kết quả khác biệt nhưng giữ kết quả nguyên thư UNKNOWN mọi Jan–Feb. Kiểm 201 năm×3 IANA, 731 ngày, 12 LapXuan×3 và 29 query/factor pass; không dùng suy luận để giải #390, chưa có Q10 full-day, D4/D5 PARTIAL.

**02/12/2026 — PC31 Q5 Thiên Đức Hợp bốn tháng trọng:** [Nguồn Q5 Việt T1 in398–399/PDF405–406, Hán WYG_005-12b–13a](research/d4-q10-pc31-q5-directional-cells-unknown-shared-bundle.md). Nâng độ chính xác từ falsely FALSE thành UNKNOWN với 240/720 source-day month×CanChi ở Mão/Ngọ/Dậu/Tý. Gắn cả bốn Q5 source operands vào một Q10/Q11 bundle với 1 factor pass, source-consistency anti-tamper, test 365 ngày 2026, Jie ×3 và 29 ngày nguồn. Không cấp quyền miễn Kị, #388/Q10 0/31 full-day; #377/#390/#395 mở.

**02/12/2026 — D8 Q10 PC31/Q5 public same-day source panel:** [Q5 Việt in398–399/PDF405–406, Hán WYG_005-12b–13a; Q10 WYG_010-77a](research/d8-q10-pc31-q5-four-source-factors-public-day-replay.md). Reader GET /book/volumes/11/day-source-evidence trả bốn chứng thư Q5 riêng cùng ngày/múi giờ từ one-factor kernel. Web kiểm bốn nguồn Hán–Việt, ngăn sai Can-ngày quẻ/giả kết luận; component phân biệt thần sát trùng vị trí nguồn với quyền Nên/Kị chưa có. Kiểm 24 ngày×3 vùng IANA, 36 Jie, 29 ngày tra hai chiều và HTTP thật. Source-only; Q10 0/31 full-day, #388/#377/#390/#395 vẫn OPEN.

**02/12/2026 — D5/J1↔J2↔D8 GIỮ ĐÚNG NGÀY TỪ LỊCH SANG SOURCE READER:** [Deep links ngày gốc được validate, form Q11 chỉ prefill, không auto-fetch, và cổng hủy source HTTP cũ](research/d5-j1-calendar-source-day-deeplink-stale-response-guard.md). Sửa lỗi J1 bỏ mất ngày đã chọn khi chuyển luồng; sửa lỗi đổi ngày/mục lúc HTTP cũ đang chạy khiến chứng cứ nguồn ngày/mục cũ có thể hiển thị nhầm. Hồi quy ngày nhuận 2028-02-29, 73 IDs, URL giả và response muộn không tôn trọng abort. Không thêm engine hay phán ngày; D5/D4 still PARTIAL, Q10 0/31 full-day, #388/#377/#390/#395 OPEN.

**02/12/2026 — D5 J2↔D8↔J1 HAI CHIỀU VỚI ĐÚNG NGÀY & MỤC Q11:** [Tra một tháng và 366 ngày qua trang đều có link chứng thư D8 gắn ngày của từng hàng + canonical 73 mã nguồn](research/d5-j2-d8-j1-exact-source-day-section-roundtrip.md). Từ D8 quay về J1 ngày đó hoặc J2 với cùng ngày và cùng việc đã chọn (nếu có). Kiểm ngày nhuận, ranh năm, mã Q11 giả và injection, source-only, không thêm engine hay quyền Nên/Kị. D5/D4 vẫn PARTIAL vì Q10 full-day 0/31.

**02/12/2026 — D4 Q10 PC08/09/11 NGUYÊN HÁN THEO VIỆC CON:** [Việt T1 in835/PDF842, Hán WYG_010-74a/74b, Q11 §19/22/34/56](research/d4-q10-pc08-pc09-pc11-exact-han-subactivity-operation-source.md). Năm chứng thư thao tác có phạm vi Q11 riêng, giữ 夘/卯; source-consistency dùng chính Q10/Q11 bundle để kiểm đúng chữ, không thêm factor pass. Khóa 18 đích PC02/03/06/07/10/13/14 trong 511 phép thử, ngăn mượn chữ sai việc. Không cho lược Nên hoặc phán ngày, Q10 0/31 full-day, #388/#377/#390/#395 OPEN.

**02/12/2026 — D4 Q12/Hai Xã phủ định nguồn Q11 §33 theo điều kiện cần Can Mậu:** [Đọc trực tiếp Việt T1 in870/PDF877 và Q11 in853/PDF860, Hán Q12 WYG_012-10b](research/d4-q12-she-mau-stem-necessary-negative-q11-section-33.md). Chính văn hai Phân và chú thích hai Lập khác nhau nhưng đều cần Mậu. Ngoài kỳ Phục nếu không mang Mậu, chứng nhận Kị 伏社 KHONG_KHOP ngay cả trong cửa sổ tranh chấp (Xuân phân 20/03/2026 Can Quý). Các ngày có thể là Phục và ứng viên Mậu vẫn UNKNOWN. 12.060 kiểm tra nhiều năm/múi giờ, 731 ngày 2026+2028, chống giả, cùng một kernel Q10/Q11 và một factor pass. Không phát kết quả chọn ngày; Q10 0/31, #395/#388/#377/#390 OPEN.

**02/12/2026 — D4 Q10 PC28 bốn nguyên liệu Q5/Q11 có phủ định cần thiết:** [Việt nguồn Q5 in439–440, Q10 in837; Hán WYG_005-42a/b, WYG_010-76b và Q11 §71/72/73](research/d4-q10-pc28-q5-necessary-source-negatives-four-factors.md). Tứ Kị mọi mùa chỉ Chi Tý; Tứ Cùng mọi mùa chỉ Chi Hợi; nếu không có hai Chi thì phủ định nguyên liệu khoản 28 ngay cả giao tiết. Ô Phệ/Ô Phệ Đối hai Nghi gốc riêng, chỉ phủ định khi cả hai đều không khớp. Không suy AND/OR, không tăng Nên hoặc giảm Kị, không thêm factor; Q10 full-day vẫn 0/31, #388/#377/#390/#395 OPEN.

**02/12/2026 — D4 Q12 三伏 biên dưới source-negative Q11 §33:** [Việt T1 in870/PDF877; Hán WYG_012-10b](research/d4-q12-sanfu-third-geng-earliest-onset-negative-q11-33.md). Sơ Phục không thể bắt đầu trước ngày Canh thứ ba tính gồm Hạ chí nếu Canh. Thử ba mốc Hạ chí−1/0/+1 và giữ một ngày bảo thủ trước Canh sớm nhất; chứng phủ định trước ranh này, tuyệt đối không đoán độ dài các kỳ Phục hoặc xác nhận Kị ngày. 1.809 ứng viên 201 năm×3 múi giờ, 731 ngày 2026/2028 và anti-forgery, không thêm factor. Q10 0/31, #395/#388/#377/#390 OPEN.

**02/12/2026 — D4 Q6/Q9 上朔 điều kiện cần xét cả mười Can năm, không giả mốc năm:** [Hán Q6 WYG_006-70b/71a, Q9 WYG_009-33a/b, Việt T1 in556–557/PDF563–564](research/d4-q6-q9-shangshuo-universal-ten-year-stem-day-pair-negative.md). Mười Can năm gốc ánh xạ mười cặp Can Chi ngày phân biệt trong chu kỳ 60; 50/60 (600/720 tháng×CanChi) an toàn âm tính dù chưa giải mốc năm Lập Xuân/Tết âm tháng 1–2. Ghi chú Q11 §2 có 等日 vẫn UNKNOWN; cờ năm/Phô chú không được mở. Cùng nguồn ngày, một lượt factor, chống giả; #390/#388/#377/#395 vẫn OPEN.

**02/12/2026 — D4 Q10 sáu đẳng loại trừ theo Trực Kiến/Phá, không phân đẳng ngày:** [Hán Q10 WYG_010-33b..34a, chữ `除建破等日...專忌...外餘分為六等`, và Trực Q4](research/d4-q10-six-grade-q4-kien-pha-explicit-exclusion-day-witness.md). Trực Kiến/Phá vào ngày KHÔNG đổi Chi tháng là chứng cứ ngày đó **ngoài** phép sáu đẳng chung; Trực khác hay giao tiết luôn UNKNOWN vì `等日`/Chuyên Kị chưa được khóa. 144 vị trí tháng–Chi, 731 ngày thật, 29 bundle nguồn một factor pass và chống giả. Vẫn Q10 **0/31** oracle toàn ngày, D4/D5 PARTIAL, bốn blocker #388/#377/#390/#395 vẫn OPEN; không chọn ngày/giờ.

**02/12/2026 — D4/Q10 `專忌` — hai ví dụ Chuyên Kị riêng phạm vi việc Hán gốc:** [WYG_010-27a Thổ Phủ 15 tên xây dựng; WYG_010-37b Huyết Chi chỉ 針刺; liên hệ lời sáu đẳng WYG_010-33b](research/d4-q10-two-explicit-special-taboo-scoped-han-examples.md). Hai ví dụ là chữ Hán original, không là danh sách đầy đủ 專忌 và không là oracle ngày. Thử byte SHA nguyên bản, 15+1 tên việc, 29 ngày một factor pass và chống giả. Chưa xác minh toàn bộ tên Chuyên Kị/Đức/ngoại lệ theo công việc; **Q10 0/31 oracle toàn ngày**, #388/#377/#390/#395 vẫn OPEN; không chọn ngày/giờ/hướng.

**02/12/2026 — D5 J1 lịch tháng tải lại cùng tháng:** [Sửa lỗi “Thử lại” giữ cảnh báo lỗi cũ trong lúc request mới đã chạy](research/d5-calendar-same-month-retry-pending-state.md). Định danh kết quả bằng cặp khóa tháng + số lần fetch, chỉ hiển thị ngày/lỗi nếu đúng request hiện tại; AbortController chống response cũ. 13/13 web test tập trung đạt, không đổi API, Can Chi, âm lịch, Trực hay các Nên/Kị chưa có phép cân. D5 gate vẫn **PARTIAL**, #388 Q10 0/31 và #377/#390/#395 OPEN.

**02/12/2026 — D8 Q10 sáu đẳng + 2 ví dụ `專忌` mở tại /tra-cuu:** [Nguồn Hán WYG_010-33b..34a/27a/37b và một GET chỉ-đọc từ chính PC01](research/d8-q10-six-grade-han-commentary-public-reader.md). Đọc 6 câu nguyên Hán và 15+1 tên việc Chuyên Kị, client kiểm 6 đẳng/2 nguồn và chặn dữ liệu giả cho ngày. Không nhập ngày, giờ, DOB, không cho phô chú; giữ riêng 31 khoản Q10 và sai khác Việt–Hán. **Q10 vẫn 0/31 full-day oracle, D5/D8 PARTIAL**, #377/#388/#390/#395 OPEN.
