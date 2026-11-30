# D4 — Q11 §62 破屋壊垣: Phá nhà, hủy tường; 1 Nghi, 10 Kị nguồn gốc

**Đối chiếu tại 30/11/2026.** Bản Việt Hiệp Kỷ Biện Phương Thư Tập I **trang in 860 (PDF trang 867)**, mục **“PHÁ NHÀ, HỦY TƯỜNG”**, với bản Hán gốc Quyển 11 **`KR3g0051_WYG_011-23a`**, nhan đề **`破屋壊垣`**. Đây là chứng nhận văn bản và điều kiện nguồn, **không phải phán đoán ngày tốt/xấu**.

## Nguyên văn và provenance

- **Một Nghi:** `宜月破` = **Nguyệt Phá** (bảng Q20 theo Chi tháng và Chi ngày, khác Trực Phá). Đúng một mệnh đề Nghi; không tự cho là ngày tốt khi có các Kị khác hoặc chưa cân Q10.
- **Mười Kị:** `忌月建土府劫煞災煞月煞月刑月厭土符地囊土王用事後` = **Nguyệt Kiến**, **Thổ Phủ**, **Kiếp Sát**, **Tai Sát**, **Nguyệt Sát**, **Nguyệt Hình**, **Nguyệt Yếm**, **Thổ Phù**, **Địa Nang**, **sau Thổ Vượng dụng sự**. Bản Việt p860 liệt kê đúng mười tên.
- Hán Q11 viết **`破屋壊垣` với 壊**; nhiều đoạn Q10 và mã legacy dùng **`破屋壞垣` với 壞**. Đây là dị thể chữ Hán, **không phải hai công việc khác nhau**; sổ sai khác `Q11_PHA_NHA_GLYPH_HUAI` phân biệt witness gốc. Tham chiếu Việt/Hán Q11 ở **11 rule đang có** dùng chính nguyên bản Q11; tuyệt đối không thay bằng normalizer toàn cục.

## Nghi và Kị được đọc thế nào

- **Nguyệt Phá 月破**: nguồn Q20 đối chiếu với Q4/Q10, vị trí Chi ngày xung với Chi tháng; là Nghi của §62, không được tự bỏ vì thông thường Nguyệt Phá là Kị việc khác.
- **Nguyệt Kiến 月建**: Q4 Kiến trừ, cùng Chi với tháng, không gộp vào Nguyệt Phá.
- **Thổ Phủ 土府**: Q4 theo Trực, **khác** **Thổ Phù 土符** Q6 theo Chi tháng/ngày.
- **Kiếp Sát 劫煞, Tai Sát 災煞, Nguyệt Sát 月煞, Nguyệt Hình 月刑**: bảng thần sát Q6 kiểm vị trí ngày độc lập.
- **Nguyệt Yếm 月厭**: Q4 theo Chi tháng, giữ nghĩa nguồn riêng.
- **Địa Nang 地囊**: Q6, dùng chính bảng **按 đã đính chính 24 CanChi cho 12 tháng** (mỗi tháng hai cặp), không dùng bảng 歴例 truyền cũ bị sách xác định sai **23 trong 48 chữ**.
- **Sau Thổ Vượng 土王用事後**: Hán gốc ghi rõ **`後` = SAU**, không thể dùng cờ **ĐANG** Thổ Vượng (18 ngày **trước** bốn Lập) của Quyển 1 hoặc phủ định cờ này. Chưa khóa phép ngày cho mốc **sau**: **UNKNOWN trên mọi ngày**. Đây là Kị thứ mười, không được lấy một kết quả ở giữa ngày để tự phán cả ngày.

Trong ngày dân sự **không đổi Chi tháng**, Nghi Nguyệt Phá và **chín Kị đầu** có true/false được kiểm bằng nguồn độc lập. Trên ngày **giao tiết đổi Chi tháng**, tất cả các yếu tố trên giữ UNKNOWN cho **cả ngày**, không suy từ tháng tại giữa trưa. **Mục §62 không bao giờ được đánh dấu toàn mệnh đề đầy đủ**, vì Kị `土王用事後` vẫn UNKNOWN. Ngay cả khi Q11 có match nguyên văn, Q10 **0/31 khoản phô chú có oracle ngày đầy đủ**, nên `duocKetLuanNgay=false`.

## Tích hợp / kiểm thử và điểm còn thiếu

- Không tạo vertical, rule hoặc bộ chọn ngày mới. Giữ `QUY_TAC_PHA_NHA_HUY_TUONG` **11 rule hiện hữu**; compiler chung `q11-original-section-closure.ts` nhận **đúng 1 Nghi + 10 Kị**, khóa tên Hán `壊`, trang Việt p860 và Hán WYG-011-23a.
- `q10-q11-source-consistency.ts` tái tính cùng source contract; chỉ cho `SAU_THO_VUONG` **riêng đúng §62** dưới dạng UNKNOWN, không làm lỏng cổng ngữ pháp Q11 mục khác.
- `q11-original-demolition-section-62.spec.ts`: **720 tháng×CanChi**, **365 ngày dân sự 2026**, **36 giao tiết theo 3 múi giờ IANA**, **29 tra cứu hai chiều một lần tính factor/ngày**, kiểm sửa giả chứng bản, gộp Thổ Phủ/Thổ Phù, xóa Kị mốc sau, hoặc tự đưa cờ ngày đạt.
- Kiểm kê code legacy: **765** rule (không tăng), số có nguồn Q11 chính xác từ **656→667**, có phép đọc từ **646→657**, không gắn với nguyên thư từ **109→98**, còn **10** rule có nguồn nhưng chưa có phép đọc. “Có phép đọc điều kiện” không có nghĩa đủ phép phán ngày cả mục.

**Sau khi PR được Verify và merge vào `main`:** **40/73** mục Q11 đầy đủ văn bản gốc và chứng cứ tên điều kiện; **16/73** mục đủ phép nguồn phổ quát ngày ổn định, **10 mục** đủ nguồn có điều kiện trong tám tháng. §62 không nằm trong hai nhóm đủ phép vì Kị mốc **SAU** chưa giải. **Q10 0/31 full-day, không được chọn ngày.**
