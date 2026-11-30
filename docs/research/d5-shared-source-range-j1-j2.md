# D5 — Một phép tra chứng cứ ngày→việc và việc→khoảng ngày

**30/11/2026 — SOURCE-ONLY. D4/D5 gate vẫn CHƯA ĐẠT.**

## Căn cứ từ tác phẩm

Quyển 11 用事 phân biệt hai hướng: 鋪註萬年書則以事為經以神為緯選擇吉日時則以神為目以事為綱.
Quyển 10 鋪註條例 (Hán WYG_010-73b–77a, Việt Tập I pp835–837) yêu cầu cân cát–hung và ngoại lệ trước khi quyết định ghi/bỏ Nên/Kị.
Có 31/31 khoản Q10 đã định vị chứng cứ nguồn, nhưng 0/31 được cấp oracle để phát kết luận ngày cuối. PC23 còn bị lược trong bản Việt.

## Phần nối mới

- API dùng chung GET /book/volumes/11/activity-source-range nhận maMucNguon Q11:SECTION_01..73, tuNgay, denNgay, muiGio IANA. Chỉ nhận 1–31 ngày trong CÙNG tháng dân sự. Ngày sai, đảo chiều, khác tháng, timezone sai → 400 trước khi tính yếu tố.
- Dùng duy nhất một lần traChungCuHaiChieuQ11 đã tồn tại; mỗi ngày 1 nguồn lịch/thần sát, mỗi khoảng 1 kiểm kê Q11. Không có engine riêng cho mỗi công việc.
- Mọi ngày theo đúng thứ tự lịch, kể cả không khớp Nghi/Kị nguồn. Trả số dấu vết từng quy tắc Q11 đã khớp, lyDoChan và duocKetLuanNgay=false. Không xếp hạng, không lọc theo Nghi/Kị, ngayDaDuocChon luôn rỗng.
- Controller đối chiếu từng dòng nguồn với cổng Q10/Q11, bắt buộc lý do Q10_CHUA_KHOA_DU_CAN_CAT_HUNG_VA_NGOAI_LE. Một Nghi gốc KHÔNG là ngày tốt; không Nghi KHÔNG là ngày xấu.
- Trang /chon-ngay sử dụng mục lục 73 Q11, cho chọn khoảng và mở ngày bằng /lich/YYYY-MM-DD hoặc tra nguồn bằng /tra-cuu. Không hỏi ngày sinh. Giữ các route legacy và cảnh báo giới hạn trước đây.
- Client chủ động từ chối kết quả giả quyền chọn ngày, thiếu/trùng/đảo ngày, sai số lượng, sai mã mục và số dấu vết âm.

## Test và trạng thái gate

- 6 API tests: 30/31 ngày, ngày nhuận, 36 Jie ở 3 IANA, khớp dữ liệu 1 ngày, 1 factor pass/ngày, lỗi input.
- 7 web tests: form SSR, backward compatibility, payload giả, thứ tự ngày, lỗi HTTP.
- Không sửa production rules, calendar, factors hay corpus.
- **D5 chưa hoàn thành**: chưa có oracle đầy đủ cân Q10 để chứng nhận ngày ứng viên, chưa có parity verdict thực sự giữa Xem lịch và Chọn ngày. Đây chỉ là một bước tích hợp UX + source evidence.
