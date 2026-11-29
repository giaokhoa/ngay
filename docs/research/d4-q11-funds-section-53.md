# D4 — Q11 §53 納財 / Nạp tiền của: 12 Nghi và 16 Kị, Mẫu Thương UNKNOWN

**Đối chiếu Tập I, trang in 857–858 (PDF toàn tập trang 864–865) và Hán Q11 `KR3g0051_WYG_011-20b..21a`.** Bản Việt kết thúc 2 Nghi cuối ở đầu trang 858. Mục Hán mở đầu **20b**, không phải chỉ 21a: `docs/research/d1-q11-73-han-source-index.md` đã đính chính WYG 21a → 20b; WYG 21a vẫn chứa phần thân mục. Không tạo một phiên bản oracle/ngày riêng.

## Nguyên văn nguồn và điều kiện

- **Hán 12 Nghi:** `宜母倉天願月恩四相時徳民日三合滿日收日六合五富天倉`.
- **Hán 16 Kị:** `忌月破大耗平日劫煞災煞月煞月刑月害月厭大時天吏小耗四耗四廢四窮九空`.
- **Việt:** Mẫu Thương, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Dân Nhật, Tam Hợp, **Mãn, Thu**, Lục Hợp, Ngũ Phú, Thiên Thương; 16 Kị tương ứng Nguyệt Phá, Đại Hao, Bình, Kiếp, Tai, Nguyệt Sát/Hình/Hại/Yếm, Đại Thời, Thiên Lại, Tiểu Hao, Tứ Hao, Tứ Phế, Tứ Cùng, Cửu Không. Hai chứng bản khớp 12/16.

**Những âm tính cần giữ:** `收日` là **Nghi**, không được đảo thành Kị; `閉日` Bế và `五墓` Ngũ Mộ **không** xuất hiện trong 16 Kị gốc §53. Trường Tinh/Đoản Tinh (`長星/短星`) là nguồn bổ sung Quyển 10; không đưa hai tên đó vào baseline Q11 để đủ số Kị giả.

## Phạm vi tính được và phần phải UNKNOWN

Các điều kiện gắn Trực Q4, Nguyệt Phá Q20, các bảng Q5/Q6 (Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Dân Nhật, Tam/Lục Hợp, Ngũ Phú, Thiên Thương, Đại/Tiểu Hao, Tứ Hao/Phế/Cùng, Cửu Không, v.v.) dùng lại chung `q11-original-section-closure` và những oracle gốc độc lập đã có. Điều kiện có thể xác định cả **đúng/sai** trên ngày không giao tiết. Ngày giao tiết đổi tháng: mọi điều kiện phụ thuộc tháng phải UNKNOWN cho **toàn ngày dân sự**, không lấy giá trị giữa ngày làm phép kết luận.

**`母倉` — Mẫu Thương vẫn UNKNOWN trên mọi ngày**, dù legacy rule có thể tạo factor. Hán Q5 và Việt trang 415 ghi `土王後` / “sau Thổ Vượng” làm phát sinh ngày Tỵ, Ngọ; quy tắc legacy đang dùng cờ **đang Thổ Vượng**. Ranh giới Hán–Việt Q1/Q5 chưa xác định độc lập nên không được đồng nhất hai công thức. Xem `docs/research/d4-q4-yinyang-set-unread-source-gates.md`; không đổi cách tính, không gắn `coPhepDocNgay=true`, không xem vắng Mẫu Thương là phủ định Nghi. §53 **đủ toàn văn Việt–Hán nhưng chưa đủ mệnh đề nguồn theo ngày**.

## Code và kiểm chứng

- Đã thêm hợp đồng §53 `RULE_GOC`: đúng **28 điều kiện** trong `apps/api/src/evaluation/q11-original-section-closure.ts`, tái dùng 28 legacy rule `NAP_TAI` hiện có. Ref nguồn Hán sửa mốc **20b..21a** theo index gốc. Chứng nhận xác thực riêng tên Hán, câu Nghi/Kị, trang Việt và đúng hai nguồn Q11.
- `q10-q11-source-consistency.ts` có `QUY_TAC_NAP_TAI` theo cùng một bundle ngày để chống chứng nhận giả. `MAU_THUONG` trong source-clause compiler trả UNKNOWN, không bắt lỗi hay buộc giả giá trị, chỉ riêng yếu tố này được ngoại lệ hẹp trong compiler khi chưa đủ oracle.
- `q11-original-funds-section-53.spec.ts`: pin 12/16 và các âm tính, 12 tháng × 60 cặp Can Chi (**720**), **365** ngày 2026, **36** giao tiết ở 3 múi giờ IANA, **29** truy vấn xuôi/ngược và phép tính factor duy nhất/ngày. Test phá giả ref, nguồn Hán, quy tắc Nghi/Kị và thăng cấp kết luận phải fail closed.

**Mốc sau khi merge:** **32/73 mục Quyển 11 đủ văn bản Việt–Hán**, còn **16 mục** có mệnh đề nguồn đủ trên mọi ngày không giao tiết và **10 mục khác** đủ có điều kiện ở tám tháng. Kiểm kê 765 legacy rule **không thay** (656 đã chứng nguồn, 646 đã có phép đọc, 109 ngoài nguồn, 10 chưa có phép đọc gồm Mẫu Thương). **Quyển 10: 0/31 full-day. Không dùng để kết luận chọn ngày.**
