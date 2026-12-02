# Q10 Thu nhật (收日) — nhân tố chủ đạo theo tháng tiết trên ngày thật

**02/12/2026. Bổ sung lõi cân cát–hung; không phải kết luận Nên/Kị toàn ngày.**

## Chứng bản nguyên thư

- **Việt Tập I trang in 794–796/PDF trang 801–803**, bản người dùng cung cấp, đã đọc trực tiếp. Các trường hợp ngày Thu khác nhau theo tháng: Dần/Thân/Tị/Hợi theo Kiếp Sát; Mão/Sửu/Tuất theo Nguyệt Hình; Tý/Ngọ/Dậu có Đại Thời với ngoại lệ Đức; Thìn/Mùi cần xét Đức.
- **Hán Quyển 10 WYG_010-34b..36a** (SHA 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5): 寅申巳亥月值刼煞從刼煞論; 子午夘酉月值大時; 夘月又值月刑從月刑論; 丑戌月皆值月刑從月刑論; 辰未月與德合併止忌安撫...不與德合併如常例.
- Trọng điểm: tháng Mão **phải ưu tiên Nguyệt Hình, không nhầm sang Đại Thời** dù tháng này có Đại Thời. Điều kiện ngoại lệ Đức/Hợp chưa thể coi là nguồn đủ để ghi Nên hoặc miễn Kị toàn ngày.

## Phép luận đã thực thi

File apps/api/src/evaluation/q10-thu-day-original-priority.ts đọc cùng một bundle Q10/Q11, **không tính lại lịch hay thần sát**. Chỉ xét Trực Thu theo Q4 khi toàn ngày cùng Chi tháng tiết, còn ngày giao tiết thì UNKNOWN. Sau khi xác định nhân tố cần theo, xét **đúng lá Kị nguyên thư Q11 của việc đang tra**: khớp, không khớp, chưa đủ nguồn hoặc mục Q11 vốn không có nhân tố ấy. Không lấy Kị của công việc khác, không tự sinh Kị cho việc không ghi trong nguyên thư.

| Tháng tiết của Trực Thu | Nhân tố phải luận trước                  |
| ----------------------- | ---------------------------------------- |
| Dần, Thân, Tị, Hợi      | 劫煞 — Kiếp Sát                          |
| Mão, Sửu, Tuất          | 月刑 — Nguyệt Hình                       |
| Tý, Ngọ, Dậu            | 大時 — Đại Thời; ngoại lệ Đức chưa chứng |
| Thìn, Mùi               | Điều kiện Đức riêng chưa khóa            |

Kết quả được gắn dưới thuộc tính thuNhatChuDaoTheoViec của **cùng** q10-six-grade-conditional-day.ts, nên cả ba API ngày, khoảng và phân trang cùng dùng một kernel. UI J2/J4 báo rõ nhân tố theo tháng và trạng thái nguồn, **không suy ngày tốt/xấu**. Tất cả quyền xác định bậc cuối, áp dụng Đức, phô chú và kết luận ngày đều FALSE.

## Đối chứng

q10-thu-day-original-priority.spec.ts ghim SHA và câu Hán gốc, có **bảng 12 tháng độc lập**, kiểm **731 ngày thực 2026/2028** cùng **12 giao tiết × 3 múi giờ (36 ca)**, và trường hợp Q11 không có lá Kị tương ứng. Regression q10-ping-hai-month-balanced-source-day.spec.ts giữ nguyên đúng phép Bình tháng Hợi riêng, tránh nhập nhằng Bình với Thu. Web test chống sửa giả nhân tố, trạng thái, tháng và quyền công bố.

**Chưa xong:** xác định bậc sáu đẳng thực tế, trọng lượng Cát/Hung, nguồn Đức đủ áp dụng, tất cả ngoại lệ Q10 và bộ chọn ngày/giờ.

## Smoke API trên 12 tháng tiết năm 2026

Đã chạy API build thật, kiểm cùng chứng thư ngày, việc Q11 §51 và quyền không kết luận. Mỗi tháng có một ngày Trực Thu ổn định: **12/01 Sửu → 月刑**, **06/02 Dần → 劫煞**, **15/03 Mão → 月刑**, **09/04 Thìn → ngoại lệ Đức chưa khóa**, **16/05 Tị → 劫煞**, **10/06 Ngọ → 大時**, **17/07 Mùi → ngoại lệ Đức chưa khóa**, **11/08 Thân → 劫煞**, **17/09 Dậu → 大時**, **12/10 Tuất → 月刑**, **18/11 Hợi → 劫煞**, **13/12 Tý → 大時**. 10 ngày có nhân tố Kị Q11 gốc chứng minh khớp; hai ngày Thìn/Mùi không tự gắn Kị hay miễn Kị. Ngày 12/01 đã so cùng kết quả một ngày, dải và phân trang; không ngày nào được chọn.

## Khóa tiếp điều kiện Đức của Trực Thu trong nhóm Đại Thời

Bản Việt gốc Tập I **in 795/PDF 802** và Hán Q10 **WYG_010-35a** ghi riêng: 子午月與月德合併酉月與月德併凡所忌者則不註宜所宜者亦不註忌不與德合併如常例.

Đã mở trực tiếp **bảng tròn Nguyệt Đức Q5 trang in 395/PDF 402** và **Nguyệt Đức Hợp Q5 in 400/PDF 407**, đối Hán Q5 và các bảng chuẩn theo Can ngày/tháng tiết. Ngày Thu ổn định tháng **Tý và Ngọ** chỉ xét **月德合**, tháng **Dậu** chỉ xét **月德**; tháng **Mão** đã theo Nguyệt Hình nên KHÔNG mượn nhánh Đức của Đại Thời.

Lõi mới lấy **chính mệnh đề Q5 Nguyệt Đức/Hợp nguồn trong Q11 §9** (chứng thư ngày chung, không phải mượn Kị của việc khác); với 月德合 Tý/Ngọ đối chéo thêm chứng thư độc lập Q5 của Q10 PC31 để phát hiện giả mạo nguồn. Kết quả có thể **KHOP / KHONG_KHOP / UNKNOWN** cho đúng nhân tố Đức từng ngày. Chỉ khi khớp mới ghi chứng thư **đã kích hoạt QUY TẮC Q10 cấm đồng thời chú Nên/Kị cho cùng việc**. Tuyệt đối không xóa Kị Q11, không ghi Nên, không chọn bậc sáu đẳng hoặc ngày tốt.

**Ngày thực xác minh:** **05/07/2028**, tháng tiết Ngọ, Trực Thu, gặp **月德合** theo Q5 nên điều kiện áp dụng quy tắc Q10 đã chứng; mệnh đề Kị Đại Thời Q11 §51 cũng khớp nhưng **không tự giải/miễn Kị**. **10/06/2026**, cũng tháng Ngọ và Thu nhưng **月德合 không khớp**, vì vậy không được kích hoạt quy tắc riêng. Ngày Thu tháng Mão (15/03/2026) vẫn ưu tiên **月刑**, không mang chứng thư Đức của nhánh Đại Thời.

Phạm vi chưa khóa: việc được phân loại Nên/Kị ra sao sau các quy tắc Q10 còn lại; riêng tháng Thìn/Mùi, ngoại lệ Đức khác vẫn chưa đủ nguồn áp dụng. Tất cả quyền phô chú và kết luận ngày vẫn FALSE.

**Smoke HTTP ba luồng** sau bản build mới: 05/07/2028 §51 Q10 thực sự kích hoạt quy tắc Thu–Nguyệt Đức Hợp, dữ liệu Q5 đã đối chiếu chéo hai nguồn; 10/06/2026 §51 không có Nguyệt Đức Hợp; 17/09/2026 §51 không có Nguyệt Đức. Cả ba ngày đều được kiểm ở endpoint một ngày, khoảng ngày và trang, cùng chứng thư đúng việc, với duocKetLuanNgay=false và không có ngày được chọn.
