# D4 — Cú pháp nguyên thư Quyển 11: 73 mục, cùng một sổ dấu hiệu nguồn

**Trạng thái:** nhận diện các **dấu hiệu cú pháp Hán có thể kiểm tra trực tiếp trên nguyên văn**, chưa biên dịch đủ ngữ nghĩa. Là **lớp chứng cứ độc lập với 38 bộ quy tắc legacy**, không phải 73 evaluator và không cho phép kết luận ngày tốt/xấu.

## Vì sao chỉ kiểm tên thần sát vẫn chưa đủ?

Quyển 11 `用事` ghi một phía `宜`, một phía `忌`, nhưng có nhiều dạng câu **không thể diễn dịch thành một điều kiện đơn lẻ**. Ví dụ các chuỗi nguyên văn Hán mà ledger này kiểm được bằng chữ và vị trí trong corpus WYG đã ghim:

- **`又…與…併者`** trong **§6, §9, §12, §46**: một điều kiện Nên gồm nhiều yếu tố phải cùng hiện hoặc kết hợp, không phải bốn cách gọi của một sao. §12 `又天恩與驛馬天馬建日併者` chưa thể sinh Nên chỉ từ Thiên Ân hay Dịch Mã riêng lẻ.
- **`止宜` / `止忌`** trong **§8, §56, §58**: chỉ một công việc được nêu, không áp Nên/Kị lên toàn tên mục. §56 chia `壬日止忌開渠` và `卯日止忌穿井`; mỗi nhánh còn có điều kiện Can/Chi.
- **`土王用事後`** ở 15 mục có Kị: nguồn có chữ **“sau”**; không được lặng lẽ coi đó là cờ `dangThoVuong=true` hay mặc nhiên sau 18 ngày mà không đối chiếu cách đặt mốc Q1/Q5/Q10. Đây là **cổng về thời gian** cần oracle, không phải cách tính sao mới.
- Khoảng tiết khí: **§63** `立冬後立春前`, **§65** `霜降後立春前`, **§66** `雨水後立夏前`. Cần mốc tiết khí và múi giờ ở ngữ cảnh ngày, không chỉ Chi tháng.
- **§2** có câu chú `(又忌禄空上朔等日/見鋪註條例餘倣此)` dẫn đến Quyển 10; phải dùng cùng phép cân Q10, không tạo hai “Kị” không điều kiện từ tên Vô Lộc và Thượng Sóc.
- Sáu mục **§30, §37, §38, §47, §48, §67** không có dòng `宜` riêng được nối tới **đúng cụm chỉ tên các mục ấy trong lời kết chung Quyển 11**. Không xem đó là sáu trường hợp “không có ngày tốt”.
- Các mục **`忌無`** phải được lưu đúng như chữ nguồn; không tự phát sinh ngày tốt từ việc không ghi riêng dòng Kị.

## Triển khai có tính hệ thống

- `q11-original-grammar-ledger.ts` đọc **duy nhất** `NGUYEN_VAN_HAN_73_MUC_Q11`, sinh cùng một dạng `DauHieuNguPhapHanQ11`: `maMucNguon`, phía gốc `YI/JI/LOI_KET_CHUNG`, chữ Hán không sửa, offset ký tự, loại cấu trúc, trạng thái `CHUA_KHOA_NGU_NGHIA`. Các mẫu được giới hạn theo cấu trúc thật của tác phẩm; **không quét một chữ `後` trong tên sao `益後` rồi tưởng là điều kiện thời gian**.
- **Cổng nguồn chung Q10/Q11** gắn mã cảnh báo cú pháp vào **đúng mục gốc trong 73 mục**, kể cả 35 mục chưa crosswalk; không đổ một ngoại lệ riêng sang mọi ngày/mọi việc. Đồng thời các mệnh đề đã đọc chỉ bằng tên thần sát vẫn **không được nâng thành full-section oracle**.
- `GET /book/volumes/11/original-clauses` trả dấu hiệu cú pháp Hán thật, từng vị trí; client kiểm đoạn chữ và trạng thái chưa đủ cú pháp; người dùng thấy trực tiếp khi đọc nguyên thư. `GET /book/volumes/11/day-source-evidence` trả lý do chưa đủ phép luận tương ứng khi hỏi theo ngày.
- **Phạm vi nhận diện không có nghĩa là toàn bộ ngữ pháp đã được mô hình hóa.** Chưa có parser/bộ giải cho từng `又/與/併`, chưa giải chung Q10 31 khoản/PC23, Q12 Hai Xã, hoặc quy định người/phương hướng/giờ Q32–34. Tất cả `daKhoaCuPhapToanMuc=false` và `duocKetLuanNgay=false`.

## Kiểm chứng

Các oracle kiểm 73 mục nguyên thư, vị trí đối chiếu chính xác với nguyên văn Hán `宜/忌` hoặc lời kết, những điểm cấu trúc có quyển/trang Hán đã ghim, ngày thực cùng cổng Q10/Q11, API chọn mục nguồn, và UI không phát hành lời khuyên ngày. **Không** dùng số lượng dấu hiệu cú pháp/614 phép đọc thần sát để suy ra tỷ lệ hoàn thành sách.

Nguồn: [73 Hán nguyên văn Quyển 11](d1-q11-73-verbatim-han-clauses.md); [chữ Hán từng rule](d4-q11-original-han-lexeme-guard.md); [một danh tính Q10/Q11](d4-q10-q11-original-section-identity.md); [cổng nguyên thư](d4-q10-q11-source-readiness-gate.md).

**Cổng thực thi tiếp nối:** [D4 ngăn raw witness vi phạm ngữ pháp gốc](d4-q11-source-grammar-boundary.md). Sổ dấu hiệu không chỉ hiển thị cảnh báo: witness có phép đọc sai \`土王用事後\` hoặc tách token từ \`又…併者\` phải bị giữ UNKNOWN ngay tại nguồn.
