# D2.2 — Q4 Thiên Cẩu: bản Hán ghi dưới Mãn nhưng chỉ 申建戌日, không phải mọi Mãn nhật

Ngày đối chiếu 30/11/2026. Câu hỏi nguồn rất dễ mắc sai phạm vi: bảng `建除同位異名` trong Hán Quyển 4 **WYG_004-1a** liệt kê `滿(福徳/) (天巫/) (天狗/)`. Nếu dùng một mẫu `Mãn => Thiên Cẩu` để phán Kị, kết quả sẽ mâu thuẫn ngay **phần nghị luận của chính tác giả** trong cùng quyển.

Ba tờ Hán gốc **đúng revision** `KR3g0051_004.txt`, SHA-256 `e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae`:

- **WYG_004-1a:** `滿(福徳/)　(天巫/)　(天狗/)`: tên được ghi trong bảng nhóm Mãn.
- **WYG_004-15a:** `天狗而謂不宜禱祀非謂凡為滿日皆天狗也`: sách **phủ nhận** cách hiểu mọi ngày Mãn đều là Thiên Cẩu.
- **WYG_004-16a:** `按天狗為申建之戌止一位故不入圖`: định riêng **tháng Kiến Thân (申建), ngày Tuất (戌)**, chỉ một vị trí; không đưa vào đồ phổ quát.

Bản Việt registry có **Tập I trang in 311**, mục Thiên Cẩu. Chứng cứ này xác nhận **ngoại lệ gốc Hán**, không mở rộng sang tất cả điều kiện an táng, tế tự hay lời phán ngày sau Q10.

## Code

- `NGOAI_LE_THIEN_CAU_GOC_Q4` khóa cùng ba chữ Hán/tờ nguồn, mã `THIEN_CAU`, một vị trí `chiThang=THAN` và `chiNgay=TUAT`, cờ `duocPhepKetLuanNgay=false`.
- `kiemTraNgoaiLeThienCauTheoQ4` kiểm **đúng 12 Chi tháng**, 11 tháng có tập ngày rỗng, chỉ tháng Thân có **một** Chi Tuất, không có tháng/Chi lạ hoặc dư; giữ đúng **hai source ref** (Việt I p311/Hán Q4, tên 天狗 đã xác minh), cổng `layDacTaYeuToThangDaKhoaQ11` và SHA Hán pinned. Từ chối mọi thay đổi “Thiên Cẩu trên mọi Mãn”.
- Hàm không tạo dịch vụ tính ngày khác; **cùng `TinhYeuToNgayService`** hiện có. Validator nối vào **bootstrap** và **source-build revision**; bảng chứng chỉ là source evidence, không phải `ruleRevision` của phép Q10.
- **12 × 60 Can Chi = 720 tổ hợp**: đúng 5 lần có Thiên Cẩu trong chu kỳ 60 ngày của tháng Thân, còn 55 trường hợp Trực Mãn thuộc tháng khác **không** có Thiên Cẩu. Phản ví dụ đặc biệt: **tháng Dần/ngày Thìn = Trực Mãn**, có Phúc Đức và Thiên Vu nhưng **không** có Thiên Cẩu. Có test khống chế giả tháng Dần/Thìn, nhập thêm một Chi, xóa Thân/Tuất, sai trang hoặc source ref chưa xác minh.
- Hệ thống đã dùng điều kiện riêng `天狗` trong Q11 §1 `祭祀`, nhưng mệnh đề kết hợp **`天狗寅日` của Phô chú Q10 PC07 vẫn không có toán tử/ngoại lệ đủ để công bố ngày**. Không biến phép nhận diện một thần sát thành ngày tốt hay ngày xấu.

**Chưa đạt:** D2.2 các bộ sao Q4–Q7 còn lại và D4/Q10 đầy đủ; 0/31 Q10 full-day oracle. GitHub CI vẫn **tắt theo yêu cầu**; phần này chỉ được kiểm thử cục bộ trong draft PR #334, chưa merge.
