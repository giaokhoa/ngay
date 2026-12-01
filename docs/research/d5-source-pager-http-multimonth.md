# D5 — Phân trang chứng cứ Q11 qua nhiều tháng, dùng một kernel Q10/Q11

**Ngày triển khai:** 01/12/2026. **Phạm vi:** sản phẩm J1↔J2, không phải tăng số rule/vertical Q11, không phải nguồn mới và không cấp phép chọn ngày.

## Đầu vào và phụ thuộc đúng roadmap

- **Chỉ một nguồn:** _Hiệp Kỷ Biện Phương Thư_, 36 quyển; `DANH_MUC_73_DUNG_SU_Q11` là danh mục **mục văn bản**, không có 73 evaluator độc lập. Hán Q10/Q11 được khóa SHA256 trong `HAN_CORPUS_MANIFEST`.
- Reuse `layTrangNguonUngVien` (`date-selection/selection-candidate-window.ts`), đã kiểm `KetQuaLuanHiepKy` ba trục, đúng `ruleRevision` pinned và `kiemTraKetQuaLuanHiepKyTruocCongBo`.
- Dữ kiện từng ngày chạy qua **chính** `ChungCuNguonQ11CongKhaiController.xemChungCuNgay` và `traChungCuHaiChieuQ11`, không tự khởi tạo engine/phép chọn ngày thứ hai.

## Tính năng thật

- Endpoint chung `GET /book/volumes/11/activity-source-pages` với `maMucNguon=Q11:SECTION_XX`, `tuNgay`, `denNgay`, optional `muiGio`, `conTro`, `gioiHan`. Không tạo endpoint riêng theo Dụng sự.
- Khoảng tối đa **366 ngày**, trang từ **1 đến 31 ngày**; `conTroTiepTheo` là ngày bắt đầu trang sau. Qua ranh tháng/năm và ngày nhuận mà không đổi thứ tự, bỏ ngày không khớp rule, lọc ngày “xấu” hoặc lựa chọn một ngày “tốt”. Một ngày chạy một lượt source kernel với factor service hiện tại; không tính cả khoảng 366 ngày trước khi phân trang.
- Mỗi phản hồi có `ketLuanToanKhoang: CHUA_DU_ORACLE_Q10_Q11`, `duocPhepXepHangNgay: false`, `ngayDaDuocChon: []`, và `KetQuaLuanHiepKy` theo **từng ngày** luôn `CHUA_KET_LUAN` / `CHUA_THE_KET_LUAN`; nguồn giả khiến cả trang thất bại, không có partial “ngày được gợi ý”.
- Giao diện `/chon-ngay` thêm checkbox **“Tra nhiều tháng”** (mặc định tắt); nút **“Xem trang chứng cứ tiếp theo”** dùng cursor, bảo toàn các ngày đã xem. Chế độ source range trong một tháng 1–31 ngày vẫn hoạt động, link cũ được giữ. Không đòi ngày sinh.
- Web client kiểm lại ngày, ID Q11, khoảng, cursor, số dòng, thứ tự, revision **đúng định dạng** và no-verdict trước khi hiển thị. Máy chủ kiểm pinned SHA thật; client format check không mạo nhận là oracle khác.

## Kiểm thử và giới hạn

- `book-activity-source-pages.spec.ts`: route controller chung, nguồn Q11 §51 qua tháng nhuận, Q11 §12 không có vertical, cùng outcome với endpoint một ngày, 400 cho tham số giả, fail-closed nếu nguồn trả Nên/Kị giả.
- `source-pages.spec.ts`: client kiểm cursor/đủ số ngày/trang, no-DOB, 366/31, forgery thử nghiệm, xử lý HTTP 503; `activity-source-range.spec.tsx` giữ tra nguồn cũ và mô tả mới.
- Không có capability kết luận giờ tốt/ngày tốt: **Q10 31 khoản vẫn 0/31 full-day oracle**, Q11 clause sources chưa đầy đủ về precedence/exceptions và Q32 720/720 chỉ là Thần giờ/Ngũ Bất Ngộ hẹp. D4/D5 gate **CHƯA ĐẠT**. D5 mới tăng UX tra **chứng cứ** có giới hạn đúng.
