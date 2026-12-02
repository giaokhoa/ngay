# D5 — Tải lại lịch cùng tháng không giữ trạng thái lỗi cũ

**02/12/2026. Sửa hành vi giao diện (không đổi thuật toán lịch và không mở phô chú Q10/Q11).**

## Trường hợp lỗi

Trên `/lich/:date`, khi API tải lịch tháng gặp lỗi, nút **Thử lại** tăng `lanTaiLai` để gọi API lại. Mã trước đó chỉ kiểm `tai.khoa !== khoa`; do tháng không đổi nên giao diện tiếp tục hiển thị cảnh báo lỗi cũ và nút **Thử lại** trong lúc lời gọi mới còn chờ. Thông tin hiển thị không phản ánh request đang thực sự chạy; người dùng có thể bấm lại lần nữa, làm hủy request vừa tạo.

## Cách sửa

- Mỗi kết quả tải API gồm **`khoa` tháng và `lanTaiLai`** riêng. Chỉ kết quả có cả hai giá trị bằng request đang hoạt động mới được phép hiển thị dữ liệu hoặc lỗi. Hàm `dangTaiYeuCauLichThang` xuất phát từ đúng điều kiện này.
- Khi người dùng nhấn **Thử lại** (dù cùng tháng), `lanTaiLai` tăng → điều kiện trở thành **đang tải**, dữ liệu/lỗi cũ không còn hiển thị. Khi trả lời về, kết quả được lưu cùng `lanTaiLai`; nếu request bị AbortController hủy (do đổi tháng hoặc retry khác), không ghi dữ liệu đã hủy.
- Đổi tháng cũng yêu cầu khớp khóa; chuyển tháng 02/2028→03/2028 hoặc quay về chỉ hiển thị dữ liệu đúng với tháng và lần tải hiện tại.
- Không thay đổi Can Chi, lịch âm, tiết khí, Trực, timezone, API, đường dẫn ngày hoặc nội dung cảnh báo `Phần phô chú Nên/Kị chưa công bố`.

## Kiểm chứng

- 2 test mới trong `public-calendar-page.spec.tsx` kiểm cùng-tháng retry và chuyển tháng; 4 test gốc bao gồm SSR không hỏi ngày sinh và dữ kiện lịch; 3 API calendar & 4 source-deep-link tests giữ nguyên.
- `pnpm --filter @ngay/web typecheck` và 13/13 test tập trung **PASS**.
- Cần chạy nghiệm thu toàn bộ và build trên commit ghim trước khi gộp. Source selection Q10 **0/31 full-day oracle** không đổi; issues #377/#388/#390/#395 vẫn mở. Không coi lỗi UX này là điều kiện để phát hành chức năng chọn ngày đầy đủ.
