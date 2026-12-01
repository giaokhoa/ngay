# D6 — Nhãn ngày legacy phải là dấu hiệu nguồn, không phải ngày tốt/xấu đã chứng nhận

**Ngày:** 01/12/2026. **Mục tiêu:** sửa giao diện `TrangChu` và `TrangXemNgay` vẫn dùng `Tốt/Nên tránh/Đại kỵ` và màu nền xanh/đỏ cho ngày legacy — gây nguy cơ hiểu thành phán quyết theo nguyên thư dù `gioiHanNguon` báo rõ chưa đủ Q10/Q11.

## Chính sách giao diện và nguồn

- `XepLoaiNgayApi` **giữ nguyên** `TOT/TRUNG_BINH/NEN_TRANH/DAI_KY/XUNG_TUOI` để tương thích API cũ, không tính lại hay thay đổi nguyên tắc `DanhGiaNgayService`; code tính legacy vẫn **không** được gọi là oracle sách.
- Một bảng hiển thị `nhanDauHieuNgayLegacy` chung giữa lịch tháng theo việc và tổng quan tháng; các nhãn trở thành **“Có dấu hiệu thuận”, “Chưa rõ”, “Có dấu hiệu cần tránh”, “Có dấu hiệu cản trở”, “Có dấu hiệu xung tuổi”**. Không dùng nhãn “Tốt”, “Đại kỵ” như kết luận của sách; không ngụ ý thiếu Kị thì ngày tốt.
- Thống kê trong lịch tháng đổi tên thành “Dấu thuận/Chưa rõ/Dấu tránh/Dấu cản trở/Dấu xung tuổi”; diễn giải rõ đây là **số ngày khớp quy tắc cũ**, chưa phải ngày có thể chọn.
- Thẻ ngày lịch tháng và tổng quan, cùng thẻ công việc, dùng CSS scope `ngay-legacy`/`tong-quan-legacy`/`muc-legacy` thay cho lớp xanh `tot` hay đỏ `dai-ky`; giao diện giữ khả năng bấm **để xem nguồn** nhưng không tô màu ngầm xếp hạng chính thức.
- Trang chủ bỏ lời hứa “Xem ngày nào hợp với việc gì” khi người dùng chưa có oracle; thay bằng mục tiêu đối chiếu dấu hiệu/nguyên thư, giữ cảnh báo `CanhBaoDanhGiaLegacy` hiện có và dẫn về tra chứng cứ Q11.

## Tách kiểm chứng

- `legacy-date-indication.spec.tsx` khóa đủ 5 nhãn một nguồn, SSR từng thẻ ngày ở 5 trạng thái không xuất chữ `Tốt/Đại kỵ` và không dùng lớp màu xếp hạng, SSR lịch tổng quan theo việc và toàn tháng; tests chỉ chứng minh **chính sách hiển thị**, không phải quy tắc lịch học.
- Logic ngày tốt theo đúng Hiệp Kỷ vẫn chỉ được phép hiển thị khi `kiemTraKetQuaLuanHiepKyTruocCongBo` đạt source admission Q10/Q11 độc lập; hiện **0/31 full-day oracle** nên tất cả ngày canonical **CHUA_KET_LUAN**. D6 chưa migrate hết 38 trường hợp và **PARTIAL**.
