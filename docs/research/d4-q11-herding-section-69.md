# D4 — Q11 §69 牧養 / Chăn thả gia súc, gia cầm: 13 Nghi, 13 Kị, Mẫu Thương UNKNOWN

**Nguồn đích:** Việt Tập I **p861 / PDF toàn tập p868**, cùng Hán Quyển 11 `KR3g0051_WYG_011-24b..25a` (mục mở đầu Hán 24b). Đã đọc trực tiếp ảnh trang Việt p861; câu Nghi và Kị có đủ, không gộp bớt thần sát gần đồng vị.

## Cặp Nghi/Kị Việt–Hán nguyên văn

- **13 Nghi:** `宜天徳月徳天徳合月徳合天赦母倉天願月恩四相時徳民日開日五富` — Thiên Đức, Nguyệt Đức, hai Đức Hợp, Thiên Xá, **Mẫu Thương**, Thiên Nguyện, Nguyệt Ân, Tứ Tướng, Thời Đức, Dân Nhật, Khai Nhật, Ngũ Phú.
- **13 Kị:** `忌月破平日死神劫煞災煞月煞月刑月害月厭大時天吏四廢五墓` — Nguyệt Phá, Trực Bình, Tử Thần, Kiếp/Tai/Nguyệt Sát, Nguyệt Hình/Hại/Yếm, Đại Thời, Thiên Lại, Tứ Phế, Ngũ Mộ.

Mục này dùng chính 26 legacy `CHAN_THA_GIA_SUC_GIA_CAM` rule, giữ hai bản chứng nguồn gốc Q11 của từng rule. **Tử Thần không được đồng nhất với Bình nhật** dù bảng gốc có thể cho cùng vị trí: giữ 2 Kị nguồn riêng, 2 cách nhận diện. Kị Ngũ Mộ dùng Q5 định nghĩa Can Chi theo Chi tháng, không suy từ Trực.

## Chứng nhận nguồn, nhưng chưa cho kết luận ngày

- Các bảng Q4/Q5/Q6/Q20 đã có chứng nguồn độc lập kiểm âm/dương: Trực Khai/Bình, Nguyệt Phá, Ngũ Mộ, Thiên Xá, Thiên Nguyện, Thiên/Nguyệt Đức, v.v.
- **Mẫu Thương 母倉 luôn là `CHUA_DU_CHUNG_CU`** cho phép đọc theo ngày. Q5 dùng chữ `土王後` (sau Thổ Vượng), nhưng legacy dùng cờ **đang Thổ Vượng**, chưa chứng minh trùng thời đoạn. Lỗi này còn ở Q11 §53, §70 và các mục tương ứng: phải giải ở Q1/Q5 trước khi admit. Không dùng `false` khi factor legacy vắng mặt.
- **Thiên Đức và Thiên Đức Hợp** không phải phép Can ngày trong 4 tháng Mão/Ngọ/Dậu/Tý vì là quẻ/phương theo nguồn Q5. Vì vậy trên ngày không giao tiết: có 1 nguồn UNKNOWN (Mẫu Thương) ở **480/720** tổ hợp và có 3 UNKNOWN ở **240/720** tổ hợp. **13 Kị** có phép kiểm nguồn ngày trên ngày tháng ổn định; nhưng không kết luận ngày Nghi/Kị từ đó.
- 12 giao tiết đổi Chi tháng × 3 IANA timezone: tất cả Nghi/Kị phụ thuộc tháng giữ UNKNOWN cho **toàn ngày dân sự**. Không làm 1 nguồn ngày giả từ kết quả giữa trưa.

## Code và kiểm thử

- Một entry §69 `RULE_GOC` trong `q11-original-section-closure.ts`, dùng cùng 13+13 code rules, chứng Hán WYG24b và Việt p861; thêm contract trong `q10-q11-source-consistency.ts`, không tạo engine hoạt động riêng.
- `q11-original-herding-section-69.spec.ts` kiểm 720 tổ hợp, 365 ngày 2026, 36 giao tiết ở 3 múi giờ và 29 truy vấn hai chiều với **một lượt tính yếu tố/ngày**. Test sai ref, thiếu/trùng nguồn, giả Mẫu Thương và giả kết luận nguồn đều phải fail closed.
- Audit rules đã có **không thay** vì đây là đóng mệnh đề nguyên thư, không nạp oracle mới. Chặn Mẫu Thương tại rule gốc vẫn được giữ.

**Mốc nếu merge sau §53:** **33/73 mục Q11 đủ trọn văn bản Việt–Hán**, **16/73** đủ phép nguồn phổ quát ngày không giao tiết và **10 mục có điều kiện** (không tăng). Kiểm kê rule code **656 có nguồn / 646 có phép đọc / 109 ngoài gốc / 10 thiếu phép đọc, trên 765**. Quyển 10 **0/31 full-day**; không chọn ngày.
