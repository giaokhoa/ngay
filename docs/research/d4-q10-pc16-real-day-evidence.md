# D4 — Nguyệt yếm Quyển 4 trên **ngày thực** cho Q10 khoản 16

**Chứng cứ nguồn và phạm vi**

- **Q4**: `月厭` (Nguyệt yếm) ứng vị trí theo Chi tháng, bản Việt Tập I p347 và Hán Quyển 4. Bảng 12×12 đã có oracle độc lập ở `q4-shared-position-factors.spec.ts` và `han-q4-month-table-oracle.spec.ts`.
- **Q10**: bản Việt Tập I trang in 836 / PDF 843, Hán `WYG_010-75a`: `凡月厭忌行幸上官不註宜頒詔施恩封拜詔命公卿招賢舉正直遇宜宣政事之日則改宣為布`. **Chỉ** câu này trực tiếp xác định cấm Hành hạnh/Thượng quan khi có Nguyệt yếm, rồi lược chú Nên bốn mục công vụ và đổi tên Tuyên → Bố.
- **Q11**: các mục được lược Nên là `SECTION_06 頒詔`, `SECTION_08 施恩封拜`, `SECTION_09 詔命公卿招賢`, `SECTION_10 舉正直`. `SECTION_12 宣政事` chỉ được đổi **nhãn hiển thị** thành `SECTION_13 布政事` nếu thật sự có Nên nguồn.

## Một bộ luận — một verifier ngày/thần sát

Không tạo activity engine riêng cho Nguyệt yếm. Cập nhật **chính**
`lapChungCuPhoChuQ10TuNgay` thuộc `q10-calendar-evidence.ts`:
lấy tháng theo tiết khí và Chi ngày từ `TinhLichService`, gọi
**một lần** `TinhYeuToNgayService.tinh`, rồi đối chiếu
các mẩu chứng cứ của Quyển 4 (`月厭`) và Quyển 6 (`往亡`)
bằng **một** helper `kiemTraYeuToTheoChiThangDaKhoa` nay ở module trung lập `factors/monthly-source-proof.ts` dùng cả Q10 và Q11.

Cổng kiểm cho từng sao yêu cầu:

- Định nghĩa sao duy nhất, không có factor trùng.
- Kết quả factor service khớp **bảng nguồn đã khóa** ở đúng Chi tháng và Chi ngày; mismatch là lỗi, không đoán lại.
- Source refs Việt–Hán, đúng Quyển 4, chữ `月厭`, đều `daXacMinh: true`. Không lấy một tên đồng vị `地火` làm chứng cứ thay `月厭`.
- Tiết khí đổi Chi tháng trong ngày địa phương thì **không khẳng định** sao của cả ngày từ chính ngọ. Giữ trạng thái `CHUA_XAC_MINH`.

## Trạng thái và kết nối PC16

| Chứng cứ                                                | `context.nguyetYemPC16.tinhTrang`                 | Kết quả khi kernel có source Q11 đã khóa                             |
| ------------------------------------------------------- | ------------------------------------------------- | -------------------------------------------------------------------- |
| Đủ nguồn Q4, **có** `月厭` và không giao tiết đổi tháng | `DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN` | Chỉ lược `chuNen` của bốn section và đổi nhãn §12 → §13 có điều kiện |
| Đủ nguồn Q4, **không có** `月厭`                        | `DA_XAC_MINH_KHONG_PHAM`                          | Không lược Nên                                                       |
| Có tiết đổi tháng hoặc chứng cứ sao chưa khóa           | `CHUA_XAC_MINH`                                   | Không lược Nên; không đổi nhãn                                       |

`nguyetYem` còn được trả kèm `maYeuTo`, source refs và
trạng thái chi tiết về giao tiết / thiếu nguồn. **Cùng**
`NguCanPhoChuQ10` bao gồm chứng cứ PC15 Vãng vong,
PC16 Nguyệt yếm và PC27 ngày Khai.

## Kiểm thử và hạn chế

8 tests mới (`q10-pc16-real-factor-evidence.spec.ts`):
nguồn Hán nguyên văn, Q4 đồng vị `月厭/地火` nhưng
identity khác, ngày thực có/không Nguyệt yếm tháng 11/2026,
chạy 4 lược Nên + đổi nhãn trong shared kernel,
ba múi giờ ngày Lập Xuân, source thiếu, duplicate/mismatch,
bất biến raw Q11 và không tự sinh DOB.

**Điểm chưa có:** một oracle toàn bộ Q11 Nên/Kị cho từng
ngày và toàn bộ precedence Q10 ngoài khoản 16.
Các `DuKienPhoChuQ10[]` trong tests **vẫn là synthetic**,
không phải Nên thật của những ngày thử. Chưa bật production
`calendar/date-selection`, không tuyên bố xét người/hướng
hoặc giờ phù hợp, không có chứng cứ 36 quyển hoàn chỉnh.

Xem [PC16 semantic guard](d4-q10-pc16-nguyet-yem.md),
[PC15 theo ngày thật](d4-q10-pc15-real-day-evidence.md),
[nguồn ngày Khai](d4-q10-pc27-real-day-evidence.md).
