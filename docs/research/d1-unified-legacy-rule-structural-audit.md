# D1.7/D6 — Kiểm toán cấu trúc rule di sản tại cổng khởi động

Ngày 30/11/2026. Roadmap yêu cầu **một registry thống nhất**, tránh việc khai triển độc lập các “bộ luật chọn ngày” không có chứng cứ. Hệ thống hiện có **38 nghiệp vụ legacy** liên kết một phần với **38/73 đề mục Q11**, nhưng **không** có đủ phép cân Q10 hay oracle để chứng nhận chọn ngày theo sách.

## Kiểm toán đã nối vào runtime

`kiemTraQuyTacDiSanTruocKhoiDong` dùng **cùng `DungSuService.layQuyTac`** của 38 nghiệp vụ hiện có, không sinh 38 bộ rule mới. Trước khi Nest mở bất kỳ endpoint nào, `xacNhanRegistryHiepKyTruocKhoiDong()` sẽ kiểm:

- 38 giá trị `LoaiCongViec` phải đối ứng **duy nhất** với 38 mã vertical trong catalog canonical Q11; 35 mục nguyên thư chưa có vertical vẫn là **chưa triển khai**, không tự gán Kị hoặc mặc định an toàn.
- Mỗi mảng rule di sản phải có mã quy tắc không trùng trong cùng nghiệp vụ, đúng thuộc nghiệp vụ đó, loại tác động `NEN/KY` đúng kiểu, điều kiện đúng một trong sáu dạng (`YEU_TO/TRUC/CAN_NGAY/CHI_NGAY/NGAY_AM/THO_VUONG`), đúng miền giá trị 10 Can, 12 Chi, 12 Trực, 1–30 âm nhật và registry thần sát đã khai báo. **Không** cấp phép rule mới chỉ nhờ tên có trong enum.
- Mỗi rule phải có ít nhất một tham chiếu nguồn; mọi tham chiếu được xác thực bằng **chính `traNguonHiepKy`** đối với 36 quyển và hai bản chứng đã ghim. Sai tập Việt, giả file Hán, ngoài 36 quyển, trang số 0/âm hoặc source ID lạ bị chặn.
- Một rule thiếu phương pháp đọc hoặc thiếu chứng minh nguyên thư **vẫn chỉ là legacy**; cổng cấu trúc không biến nó thành Q11 independent oracle hay chứng minh Q10 đã giải xong. Báo cáo luôn có `phamVi: DI_SAN_CHI_KIEM_CAU_TRUC_KHONG_PHAI_ORACLE_Q10_Q11`, `soQuyTacDuocCapOracleQ10=0`.

Hàm chặn lỗi trước bootstrap là **fail-closed**; lỗi cấu trúc sẽ dừng API thay vì âm thầm phục vụ một rule di sản sai. Bộ test kiểm 38 nghiệp vụ thực tế và các tình huống giả duplicate ID/sai vertical, factor giả, kiểu điều kiện rác, âm nhật 31, nguồn Việt sai tập/Hán sai bản, không có source, lộ giá trị vượt phạm vi; test `bootstrap` xác nhận lỗi injection làm gate không cho khởi động.

Đây là **mở rộng cổng dữ liệu tĩnh** và đúng D1.7. Nó chưa đủ điều kiện cắm Q10 các khoản vào phép D4, cũng không bác bỏ tất cả rule di sản chỉ vì bản gốc chưa có oracle; tính năng legacy phải giữ thông báo phạm vi. **D1/D4/D5/D6 chưa được nghiệm thu trọn vẹn.**

Bộ focused Vitest liên quan, TypeScript và lint đạt. GitHub CI vẫn **tắt theo yêu cầu**; chưa gửi PR/merge. Không đổi D1 gate thành hoàn tất.
