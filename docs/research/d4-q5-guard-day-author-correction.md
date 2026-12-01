# D4 — 守日 Thủ nhật: khóa đúng **bảng đã được chính tác giả hiệu chính** trong Quyển 5

**Đối chiếu ngày 01/12/2026 từ bản gốc.** Việt _Hiệp Kỷ Biện Phương Thư_ Tập I trang in **426–429 / PDF scan 433–436**: mục Vương nhật/Quan nhật/Tướng nhật/Thủ nhật/Dân nhật, phần **Thích ý** bác lịch cổ về vị trí Thủ nhật và chốt **Xuân Thìn, Hạ Mùi, Thu Tuất, Đông Sửu** làm Thủ nhật (ứng với Thổ vượng của bốn mùa). Hán _欽定協紀辨方書_ Q5 **WYG_005-34b..37b**, nguồn pin `KR3g0051_005.txt`, SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`.

## Bảng dẫn cổ **không được lấy làm chuẩn**

Hán WYG_005-34b **trích lịch cũ** `守日者春酉夏子秋卯冬午`: **Xuân Dậu, Hạ Tý, Thu Mão, Đông Ngọ**. Sách _không chấp nhận_ đây là giá trị cuối cùng. Sau biện giải, WYG_005-36a nói **`春辰夏未秋戌冬丑者四序當王之土神也故曰守日`** (mệnh đề nguyên Hán trải nhiều dòng). WYG_005-37a..37b thảo luận nhầm chữ **守/牢** ở cổ lịch, chỉ rõ phải **đổi** hai tên này, và kết luận **`今從之`**. Bản Việt trang in 427–429 ghi đúng quá trình hiệu đính, không chỉ bảng cũ.

| Mùa theo Chi tháng tiết khí | Bảng cũ trích để bác | **Bảng Thủ nhật hiệu chính** |
| --------------------------- | -------------------- | ---------------------------- |
| Xuân (Dần/Mão/Thìn)         | Dậu                  | **Thìn**                     |
| Hạ (Tị/Ngọ/Mùi)             | Tý                   | **Mùi**                      |
| Thu (Thân/Dậu/Tuất)         | Mão                  | **Tuất**                     |
| Đông (Hợi/Tý/Sửu)           | Ngọ                  | **Sửu**                      |

Bảng hiệu chính này cũng khớp biện giải Q5 ở Tứ Kích (四擊): “**四季以土旺為守日四擊其衝也**”. Tứ Kích là Chi xung với Thủ nhật: Xuân Tuất/Hạ Sửu/Thu Thìn/Đông Mùi; **cùng một tháng chỉ có một Chi Thủ nhật và một Chi Tứ Kích khác nhau**. Không đồng nhất Thủ nhật với Vương nhật, Quan nhật, Tướng nhật hay ngày **đang Thổ Vượng** của Quyển 1.

## Mã và oracle độc lập

- `q5-guard-day-corrected-source.ts`: một hàm thuần `doiChieuThuNhatHieuDinhQ5(chiThangTheoTiet, chiNgay, nguCanToanNgay)` dùng `tinhMuaTheoChiThang` và **bảng hiệu chính**. Không hardcode ngày dân sự, không thêm `MaYeuTo` production, không tạo máy chọn ngày riêng; dùng đúng một lần tính factor/ngày của kernel Q10/Q11 hiện hữu.
- Chỉ hai tên mệnh đề nguyên Q11 **`Q11:MILITARY:守日`** (§20 安撫邊境 Việt p849, Hán WYG_011-11b) và **`Q11:SOURCE:守日`** (§§23/24 上官赴任 / 臨政親民 Việt p850, Hán WYG_011-12b) đọc từ bảng này; `官日/相日/臨日` vẫn UNKNOWN, các câu ghép đặc biệt vẫn giữ nguyên chưa đọc. §21/22 không có `守日` riêng, không được tự chèn.
- Dấu giao tiết đổi Chi tháng trong ngày dân sự làm phép Q5 theo mùa **`CHUA_DU_CHUNG_CU`**, dù chiều Trực/sao ở chính ngọ có kết quả. TRUE/FALSE chỉ là **khớp Nghi thô riêng Thủ nhật Q11**, **không** là Nên cuối cùng theo Quyển 10.
- Test độc lập từ byte Hán: kiểm sha256, hai bảng cũ/mới và câu `今從之`, 12 Chi tháng × 60 ngày CanChi **720 phép**; **60 khớp / 660 không khớp**, thêm **60 phản ví dụ** cho bảng cũ. Kiểm Thủ nhật vs Tứ Kích là hai Chi đối xung (12 tháng), 12×12 trường hợp giao tiết thiếu ngữ cảnh, giả source/folio/permission, 365 ngày thật 2026, 36 giao tiết ×3 múi giờ, tra hai chiều và cổng PC01.

**Kết quả giới hạn:** trên ngày ổn định 29/11/2026, còn **23 nhóm / 60 lá mệnh đề nguồn chưa biết** (từ 24/63 sau Tứ Kích), số mục Q11 đủ tất cả điều kiện riêng ngày **37/73 không đổi**. Bảng Thủ nhật đúng **không** hoàn thành cân cát–hung hoặc ngoại lệ: **Q10 full-day 0/31**, không cho phép chọn ngày nhậm chức, xuất quân hay bất kỳ ngày tốt nào. D4/D5 vẫn PARTIAL.
