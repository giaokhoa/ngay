# D4 — Nguyệt Phá 月破: cùng một chứng cứ Q4/Q10/Q20, không gộp ngoại lệ Nghi Kị

**Trạng thái:** source-only witness trong chỉ mục 73 mục Q11, **chưa** là phép Nghi Kị/phô chú sau cân Q10, không xác nhận toàn bộ mệnh đề Q11.

## Nguồn chính xác trong một tác phẩm

Cùng một _Hiệp Kỷ Biện Phương Thư_ nhưng các nguồn có **vai trò khác nhau**:

- Hán **Quyển 4** `WYG_004-26b` giải thích `月破者月建所衝之日也` — ngày Chi **đối xung Chi tháng**.
- **Quyển 20, Nguyệt biểu tháng Giêng**, bản Việt **Tập II trang in 311 (PDF trang 312)** ghi nguyên: `Nguyệt kiến tại Dần; Nguyệt phá tại Thân`. Hán Nguyệt biểu **`WYG_019-2a`** cũng ghi `月建在寅月破在申`; Nguyệt biểu những tháng sau luân chuyển đối xung.
- Hán **Quyển 10 `WYG_010-28b..30b`** có mục `月破(大耗)` với danh mục Kị, ngoại lệ `止不忌...` và điều kiện tổ hợp với Đức/Nguyệt Yếm/Tai Sát. **Sách không coi mọi mục gặp Nguyệt Phá có một Kị đồng nhất.** Một mệnh đề raw Q11 vẫn phải qua Q10 trước khi chú lịch.

`monthly-break-definition.ts` đã có **ba nguồn verified**: bản Việt T2 Q20 p311, Hán Q10 (identity và Nghi Kị), Hán Q20 (bảng tháng). Định nghĩa có vị trí **Trực Phá** (Q4). Chúng ta không đưa Nguyệt Phá vào allowlist 22 factor **thuần Q4**; đây là chứng cứ **liên quyển** riêng, không phải thần sát mới.

## Một nguồn chứng cứ, hai chiều tra cứu

`q20-cross-volume-monthly-break-proof.ts` đọc chính định nghĩa tháng có sẵn và vị trí Can Chi cùng ngày:

1. 12 Chi tháng ↔ Chi ngày đối xung bằng đối chiếu độc lập **12×12 bảng Nguyệt biểu**, kiểm với Thập nhị Trực Phá từ lịch Q4 và cùng `TinhYeuToNgayService`.
2. Bất nhất factor (thiếu/giả/trùng), ref không đúng gốc Việt–Hán Q10/Q20 hoặc sai tên `月破` không được nhận là chứng cứ đã khóa.
3. `q11-native-fact-witness.ts` chỉ gắn _một_ raw Q11 rule có source refs Việt–Hán Quyển 11 nếu đúng ngày. **23 rule gốc Q11 đang ở trong code** mở được phương pháp (385 → **408/624**); còn **216** rule code gốc Q11 chưa method. 35/73 mục Hán chưa crosswalk, 38 còn lại chưa source-complete.
4. Ngày có tiết **giao Chi tháng** chỉ dùng để đánh dấu chưa đủ chứng cứ **cả ngày**, không đưa witness Nguyệt Phá của chính ngọ thành ngày xấu. `q10-q11-source-consistency.ts` kiểm lại vị trí chứng cứ trên cùng lịch.
5. Hai phép chiếu tra ngày→việc, việc→ngày dùng **cùng** source bundle, cùng trace rule và 1 lượt tính thần sát mỗi ngày. Mọi record giữ `daKhoaToanBoMucQ11=false`.

## Kiểm thử và chặn kết luận

**8 tests mới** trong `q11-q20-monthly-break-witness.spec.ts`: Q20 Việt/Hán refs; 12×12 vị trí; kiểm kê; 365 ngày thực 2026; missing/duplicate/forged factor; 3 múi giờ ngày Lập Xuân; hai phép chiếu cùng trace/30 factor calls; bảo vệ định danh. Bảng oracle được **chép độc lập** vào test thay vì import bảng implementation.

**Chưa được phép** biến source-positive `NGUYET_PHA` thành ngày tuyệt đối cấm/chọn, không sửa source Q10/Phô chú/31 khoản, không thay `date-selection` production. Chú giải và ngoại lệ Quyển 10 cần oracle độc lập theo cấu trúc hệ thống [ADR 0013](../decisions/0013-book-led-core-flows.md), [ADR 0014](../decisions/0014-product-first-complete-system.md).

Xem [Q4 Trực-factors](d4-q11-q4-officer-factor-witness.md), [Q5 các họ Can Chi](d4-q11-q5-can-chi-families.md), [kiểm kê Q11](d4-q11-rule-implementation-coverage-audit.md), [Q10 clause matrix](d1-q10-pho-chu-clause-matrix.md).
