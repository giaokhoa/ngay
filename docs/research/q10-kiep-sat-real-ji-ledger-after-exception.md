# Q10: sổ Kị nguồn Q11 trước/sau điều khoản Thu–Kiếp Sát trên ngày thực

**02/12/2026 — đây là phép đối chiếu nguồn một ngoại lệ Q10 thực sự đã chứng minh; không phải danh sách Kị cuối của ngày.**

## Chứng bản gốc và giới hạn

Quyển 10 Hán WYG_010-39a..40a (SHA 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5); bản Việt Tập I in 798–799/PDF805–806. Trong Dần/Thân, Trực Thu, gặp Lục Hợp, nguyên thư ghi **chỉ Kị an phủ biên cảnh, tuyển tướng huấn binh, xuất sư, cầu y chữa bệnh, các việc khác không Kị bởi Kiếp Sát**. Q11 Hán SHA b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be ghi riêng các lá Kị 劫煞 trong từng việc. Chứng thư Q10 không được thay đổi lời ghi gốc Q11 hoặc phủ quyết tất cả yếu tố Kị.

## Phép tính thực thi

Trong q10-effective-ji-after-kiep-sat.ts, lấy **toàn bộ lá Kị Q11 khớp nguồn, đúng thứ tự vị trí mệnh đề Hán** của một ngày/việc. Sau đó áp đúng **một** ngoại lệ Q10 đã chứng: bỏ lá Kiếp Sát nếu và chỉ nếu ngày Thu tháng tiết Dần/Thân và Q11 chứng minh lá Kị 劫煞 khớp ở việc ngoài bốn nhóm giữ Kị. Đồng thời bỏ lá Kị Trực Thu 收日 riêng biệt khi chứng thư Q11 thực có lá TRUC:THU khớp trong đúng ngày này (trừ việc con chưa khóa). Căn cứ phần lời bình Hán Q10 WYG_010-40a, câu 而收日更不足言矣; bản Việt Tập I trang in 799: Mà ngày Thu càng không đáng nói.

Trả đủ ba danh sách: **Kị Q11 khớp ban đầu**, **Kị gốc đã được Q10 cho phép bỏ riêng**, và **Kị gốc còn khớp sau một ngoại lệ**, cùng danh sách **lá Kị còn UNKNOWN**. Giữ nguyên glyph, loại thần sát, vị trí nguyên văn của từng dòng nguồn, và không sửa mệnh đề Q11 gốc. Bảo đảm số lượng Kị còn bằng số lượng ban đầu trừ số lượng bỏ có chứng thư; không thể đánh tráo Kị khác thành Kiếp Sát.

**06/02/2026, Asia/Ho_Chi_Minh:**

- **§51 Khai thị**: hai lá Kị nguồn 收日 và 劫煞 đều khớp, đều được bỏ bởi đúng điều khoản Q10. Không còn lá Kị Q11 khớp sau hai phép bỏ này, nhưng KHÔNG mặc nhiên được chú Nên hoặc coi ngày tốt vì còn các phép Q10 khác.
- **§20, §21, §22, §36**: bỏ lá Kị Trực Thu 收日 đúng nguồn theo lời bình, nhưng giữ nguyên Kiếp Sát 劫煞 cho việc quân sự/chữa bệnh. Các Kị nguồn còn lại không bị đụng tới.
- **§58**: vì có việc con và cú pháp giới hạn phạm vi, chưa áp ngoại lệ cho toàn đề mục.

Lõi cùng q10-six-grade-conditional-day.ts được dùng trong ba API tra ngày/khoảng/phân trang và J2/J4. UI hiện cụ thể các tên Hán của Kị vẫn còn và vị trí mệnh đề Q11; **không coi đây là bảng Kị đã xử lý tất cả 31 khoản Q10**. Tất cả quyền phô chú, phân cấp ngày và chọn ngày vẫn FALSE.

Đối chứng: kiểm so sánh trọn từng lá Kị với nguồn Q11 gốc, 180 ngày thực ở hai IANA với đúng việc, không làm mất bất kỳ Kị khác, không coi UNKNOWN là KHÔNG Kị, và chống giả nguồn.
