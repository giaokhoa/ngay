# D6 — Mỗi ô giờ legacy phải công bố trạng thái chưa được chứng nhận theo sách

**Ngày:** 01/12/2026. **Mục đích:** giảm nguy cơ hiểu nhầm nhãn `NEN_DUNG` của bộ phân loại giờ cũ thành "giờ tốt đã được chứng thực theo Hiệp Kỷ". Không chỉnh công thức giờ, không tự sinh quy tắc bổ sung hoặc công bố phô chú Quyển 10.

## Ranh giới được kiểm chứng

- Quyển 32 đã đối chiếu 60×12 ô **chỉ cho hai sự kiện hẹp**: tên Thần giờ và dấu Ngũ Bất Ngộ, trong đó kiểm trực tiếp Hán khả dụng cho 59/60 ngày. Điều đó **không** chứng minh giờ tốt của một Dụng sự: còn nhiều dấu trong bảng giờ và ngoại lệ Quyển 10 chưa có oracle toàn ngày/giờ. Xem [kiểm tra Hán độc lập và mutation](d2-q32-independent-han-corpus-mutation-audit.md).
- `xetCacGioTrongNgay` trả 12 `GioDuocChon` có các dấu hiệu lịch, nhãn legacy `NEN_DUNG/NEN_TRANH` để bảo toàn tương thích cũ. **Mỗi** ô giờ nay có `phamVi: GIO_THAM_KHAO_LEGACY_CHUA_DU_Q32_Q10`, `duocKetLuanGioTheoSach: false`.
- `kiemTraGioLegacyTruocCongBo` kiểm 12 ô giờ đúng thứ tự Tý→Hợi, đủ scope và false verdict **tại máy chủ**, được gọi ở một route `GET /date-selection/chi-tiet` cho cả biến thể năm sinh và ngày sinh. Nếu xuất hiện kết luận giả / mất ô, **từ chối toàn phản hồi**.
- Web `kiemTraGioLegacyChuaKetLuan` và `docKetQuaGioLegacy` kiểm lại phạm vi response cha, đủ 12 chi giờ, false verdict từng ô trước khi truyền kết quả qua hai client đọc giờ; `BangGio` tự fail-closed khi nhận props sai, không hiển thị 12 thẻ giờ mạo danh.
- Giao diện bỏ lời hứa "Chọn giờ sau khi đã chọn ngày" và chữ "Nên dùng" trong thẻ; thay **"Đối chiếu dấu hiệu giờ (tham khảo)"**, **"Có dấu hiệu thuận / Có dấu hiệu tránh / Chưa rõ / Có dấu hiệu xung tuổi"**, cùng cảnh báo chưa đủ oracle Quyển 10/32 để kết luận cát/hung. **Không** đổi nội bộ thuật toán legacy để giả vờ đã được source-certified.

## Kiểm thử

- API `selected-hour.spec.ts`: 60 Can Chi ngày × 12 giờ = 720 ô cùng `false` và scope minh bạch; đổi riêng mỗi ô sang `duocKetLuanGioTheoSach:true` hoặc `phamVi` giả => 1.440 đột biến đều bị từ chối; từ chối đảo thứ tự và thiếu ô. Tests Quyển 32 độc lập vẫn chạy nguyên trạng.
- Web `hour-legacy-scope.spec.tsx`: kiểm SSR không có chữ `Nên dùng`, biểu thị tham khảo; hai client endpoint legacy cùng được kiểm schema; cố tạo scope đã chứng nhận, kết quả true, rút/trùng/đảo giờ hoặc giả parent admission đều bị từ chối.

**Chưa giải quyết:** chưa có thuật toán quyết định giờ toàn sách; không tăng số oracle Quyển 10 (vẫn **0/31** full-day), không nâng D4/D5/D6 lên complete. Cổng xuất bản nguồn chính `kiemTraKetQuaLuanHiepKyTruocCongBo` vẫn fail-closed. 38 vertical cũ là **legacy**, phải tiếp tục migrate theo kernel Q10/Q11 và chứng thư nguồn độc lập.
