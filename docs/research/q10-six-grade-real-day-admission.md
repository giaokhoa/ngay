# Q10 — điều kiện loại trừ trước cân sáu bậc trên ngày thật

**Hai chứng bản trực tiếp**: Việt Hiệp Kỷ Biện Phương Thư, Tập I, in trang **793–794** (PDF **800–801**), đoạn “Ngoài ra còn phân làm sáu bậc” và lời giới hạn ngày chuyên kị ở ngay trước; Hán Quyển 10 WYG_010-33b..34a, nguyên văn đã ghim: 除建破等日條例簡易及專忌之日無庸分别外餘分為六等 (ngoại trừ ngày Kiến/Phá, các ngày tương tự và Chuyên Kị, phần còn lại mới chia sáu bậc). Hai chứng bản riêng cho Chuyên Kị Binh Cấm, Đại Sát, Huyết Kị: Việt Tập I in tr.821–822, Hán Quyển 10 WYG_010-62b..63a; mệnh đề Q11 gốc §§20, 21, 22, 38 được đối chiếu một ngày/việc.

**Đã thực thi:** apps/api/src/evaluation/q10-six-grade-source-admission-day.ts đọc một lần kernel Q10/Q11 đã đối chiếu theo ngày dân sự và IANA, cùng chứng thư loại trừ Trực Kiến/Phá và bảy cặp Chuyên Kị–việc gốc. Không tính lại lịch, không tính lại thần sát, không mượn Kị của một việc cho việc khác.

- Một ngày đã xác minh Trực Kiến hoặc Trực Phá trọn ngày thì đường cân sáu bậc chung được loại trừ từ nguyên văn Q10. Ngày giao tiết đổi tháng giữ chưa đủ chứng cứ.
- Nếu Binh Cấm (兵禁) hoặc Đại Sát (大煞) thực sự khớp Q11 §20/21/22, hoặc Huyết Kị (血忌) thực sự khớp Q11 §38, chính Chuyên Kị của việc đó vẫn giữ trong điều kiện nguồn dù gặp Đức/Hợp. Không suy thành Kị mọi việc hay bác bỏ cả ngày.
- Một ngày/việc không phát hiện hai ngoại lệ chưa được thăng thành áp dụng sáu bậc: chữ 等日, các Chuyên Kị khác, ngoại lệ theo việc, phép định cấp nặng/nhẹ và mệnh đề Đức ứng dụng còn thiếu oracle. Tất cả nhánh giữ duocPhepDungSauDang=false, duocPhepBoKyChuyenBiet=false, duocKetLuanNgay=false.

**Ba ngày thực tế kiểm trực tiếp bằng nguồn dùng chung:**

| Ngày Asia/Ho_Chi_Minh | Mục Q11                           | Điều kiện nguồn Q10                |
| --------------------- | --------------------------------- | ---------------------------------- |
| 2026-01-06            | §20 An phủ biên cảnh, §22 Xuất sư | 兵禁 — Chuyên Kị không tự hóa giải |
| 2026-01-11            | §21 Tuyển tướng huấn binh         | 大煞 — Chuyên Kị không tự hóa giải |
| 2026-01-14            | §38 Châm thích                    | 血忌 — Chuyên Kị không tự hóa giải |

**Đã nối một luồng:** q11-dual-source-query.ts cấp kết quả dùng chung cho API một ngày, dải ngày, trang nhiều tháng; J2/J4 hiển thị đúng theo việc. Web kiểm metadata Q10/Q11 và từ chối nhãn ngày đã chọn, tên yếu tố không áp dụng cho mục khác. Test API gồm 90 ngày xác minh Kiến/Phá, thực tế Chuyên Kị và giả nguồn; test web đọc kết quả và chống giả.

**CHƯA XONG:** xác định một trong sáu bậc cho ngày thực, cân cát–hung nặng nhẹ, đúng Đức, giải/phủ Kị sau cân và toàn bộ ngoại lệ Q10 31 khoản; Q11 còn mệnh đề chưa khóa. Không công bố ngày tốt/xấu hoặc ngày được chọn từ chứng cứ loại trừ.
