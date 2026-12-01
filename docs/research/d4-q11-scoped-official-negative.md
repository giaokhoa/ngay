# D4/PC01 — Q11 §8 phạm vi riêng: phủ định Nghi tập tước/thụ phong khi Q5 Quan–Thủ–Tướng đều vắng

**01/12/2026 — đọc trực tiếp ảnh hai chứng bản; source negative-only / Q10 ngày vẫn chưa có oracle.**

## Nguyên văn, không tự mở rộng phạm vi

- **Việt canonical Tập I Quyển 11, trang in 846/PDF 853**, mục **RA ÂN, PHONG CHỨC (TẬP TƯỚC NHẬN PHONG CHỨC)**: “**Ngày Quan, ngày Tướng, ngày Thủ chỉ nên làm việc tập tước nhận phong chức**”, đứng sau các dòng Nghi chung và trước dòng Kị chung. Đã mở lại ảnh scan PDF gốc, không OCR. Dòng này **không nói rằng mọi loại phong chức đều được thêm Nghi**.
- **Hán pinned Quyển 11 WYG_011-8a**: **`官日守日相日止宜襲爵受封`**, giữ cả chữ `止` (giới hạn), `宜` (Nghi) và đúng tên việc con `襲爵受封`. Chứng thư ngữ pháp `layCauNguonCoPhamViQ11` đã khóa đúng `止宜襲爵受封`, không gộp với 14 Nghi cấp mục.
- **Việt canonical Tập I Quyển 5, in429/PDF436** (đọc trực tiếp ảnh) xác nhận:
  - **Quan nhật `官日`**: Xuân **Mão**, Hạ **Ngọ**, Thu **Dậu**, Đông **Tý**; **không nhầm `王日`**.
  - **Thủ nhật `守日`**: Xuân **Thìn**, Hạ **Mùi**, Thu **Tuất**, Đông **Sửu**, **bảng được tác phẩm hiệu đính**; không dùng lời Lịch lệ cũ Xuân Dậu/Hạ Tý/Thu Mão/Đông Ngọ.
  - **Tướng nhật `相日`**: Xuân **Tị**, Hạ **Thân**, Thu **Hợi**, Đông **Dần**; không nhầm với Dân nhật `民日` Xuân Ngọ/Hạ Dậu/Thu Tý/Đông Mão.
- Hán Quyển 5 `KR3g0051_005.txt` SHA256 **`93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`**, folio **WYG_005-34b..37b**, có phần hiệu đính `守日`, phân biệt `相日`/`民日` và `官日`/`王日`. Các oracle Q5 đã có được **tái sử dụng trực tiếp**, không tạo bảng seasonal evaluator thứ hai.

## Logic cần đủ để phủ định — không chứng dương tính

**Trong một ngày không giao Jie đổi tháng**, nếu **Quan, Thủ và Tướng nhật đều được Q5 nguồn xác nhận không ứng** thì cả mệnh đề Nghi riêng việc `官日守日相日止宜襲爵受封` là **`KHONG_KHOP_DIEU_KIEN`**. Nếu một trong ba ứng, hoặc thiếu bối cảnh tháng, hoặc ngày dân sự giao Jie, trả **`CHUA_DU_CHUNG_CU`**. Không bao giờ gán `KHOP_DIEU_KIEN` chỉ vì một tên ngày khớp: phép dùng **“chỉ nên làm việc con”** và cân Q10 vẫn chưa có oracle toàn ngày. Không suy việc chung được Nên/Kị từ một Nghi có phạm vi con.

Trong `q11-original-section-closure.ts`, đúng **một leaf Q11 §8 `Q11:SECTION_08:SCOPED_YI`** nhận phép phủ định, chỉ sau kiểm nguyên văn Hán, văn bản cả mục, phạm vi con và bộ ba phép Q5 **`doiChieuQuanNhatKhongDaoQ5`**, **`doiChieuThuNhatHieuDinhQ5`**, **`doiChieuTuongNhatNguonQ5`**. Dùng chung một bối cảnh Q1/Q4/Q5/Q10/Q11, **một lần tính factors/ngày**. AST phạm vi nguyên bản vẫn là phạm vi nguồn, không tự biến thành ngày được đề nghị.

## Kiểm thử và độ đủ chỉ riêng ngày mẫu

`q11-scoped-official-negative.spec.ts` khóa một fixture **độc lập** 4 mùa×ba bảng Chi Q5, kiểm **12 tháng×60 Can Chi**, từng trang nguồn §8, 365 ngày dân sự 2026, **12 Jie×3 múi giờ**, 29 tra hai chiều, **1 factor pass/ngày**, chống sửa chứng từ FALSE thành TRUE/UNKNOWN và giả mạo quyền kết luận. Cả ba ngày tên riêng vẫn được phân biệt, đặc biệt **Thủ nhật hiệu đính không là bảng cũ**, và **Tướng ≠ Dân nhật**. Các test HTTP/PC01 cập nhật cùng nguồn, không đổi API schema.

**Ngày mẫu 29/11/2026, Asia/Ho_Chi_Minh:** ngày **Đinh Mùi** trong tháng tiết khí **Hợi** (mùa Đông) không thuộc bất cứ **Quan Tý / Thủ Sửu / Tướng Dần**, nên **chỉ một Nghi việc con** được xác nhận **không khớp**. Mục §8 có đủ kết quả nguyên mệnh đề **nhưng `duocKetLuanNgay=false`**. Q11 source-day complete **47/73→48/73**, số nhóm/lá UNKNOWN ngày này **9/30→8/29**. Con số thay đổi theo ngày và múi giờ, không là một dự đoán chung cho mọi ngày.

**Chưa hoàn thành:** 15 Kị `土王用事後`, 4 Nghi `母倉` thiếu oracle ranh `後` độc lập, 兵福/兵寶, mệnh đề §2, các nguồn `伏社`, `朔弦望`, `血忌`, 31 khoản Q10 chưa có phép cân Nên/Kị cùng ngoại lệ toàn ngày (**0/31**), còn thời gian/địa lý/người. D4/D5 **PARTIAL**, tuyệt đối **không chọn ngày/giờ tốt**.
