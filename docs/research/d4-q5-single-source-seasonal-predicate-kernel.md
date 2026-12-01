# D4 Q5 — Một kernel **đọc điều kiện nguồn Chi mùa × Chi ngày**, không bốn nhánh thuật toán hardcode

**Ngày 01/12/2026.** Bốn bảng của chính _Hiệp Kỷ Biện Phương Thư_ Quyển 5 có phép so vị trí nguồn tương tự nhau, nhưng ngữ nghĩa gốc, trang nguồn và hành động cuối cùng **không** giống nhau:

| Chứng cứ nguyên bản riêng biệt                                         | Bảng nguồn dùng trong code (Xuân / Hạ / Thu / Đông) | Ngữ nghĩa có chứng thư, không bị gộp                               |
| ---------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------ |
| **四擊** Tứ Kích, Việt I in430–431/PDF437–438, Hán WYG_005-38b..39a    | **Tuất / Sửu / Thìn / Mùi**                         | Lá Kị quân sự Q11 §§20/21/22, không mặc định Kị ngày cuối          |
| **守日** Thủ nhật, Việt I in426–429/PDF433–436, Hán WYG_005-34b..37b   | **Thìn / Mùi / Tuất / Sửu**                         | Lá Nghi Q11 §20/23/24; tác giả bác bảng cổ Dậu/Tý/Mão/Ngọ          |
| **官日** Quan nhật, Việt I in426–429/PDF433–436, Hán WYG_005-34b..36a  | **Mão / Ngọ / Dậu / Tý**                            | Lá Nghi §§23/24, **không** đảo với Vương nhật 王日 Dần/Tỵ/Thân/Hợi |
| **相日** Tướng nhật, Việt I in427–429/PDF434–436, Hán WYG_005-34b..37a | **Tỵ / Thân / Hợi / Dần**                           | Lá Nghi §§23/24, **không** nhập với Dân nhật 民日 Ngọ/Dậu/Tý/Mão   |

Hán nguyên byte `KR3g0051_005.txt` pin SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`. Từng nguồn giữ `NGUON_*` riêng, hàm kiểm source revision/folio/chữ Việt/Hán riêng, ngữ nghĩa Nghi/Kị riêng và oracle riêng. Không suy bảng nào là biến thể của bảng khác chỉ vì cùng có bốn hàng mùa.

## Mã nguồn sau chuẩn hóa

**Một hàm thuần** `doiChieuViTriChiNgayTheoMuaQ5` tại `apps/api/src/factors/q5-seasonal-source-condition.ts` nhận **chứng thư bảng gốc từ caller**, `chiThangTheoTiet`, `chiNgay`, `daKhoaKhongGiaoTietDoiThang`. Hàm duy nhất đảm nhận:

1. Xác nhận bảng mùa có đủ bốn Chi hợp lệ, đồng thời chặn trùng Chi giữa hai tên Hán mà sách yêu cầu **không được gộp** (`官日 ≠ 王日`, `相日 ≠ 民日`).
2. Nếu thiếu ngữ cảnh hoặc có **Jie đổi tháng trong một ngày dân sự**, trả **`CHUA_DU_CHUNG_CU`**, không coi là FALSE và không dùng tháng tại chính ngọ thay cả ngày.
3. Nếu đã chứng minh ngày ổn định, lấy mùa từ `tinhMuaTheoChiThang` **một lần** rồi so Chi ngày với Chi nguồn theo mùa, trả `KHOP_DIEU_KIEN` hoặc `KHONG_KHOP_DIEU_KIEN`.
4. Mọi nhánh đều có `duocKetLuanNgay:false`. Kernel không tự tạo source ref, không tính lại thần sát, không có điểm, thứ hạng ngày, phô chú Q10, giờ hay phương hướng.

Bốn hàm nguồn `doiChieuTuKichNguonQ5`, `doiChieuThuNhatHieuDinhQ5`, `doiChieuQuanNhatKhongDaoQ5`, `doiChieuTuongNhatNguonQ5` chỉ làm ba việc: **kiểm chứng dữ liệu nguồn riêng → truyền bảng riêng vào kernel chung → ghép lại `ThamChieuNguon` riêng vào cùng trạng thái**. Kết quả API người dùng đang xem không đổi schema hay thứ tự mục.

## Kiểm thử độc lập, chống hardcode

- **2.880 ca**: 4 bảng × 12 Chi tháng tiết khí × 60 Can Chi ngày. Test có bốn oracle bốn mùa **tự chép từ bản Việt–Hán** mà **không nhập bảng source từ production**, so với cả kết quả kernel chung và bốn wrapper. Dự kiến **240 khớp / 2.640 không khớp**, không hardcode bất kỳ ngày dân sự.
- **1.152 probe**: 4 bảng × 12 tháng × 12 Chi ngày × hai tình huống thiếu chứng cứ. Mọi probe vẫn `UNKNOWN`, `chiKhopMua:null`, `duocKetLuanNgay:false`.
- Mutation không thể tráo `Q11:` thành mã nguồn `Q5:`, tráo Chi không nằm trong 12 địa chi, hoặc tạo bảng **Quan=Vương/Tướng=Dân** kể cả khi người dùng chọn ngày giao tiết còn UNKNOWN.
- Bộ test nguồn độc lập cũ của bốn bảng (Hán SHA, bản hiệu chính và phản ví dụ) vẫn **chạy nguyên vẹn**. Regression dùng ngày thật, 36 lần đổi tháng×ba múi giờ, chứng nhận một lần tính factor/ngày, hai luồng ngày→việc và việc→ngày vẫn áp dụng. Không được đánh đồng tổng số test với oracle cân cát–hung.

**Trạng thái không nâng:** tại 29/11/2026, Q11 vẫn **37/73** mục đủ toàn bộ mệnh đề gốc theo ngày ổn định, **21 nhóm/56 lá UNKNOWN** chưa giải được; **Q10 0/31 full-day oracle**. D4/D5 và toàn bộ 36 quyển chưa hoàn thành. Đây là nâng cấp **khả năng dùng chung phép tính**, không phải tăng thêm thần sát hay được quyền chọn ngày tốt.
