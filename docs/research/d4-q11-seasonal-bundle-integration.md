# D4 — Khoảng tiết khí §63/65/66 đi qua cùng bundle Q10/Q11, chưa phát Nên

**Trạng thái: ĐÃ TÍCH HỢP CHỨNG CỨ LỊCH VÀO BUNDLE / API TRA NGUỒN HIỆN CÓ; CHƯA ADMIT NGÀY NÊN/KỊ GỐC HOẶC PHÔ CHÚ.**

## Quan hệ với oracle nguồn đã khóa

Căn cứ ban đầu: [đối chiếu ba khoảng tiết nguyên thư](d4-q11-seasonal-source-intervals.md), Việt **Tập I trang in 860 (PDF page 867)**; Hán WYG_011-23b/24a cho **§63 伐木**, **§65 畋獵**, **§66 取魚**. Không lấy điều kiện thời gian để thay hết điều kiện ngày **Nguy/Ngọ/Thân** hay **Chấp/Nguy/Thu**, càng không thay Kị gốc và Phô chú Q10.

Cùng một `lapBoChungCuNguonQ10Q11TheoNgay` hiện có tính 73 nguồn mục và **ba `khoangTietNguonQ11`**, gọi `TinhLichService.tinhThoiDiemTietKhi` từ dịch vụ lịch sẵn có để đối chiếu ranh cả ngày dân sự theo timezone. Không thêm bộ calendar/nguồn quy tắc hay một factor pass mới.

- **Ngày nằm hẳn trong khoảng:** `ketQuaKhoang=KHOP_DIEU_KIEN`, nhưng `ketQuaToanMenhDe=CHUA_DU_CHUNG_CU`.
- **Ngày hẳn ngoài khoảng:** `KHONG_KHOP_DIEU_KIEN` chỉ phủ nhận **khoảng**, không phát Kị toàn việc, không kết luận ngày xấu.
- **Ngày có giao tiết đầu/cuối:** `CHUA_DU_CHUNG_CU` để tránh coi kết quả giữa trưa là toàn ngày.
- Cả ba trường hợp: `duocKetLuanNgay=false`, nguyên 73 heading Q11 không tăng coverage. **Q10 0/31** vẫn chặn tất cả phán ngày.

## Cổng fail-closed và hai hướng truy vấn

`q10-q11-source-consistency.ts` dùng hai lớp kiểm: (1) **cấu trúc** của ba heading và khoảng ngày (exact Hán/source offset, đúng hai năm cần thiết, kết quả đúng mốc, không phán ngày) ngay cả khi được gọi không kèm lịch; (2) **so lại hoàn toàn với ephemeris của cùng calendar** ở production bundle, từ chối sửa ngày biên dù kết quả `KHOP` có vẻ vẫn hợp lý.

`q11-dual-source-query.ts` đưa **cùng object** chứng cứ từ chiều ngày sang chiều việc, không gọi lịch hoặc factor service lần hai. `/book/volumes/11/day-source-evidence` có thêm:

- `mucCoKhoangTiet`: **đúng ba mục** §63/65/66 với trạng thái `CHUNG_CU_KHOANG_CHUA_KHOA_TOAN_MENH_DE`.
- `chiTietMucDaChon.khoangTietNguonQ11`: dữ kiện khi chọn đúng ba mục, `null` cho 70 mục còn lại; không phải giấy chứng nhận trọn Nên/Kị.
- Web kiểm nguồn ba mục, thứ tự, chữ Hán, token điều kiện ngày, các cửa sổ 2025/2026 và kết quả đúng với ngày; hiển thị rõ **“chưa phải Nên”, “ngoài khoảng không tự thành Kị”**, tuyệt đối không có nút khuyên chọn ngày.

## Regression scope

- **365 ngày 2026** trên cùng bundle/73 mục; hai hướng 22 ngày và một factor pass/ngày.
- Ngày đầu/cuối tiết theo **3 múi giờ IANA**; tất cả giữ UNKNOWN trên đúng ranh.
- Forgery tests server: thiếu/đảo nguồn, thay chữ Hán, đổi status, thay date window kể cả đổi nhỏ không thay TRUE/FALSE, giả quyền phán ngày.
- API và web: cả ba nguồn có summary, detail đúng §63 và cảnh báo `Q11_NGUON_CO_KHOANG_TIET_KHI_CHUA_CO_ORACLE` + `Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE`; client chặn nguồn/nhãn/ngày giả.

**Không thay đổi độ phủ:** 5/73 đủ **chữ Việt–Hán** và 4/73 đủ **mọi điều kiện nguồn Q11 theo ngày ổn định**, chưa có nội dung nào cho phép nâng thêm §63/65/66 lên trọn Nên/Kị. Các mệnh đề ngày trong nhóm khoảng vẫn chặn tại [grammar boundary](d4-q11-source-grammar-boundary.md) cho đến khi có toàn toán tử và Q10 oracle. Không bổ sung vertical/API route mới.
