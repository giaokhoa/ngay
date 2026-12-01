# D8 — Công khai bốn dòng Nguyệt biểu Q20–Q31 kèm hai chỗ lược Mẫu Thương trong bản Việt

**Ngày kiểm tra nguyên nguồn:** 01/12/2026; sử dụng đúng Tập II PDF người dùng cung cấp (ảnh gốc in367/PDF368, in451/PDF453, in535/PDF538, in622/PDF625), **không OCR**, và 12 nguyên văn Hán pin Kanripo WYG thuộc [PR #396](d4-q20-q31-four-after-earth-month-headers-book-only.md). **Phạm vi này là đối chiếu VĂN BẢN ĐẦU THÁNG**. Nó **không đưa ra phán quyết Nghi/Kị ngày** hay chứng 15 mệnh đề 土王用事後.

## Dữ liệu đã có ở nguồn ghim — hai loại sai khác

- Bốn tháng theo tiết khí **tháng ba (Thìn) / sáu (Mùi) / chín (Tuất) / chạp (Sửu)** đều in dòng “Sau Thổ vượng dụng sự: Kị tu tạo, động thổ” trong **Việt Tập II**; Hán tương ứng **WYG_021-2b / 024-2b / 027-2a / 030-2b** có `土王用事後忌修造動土...`.
- **CHỈ tháng ba và tháng sáu, bản Việt còn có dòng riêng** “Ngày Tị Ngọ thêm Mẫu thương”. **THÁNG CHÍN và CHẠP bản Việt KHÔNG IN dòng ấy**, mặc dù hai bản Hán Q27/Q30 vẫn có `日添母倉`. Do đó code trả **`mauThuongBanViet:null`**, không dịch nhầm từ Hán.
- **Ngoài việc Việt lược dòng**, Hán tháng chín có chính xác **`己午`**, là chữ **己** (Can Kỷ), khác ba bản Hán còn lại dùng **`巳午`**, chữ **巳** (Chi Tị). Vì Việt tháng chín không có dòng Mẫu thương, **không thể nói chữ Hán 己 “khác chữ Tị ở chính dòng Việt tháng chín”**.
- Tám đầu tháng Hán còn lại **không có dòng** `土王用事後忌修造動土`; việc vắng dòng **KHÔNG** là toán hạng nguồn `KHONG_KHOP_DIEU_KIEN` cho Q11.

Đây là đính chính một **lỗi đọc bản Việt trong bản thảo PR #396 cũ**; commit **`c4df1bf`** của PR #396 sửa bản ghi nguồn, lưu riêng hai loại sai khác, test độc lập đủ bốn ảnh và full CI local **16.627 API +182 Web** đạt.

## Luồng mới ra màn hình, giữ nguyên 1 factor pass/ngày

1. `lapBoChungCuNguonQ10Q11TheoNgay` đã lưu witness `phuChuThoVuongNguyetBieu`. Hàm **traChungCuHaiChieuQ11** chỉ **chiếu lại cùng object** trong mảng theo ngày, không tính thần sát mới hoặc tạo calendar thứ hai.
2. **GET `/book/volumes/11/day-source-evidence`** trả luôn chứng thư đầu tháng theo chính ngày và múi giờ, kể cả khi người xem **không chọn mục Q11**. Với mục Q11 §40, §71 hay §68, chứng thư này vẫn không chạm các leaf `土王用事後` (UNKNOWN) và không mở phán quyết Quyển 10.
3. Client **`kiemTraPhuChuThoVuongNguyetBieuQ20Q31`** đọc bảng 12 chi theo tiết khí và **bốn hàng nguồn Hán–Việt tự chép độc lập**, kiểm từng trường quyển/trang/glyph/bản Việt có/không có dòng, trạng thái nguồn và tất cả cờ quyền phải là `false`. Không tin mệnh đề từ server nếu giả đổi `己` thành `巳`, thêm sai dòng Tị Ngọ bản Việt, sửa ngày trang hoặc đổi quyền kết luận. **Việc xác định ngày→chi tháng theo lịch IANA được gate SERVER kiểm độc lập**; Web không tự cài tính tiết khí/Âm lịch mới.
4. **Giao diện chỉ mô tả dòng đầu tháng** với cả Hán lẫn Việt, nêu hai trang có **lược hẳn dòng Mẫu Thương**, và nói rõ: `土王用事後` chưa có ranh ngày được chứng, không đưa ra Kị/Nghi hoặc ngày tốt/xấu. Vào ngày có Jie đổi chi tháng, witness nguồn = `CHUA_XAC_DINH_CA_NGAY_GIAO_TIET`, không lấy tháng trưa làm toàn ngày.

## Bộ kiểm thử

- **API 4 test:** bốn ngày thật đại diện tháng 3/6/9/12, 8 tháng không có ghi chú, 5 Jie, một Nest HTTP GET thật Q11 mà không có mục chọn, không có ngày đã chọn, mỗi ngày chỉ 1 factor pass.
- **Web 4 test:** bốn bản nguồn Hán/Việt với dòng tháng 9/12 vắng hẳn, tám tháng không có ghi chú, phản hồi UNKNOWN trên Jie, **21 dạng giả** nguồn/mã/folio/glyph/missing line/phán quyết bị từ chối. SSR hiển thị dòng Hán như Hán, không dựng dòng Việt.
- Existing Q11 73/73 **văn bản** không đổi; **29/11/2026** 56/73 đủ mệnh đề nguồn ngày, 3 nhóm/17 leaf UNKNOWN; Q10 0/31 phép cân ngoại lệ full-day vẫn giữ khóa. Không quảng bá bất kỳ ngày/giờ tốt hay lời khuyên động thổ/chữa bệnh nào.

**Cổng phát hành**: GitHub workflow `CI` đang `disabled_manually` ([#381](https://github.com/giaokhoa/ngay/issues/381)), PR stack mở và **không merge**. Vấn đề ranh ngày “sau” giữ [#377](https://github.com/giaokhoa/ngay/issues/377); cân Q10 [#388](https://github.com/giaokhoa/ngay/issues/388).
