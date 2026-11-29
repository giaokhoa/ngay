# D4 — §67 乘船渡水 / Đi thuyền vượt sông nước: không Nên riêng, năm Kị có oracle Q4/Q5/Q6

> **Cập nhật §47 (29/11/2026):** [Đúc đồ §47 đã khóa mười Kị nguồn Q4/Q5/Q6/Q20](d4-q11-casting-section-47.md); mốc hiện là **9/73 Q11 đủ văn bản**, **8/73 Q11 đủ điều kiện trên ngày không giao tiết**. §38 còn thiếu oracle Huyết Kị, Q10 **0/31 full-day oracle**. Các số liệu bên dưới là mốc hoàn thành trước đó.

**Trạng thái 29/11/2026:** **8/73** mục Q11 khóa đủ **văn bản Việt–Hán**, **7/73** mục Q11 kiểm đủ mọi mệnh đề nguồn trên ngày dân sự không giao tiết (§17/30/37/48/59/64/67). **§38** khóa văn bản nhưng Huyết Kị chưa đủ oracle. **Q10 0/31** khoản có đầy đủ phép cân Cát/Hung và ngoại lệ để phán ngày. Không có ngày nào được cấp quyền kết luận chỉ từ §67.

## Mục gốc và lời kết

Đã mở trực tiếp ảnh scan **Việt Tập I trang in 861 / PDF page 868**: mục **ĐI THUYỀN VƯỢT SÔNG NƯỚC** chỉ ghi Kị **Chiêu Diêu, Hàm Trì, Bát Phong, Cửu Khảm, Xúc Thủy Long**, không có dòng Nên.

Hán **WYG_011-24a**, heading gốc **乘船渡水**, có **nenHan:null**, **kyHan:'忌招搖咸池八風九坎觸水龍'**. Lời kết chung **WYG_011-26a** đặt **遠迴乘船渡水無宜日** cùng câu **除所忌之外無日不宜也**. Phải giữ cả lời “không có dòng Nên riêng” và “ngoài ngày phạm Kị thì không ngày nào không thích hợp” của riêng Quyển 11. Không lấy câu sau để bỏ qua phô chú, ngoại lệ hoặc cấp verdict toàn tác phẩm.

## Năm bảng và phép đọc độc lập từ nguyên thư

1. **招搖 — Chiêu Diêu**: Q4, Việt **Tập I trang in 353 / PDF 360**, đồ hình Yếm Đối–Lục Nghi–Chiêu Diêu; Hán Q4 gắn 招搖 với 厭對. Tháng Dần→Thìn, Mão→Mão, …, Sửu→Tỵ. Mã chung CHIEU_DIEU.
2. **咸池 — Hàm Trì**: Q6, Việt **Tập I tr.496 / PDF 503**, đồ hình Đại Thời–Đại Bại–Hàm Trì. **Hán Q6 pinned** ghi **大時者咸池也**, xác lập bí danh 咸池→大時, nhưng chữ Kị Q11 vẫn phải là **咸池**. Dùng bảng Q6 DAI_THOI, không tạo yếu tố Hàm Trì mới.
3. **八風 — Bát Phong**: Q5, Việt **Tập I tr.446 / PDF 453**, đồ hình theo **bốn mùa** với đúng **hai cặp Can Chi/mùa**. Cách đọc TAP_CAN_CHI_THEO_MUA, không giả thành một Chi ngày tháng cố định.
4. **九坎 — Cửu Khảm**: Q5, Việt **Tập I tr.442 / PDF 449** và lời bình tr.443, bảng Chi tháng–Chi ngày. Hán Q5 còn có dị tên 九焦 trong văn giải thích, nhưng câu Kị Q11 vẫn là **九坎**. Mã CUU_KHAM.
5. **觸水龍 — Xúc Thủy Long**: Q5, Việt **Tập I tr.446–447 / PDF 453–454**, đúng **ba ngày Can Chi cố định** Bính Tý, Quý Mùi, Quý Sửu. Mã XUC_THUY_LONG theo CAN_CHI_CO_DINH, không lệ thuộc Chi tháng/mùa.

## Một compiler nguồn, không thêm engine hoặc vertical

Đưa §67 vào **chính compiler gốc Q11 hiện có** trong apps/api/src/evaluation/q11-original-section-closure.ts, giữ đúng **năm rule legacy** của vertical Đi thuyền vượt sông nước. Mỗi rule có chữ Hán, nguồn Q4/Q5/Q6, phương pháp ngày riêng; không thay toàn quyển bằng một điều kiện gộp suy diễn.

CHIEU_DIEU / DAI_THOI / CUU_KHAM qua **bộ verifier nguồn tháng chung** layDacTaYeuToThangDaKhoaQ11 và kiemTraYeuToTheoChiThangDaKhoa. BAT_PHONG / XUC_THUY_LONG qua **bộ verifier Q5 chung** layDacTaNguonQ5MoRong và kiemTraNguonQ5MoRong. Tất cả phải chứng minh nguồn đúng Quyển, chữ Hán, trang bản Việt, bản Hán và giá trị yếu tố ngày, cả khớp lẫn không khớp. Bí danh Hàm Trì–Đại Thời được kiểm đúng trong nguồn Q6, không normalize nguyên văn Hán Q11.

Với **ngày không giao tiết**, năm mệnh đề Kị có đủ oracle gốc; **ngày giao tiết đổi Chi tháng theo múi giờ IANA**, bốn điều kiện tháng/mùa trả UNKNOWN cho cả ngày. **Xúc Thủy Long theo ba cặp Can Chi cố định** vẫn có kết quả trên giao tiết. Không có dòng Nên riêng nào được sinh, không có permission kết luận ngày; ngay cả khi cả năm Kị đều không khớp cũng không tự thành ngày Nên của toàn sách.

Bộ đối chiếu q10-q11-source-consistency.ts độc lập dựng lại chứng nhận và từ chối giả yếu tố, sửa câu Kị, thêm Nên, đổi source alias hoặc giả phán ngày. Hai chiều Q11 sử dụng **cùng một source object**, một factor pass/ngày. API hiện có GET /book/volumes/11/day-source-evidence và web khóa exact năm mệnh đề; không thêm endpoint.

## Kiểm chứng và giới hạn

**720 trường hợp = 12 Chi tháng × 60 Can Chi** theo **năm bảng độc lập không lấy từ mảng runtime**; **365 ngày năm 2026** đối chiếu bản gốc; **12 giao tiết × ba IANA timezone**, bốn nguồn tháng/mùa UNKNOWN nhưng Xúc Thủy Long đúng Can Chi. **29 ngày tra nguồn hai chiều** dùng cùng object/nguồn; forgery tests cho bảng nguồn, chữ Hán, bí danh 咸池, thiếu/thừa Kị, và giả verdict. API/web đều giữ duocKetLuanNgay=false.

Đây là **chứng nhận năm mệnh đề nguyên thư Quyển 11**, **không phải giấy phép chọn ngày trong toàn bộ Hiệp Kỷ Biện Phương Thư**: còn **65/73 mục Q11** chưa khóa đủ văn bản (8 đã khóa), và **31/31 khoản Q10** chưa đủ cân toàn ngày; Q12 và quy định giờ/hướng trong các quyển khác cũng không được lược bỏ.

Xem [§30 Từ xa về](d4-q11-return-home-section-30.md), [§48 Dọi lợp nóc](d4-q11-roof-cover-section-48.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md) và [source policy](../source-policy.md).
