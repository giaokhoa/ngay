# D4/Q10: Kị chuyên biệt gặp Đức vẫn giữ — thực thi kiểm chứng ngày, không luận toàn ngày

**Trạng thái 02/12/2026: source-day predicate có hai hướng API/UI; D4/D5 vẫn CHƯA ĐẠT, Q10 0/31 phép cân toàn ngày.**

## Mục tiêu sản phẩm (issue #388)

Không thể khẳng định phép cân cát–hung Quyển 10 khi chỉ có Nghi/Kị nguyên Quyển 11. Tuy nhiên Q10 có những mệnh đề độc lập **không được xóa một Kị chuyên biệt chỉ vì gặp Đức/Hợp**. Công việc này đưa các mệnh đề **có bảng ngày đã đối chứng từ Q6/Q9** vào cùng một vòng đánh giá Q10/Q11 đang chạy cho ngày thật, không thêm một calendar/factor pass, không tạo route chọn ngày thứ hai.

- **兵禁 (Binh Cấm)**, Hán Q10 **WYG_010-62b**, Việt T1 trang in **821/PDF828**: \`忌安撫邊境選將訓兵出師\`, \`與德合赦願併猶忌\`. Áp dụng **riêng** ba đề mục Q11 §§20/21/22. Vị trí tháng/ngày đã được đối chứng Hán Q6 WYG_006-52b..53a và Việt T1 p534–535.
- **大煞 (Đại Sát)**, Hán Q10 **WYG_010-62b..63a**, Việt T1 trang in **821/PDF828**: cùng ba mục, **chỉ** \`與德合併猶忌\`; nguồn ghi \`赦願不得與大煞併\`, nên **không** đưa Xá/Nguyện vào trường hợp đồng hội như Binh Cấm. Vị trí ngày theo bảng Hán Q6 WYG_006-61b..62a và Việt p545–546.
- **血忌 (Huyết Kị)**, Hán Q10 **WYG_010-63a**, Việt T1 trang in **822/PDF829**: \`忌針刺\`, \`與德合赦願併猶忌\`. Áp dụng riêng Q11 §38 \`針刺\`, Hán Q11 WYG_011-16b \`忌血支血忌\`; vị trí tháng/ngày từ bảng Việt Q9 p747/PDF754 và Hán Q6 \`續世(血忌/)\`/WYG_006-44b. **Trùng vị trí không phải đồng nhất tác động**: Tục Thế vẫn là cát thần riêng cho những việc khác.

Nguồn Hán exact khóa SHA256:

- Q10 \`48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5\`
- Q11 \`b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be\`.

## Runtime thống nhất, không shadow-only

\`lapChungCuKyKhongHoaGiaiQ10TheoNgay\` đọc **đúng 73 chứng thư mệnh đề Q11 đã xây trong ngày từ cùng nguồn Q10/Q11**, đối chiếu **7 cặp (nhân tố, việc)** và trả:

- \`KHOP_KY_CHUYEN_BIET_NGUON_VAN_GIU_KHI_GAP_DUC\` khi nhân tố Kị gốc khớp ngày theo bảng.
- \`KHONG_KHOP_NHAN_TO_NAY_KHONG_SUY_NGAY_TOT\` khi vị trí riêng không khớp; không được suy cả ngày tốt.
- \`CHUA_DU_CHUNG_CU_TRON_NGAY\` ở ngày dân sự địa phương chứa tiết **Jie đổi tháng**; không dùng chi tháng lúc giữa ngày để suy cả ngày.

Các phép này không tự phán việc thích hợp/sức khỏe/an toàn hay luận Nên/Kị sau cân toàn sách. Mọi trace có \`duocPhepPhoChu=false\`, \`duocKetLuanNgay=false\`. \`kiemTraTinhNhatQuanNguonQ10Q11\` tái xác minh từ **cùng bundle**, từ chối giả nguồn, giả nhân tố và giả quyền phán ngày.

**Dùng chung**: API \`GET /book/volumes/11/day-source-evidence\` xuất cả bảy trường chứng cứ; khi chọn mục chỉ hiện các điều khoản thuộc mục. API \`GET /book/volumes/11/activity-source-range\` xuất **cùng** dấu vết cho mỗi ngày của mục đang tra. Web \`/tra-cuu\` đọc văn bản Hán/phạm vi và chống payload giả; \`/chon-ngay\` chỉ hiện chứng cứ và trạng thái chưa đủ kết luận. Không tạo route mới hay bộ máy chọn ngày riêng.

## Kiểm thử/điểm nghẽn

- Đối chứng riêng 365 ngày 2026 × 7 cặp = **2.555** phép so khớp với bảng Can/Chi tháng gốc độc lập.
- 12 giao tiết Jie × 3 múi giờ; toàn bộ cặp giữ UNKNOWN khi ngày chứa Jie.
- Đối chiếu từ ngày→việc và việc→ngày trên một bộ factor duy nhất; không có bước tính factor bổ sung.
- Giả mạo bỏ Kị, giả đổi mục Q11, thay nguyên Hán, đổi kết quả hay bật quyền ngày đều bị API gate/client từ chối.
- **Còn nguyên** #388: chưa có đủ oracle cân **31/31** khoản Q10 và các ngoại lệ hoạt động tổng quát; **0/31 full-day**. #377, #390, #395 vẫn OPEN. Không báo một trong ba Kị được kiểm thành “kết luận ngày xấu” hoặc “ngày tốt”.
