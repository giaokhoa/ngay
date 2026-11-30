# D8 — Đường dẫn đến đúng mục nguyên văn Q11 từ J1/J2

**30/11/2026 — source-only, D8 chưa đạt Gate đầy đủ.**

Quyển 11 Hán bản WYG đã pin đủ 73 đề mục; điểm đầu Hán
được ghi trong registry Q11. Đã có API
/book/volumes/11/original-clauses và component đọc nguyên
văn. Trước thay đổi này, người dùng phải chọn lại mục sau
khi chuyển từ việc/khoảng ngày sang /tra-cuu.

Luồng mới từ một kết quả tra theo việc có link dạng
/tra-cuu?maMucNguon=Q11:SECTION_NN (NN thuộc 01..73).
Trang /tra-cuu chỉ mở vùng Quyển 11 nếu mã thuộc đúng
catalog nguyên thư; component đọc chữ Hán tự điền mục,
**không tự gọi API hay sinh kết luận**. Người dùng phải
chọn nút "Đọc nguyên văn Hán" để xem đoạn chính xác.
Mã giả/mã không có trong catalog giữ nguyên vùng tra cứu
thường, không được dùng làm chứng cứ.

Cùng một bộ tra nguồn phục vụ 35 mục không có vertical,
38 mục có vertical; không tạo 73 reader hoặc engine riêng.
Không gắn DOB, ngày sinh, ngày tốt hoặc ngày được phép chọn
vào URL. Từ kết quả về việc có thể mở đúng mục trong Q11
trước khi tiếp tục kiểm chứng bản Việt và Q10.

Bốn test mới giữ giới hạn mã nguồn, link không có dữ liệu
cá nhân/phán quyết, chọn đúng source ID, và không tự nhập
mã không tồn tại. Toàn bộ test reader Q11 trước đó
được chạy lại.

**Chưa đạt Gate D8:** chỉ bổ sung link tới Hán gốc.
Đối chiếu chênh lệch Việt–Hán, version provenance, Q35/Q36
và replay đầy đủ vẫn phải kiểm độc lập. Chỉ có nguồn chữ,
không có ngày được phán tốt/xấu.
