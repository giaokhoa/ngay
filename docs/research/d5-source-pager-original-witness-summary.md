# D5 — Chứng cứ từng ngày trong trang tra nhiều tháng, không chấm điểm

**Ngày triển khai:** 01/12/2026. **Nguồn:** chỉ nguyên thư _Hiệp Kỷ Biện Phương Thư_ như [cổng D5 Q10/Q11 chung](d5-source-pager-http-multimonth.md), không thêm sách, Q11 vertical, quy tắc cân cát–hung hoặc engine mới.

## Vì sao cần thêm

Chế độ tra cứu Q11 một tháng hiện cho từng ngày số mệnh đề Nên/Kị **nguyên bản có chứng khớp** (không phải tốt/xấu). Endpoint phân trang nhiều tháng mới chỉ hiển thị ngày và `CHUA_KET_LUAN`, làm người đọc không thấy dấu vết nào để tiếp tục tra nguồn. Mục này nối **đúng những chứng cứ ngày gốc đã tính**, không tăng số lần tính yếu tố.

## Luồng hiện thực

- Giữ duy nhất `ChungCuNguonQ11CongKhaiController.xemChungCuNgay` → `traChungCuHaiChieuQ11` và callback `layTrangNguonUngVien` đã có; chính trong callback thu giữ `chiTietMucDaChon` và các trường nguyên bản `soDieuKienNenNguon`, `soDieuKienKyNguon`, `lyDoChuaDuKetLuan` vào map theo ngày. Không tính factors thêm lần nữa.
- Khi toàn trang đã qua `kiemTraKetQuaLuanHiepKyTruocCongBo`, map chứng gốc cho từng ngày vào `chungCuNguon` trên cùng `dong`, với `soDieuKienNenNguonKhop`, `soDieuKienKyNguonKhop`, `lyDoChan` và **`duocKetLuanNgay:false`**. Validator từ chối ngày trùng/mất, sai mã Q11, số count khác danh sách mệnh đề, count âm và thiếu lý do `Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE`; một sai lệch abort toàn trang.
- Web kiểm số nguyên không âm, đầy đủ blocked reason và false verdict trước khi render. Chế độ “Tra nhiều tháng” hiện cho **dấu vết Nên/Kị gốc khớp**, đúng lời nhắc rằng đây **không phải điểm số, lời khuyên hoặc xếp hạng ngày**. Chế độ tra một tháng và deep link giữ nguyên.
- Test API kiểm 4 ngày từ hai trang 28/02–02/03/2028 đi qua một lượt factor/ngày, khớp **độc lập** với chi tiết `xemChungCuNgay` và từ chối count bị giả. HTTP Nest khởi động thật trả schema có dấu vết; Web client test từ chối nguồn giả hoặc kết luận được nâng sai.

**Hạn chế được giữ:** 60/60 hàng Q32 và 720/720 ô chỉ khóa tên Thần giờ/Ngũ Bất Ngộ hẹp. Q10 vẫn 0/31 oracle full-day; không sửa ngoại lệ, thứ tự phô chú hay điều kiện tuyển chọn. D4/D5 verdict gates **PARTIAL**, không tự mở ngày tốt/giờ tốt.
