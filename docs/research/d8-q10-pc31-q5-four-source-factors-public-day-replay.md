# D8/Q10 PC31: hiển thị bốn chứng thư gốc Q5 trên reader nguồn Q11 theo ngày

**02/12/2026 — Không phải phép tuyển ngày hoặc đổi luật Phô chú Quyển 10.**
Sử dụng API ngày nguồn Q11 đang có; thêm KHÔNG endpoint hay evaluator ngày thứ hai.

## Hai nguồn thật đã mở lại

- Người dùng cung cấp Hiệp Kỷ Biện Phương Thư **Tập I, Quyển 5, trang in 398–399 (PDF scan 405–406)**, Thiên Đức Hợp. Bảng Can ngày có bốn tháng trọng **Mão, Ngọ, Dậu, Tý không có Can**. Trang in 399, “Lịch lệ” cho là các tháng tứ trọng không có hợp; “Gợi ý” của bản Việt có nêu nhận định sách này chấp nhận nghĩa Hợp **theo phương**, không hề in Can ngày tương ứng. Đây là sai khác cách diễn giải **ngày so với phương**, không dùng một nghĩa để lấp nghĩa kia.
- Hán pin **KR3g0051_005.txt SHA256 93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4**, Q5 WYG_005-12b–13a, **四仲之月天徳居四維故無合也**, giải thích không có 十干 trong tứ duy để gọi ngày nhưng có cách xét phương.
- Ba nguồn Q5 song bản khác: Nguyệt Đức Hợp **Hán WYG_005-14b / Việt in400**, Thiên Xá **WYG_005-20b / Việt in407**, Thiên Nguyện **WYG_005-23b / Việt in411**; cả bốn giữ nguyên tên Hán riêng.
- Q10 pin **KR3g0051_010.txt SHA256 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5**, WYG_010-77a, khoản PC31 có **徳合與赦願所㑹之辰諸事不忌** cùng tám cặp tháng–Can Chi Hán. Bản Việt **Tập I in837/PDF844** chỉ in bảy cặp (thiếu tháng 7 Mậu Thân); bất đồng song bản, phép hội và tháng nhuận chưa được phân xử.

## Gắn Q5 PC31 vào API/Web mà không thăng hạng quyền nguồn

1. **Q10/Q11 core** đã có một **bonYeuToNguonQ5ChoPC31**, nhận cùng snapshot thần sát dùng cho 73 Q11 mục trong một ngày. Bốn tháng trọng làm chứng âm tính theo Can ngày **UNKNOWN** với Thiên Đức Hợp; còn ba yếu tố Q5 khác giữ độc lập. Mọi cờ đồng hội/xóa Kị/kết luận ngày đều **false**.
2. **traChungCuHaiChieuQ11** xuất cùng một chứng thư Q5/PC31 trong **theoNgay** (ngày→việc) sẵn có; không gọi lại factor service. **ChungCuNguonQ11CongKhaiController.xemChungCuNgay** trả thêm nguồn đó kèm đúng ngày dân sự và múi giờ đã được validate trên URL **GET /book/volumes/11/day-source-evidence**. Không thêm route, không cấp kết quả Nên/Kị.
3. Client **kiemTraQ5PC31NguonNgay** kiểm ngày/múi giờ từ lời gọi cha (không tin trường ngày/múi giờ của chứng thư), bốn tên Hán/mã yếu tố/folio/trang Việt đúng thứ tự, Can/Chi hợp lệ, tháng trọng phải coPhepDocNgayNguonQ5=false và CHUA_DU_CHUNG_CU, mọi cờ quyền gốc false. Khi thiếu chứng thư ở server cũ thì panel chỉ không hiển thị; không suy không có yếu tố hoặc dấu âm tính. Khi chứng thư được trả nhưng bị giả, client bác bỏ/fail closed.
4. Component **ChungCuBonYeuToQ5ChoPC31** nằm trong giao diện reader Q11 theo ngày, hiển thị bốn kết quả từ nguyên nguồn, phân biệt “Trùng vị trí nguồn” với **ngày tốt** (chưa được phép kết luận), nói rõ bốn tháng phương quẻ. Đây là biểu diễn chứng cứ thay vì bộ phán ngày, không mở quyền Đức Hợp–Xá/Nguyện co-occurrence hoặc bất kỳ Ji waiver nào.

## Kiểm thử độc lập

- Web: chứng thư nguyên mẫu Hán/Viet từ bốn vị trí Q5 riêng, panel render chỉ-chứng-cứ, null không suy âm tính, hơn hai mươi đột biến sai ngày/múi giờ/folio/nguồn/tháng trọng/bốn yếu tố/giấy phép đều bị chặn; tháng bình thường vẫn có trạng thái nguồn UNKNOWN khi ngày giao Jie.
- API: **24 ngày nguồn (8 ngày ×3 IANA)** qua controller thật phải dùng **một factor pass/ngày** và source Q5 đúng Can Chi/chi tháng; **12 Jie tháng đổi ×3 múi giờ** vẫn UNKNOWN bốn yếu tố; **29 ngày nguồn tra hai chiều** dùng cùng kernel; **GET HTTP thật** ngày 2026-03-20 tại Asia/Ho_Chi_Minh chứng Thiên Đức Hợp Mão chỉ phương quẻ, không quyền phô chú.
- Hồi quy cũ Q10/Q11 source consistency và public book-day-evidence controller phải giữ 73 mục, mọi tình trạng chưa đủ nguồn không được chuyển thành Nên/Kị.

**Vẫn không được phát hành chọn ngày:** Q10 31/31 khoản có văn bản, **0/31** quy tắc cân cát–hung đủ oracle toàn ngày; Q11 trên mẫu 2026-11-29 chỉ 56/73 mệnh đề nguồn đã khóa trong ngày, 17 chưa đủ. Issue #388 #377 #390 #395 vẫn mở. Không sử dụng HKO/lịch ngoài sách để quyết định tháng gốc PC31.
