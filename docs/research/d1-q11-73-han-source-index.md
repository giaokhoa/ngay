# D1.3c / D8 — Q11 用事: danh mục máy 73 mục, kiểm mốc Hán từ nguồn gốc

**Trạng thái:** source-index hoàn chỉnh / 38 vertical migration markers / **không bật 73 rules**.
**Ngày đối chiếu:** 29/11/2026.

## 1. Phạm vi nguồn đã mở lại trực tiếp

- **Hán bản Kanripo WYG pinned:** `KR3g0051_011.txt`,
  commit `8b5522eb0299afbd575f1cb556e972c71c40c42a`,
  SHA-256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`.
  Đã xác minh checksum bằng `sha256sum`.
- **Quyển 11, 用事:** sau ba catalog 67/37/60 (có trùng),
  thân quyển mở 73 section từ `祭祀` (WYG_011-6a)
  đến `啓攢` (WYG_011-26a). Mỗi trang mở đầu được lấy từ
  **mốc `<pb:KR3g0051_WYG_011-...>` của Hán nguyên bản**,
  không suy từ các dòng inventory.
- **Việt exact Tập I:** đã mở lại **PDF 846 / trang in 839**,
  lời mở Q11 "Dụng sự" nói rõ _phô chú Vạn niên thư_ lấy **việc**
  làm kinh, thần làm vĩ, còn _tuyển chọn ngày giờ_ lấy thần làm
  mục, việc làm cương. Không đổi ý đó thành 73 nghiệp vụ ngang hàng.

Danh sách mới là **mục lục nguyên bản Hán**. Chỉ 9 mục có
canonical crosswalk Q10–Q11 và 38 mục có vertical di sản được gắn
identity liên hệ; không suy bản dịch Việt cho 64 mục ngoài crosswalk
hay tự tuyên bố chúng đã có phép chọn ngày.

## 2. Đã phát hiện/sửa 11 trang mở đầu Hán trước đây ghi lệch

| Q11 section | Tên Hán  | WYG được ghi trước | WYG mở đầu trực tiếp trong Hán |
| ----------- | -------- | ------------------ | ------------------------------ |
| 27          | 嫁娶     | 13a                | **14a**                        |
| 29          | 般移     | 14a                | **14b**                        |
| 32          | 解除     | 15b                | **15a**                        |
| 34          | 整容剃頭 | 16a                | **15b**                        |
| 36          | 求醫療病 | 16b                | **16a**                        |
| 41          | 修宮室   | 16a                | **17b**                        |
| 44          | 興造動土 | 17a                | **18a**                        |
| 51          | 開市     | 18b                | **20a**                        |
| 53          | 納財     | 21a                | **20b**                        |
| 68          | 栽種     | 24b                | **24a**                        |
| 71          | 破土     | 25b                | **25a**                        |

Lưu ý: các mốc trên là **trang đầu của mục**, không
phải mọi trang mà nội dung `宜/忌` của mục đi qua.
Nếu một ghi chú chỉ về phần thân nằm ở trang sau,
không dùng nó để thay anchor mở đầu.

Các mốc WYG được sửa trong
`docs/research/q11-full-inventory.md`.
Riêng 3 mục trong bảng 9-canonical links có source ref sai
(般移, 開市, 納財) được sửa ở
`hiep-ky-q10-q11-canonical.ts`.
Không sửa dữ kiện factor/ngày hoặc kết quả sản xuất
dựa trên việc hiệu đính anchor.

## 3. Kết cấu trong code

- `apps/api/src/sources/hiep-ky-q11-73-sections.ts`:
  **73 source section IDs** `Q11:SECTION_01..73`;
  giữ raw heading Hán và ghi chú alias; trang WYG mở đầu.
  Khóa phân biệt **source-section identity** với
  `Q11:KHAI_THI`, `Q11:AN_TANG`... (canonical activity
  crosswalk đã có).
- **38/73** được đánh dấu `coVerticalHienTai` và
  `maVerticalHienTai` từ inventory di sản có kiểm chứng;
  **35** vẫn là source-only. Đây không phải số lượng quy tắc
  chạy đúng Q10.
- `kiemTraDanhMuc73Q11()` kiểm số lượng, ID, thứ tự,
  38/35, tên Hán và 9 liên hệ canonical Q10 với
  trang nguồn chính xác; đã nối vào D1.7 source gate.
- `GET /book/volumes/11/sections` công khai
  trả 73 mục dưới dạng **mục lục nguồn**;
  không có bộ chấm điểm, ngày tốt/xấu hay dữ liệu riêng tư.
- `/tra-cuu` có phần mở rộng **73 mục Q11** trong card
  Dụng sự; có trang WYG và trạng thái source-only /
  vertical-di-sản, **không có 73 nút hành động**.
- Unit tests bao gồm danh mục Hán, 11 expected anchor
  độc lập, alias raw, 9 crosswalk, API HTTP và client
  nhận 73 entries đúng cấu trúc.

## 4. Chưa giải quyết

1. 73 mục Hán không đồng nghĩa 73 `DungSuId` có
   phép đánh giá hoàn chỉnh. Các mục gộp như `開渠穿井`,
   `補垣塞穴` chưa được phân nhánh điều kiện nguồn.
2. Chưa nhập đầy đủ bản Việt cho mỗi section;
   phần đối chiếu toàn văn từng mục còn phải tiếp tục.
3. Q10 phô chú 31 khoản chưa được khóa precedence
   và ngoại lệ đầy đủ; shadow proof vẫn
   **choPhepRuntime = false**.
4. Cổng nguồn `DA_TEST_ORACLE` không được nâng trạng thái
   chỉ vì đã sửa anchor hoặc có 73 mục máy.
5. Chưa chuyển luồng Chọn ngày legacy sang kernel chung.

**Đã nối bước theo một ledger nguồn:** [Toàn văn Hán Nên/Kị của 73 mục, giữ lời kết và sáu mục không có dòng Nên riêng](d1-q11-73-verbatim-han-clauses.md), đồng thời tra được Hán nguyên chữ không cần chọn ngày. Vẫn chưa đủ bản Việt từng mệnh đề và Q10.

**Bước nối tiếp:** làm D4 source-based precedence and independent
oracle fixtures; sử dụng `Q11:SECTION_XX` như nguồn tra cứu,
không lẫn với verdict hay menu.

Xem [ma trận Q10](d1-q10-pho-chu-clause-matrix.md),
[canonical subgraph](d1-q10-q11-canonical-links.md),
[roadmap](../implementation-roadmap.md).
