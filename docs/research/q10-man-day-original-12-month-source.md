# Q10 滿日 — Mãn nhật: 12 tháng và Thiên Cẩu tế tự

02/12/2026. Đây là chứng thư nguồn cho phép luận Q10/Q11 thực tế, không phải ngày tốt/xấu.

Hai chứng bản đã mở trực tiếp: Việt Tập I **trang in 796–797/PDF 803–804**, Hán Quyển 10 **WYG_010-36b..37a**, SHA 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5.

- Dần/Thân: 寅申月值守日, cần kiểm điều kiện Nên 守日, chưa đủ quyền miễn Kị.
- Tý/Ngọ/Mão/Dậu: 子午夘酉月值相日 với điều kiện Đức/Hợp/Nguyệt Ân/Tứ Tướng; không tự luận cát dương tính.
- Thìn/Tuất/Sửu/Mùi: 辰戌丑未月值災煞從災煞論, theo Tai Sát, đối chiếu chính lá Kị gốc Q11 đúng việc.
- Tị/Hợi: 己亥月值月厭從月厭論, theo Nguyệt Yểm. Lưu ý glyph Hán ghi **己亥** trong archive, trong khi Việt trang 796 ghi **Tị/Hợi**; không tự nhận Hán ghi 巳亥.
- Thân: 申月又為天狗忌祭祀與德合併猶忌, Thiên Cẩu Kị riêng cúng tế dù gặp Đức.

Trực tiếp ngày thật **16/08/2026 và 28/08/2026** tại Asia/Ho_Chi_Minh: tháng Thân, Trực Mãn, ngày Tuất, trùng đúng bảng Q4 **天狗 申月戌日** và lá Kị nguyên văn Q11 §1 祭祀. Cổng loại trừ trước sáu bậc Q10 chặn xóa Kị này ở **§1 cúng tế**, không lây sang Q11 §51 hoặc việc khác. Q10 PC07 với ngữ pháp 天狗寅日 chưa khóa là điều khoản khác: tuyệt đối không mượn phép đọc ở đây để xóa Nên của Cầu Phúc hoặc Cầu Tự.

Code nguồn: apps/api/src/evaluation/q10-man-day-original-priority.ts đọc chung bundle Q10/Q11 một lượt, nối vào q10-six-grade-conditional-day.ts và cổng chuyên Kị theo việc. UI/API một ngày, khoảng, phân trang dùng chung; không tạo lịch hay thang điểm mới. Không có nguồn thì trạng thái UNKNOWN, không suy ngày xấu hay ngày tốt.

Đối chứng 731 ngày thật 2026/2028, đủ 12 tháng tiết, 36 giao tiết của ba IANA, hai ca Thiên Cẩu, nguồn Hán ghim và dữ liệu giả; chuyên Kị theo việc được bảo toàn. Các quy tắc Đức, 31 khoản Q10 và việc định bậc thực tế vẫn chưa hoàn tất.

## HTTP ba luồng đã kiểm trên bản build

- **16/08/2026 và 28/08/2026, Q11 §1 祭祀**: Kị nguồn 天狗 khớp, cổng sáu bậc chặn dùng giả định cân chung (0 nhánh), vẫn không công bố ngày tốt/xấu.
- **Cùng hai ngày, Q11 §51 開市**: không tự có Kị Thiên Cẩu từ §1; 12 nhánh sáu bậc điều kiện vẫn hiện để tham chiếu, không chọn bậc thật.
- Cả bốn trường hợp giống nhau về dữ liệu giữa ba API: day-source-evidence, activity-source-range, activity-source-pages. Không có ngày được chọn hoặc quyền xếp hạng.
