# D4 — Quyển 11 §34 整容剃頭 và §35 整手足甲: cắt tóc và sửa móng, ngày âm theo Sóc

**Đối chiếu gốc 30/11/2026:** Bản Việt _Hiệp Kỷ Biện Phương Thư_, **Tập I trang in 853 = PDF scan trang 860**, mục **TRANG ĐIỂM DUNG NHAN, CẠO ĐẦU, CẮT TÓC** và **SỬA MÓNG TAY, CHÂN**; bản Hán Quyển 11 `KR3g0051_WYG_011-15b` (**§34**) và `WYG_011-16a` (**§35**). Đã đối chiếu văn bản nguồn theo các dòng riêng. Sửa một tham chiếu cũ trong rule `CHINH_DUNG_CAT_TOC` từ **`WYG_011-16a` → `WYG_011-15b`** để nhất quán với điểm bắt đầu của chính mục Hán §34; §35 vẫn là 16a. Không thay đổi danh mục rule đã có.

## §34 整容剃頭 — TRANG ĐIỂM DUNG NHAN, CẠO ĐẦU, CẮT TÓC

**Ba Nghi đúng nguyên văn Hán và Việt:** `宜除日解神除神` = **ngày Trực Trừ** (`除日`, bảng 12 Trực Q4), **Giải Thần** (`解神`, bảng Q5), và **Trừ Thần** (`除神`, bí danh gốc Q5 của `五離`, cố định tại Chi ngày Thân/Dậu). Tuy cùng chữ “Trừ”, `除日` và `除神` **là hai điều kiện khác nhau**; không gộp hoặc nhân hai lần một Trực.

**Mười Kị đúng thứ tự** `忌月建月破劫煞災煞月煞月刑月厭丁日每月十二日十五日`:

1. Bảy Kị theo tháng/Trực: `月建` (Trực Kiến Q4), `月破` (ngày Chi xung Chi tháng Q20), `劫煞`, `災煞`, `月煞`, `月刑` (bốn bảng Q6), `月厭` (Q4).
2. **Ngày Đinh** `丁日` theo Thiên Can của ngày — cố định, không lệ thuộc giao tiết.
3. **Ngày 12 và 15 mỗi tháng âm lịch** `每月十二日十五日` — tách thành đúng hai mệnh đề `十二日`, `十五日` có chứng cứ Sóc chung của lịch, không giả là ngày 12/15 dương lịch.

## §35 整手足甲 — SỬA MÓNG TAY, CHÂN

Ba Nghi **giống hệt §34**: `宜除日解神除神`. **Mười ba Kị** `忌月建月破劫煞災煞月煞月刑月厭每月一日六日十五日十九日二十一日二十三日`:

- **Bảy Kị đầu** giống §34 (Kiến, Nguyệt Phá, Kiếp Sát, Tai Sát, Nguyệt Sát, Nguyệt Hình, Nguyệt Yếm), giữ thứ tự.
- **Sáu ngày âm lịch:** **1, 6, 15, 19, 21, 23**. Đặc biệt `一日` ở đầu chuỗi `每月一日` khác `二十一日`: không được coi lần xuất hiện chữ `一日` bên trong ngày 21 là ngày âm mùng 1. Bảng số ngày âm nguồn đã được kiểm lexical gốc, không dùng đối sánh hậu tố tùy tiện.
- §35 **không** có Kị ngày Thiên Can Đinh; §34 **không** có Kị ngày âm 1, 6, 19, 21, 23. Không san chung hai mục hoặc điền từ văn bản khác.

## Khóa số ngày âm một lần, không dựng lịch âm thứ hai

- Bộ `q10-q11-source-day-bundle.ts` **đã có** `ngayAm` với `ngayTrongThang`, `ngayDanSu`, `ngaySoc`, `ngaySocKeTiep`, `muiGio` từ `TinhLichService.tinhThongTinNgayAm(...)`. Quy ước của lịch hiện có: **ngày dân sự chứa thời điểm Sóc là mùng 1**, kể cả Sóc xảy ra sau giờ chính ngọ. Không dùng UTC hoặc ngày dương 1/6/15/19/21/23 thay ngày âm.
- `q11-original-section-closure.ts` nhận **chính đối tượng `ngayAm`** từ nguồn raw, thêm đúng loại leaf `NGAY_AM` và so sánh nguyên tố với `ngayTrongThang`. Trước khi đọc phải chứng minh số nguyên 1–30, `ngayDanSu` nằm từ Sóc đến trước Sóc kế tiếp, và **hiệu ngày dân sự từ Sóc +1 trùng số ngày âm**. Không có `ngayAm` thì **`CHUA_DU_CHUNG_CU`**, không giả thiếu Kị. `q11-native-fact-witness.ts` và `q10-q11-source-consistency.ts` đọc cùng đối tượng, so sánh **từng mệnh đề âm lịch dương tính** với chính trace raw đã có (không mở máy tính lịch thứ hai).
- Mọi điều kiện theo Chi tháng, mùa hoặc 12 Trực vẫn `UNKNOWN` cho **cả ngày dân sự chứa Jie đổi tháng**. Trong ngày đó **Trừ Thần `除神`** Q5 theo **Chi ngày cố định Thân/Dậu**, ngày âm theo Sóc và ngày Thiên Can Đinh ở §34 **vẫn có true/false xác thực**; không vô cớ xóa các leaf cố định. Nhưng có leaf monthly UNKNOWN thì **không** được tuyên bố trọn mệnh đề nguồn của cả ngày.
- Trong ngày không giao tiết, **3 Nghi +10 Kị §34 và 3 Nghi +13 Kị §35 đều đủ phương pháp nguồn gốc**, do các bảng Q4/Q5/Q6/Q20 và ngày âm được kiểm độc lập. Đây là **chứng nhận diễn giải nguồn**, không phải phép quyết định Nghi/Kị cả ngày: Q10 vẫn **0/31** oracle thứ tự phô chú/ngoại lệ. `duocKetLuanNgay=false` tuyệt đối, không chọn ngày cắt tóc hay sửa móng.

## Hồi quy chống đoán và tính nhất quán

- `q11-original-grooming-sections-34-35.spec.ts`: chứng minh chính xác trang Hán–Việt, 3/10 và 3/13 mệnh đề gốc, tất cả rule có cả Việt p853 + Hán 15b/16a, Q4/Q5/Q6 lexical, **720 tháng tiết khí × 60 Can Chi** với Q4 Trực Trừ/Kiến, Q20 Nguyệt Phá, ngày Đinh độc lập và **lunar UNKNOWN nếu thiếu Sóc**; **365 ngày thực 2026** đối chiếu riêng **mỗi ngày âm**, **36 ngày Jie trong 3 múi giờ IANA** giữ Trừ Thần và ngày âm đúng nhưng các yếu tố tháng UNKNOWN; **29 truy vấn hai chiều** cho từng mục, đúng một factor pass/ngày; chống giả tựa đề/trang/cắt bớt hoặc nhân rule, sửa Hán refs, tráo số ngày âm, Sóc không khớp, giả kết quả chọn ngày.
- Không thay đổi 765 rule production, không tăng vertical (vẫn 38), không tạo bộ đánh giá ngày mới. Chứng nhận nguyên văn Q11 tăng **60→62/73**; số mục đủ phép nguồn trong ngày không giao tiết mọi tháng tăng **17→19/73**; **11** mục khác đủ phép có điều kiện ở tám tháng không-quẻ không thay đổi. Audit **698 Q11 source-locked / 688 readable / 67 ngoài Q11 /10 chưa đủ phép đọc** trên 765 rule vẫn nguyên. **Q10 0/31** full-day oracle.
