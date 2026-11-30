# D6 — 38 route legacy kiểm trực tiếp với registry Q11 thật

**30/11/2026 — contract tests backend→frontend, CHƯA đạt D6 Gate.**

## Vấn đề

Bộ thử ban đầu của phần canonical deep link dùng fixture 73 mục giả lập, trong đó 38 vertical đầu tiên được gán theo thứ tự route frontend. Điều đó kiểm thử lỗi cấu trúc trùng/thiếu, nhưng không chứng minh mã nguồn thực tế 73 đề mục Quyển 11 ở backend khớp **38 route hiện hữu ở frontend**. Nếu một map source→vertical bị gán nhầm (mặc dù vẫn đủ số lượng), fixture giả không bắt được.

## Tăng chứng cứ

Test mới dùng trực tiếp **DANH_MUC_73_DUNG_SU_Q11** trong apps/api/src/sources/hiep-ky-q11-73-sections.ts, có nguồn Hán WYG_011 đã khóa; và **DUONG_DAN** trong apps/web/src/routes.ts. Chỉ ở phạm vi **unit test**, không thêm import API backend vào runtime bundle giao diện, không tạo API hoặc bộ luận ngày mới.

- Đối chiếu **từng** 38 route với **đúng** mã vertical của đề mục nguyên thư, kiểm duy nhất một mã section và ngược lại, không chỉ kiểm số lượng 38/73.
- Từng liên kết deep link /chon-ngay giữ chính xác maMucNguon và ngày đầu/cuối tháng nhuận (29/2/2028), không lộ ngày sinh, không có tham số ngày tốt.
- Cả 35 heading không vertical vẫn chỉ là mục nguồn, không có route giả/engine giả.
- Thử sửa registry thật để hai mục cùng chỉ một vertical phải fail-closed.

3 tests mới. Đây là kiểm tra catalog thực tế cho J1/J2/J6, **không chứng minh evaluator legacy đã chuyển sang shared engine**, cũng không cho phép phán ngày tốt/xấu khi Q10 còn thiếu oracle. D6 Gate và D4 Gate **vẫn CHƯA ĐẠT**.
