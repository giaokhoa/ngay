# D1.1 / D1.2 — Registry nguồn chung của Hiệp Kỷ

**Status:** D1.1 **IMPLEMENTED (STRUCTURAL)**, D1.2 **PARTIAL (SCHEMA)** — 2026-11-29

**Quyết định:** [ADR 0014](../decisions/0014-product-first-complete-system.md);
[roadmap active](../implementation-roadmap.md);
[36 quyển và các phụ thuộc](../source-to-system-matrix.md).

## 1. Phần đã đưa vào code

| Phần                                         | File                                                  | Phạm vi thực sự                                                                                                   |
| -------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Identity của hai bản Việt exact              | `apps/api/src/sources/hiep-ky-registry.ts`            | 979/1001 trang PDF, SHA-256 exact; **không commit scan**                                                          |
| Mapping đủ 36 quyển → 12 nhóm của nguyên thư | `hiep-ky-registry.ts`                                 | Mỗi Q có đúng một nhóm; Q1–13 Tập I, Q14–36 Tập II; nhóm **không phải** các engine                                |
| Hán bản pin theo từng quyển                  | `hiep-ky-registry.ts` đọc `HAN_CORPUS_MANIFEST`       | Tái sử dụng 36 records đã có, **không nhân bản** status hoặc số file Hán                                          |
| Q14 Hán fallback                             | `hiep-ky-registry.ts` + tests                         | Q14 = Wikisource revision **627109**, Q15 là Kanripo `_014.txt`, Q33 `_032.txt`                                   |
| Typed provenance adapter                     | `traNguonHiepKy(ThamChieuNguon)`                      | Kiểm quyen, tập Việt, loaiNguon, trang; trả ID nguồn, pin revision và SHA, **không tự sửa nguồn sai**             |
| Canonical section ID + validation            | `hiep-ky-section.ts`                                  | `Q10:PHO_CHU`, `Q11:KHAI_THI`; nguồn trực tiếp, mối liên quan qua quyển, trạng thái kiểm chứng, Q35 discrepancy   |
| Tests                                        | `hiep-ky-registry.spec.ts`, `hiep-ky-section.spec.ts` | 18 test: registry, IDs, Q14, source mismatch, duplicate, missing link, oracle gating, legacy Q11 provenance shape |

**Sự khác biệt quan trọng:** `TrangThaiBaoPhuHan` hiện tại là trạng
thái **mức quyển** (`CHUA_IMPLEMENT / ORACLE_MOT_PHAN`). Trạng thái
`MucNguonHiepKy.trangThai` là **mức mục** (`DA_DINH_VI /
DA_DOI_CHIEU_VIET_HAN / DA_KHOA_NGU_NGHIA / DA_TEST_ORACLE /
BI_CHAN_NGUON`). Không nâng một mục lên `ORACLE_TESTED`
chỉ vì quyển đã có vài test.

`daXacMinh` trong `ThamChieuNguon` di sản chỉ được trả nguyên
dưới tên `daXacMinhTrongRuleCu`; **không được biến nó thành
chứng nhận oracle** trong mô hình mới. Muốn `DA_TEST_ORACLE` phải
gắn independent test ID, và khẳng định semantic source chỉ khi
đã kiểm tại mục tương ứng.

## 2. Các nguồn đã mở và fingerprint trong lượt thực hiện này

Hai PDF **đúng file upload vào Project** đã được kiểm lại trực tiếp
với SHA-256 và số trang:

| Bản Việt | Số trang PDF | SHA-256                                                            |
| -------- | -----------: | ------------------------------------------------------------------ |
| Tập I    |          979 | `60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d` |
| Tập II   |         1001 | `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c` |

Hán corpus dùng revision Kanripo/WYG
`8b5522eb0299afbd575f1cb556e972c71c40c42a`, nhưng **không
tự nhận có file Q14**: fallback pin Wikisource revision `627109`.
SHA-256 từng file/identity vẫn lấy từ `han-source-manifest.ts`,
không copy tay sang một registry mới. Xem
[source catalog](../source-catalog.md).

Không lấy hash của `.sources/hiep-ky-tap1-979.pdf` trên remote
vì nó là working repack không byte-identical với exact upload.

## 3. Những gì **chưa** hoàn thành trong D1

- **D1.1 còn lại**: áp source adapter vào toàn bộ Q10, factor
  and source citations, ngoài việc test với nguồn Q11 raw production;
  không sửa mọi rule ngay trong PR này.
- **D1.2 còn lại**: tạo corpus **các section có tên Hán–Việt thật**
  và alias/identity registry; hiện chỉ có **hợp đồng và validator**,
  chưa tuyên bố đã tạo 73 section hay số hóa đủ 36 quyển.
- **D1.3**: trích **từng điều `鋪註條例` Q10**, liên hệ với Q11
  và ngoại lệ, source-lock Việt/Hán, regression cho cross-actions.
  Đây là **bước tiếp theo**, không được nhảy sang viết Q11 mới.
- **D1.4**: Q36 rejected/negative rule registry.
- **D1.5–1.7**: role/spatial/time profile, outcome ba chiều,
  compile/validation bản quy tắc đã kiểm chứng; mới có validating
  section metadata chứ **chưa có compiler runtime**.
- Chưa sửa `evaluation.service.ts`, `home-page.tsx` hoặc bất cứ
  kết luận ngày nào; UI và behavior vẫn như trên `main` trước PR này.

## 4. Tại sao không số hóa mọi quyển cùng lúc

Q10 `鋪註條例` và Q11 `用事` dùng chung các identity và có quan hệ
chéo; Q33–34 còn cần loại ngữ cảnh hướng/người/giờ không có trong
mô hình lịch đơn thuần. Bởi vậy từng mục được nhận diện và kiểm chứng
độc lập, **nhưng** khi bật production phải qua dependencies của kernel
chung. Triết lý này theo:
[Tổng luận Tập I](t1-tong-luan-system-design.md) và
[ADR 0014](../decisions/0014-product-first-complete-system.md).

**Không lấy các test validator này làm lời khẳng định** Q10/Q11
phép luận đã hoàn chỉnh; chúng chỉ là cổng **cấu trúc nguồn**.
