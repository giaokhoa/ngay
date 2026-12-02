# A5 — Dossier oracle độc lập Q10/Q11 (issue #444)

**Tình trạng: PARTIAL / BLOCKED, tài liệu đối chứng và đặc tả QA; không phải chứng chỉ chọn ngày.**
Ngày lập: 02/12/2026. A5 chỉ sở hữu nghiên cứu, fixture và kiểm tra; A1–A4 sở hữu triển khai tương ứng. Không lấy output evaluator, fixtures của agent khác hay snapshot 56/73 làm expected cát/hung.

## 1. Truy vết chứng bản đã trực tiếp mở

- **Việt Tập I canonical:** 979 trang PDF; SHA-256 `60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d`. Đã kiểm fingerprint trực tiếp từ PDF đính kèm cuộc trò chuyện, đọc ảnh trang trong phiên này (không phải đường dẫn trên máy remote). Trang **in 83/PDF 84**, **in 835/PDF 842**, **in 844/PDF 851**, **in 853/PDF 860**, **in 858/PDF 865**, **in 861/PDF 868**.
- **Việt Tập II canonical:** 1001 trang PDF; SHA-256 `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c`. Đã kiểm fingerprint; **không tuyên bố đã đối chiếu câu Q10/11 ở Tập II** (các đoạn đang xét ở Tập I).
- **Hán Q10:** `apps/api/src/sources/source-archive/KR3g0051_010.txt`, SHA-256 thực đọc `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`, Kanripo corpus revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`. Đã trực tiếp mở các folio WYG_010-69a, 70b–71b, 73b–74a, 76a; không thay file Hán bằng chú giải production.
- **Hán Q11:** `apps/api/src/sources/source-archive/KR3g0051_011.txt`, SHA-256 thực đọc `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, cùng revision Kanripo. Đã trực tiếp mở WYG_011-6a..6b, 16a..16b, 17b..18b, 21b..24a và vị trí `土王用事後`. Chứng Hán là **transcription ghim** chứ không phải Hán scan do người dùng upload.
- Nguồn gốc của phần expected bên dưới là các câu **trực tiếp đọc trong hai chứng bản**. Mọi ngày dân sự chỉ là vector kiểm **contract**, không phải lịch cát hung in sẵn trong sách. Tài liệu `docs/research/` có thể hỗ trợ định vị nhưng **không được dùng thay lần đọc nguồn**.

## 2. Những oracle tối thiểu đã chứng từ văn bản (không phải oracle ngày)

| Case | Vị trí và mệnh đề đối chứng | Expected chứng được | Phản ví dụ cần bắt |
| --- | --- | --- | --- |
| A5-E01 | Việt I in83/PDF84: bốn lần 18 ngày **trước** bốn Lập; Q11 Hán WYG_011-17b/21b/24a, Việt I in858/PDF865 và in861/PDF868: **sau Thổ vượng dụng sự**, Hán `土王用事後` | Q1 `DURING` và Q11 `AFTER` **khác toán hạng**; chưa chứng mốc/ngoại lệ áp Kị theo từng ngày => `CHUA_DU_CHUNG_CU` | Đảo boolean `dangThoVuong` để phát ngay Q11 Kị TRUE hoặc FALSE |
| A5-E02 | Q11 §2 `祈福` Hán WYG_011-6a..6b: `(又忌禄空上朔等日/見鋪註條例餘倣此)`; Việt I in844/PDF851: phụ chú Lộc Không/Thượng Sóc và dẫn điều lệ | `等日` và dẫn Q10 **không mất**; 14 Kị gốc không tự cộng 5 Kị nguyên tử; mệnh đề phụ chú chưa đủ => `CHUA_DU_CHUNG_CU` | Chỉ tính Vô Lộc/Thượng Sóc rồi đánh dấu hết UNKNOWN, hoặc giả toàn câu là Kị gốc |
| A5-E03 | Q11 §36 `求醫療病` Hán WYG_011-16a..16b: `未日每月十五日朔弦望日`; Việt I in853/PDF860: “ngày Mùi. Mỗi tháng ngày 15, ngày Sóc, Huyền, Vọng” | `每月十五日` và `朔弦望日` là **hai điều kiện độc lập**; không có bảng ngày tốt; riêng mỗi điều kiện chưa chứng ngày giữ `CHUA_DU_CHUNG_CU` | Lấy ngày âm 15 làm TRUE cho pha Vọng, hoặc một pha Sóc làm TRUE cho ngày 15 |
| A5-E04 | Q10 `朔弦朢` Hán WYG_010-71a so với Q11 `朔弦望日` WYG_011-16b; Việt I in853/PDF860 | Giữ sai khác tự dạng `朢` / `望` trong provenance, không tự đồng nhất thành hai nguồn độc lập | Thay âm thầm tự dạng; cho một ngày có pha danh nghĩa làm Kị cuối |
| A5-E05 | Q10 PC01 Hán WYG_010-73b: `先依用事次第察其所宜忌之日` và `次按宜忌較量其吉凶之輕重以定去取`; Việt I in835/PDF842 | **Tra Q11 trước, cân cát/hung và ngoại lệ sau, mới phô chú**; hiện thiếu oracle cân cho ngày => chỉ `CHUA_KET_LUAN` | Một Kị Q11 tự biến cả ngày thành xấu/loại, hoặc chỉ Nghi mà phát Nên ngay |
| A5-E06 | Q10 WYG_010-73b..74a: `凡吉足勝凶…如遇徳猶忌之事則仍註忌`; `凡吉凶相抵不註宜亦不註忌…仍註忌`; Việt I in835/PDF842 | Gặp Đức vẫn Kị có thể **giữ Kị cả khi cát thắng hoặc hòa**; luật điều kiện này có bằng chứng, **không phải ngày cụ thể** | Xóa Chuyên Kị khi cát thắng, hoặc coi “hòa” đồng nghĩa KHÔNG_CHU dù có ngoại lệ |
| A5-E07 | Q10 Hán WYG_010-76a: `凡吉凶相抵不註忌開市立劵交易亦不註忌開倉庫出貨財如遇專忌之日則仍註忌` | **Chuyên Kị** không tự biến thành Kị mọi việc; áp đúng việc, đúng điều kiện, sau phép cân | Một Kị chuyên của hoạt động A loại luôn mọi hoạt động B |

**Giới hạn quan trọng:** Dossier chứng **ngữ nghĩa, thứ tự và điều kiện phải giữ UNKNOWN**; chưa có *independent civil-date truth table* cho ngày qua lịch pháp/tiết khí, toàn bộ Q10 PC01 hoặc các Kị sau Thổ vượng. Không có bất kỳ expected `NEN`, `KY`, `KHONG_CHU` hay `ngayDaDuocChon` theo ngày từ dossier này.

## 3. Ba loại case Q10 để bắt lỗi precedence (symbolic — KHÔNG PHẢI ngày tốt)

| Case | Typed premise đầu vào | Expected cấp điều lệ, chỉ khi tiền đề được chứng độc lập | Expected cấp ngày trước khi đủ Q10 |
| --- | --- | --- | --- |
| A5-Q10-01 “chỉ Nghi” | `coNenGoc=true, coKyGoc=false, canCatHung=CHUA_KHOA_PHEP_CAN` cho một Dụng sự cụ thể | Nghi gốc là **chứng cứ nguồn**, chưa phải chữ phô chú; vẫn phải qua PC01 và 31 khoản | `CHUA_DU_CHUNG_CU`, `duocKetLuanNgay=false` |
| A5-Q10-02 “Nghi+Kị” | `coNenGoc=true, coKyGoc=true, canCatHung=CAT_HUNG_CAN_BANG_KHONG_CHU` **giả định** | Nếu đã thật sự cân bằng và **không** `遇德猶忌`, PC05 không chú cả hai; nếu tiền đề chưa chứng, không gọi KHONG_CHU | `CHUA_DU_CHUNG_CU`, `duocKetLuanNgay=false` |
| A5-Q10-03 “Chuyên Kị” | `coNenGoc=true, coKyGoc=true, canCatHung=CAT_THANG_HUNG_THEO_NEN, kyChuyen=true` **giả định** | PC04/05 và PC26 nguồn Hán giữ Kị **trong phạm vi đúng việc/ngoại lệ**; không gộp mọi Kị thành chuyên | `CHUA_DU_CHUNG_CU`, `duocKetLuanNgay=false` |

Tất cả tiền đề symbolic là bài toán **phân biệt nhánh**, **không** được nhập như kết quả tính 2026 bất kỳ. Reviewer A4 phải đưa ít nhất 3 trường hợp ngày+việc+ngữ cảnh có proof Việt/Hán đầy đủ và anti-example; nếu không thì **BLOCKED**.

## 4. Ma trận ngày/tiết/vùng/ngữ cảnh để đối chiếu tương lai

- **Bốn mùa**: các *candidate windows*, không gán nhãn tiết khí từ danh sách cố định: `2026-02-02..2026-02-06` (Lập Xuân), `2026-05-03..2026-05-08` (Lập Hạ), `2026-08-05..2026-08-10` (Lập Thu), `2026-11-05..2026-11-10` (Lập Đông). Reviewer phải xác minh thời điểm chính xác từng tiết từ chứng cứ lịch pháp độc lập **trước** khi xếp BEFORE/DURING/AFTER; không suy ngày giao tiết từ tên window.
- **Ba IANA zones**: `Asia/Ho_Chi_Minh`, `Asia/Tokyo`, `America/Los_Angeles`. 4 windows × 3 zones = **12 cặp window–zone**; với từng window thử ngày trước/giao/sau xác minh độc lập và bảo đảm không có default timezone.
- **Ngày thường**: `2026-01-15`, `2026-05-20`, `2026-08-20`, `2026-11-29`; **leap-day**: `2028-02-29`. 5 ngày × 3 zones = **15 cặp date–zone**; *tất cả là input candidate*, không là oracle cát hung.
- **Nhiều việc**: `Q11:SECTION_02`, `Q11:SECTION_36`, `Q11:SECTION_55`, `Q11:SECTION_68`, `Q11:SECTION_71`; chọn tập khác nhau nhưng phải cùng ngày, zone, revision, nguyên văn, context. Bao gồm Q10 ba case phân biệt nêu trên.
- **Ngày giao tiết 04/02/2026** và **29/11/2026** chỉ giữ làm snapshot/regression 0/73 và 56/73 thuộc tree 29/11, **không** làm oracle ngày/tiết hoặc điều kiện nguồn ở tree mới.

**Parity bắt buộc:** với tuple `{ngayIso,zone,maMucNguon,context,sourceRevision}`, hướng ngày→việc và việc→ngày phải giữ cùng source certificate (ID, SHA, folio, trạng thái từng leaf, lý do UNKNOWN), cùng factor pass một lần **mỗi ngày**, cùng gate Q10. Hành trình đổi ngày, đổi zone, đổi việc hoặc đổi revision phải hủy chứng thư cũ. Không phép nào được trả `ngayDaDuocChon` khi Q10 chưa chứng.

## 5. Mutation / anti-tamper — yêu cầu reject, không tuyên bố đã chạy

| Mutation | Expected contract | Nơi cần chứng | Trạng thái |
| --- | --- | --- | --- |
| Đổi Q10 SHA/Hán folio hoặc Việt SHA/trang | REJECT (không chấp nhận nguồn giả) | source provenance + admission | NOT_RUN |
| Đổi ngày dân sự hoặc múi giờ mà giữ bundle | REJECT stale/mismatched bundle | Q10–Q11 source consistency + HTTP | NOT_RUN |
| Đổi Q11 §02 ↔ §36 hoặc thứ tự 73 mục | REJECT source identity mismatch | registry + Q10 readiness | NOT_RUN |
| `CHUA_DU_CHUNG_CU` → `KHOP_DIEU_KIEN` / `KHONG_KHOP_DIEU_KIEN` không chứng mới | REJECT forged leaf/certificate | từng proof source-day | NOT_RUN |
| `duocKetLuanNgay=false` → true, `duocPhepPhoChu=false` → true | REJECT forged publication permission | `selection-outcome.ts`, controller | NOT_RUN |
| Đổi §36 `十五日` ↔ `朔弦望日` hoặc Q10 `朢` ↔ Q11 `望` | REJECT source text/operand substitution | A3 dual-source proof | NOT_RUN |
| Đổi Q1 `DURING` → Q11 `AFTER` ở bất kỳ kỳ nào | REJECT fabricated Kị/absence | A1 grammar guard | NOT_RUN |
| Bỏ `等日`, `餘倣此`, Q10 reference khỏi §2 | REJECT incomplete marginal | A2 source contract | NOT_RUN |
| Chuyên Kị của việc A → mọi việc hoặc đảo `KY` ↔ `KHONG_CHU` | REJECT cross-activity/permitted verdict | A4 PC01 + public gate | NOT_RUN |
| Hướng ngày→việc khác hướng việc→ngày | REJECT parity + factor passes >1/ngày | J1/J2 HTTP + common bundle | NOT_RUN |

**Quy tắc QA:** lỗ hổng source/ngữ cảnh phải trả `CHUA_DU_CHUNG_CU` (hoặc outcome `CHUA_KET_LUAN`), không chấp nhận *absence as false*; mutation yêu cầu reject nhưng nếu contract chưa chứng hoặc không có API để làm thì ghi **BLOCKED**, không đánh dấu PASS.

## 6. Reviewer acceptance độc lập A1–A4 (02/12/2026)

| Cổng | ACCEPT chỉ khi | Hiện tại |
| --- | --- | --- |
| A1 (#440/PR #445) | đủ 15 § `40–44,46,55–58,60–62,68,71`, ranh `後` 4 tiết × 3 zone, source SHA/folio Việt–Hán, counterexample Q1 DURING, mutation | **BLOCKED** — chưa có oracle day/civil-boundary độc lập cho toàn bộ |
| A2 (#441/PR #446) | trọn §2 note `禄空上朔等日`, nối Q5/Q6/Q9/Q10 đúng năm/tiết/ngoại lệ, giữ `等日`, proof từng leaf, mutation | **BLOCKED** — `等日`/ngoại lệ chưa được chứng toàn câu |
| A3 (#442/PR #447) | §36 15 âm lịch tách 0°/90°/180°/270°, independent ephemeris và vùng IANA, Q10 `朢` ≠ Q11 `望`, giới hạn nguồn, mutation | **BLOCKED** — chưa có oracle dương tính theo ngày dân sự độc lập |
| A4 (#443/PR #448) | ít nhất 3 day+work+context thật (chỉ Nghi, Nghi+Kị, Chuyên Kị), 31 PC Q10, precedence và không phát verdict giả | **BLOCKED** — 0/31 full-day oracle; symbolic fixtures không đạt |
| A5 (#444/PR #449) | toàn bộ A1–A4 ACCEPT, fixture ngày/zone/đối chiếu, mutation/parity chạy và reviewer ký nghiệm thu | **BLOCKED** — chỉ dossier và yêu cầu, không tự đóng |

Để đổi **ACCEPT**, reviewer phải mở chứng bản, xác minh exact expected không import implementation, thực thi test được chủ repo cho phép trên **đúng tree cuối**, ghi commit SHA, kết quả từng mutation/parity và phản ví dụ. Mọi thứ chưa chạy vẫn là **NOT_RUN**; CI GitHub vẫn `disabled_manually`. PR A5 giữ **Draft**, issue #444 giữ **OPEN** đến khi reviewer nghiệm thu và PR merge riêng.
