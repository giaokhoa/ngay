# Q10 — 50 Chuyên Kị gốc còn thiếu, theo từng việc và việc con

**Ngày 02/12/2026. Phạm vi: chứng cứ Chuyên Kị của từng việc, không phải phô chú hay kết luận ngày cuối.**

## Hai chứng bản và nguyên văn

- Việt Tập I **in trang 821/PDF 828**, trực tiếp ảnh: **Thổ Phù, Địa Nang** (土符 地囊) và 15 việc liên quan xây dựng/đất đai; **gặp Đức/Hợp/Xá/Nguyện vẫn Kị**. Không được lẫn Thổ Phù (土符) với yếu tố khác Thổ Phủ (土府).
- Việt Tập I **in trang 822/PDF 829**: **Quy Kị** (歸忌) cho Bàn di và Viễn hồi; gặp Đức/Hợp/Xá/Nguyện vẫn Kị.
- Hán Q10 corpus đã ghim SHA 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5, WYG_010-62a..62b: 土符　地囊, 15 việc và 與德合赦願併猶忌. WYG_010-63a: 歸忌, 忌般移逺廻, 與德合赦願併猶忌.
- Hán Q11 corpus SHA b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be: 歸忌 trong §§29–30, 土符/地囊 trong §§40, 41, 42, 43, 44, 46, 55, 56, 57, 58, 60, 61, 62, 68, 71. Đã đối chiếu Việt in 859/PDF866 và Hán Q11 WYG_011-22a cho §58.

## Bổ sung nguyên thư Vãng Vong (18 mục Q11)

**Đã mở trực tiếp ảnh Việt Tập I in 822/PDF829**, phần **Vãng Vong – Khí Vãng Vong**, và phần chú giải của sách. Hán Q10 WYG_010-63b..64a ghi tên **徃亡　氣徃亡**, danh mục điều Kị với ghi chú **與德合赦願併猶忌**. Cả hai chứng bản nêu rất rõ: **không Kị “thi ân phong bái”**, nhưng **giữ Kị “chiêu hiền” và “tuyên chính sự”**, sửa sai khác của bản cũ. Vì thế Q11 §8 không nhận chứng thư Vãng Vong; §§9 và 12 có.

Mô-đun chỉ dùng **lá Q11 往亡** có phép đọc Q6, _không nhập nhằng_ với điều kiện riêng **氣徃亡 (Khí Vãng Vong)** khi chưa có nguồn/điều kiện độc lập. Có **18 mục Q11** mang đúng lá Kị 往亡: §§4, 5, 6, 9, 12, 19, 20, 21, 22, 23, 24, 27, 28, 29, 36, 64, 65, 66. Chúng đi qua cùng kernel lịch Q6, không tính thêm thần sát; việc Q11 không có lá nguồn gốc **không** bị gán Kị.

## Phép luận nguồn và giới hạn

Chứng thư ngày/múi giờ có **50 cặp gốc**: Quy Kị × 2 mục Bàn di/Viễn hồi; Thổ Phù × 15 và Địa Nang × 15 công việc đất đai; Vãng Vong × 18 mục Q11. Toàn bộ điều kiện ngày lấy từ **đúng lá Kị nguồn Q11** đã chứng theo Q6/Q4; không sinh tháng/lịch riêng, không tính thêm thần sát.

**Q11 §58 là trường hợp quan trọng: nguyên mục 補垣塞穴 gồm vá tường và lấp hầm hố, cuối đoạn Kị chỉ ghi 止忌補垣.** Do vậy Thổ Phù/Địa Nang chỉ áp dụng cho **việc con 補垣**, không lan thành Kị cả §58 hay lấp hầm hố 塞穴. Quy tắc Q10 PC26 cấm ghi Nên 塞穴 là một điều khoản riêng, không được nhập nhằng.

- API dùng chung một ngày, dải ngày và phân trang J2/J4 xuất 50 chứng thư theo việc và cảnh báo nguồn phù hợp; web kiểm 50 cặp nguồn đúng thứ tự, tên yếu tố, trang và việc con. Chống giả trạng thái, sai việc và quyền xóa Kị.
- Cổng cân Q10 sáu bậc loại trừ khi **Chuyên Kị nguồn khớp đúng công việc**, nhưng §58 chỉ có chứng thư theo **việc con vá tường**, không khóa bừa việc lấp hầm hố. Gặp ngày giao tiết, yếu tố tháng Q6 giữ UNKNOWN, không suy từ giữa ngày.
- Các nhánh vẫn không có phô chú cuối, không có quyền xếp hạng hoặc chọn ngày. Không đếm 50 chứng thư như 32 điều khoản Phô chú Q10.

Test ghim bytes Hán Q10 SHA/nguyên văn, bảng Quy Kị Q6 12 tháng theo 四孟丑四仲寅四季子, **365 ngày thực** 2026, **36 ngày giao tiết × 3 múi giờ IANA**, kiểm toàn 50 chứng thư Q11 và giả mạo/đảo phạm vi; không làm thay đổi Q10 0/31 oracle cả ngày hoặc 15 điều kiện 土王用事後 còn chưa khóa.

## Smoke HTTP thực tế trên artifact đã build (API một ngày, dải và phân trang)

- **04/01/2026 Q11 §29 Bàn di**: điều kiện **歸忌** khớp, cổng sáu bậc giữ đúng Chuyên Kị của việc di chuyển.
- **14/01/2026 Q11 §40 Xây cung thất**: điều kiện **土符** khớp, cổng sáu bậc giữ đúng công việc này.
- **04/03/2026 Q11 §58 Vá tường/lấp hầm hố**: điều kiện **土符** khớp **chỉ cho việc con 補垣**, cổng sáu bậc cấp mục không có Kị chung này; không gán Kị sang 塞穴.

Ở cả ba mẫu, ba API dùng chung đồng thuận cùng ngày/mục/phạm vi; đều trả không có ngày được chọn, không được phân hạng, không có kết luận phô chú cả ngày.

## HTTP thực tế mở rộng Vãng Vong (Việt Tập I in 822/PDF 829)

Ngày **15/01/2026** ở **Asia/Ho_Chi_Minh**: chứng thư Q11 **§9**, **§12** và **§29** ghi đúng điều kiện Kị nguồn **往亡** khớp, cổng sáu bậc không được xóa nhân tố này theo phép chung. **§8** (施恩封拜) không nhận chứng thư Vãng Vong, khớp lời đính chính của tác giả ngay trang 822. Ba API một ngày/khoảng/trang trả cùng phạm vi và không đề xuất ngày. Khí Vãng Vong **氣徃亡** chưa được khẳng định riêng.
