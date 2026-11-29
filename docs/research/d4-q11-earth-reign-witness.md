# D4 Q11 — Thổ Vượng dụng sự (`土王用事後`) theo bốn khoảng 18 ngày trước Tứ Lập

**Trạng thái:** raw source witness theo từng quy tắc Q11, không phải phán quyết ngày Nên/Kị sau Q10.

## Nguồn sách và quy ước dân sự đã khóa

- **Hán Quyển 1**: `惟土居無所定乃於四立之前各旺一十八日`; bản Việt Tập I, trang in **83** nói Thổ vượng trước bốn tiết Lập, mỗi kỳ **18 ngày**, bốn kỳ tổng 72 ngày.
- **Q11 `§55 修置産室`** (Sửa buồng sản phụ), Việt Tập I trang in **858**, Hán `WYG_011-21b`: Kị `土王用事後`.
- **Q11 `§71 破土`** (Phá thổ), Việt Tập I trang in **862**, Hán `WYG_011-25b`: Kị `土王用事後` **ngay trong nguồn Quyển 11**, không được gán nhầm thành bổ sung riêng của Q10.
- **Q11 `§68 栽種`** (Trồng trọt), Việt Tập I trang in **861**, Hán `WYG_011-24a`: có Kị Thổ vượng theo bộ rule nguồn Q11.
- Nguồn và giới hạn lịch sử đã phân tích ở [nghiên cứu Thổ Vượng](tho-vuong.md). Các lịch pháp cổ có phép tính giờ/khắc riêng; **không được pha hệ Thụ Thời/Đại Thống với hiện đại rồi tuyên bố đó là công thức nguyên bản**.

**Quy ước dự án** đã khóa: dùng thời điểm Tứ Lập từ bộ tính tiết khí hiện tại, đổi sang **ngày dân sự theo múi giờ IANA**, kỳ Thổ Vượng là **[ngày Lập − 18, ngày Lập)**. Ngày Lập **không** nằm trong kỳ; đây là **cách biểu diễn lịch dân sự**, không đồng nghĩa bản gốc quy định mọi thời điểm trong ngày Lập bằng ranh giới trùng khít.

## Một chứng cứ lịch cho cùng bộ Q10/Q11

Mở rộng **chính** `layChungCuTungRuleNguonQ11` và `lapChiMucChungCuNguonQ11` bằng `ChungCuThoVuongQ11`, **không tạo evaluator hoạt động**:

- `lapBoChungCuNguonQ10Q11TheoNgay` lấy bốn `KhoangThoVuong` bằng **`TinhLichService.tinhCacKhoangThoVuong` đã có** và boolean từ `lich.dangThoVuong`. Hai kết quả phải cùng ngày/múi giờ và **khớp**; mâu thuẫn thì fail closed.
- Dữ kiện nguồn gồm `ngayDanSu`, `muiGio`, `dangThoVuong` và **đúng bốn khoảng Tứ Lập** theo thứ tự, mỗi khoảng **18 ngày dân sự**. Thiếu kỳ, kỳ không đúng thứ tự/độ dài, boolean sai hoặc múi giờ rỗng → từ chối.
- Với một rule Q11 gốc có `dieuKien.loai === 'THO_VUONG'`, chỉ tạo **chứng cứ Kị dương tính** khi ngày nằm trong một khoảng đã khóa; trace có `loaiDieuKien:'THO_VUONG'`, `dangThoVuong:true`, `nguonLich:['LICH:THO_VUONG_18_NGAY_TRUOC_TU_LAP']` và **nguồn Hán–Việt Quyển 11 riêng cho đúng Dụng sự**.
- Không có proof thì ghi thiếu phương pháp. Không nằm trong bốn khoảng thì không có witness **cho quy tắc đó**, **không được suy toàn bộ ngày không Kị**. Rule pha thêm nguồn Q10 không thể làm một nguồn Q11 gốc.
- Chỉ mục 73 mục, các chứng cứ Trực/Can–Chi/ngày âm/sao Q4/Q5/Q6 và phép tính factor **một lần/ngày** được giữ nguyên.

## Kiểm thử và giới hạn

8 tests `q11-earth-reign-witness.spec.ts`:

- Ngày Thổ vượng thật 20/01/2026: raw Kị của **§55, §71 và §68**, mỗi nguồn Q11 Hán+Việt đúng section.
- Với **bốn Tứ Lập năm 2026 ở ba múi giờ** Việt Nam, Los Angeles, Auckland: mọi khoảng đúng 18 ngày, đầu kỳ và ngày trước Lập nằm trong kỳ; **ngày Lập và ngày trước đầu kỳ** không nằm trong kỳ.
- Ngày ngoài kỳ không có raw witness, không trở thành ngày tốt.
- Rule có source Q10 xen vào sẽ bị từ chối, không mạo danh Q11.
- Không cung cấp dữ kiện Thổ Vượng → không tự suy từ tháng; chứng cứ có kỳ thiếu, sai độ dài, sai thứ tự hoặc boolean không khớp đều bị chặn.
- Tra việc→ngày dùng **cùng** chỉ mục trên nhiều ngày, không có một bộ chọn riêng. Raw Q11 vẫn `daKhoaToanBoMucQ11:false` và chưa qua Q10 `鋪註條例`.

**Chưa hoàn tất:** tất cả điều kiện nguồn Q11, phép cân cát–hung Q10 và các ngoại lệ thuộc 31 khoản. Đây không phải xác nhận toàn bộ lịch chọn ngày đã đúng; không nối `calendar/date-selection` production và không áp Q33/Q34 khi thiếu ngữ cảnh.

Xem [bundle một ngày Q10/Q11](d4-q10-q11-one-day-source-bundle.md), [nguồn ngày âm Q11](d4-q11-lunar-day-witness.md), [nghiên cứu Thổ Vượng](tho-vuong.md).
