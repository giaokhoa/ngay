# D5 — Trang chứng cứ ứng viên theo ngày (không xếp hạng)

Mốc code 30/11/2026. Một lượt tìm ngày theo mục Q11 phải **không đổi chứng cứ nguồn chưa đủ** thành danh sách ngày được chọn. \`layTrangNguonUngVien\` giữ đúng 73 mã mục văn bản Hán Q11 (không suy là 73 evaluator), khoảng dân sự thực tế và hai fingerprints Hán Q10/Q11 ở manifest.

- Mỗi trang tối đa **31 ngày**, mỗi truy vấn tối đa **366 ngày**, con trỏ là ngày đầu trang kế tiếp; ngày giao tháng, năm nhuận (29/02) và năm 9999 được diễn giải theo bộ số ngày dân sự chung, không biến qua timezone.
- Chạy một callback ngày duy nhất _tuần tự_ cho mỗi ngày. Không xếp hạng, bỏ ngày bị chặn hay lọc theo Nên/Kị. Trạng thái toàn trang **\`CHUA_DU_ORACLE_Q10_Q11\`**, \`duocPhepXepHangNgay: false\`.
- ID Q11 phải có trong inventory 73 mục; \`ruleRevision\` đúng SHA256 Q10/Q11 pinned; từng outcome phải khớp ngày, mã nguồn, chỉ \`CHUA_KET_LUAN / CHUA_THE_KET_LUAN\`. Publication gate D1.7 chạy trước khi trả cả trang.
- Bất kỳ ngày nào trả kết luận sai, nguồn giả hoặc shape sai sẽ **abort cả trang** thay vì âm thầm coi các ngày còn lại là ngày tốt. Test tấn công bao gồm forged Yi/Ji/Không chú, đầu vào ngày/cursor giả, năm nhuận, ngày cuối phạm vi, fingerprint giả, hỏng dòng thứ hai.

Đây mới là **thành phần phân trang của orchestration**, chưa tích hợp controller/endpoint, chưa có thuật toán phô chú Q10 cân cát–hung, chưa chứng nhận tốt/xấu/ưu tiên ngày. Các nguồn Q10 31/31 khoản đã có bản văn nhưng 0/31 oracle full-day. Không thay 765 legacy rules hay giới thiệu route Q11 mới.
