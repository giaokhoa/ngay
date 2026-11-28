# D1.4 — Q36 辨訛: registry phản biện và guard theo mệnh đề

**Status:** PARTIAL / SOURCE-LOCKED SUBSET (2026-11-29)

## 1. Mục tiêu

Quyển 36 là `辨訛` (Biện ngụy), sách nói rõ những ngụy thuyết của
thuật sĩ cần được **biện bác**, không phải danh sách thần sát hay công
thức để triển khai. Vì vậy hệ thống **không được tạo factor** từ
một heading của Q36; đồng thời **không** được cấm bừa mọi thứ chỉ vì
một thuật ngữ xuất hiện ở Q36.

## 2. Nguồn đã kiểm trực tiếp

**Việt Tập II exact:** Quyển 36, trang in **894** (PDF 897) là
lời mở; đầu mục “**Tháng đại lợi cho nam nữ kết hôn**” ở trang in
**895** (PDF 898), bác thuyết lấy tháng đại lợi làm cơ sở cấm/chọn
hợp hôn.

**Hán WYG pinned:** Q36 `KR3g0051_035.txt` SHA-256
`29d12ddcc928e0f7d696968ceea496eeb46750b963cf85cc67115c6ca37283bc`.
TOC `WYG_035-1b..3a` có 27 headings. Phần
`男女合婚大利月` mở tại `WYG_035-4a`, trực tiếp bác phép
lấy đại lợi nguyệt làm điều kiện hạn chế hôn nhân.

**Khác biệt thư mục đã xác minh trong nghiên cứu trước:**
Việt có **26 mục đánh số**, vì mục 17 ghép `章光` và
`五合五離`, tương ứng **2 headings** Hán.
Một typo TOC Việt gọi mục 24 là “Thiên đạo”, nhưng phần thân in
“**Lục đạo**” khớp `六道` Hán; đã có discrepancy
`Q36_LUC_DAO_TOC_THIEN_DAO`. Xem
[q36-full-inventory](q36-full-inventory.md).

## 3. Nội dung code

- `apps/api/src/sources/hiep-ky-q36-bien-nguy.ts`:
  `DE_MUC_BIEN_NGUY_Q36` có 27 headings, số mục Việt, WYG TOC
  và (nếu đã xác minh) mốc thân bài Hán. Mặc định
  `DA_DINH_VI` cho 26 headings chưa khóa nghĩa.
- **Duy nhất một mệnh đề đã khóa để cấm đưa vào rule:**
  `THANG_DAI_LOI_HOP_HON`, có exact source Việt/Hán
  `Q36:BIEN_NGUY_01`.
- `thamTraMenhDeTheoQ36(maMenhDe)` trả
  `BI_BAC_BO` hoặc `CHUA_CO_PHAN_BAC_DUOC_KHOA`.
  Vế sau **không phải** “được Q36 chấp nhận”; chỉ có nghĩa
  guard này chưa có bằng chứng từ chối.
- `kiemTraDanhMucBienNguyQ36()` và tests kiểm 27↔26,
  Lục đạo typo, claim ID, source anchors, và không blacklist
  các tên đang là yếu tố hợp lệ trong bối cảnh khác.

## 4. Trách nhiệm và giới hạn

**Q36 là negative evidence trên mệnh đề, không phải anti-factor
tên chữ.** Ví dụ `天狗` xuất hiện ở Q36 không thể suy rằng
mọi điều liên quan Thiên Cẩu ở Q10 phải bị xóa.
`五合五離` cũng có thể có nghĩa khác ở bộ máy niên/nguyệt.
Cần đọc đúng đoạn để biết tác phẩm thực sự bác **cách giải thích
hay phép làm** nào.

Chưa có integration vào runtime rule loader, vì hệ thống hiện
chưa có compiler D1.7. Guard này là **cổng domain có test**
để D1.7 gọi trước khi bật rule; không thay kết quả Nên/Kị
hiện tại. Chưa khóa 26 mệnh đề còn lại.

## 5. Bước kế tiếp

1. Tiếp tục Q36 từng mệnh đề có ảnh hưởng thật tới Q10/Q11/Q33,
   đọc Việt/Hán đúng đoạn; không ghi blacklist theo tên heading.
2. D1.5 context profiles cho người/giờ/phương và quy mô việc,
   tránh ép DOB mọi flow.
3. D1.6 Outcome có sự khác nhau giữa **cân bằng không chú**
   và **chưa đủ nguồn**, D1.7 validator kết hợp Q36.
4. Sau đó mới source-lock Q10 operation và merge vào evaluator.

Tham chiếu: [roadmap active](../implementation-roadmap.md),
[ma trận 36 quyển](../source-to-system-matrix.md),
[ADR 0014](../decisions/0014-product-first-complete-system.md).
