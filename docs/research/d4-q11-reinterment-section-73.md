# D4 — Quyển 11 §73 啓攢 (Cải táng — Khai toản): Ô Phệ Đối 11 Can Chi, Phục Nhật khác Trọng Nhật

**Nguồn trực tiếp kiểm tra 30/11/2026:** bản Việt Hiệp Kỷ Biện Phương Thư _Tập I trang in 862 = PDF scan p869_, ba mục **PHÁ VỠ ĐẤT**, **AN TÁNG**, **CẢI TÁNG (KHAI TOẢN)** được phân biệt thành các heading riêng. Hán bản Quyển 11 `KR3g0051_WYG_011-26a`, mục cuối **`啓攢`**. Không biến việc cải táng thành một biến thể của An Táng §72, và không nhập thêm Âm Phủ, Thổ Vượng từ §71.

## Nguyên văn Hán–Việt khóa toàn bộ 1 Nghi / 14 Kị

**Chính xác một Nghi** `宜鳴吠對` — **Ô Phệ Đối `鳴吠對`**. Không phải Ô Phệ `鳴吠` (nhóm riêng của §71 và §72) và không phải hai tên Nghi. Bảng **Q5 Việt T1 p470 / Hán Q5 起例・立成** có đúng **11 CanChi sửa theo Lập thành**:

- Bính Tý, Canh Tý, Nhâm Tý;
- Giáp Dần, Bính Dần, Canh Dần, Nhâm Dần;
- Ất Mão, Đinh Mão, Tân Mão, Quý Mão.

Không dùng các danh sách truyền cũ 10 ngày, không thêm Giáp Tý hay Giáp Ngọ; bảng `DINH_NGHIA_O_PHE_DOI` đã có Hán–Việt và oracle 11/60 độc lập trong `han-q5-oracle.spec.ts`. `chungNhanDungYeuToNguon` kiểm đủ 11 CanChi, hai refs Q5 và đối chiếu `factors.tinh(...)` đã tính, kể cả chứng minh âm tính (không phải “không báo tên thì coi như không có”). Chỉ mở phép đọc cho đúng identity `MaYeuTo.O_PHE_DOI`, không tạo công thức ngày mới.

**Mười bốn Kị nguyên văn** `忌月建月破平日收日劫煞災煞月煞月刑月害月厭四廢五墓復日重日`:

1. `月建` (Nguyệt Kiến: Q4 Trực Kiến), `月破` (Nguyệt Phá: Q20 Chi ngày xung Chi tháng), `平日` (Trực Bình), `收日` (Trực Thu);
2. `劫煞`, `災煞`, `月煞`, `月刑`, `月害` (nguồn Q6 theo Chi tháng), `月厭` (Q4);
3. `四廢`, `五墓`, `復日`, `重日` (nguồn Q5). Cần giữ **Phục Nhật 復日** dùng **Thiên Can ngày thay đổi theo Chi tháng** (Q5 Việt p464–465), còn **Trọng Nhật 重日** là **hai Chi ngày Tỵ/Hợi cố định** (Q5 Việt p458–460). Trọng Nhật không phải Phục Nhật thứ hai, không được gộp hai Kị.

## Hợp đồng phương pháp và ranh giới bằng chứng

- `q11-original-section-closure.ts` có contract `Q11:SECTION_73` **`RULE_GOC` đúng 1+14** mệnh đề Hán, đúng Việt p862/Hán 26a, require 15 existing production rules mang **một ref Việt Q11 p862 và một ref Hán WYG_011-26a cho mỗi rule**. Một engine Q11 duy nhất; `q10-q11-source-consistency.ts` kiểm độc lập qua cùng bảng gốc. Không có bộ khuyên chọn ngày cải táng mới, không thay đổi 765 rule code.
- Q5 fixed Ô Phệ Đối và Trọng Nhật theo CanChi/Chi ngày **vẫn có thể đọc đúng** trên ngày chứa Jie đổi Chi tháng; các yếu tố tháng/Trực, Q5 Phục Nhật và Q5 Tứ Phế/Ngũ Mộ có thể không đủ nguồn **cho cả ngày dân sự** có Jie, để `UNKNOWN`. Không suy từ chỉ một thời điểm chính ngọ. Ngày không chứa Jie, tất cả 15 mệnh đề nguồn §73 đều có phương pháp kiểm chứng ngày trong 12 tháng; **điều đó không cấp phép phán cát hung**.
- Mọi phản hồi `duocKetLuanNgay=false`: Q10 **0/31** phô chú/ngoại lệ và thứ tự ưu tiên đủ chứng minh trọn ngày. Không chọn ngày đào/cải táng.

## Hồi quy

- `q11-original-reinterment-section-73.spec.ts` **7 kiểm thử**: chính xác Việt p862/PDF869, Hán 26a; 1+14 thứ tự Hán, ô phệ/ô phệ đối riêng; 11 CanChi Q5, **720 tháng×60 CanChi** so Q4/Q5/Q6/Q20 độc lập và số lượt source đúng `鳴吠對` **132/720**, Phục Nhật **72/720**, Trọng Nhật **120/720**; **365 ngày dân sự 2026**, **36 Jie × 3 IANA múi giờ**, **29 tra cứu hai chiều** dùng một factor pass, chống giả nguồn/trang/tên/fixed 11-day oracle, thiếu/trùng rule, tự suy xếp loại ngày.
- Sau khi các PR §34/35 và §32 merge: **64/73 mục Quyển 11 khóa toàn bộ văn bản**, **19→20** mục đủ chứng nhận nguồn phổ quát trên ngày không-giao-tiết, **12** mục khác đủ có điều kiện trong tám tháng (không đổi); **765 rule code và audit 698/688/67/10** giữ nguyên. Q10 vẫn **0/31**, không có oracle chọn ngày cả ngày.
