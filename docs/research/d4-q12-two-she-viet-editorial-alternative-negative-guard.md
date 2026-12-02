# D4 / Q12 — Chú thích **Hai Xã** bản Việt: thêm vùng UNKNOWN, không hợp nhất với chính văn Hán

**Ngày kiểm nguồn:** 01/12/2026. **Phạm vi:** sửa đúng một chứng thư phủ định cần thiết `Q11 §33 忌伏社日` để **không khai vắng Phục/Xã sai** khi bản dịch Việt có _chú thích phương án khác chưa được khảo cứu_. Đây **không** phải một thuật toán Hai Xã được nghiệm thu; **không mở Kị/Ngày tốt hoặc lời khuyên tắm gội**.

## Hai cách diễn đạt cần lưu nguyên trạng, tuyệt đối không tự phân xử

**Đã mở lại ảnh chính xác của PDF gốc người dùng, Tập I, Quyển 12, trang in 870 / PDF trang 877.** Dưới tiêu đề **“Hai xã”** có hai nội dung khác vai trò:

1. Chính văn: **“‘Lịch lệ’ nói rằng trước sau hai phân (Xuân phân, Thu phân) gần ngày Mậu là Xã.”** Bản Hán ghim của **chính sách**, `KR3g0051_012.txt` SHA-256 `0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb`, **WYG_012-10b**: `二社¶ 歴例曰二分前後近戊為社`. Một ngày Mậu gần một phân có thể có hai ứng viên cách đều nhau; ví dụ Xuân phân năm 2026: **15/03 và 25/03**. Không tự chọn bên nào.
2. **Chú thích nằm trong ngoặc của bản Việt** ngay sau chính văn: _“Có chú thích của Thiên Chủ nói rằng: Ngày Mậu trước sau ngày Lập Xuân năm ngày là Xuân Xã, ngày Mậu sau ngày Lập Thu năm ngày gọi là Thu Xã. Cần khảo cứu thêm ND.”_ Phần này **không được in là chính văn `二社` trong Hán WYG_012-10b**. Không xác định đơn vị “năm ngày” là **năm ngày dân sự hay cách nói về ngày Mậu thứ năm** khi chưa có chứng khác. Đó là lý do **không được âm thầm dùng nó thay chính văn**, nhưng cũng **không được tuyên bố một ngày chắc chắn không thuộc mọi phương án Phục/Xã chỉ vì nằm ngoài vùng gần hai phân**.

**Tam Phục `三伏`** ngay dưới phần này ở cùng trang sách có ba mốc Canh được [xác nhận độc lập tại PR #393](d4-q12-three-fu-original-onsets-no-ji.md). Quyển 12 **chưa nêu độ dài kỳ Phục và không đủ để kết luận `Q11 §33 忌伏社日` chỉ áp dụng cho ba mốc**; không suy Kị tích cực từ mốc đó.

## Giải pháp bảo thủ, không phải lịch Xã do sách đề ra

Chứng thư `phuDinhPhucXaNgoaiKhoangNguonQ12` hiện giữ **năm cửa sổ bất định**, trên **cùng thời điểm tiết khí** và cùng ngày dân sự/múi giờ IANA:

| Cửa sổ                                   | Giải thích xuất xứ / giới hạn                                                                                                                  |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `khoangCoThePhuc`                        | Hạ chí −1 ngày → Lập thu +60 ngày. **Vùng quá rộng do ứng dụng giữ** vì độ dài kỳ Phục chưa chứng; không khẳng định mọi ngày trong vùng là Kị  |
| `khoangCoTheXuanXa`                      | Xuân phân ±8 ngày: chính văn Hán `二分前後近戊`, giữ cả hai ngày Mậu gần nếu hòa                                                               |
| `khoangCoTheThuXa`                       | Thu phân ±8 ngày: chính văn Hán `二分前後近戊`                                                                                                 |
| **`khoangChuThichVietXuanXaGanLapXuan`** | **MỚI:** Lập xuân ±8 ngày, **chỉ vùng bất định từ chú thích Việt**, bao quát ±5 và dư biên dân sự; không phải một phép tính Xuân Xã được chứng |
| **`khoangChuThichVietThuXaGanLapThu`**   | **MỚI:** Lập thu ±8 ngày, **chỉ vùng bất định từ chú thích Việt**; vùng này có thể giao vùng Phục rất rộng, vẫn cần chứng gốc để phân giải     |

Mỗi cửa sổ chỉ sinh **`CHUA_DU_CHUNG_CU`**, **không bao giờ `KHOP_DIEU_KIEN`** hoặc ngày Kị thực. Chỉ ngày **ngoài cả năm** mới có thể được chứng âm tính cho **một toán hạng Phục/Xã** theo giới hạn nguồn đang bảo toàn. Hai trường `nguonChuThichViet='T1_Q12_870_PDF877_CHU_THICH_THIEN_CHU'` và `tinhTrangChuThichHaiXa='CHU_THICH_VIET_KHAC_CHINH_VAN_HAN_CHUA_PHAN_XU'` làm provenance tách bạch, không gán chú thích cho Hán.

**Ví dụ quan trọng trên ngày 04/02/2026 (Asia/Ho_Chi_Minh):** bản chỉ xét vùng Xuân phân từng đánh dấu `KHONG_KHOP_DIEU_KIEN`. Sau kiểm lại chú thích, ngay vùng Lập xuân, kết quả toán hạng Phục/Xã thành **`CHUA_DU_CHUNG_CU`**. Đây là **sửa một lời loại trừ thiếu căn cứ**, không phải giảm 73/73 đối chiếu văn bản. Các ngày ngoài cửa sổ vẫn có phép chứng âm tính, **không phải ngày tốt**.

## Kiểm tra độc lập

- Đọc trực tiếp hình ảnh PDF 877/Tập I in870, đối chiếu byte exact Hán Q12 WYG_012-10b và nguyên câu `二分前後近戊為社`. Để độc giả không nhầm: **văn bản Hán transcript không có chú thích ngày Lập xuân/Lập thu**, trong khi bản Việt có ngoặc lời chú.
- **11 năm mẫu 1900–2100 ×3 múi giờ IANA ×17 ngày quanh Lập xuân**: 561 ngày trong vùng được giữ UNKNOWN, nằm _ngoài_ vùng gần Xuân phân. Từng năm/múi giờ kiểm biên ±8 ngày và cả chú thích Lập thu, không dùng điểm giữa ngày để tự chọn Xã.
- **731 ngày dân sự thực** (2026 đủ 365 + năm nhuận 2028 đủ 366): ngoài năm vùng nguồn trả âm tính; bên trong UNKNOWN; mọi ngày không có Ji dương tính hoặc kết luận ngày.
- **29 ngày tháng 02/2026**, tra hai chiều ngày→§33/§33→ngày với **1 factor pass/ngày**; mọi kết quả selection bị chặn. Chống giả cửa sổ/nguồn chú thích, dấu chính văn, cờ phô chú và thay UNKNOWN bằng FALSE đúng ngày Lập xuân; được cổng `q10-q11-source-consistency.ts` từ chối.
- Không sửa thuật toán `calendar/fu-she-day.ts` đang khác nguyên Hán, không sửa bảng 73 đề mục Q11/việc gốc, không thêm vertical, không cấp `duocKetLuanNgay`, không tự giải Q10. Các bài test §33 trước đây vẫn giữ tình huống đôi Mậu Xuân phân 2026 và ba mốc Tam Phục.

## Trạng thái công việc

**Quyển 11: 73/73 là _đối chiếu văn bản_, không giảm.** Mẫu khác ngày vừa khảo sát (**29/11/2026**) vẫn có **56/73 mục định đủ điều kiện nguồn theo ngày**, còn **3 nhóm/17 lá UNKNOWN**; đây không phải tỷ lệ ngày tốt. **Quyển 10: 0/31** phép cân/ngoại lệ hoàn chỉnh cho cả ngày. Q12 Hai Xã vẫn bất đồng, Phục/Xã §33 vẫn chưa chứng được ngày Kị dương tính, không khuyến cáo chọn ngày.

**Cổng phát hành:** GitHub Actions `CI=disabled_manually`, chưa có GitHub checks thực nên PR được mở **stack** để review, **không merge, không bật lại workflow nếu chưa được phép**. Xem [lệch nguồn Hai Xã](d4-q12-two-she-source-discrepancy.md), [Q11 §33 phủ định nguồn](d4-q11-q12-fu-she-source-exclusion.md), [Q10 blocker #388](https://github.com/giaokhoa/ngay/issues/388), [CI blocker #381](https://github.com/giaokhoa/ngay/issues/381).

**Hậu kiểm PC01 tại ngày Lập xuân 04/02/2026:** Vì nguồn Phục/Xã §33 nay phải UNKNOWN, kiểm kê **số nhóm chữ nguồn còn UNKNOWN trên riêng ngày giao tiết** là **110**, trước khi sửa là **109** (thêm nhóm `YEU_TO:伏社`, chỉ một đề mục). Đây không phải số đề mục; **73/73 đề mục đã đối chiếu văn bản**, **0/73 đề mục đủ điều kiện nguồn toàn ngày giao tiết**. Trang tổng hợp chỉ hiển thị **năm nhóm nhiều nhất**, nên phép thử mới kiểm nguồn §33 **trực tiếp trong một bundle**, không tìm Phục/Xã trong danh sách top-five. Kiểm thử `q10-pc01-day-source-readiness.spec.ts` kết hợp `q11-q12-fu-she-negative.spec.ts` đã đạt **26/26** sau khi cập nhật fixture.

## 02/12/2026 — kiểm toán chú thích “năm ngày”, không phân xử

Nguồn ảnh Tập I p870/PDF877 và Hán Q12 WYG_012-10b được mở lại. Có thể đọc chữ “năm ngày” trong chú thích riêng của bản Việt là khoảng **năm ngày dân sự**, hoặc diễn giải như **Mậu thứ năm sau Lập** của legacy. Cả hai là giả thuyết kiểm toán, **không phải** ngày Xã đã chứng theo chính văn Hán; trường hợp Thu không có Mậu trong [0,+5] không thể chứng ngày Xã không tồn tại. [Hồ sơ và kiểm 201 năm ×3 múi giờ](d4-q12-hai-xa-chu-thich-nam-ngay-hai-cach-doc.md) thêm hai cách đọc vào shadow hiện có, kiểm mọi ứng viên không bị cổng Q11 §33 bác nhầm. Cửa sổ UNKNOWN và tính năng chọn ngày không thay đổi, #395 vẫn mở.
