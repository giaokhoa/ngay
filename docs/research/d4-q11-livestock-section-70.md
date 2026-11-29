# D4 — Q11 §70 納畜 / Nhận, nạp gia súc: 13 Nghi, 13 Kị; Mẫu Thương UNKNOWN

**Nguồn gốc đã đối chiếu:** Việt Tập I trang in **861–862** (PDF toàn tập **868–869**), và Hán `KR3g0051_WYG_011-25a` mục `納畜`. Dùng bản gốc nguyên văn, không dịch gộp tên thần sát hay tự đặt ngày.

## 13 Nghi và 13 Kị nguyên văn

- **Nghi (宜):** `宜天徳月徳天徳合月徳合天赦母倉天願民日三合收日六合五富天倉`. Tương ứng Thiên Đức, Nguyệt Đức, Thiên Đức Hợp, Nguyệt Đức Hợp, Thiên Xá, **Mẫu Thương**, Thiên Nguyện, Dân Nhật, Tam Hợp, **Thu nhật**, Lục Hợp, Ngũ Phú, Thiên Thương.
- **Kị (忌):** `忌月破平日死神劫煞災煞月煞月刑月害月厭大時天吏四廢五墓`. Nguyệt Phá, **Trực Bình**, Tử Thần, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Hại, Nguyệt Yếm, Đại Thời, Thiên Lại, Tứ Phế, Ngũ Mộ.

**Giữ riêng từng chữ gốc:** Thu nhật là **Nghi**, không phải Kị. Trực Bình và Tử Thần dù có quan hệ vị trí vẫn là **hai Kị** nguyên văn, không được cắt bỏ một mục. §70 khác §69 牧養 về phần Nghi: thay Nguyệt Ân, Tứ Tướng, Thời Đức, Trực Khai bằng Tam Hợp, Trực Thu, Lục Hợp, Thiên Thương; không sao chép Nghi §69 sang §70.

## Ranh giới chứng cứ nguồn và toàn ngày

- Dùng đúng **26 legacy rules** `NHAN_NAP_GIA_SUC`, đã có tham chiếu hai bản Q11. Không thêm rule, không tạo bộ đánh giá riêng và không thay đổi logic chọn ngày sản phẩm.
- **母倉 Mẫu Thương** là Nghi có chứng chữ Q11 nhưng **UNKNOWN theo ngày**. Q5 `土王後` / “sau Thổ Vượng” **khác** legacy flag “đang Thổ Vượng”; chưa khóa biên thời đoạn Q1/Q5. `CHUA_DU_CHUNG_CU` là trường hợp bắt buộc; không được đánh đồng với Kị hay dùng kết quả legacy làm phép chứng mới.
- Trong 4 tháng Mão/Ngọ/Dậu/Tý, **Thiên Đức / Thiên Đức Hợp** có quẻ/phương theo Q5 nên cũng UNKNOWN theo ngày; **240/720** cặp tháng–Can Chi có 3 Nghi UNKNOWN, **480/720** chỉ có Mẫu Thương UNKNOWN. Trên ngày không giao tiết, 13 Kị có kiểm nguồn âm/dương riêng; không đủ để kết luận ngày tốt/xấu.
- Ngày có **giao tiết đổi tháng**: các chứng cứ theo Chi tháng không thành mệnh đề toàn ngày; tất cả 13 Nghi và 13 Kị của mục này phải UNKNOWN cho cả ngày dân sự, không lấy giữa trưa thay thế.

## Triển khai và kiểm thử

- Hợp đồng nguyên văn `Q11:SECTION_70` trong cùng `q11-original-section-closure.ts`, nhúng 13+13 mệnh đề, kiểm đủ chữ Hán `WYG_011-25a`, Việt p861, đúng hai tham chiếu Q11, đúng 26 legacy rule. `q10-q11-source-consistency.ts` dùng cùng nguồn và một factor pass/ngày.
- `q11-original-livestock-section-70.spec.ts` độc lập kiểm **720 cặp tháng–Can Chi**, **365 ngày dân sự 2026**, **36 giao tiết qua 3 múi giờ IANA**, **29 tra cứu xuôi/ngược**, phép Trực Thu/Bình và ràng buộc UNKNOWN. Kiểm chống giả/thiếu/trùng rule, provenance và không được tự nâng chứng nhận ngày.
- Tăng số mục có full-text compiler source từ **33 → 34**. Những cờ `duocKetLuanNgay` vẫn false; các rule chưa có oracle được giữ nguyên, không “mượn” định nghĩa của thần khác.

**Sau khi PR tương ứng merge:** **34/73 Quyển 11 có đủ văn bản Việt–Hán**, **16/73** mục có mệnh đề nguồn đầy đủ phổ quát ngày không giao tiết và **10 mục có điều kiện** (không tăng); audit 765 rule cũ vẫn **656 nguồn gốc / 646 có phép đọc / 109 ngoài nguồn / 10 chưa phép đọc**. **Q10 = 0/31 full-day**. Không kết luận ngày Nên/Kị.
