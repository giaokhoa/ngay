# D4 Q6/Q9 上朔: 50/60 Can Chi ngày chắc chắn không thuộc bất kỳ Can năm nguồn nào, dù mốc đổi Can năm chưa rõ

**02/12/2026 — chứng minh âm tính điều kiện CẦN cho riêng Thượng Sóc, không phân xử mốc Can năm, không gán Kị theo ngày.** Issue #390 vẫn OPEN.

## Đọc trực tiếp nguyên thư và định danh nguồn

- **Hán Quyển 6, WYG_006-70b..71a**, archive SHA256 f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a: từ đoạn 堪輿經曰上朔日忌宴㑹嫁娶逺行上官 tới 歴例曰陽年以年干加寅順數至亥隂年以年干加丑順數至巳 và lời giải 德盡. Có chữ **年干**, nhưng **không** xác minh mọi quy ước mốc Can năm vào tháng 1–2 Dương lịch.
- **Hán Quyển 9, WYG_009-33a..33b**, archive SHA256 22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a: dưới tiêu đề 日神按年取干支者, cặp **上朔** theo đủ **mười Can năm**:
  - 甲年→癸亥, 乙年→己巳, 丙年→乙亥, 丁年→辛巳, 戊年→丁亥;
  - 己年→癸巳, 庚年→己亥, 辛年→乙巳, 壬年→辛亥, 癸年→丁巳.
- **Việt Tập I trang in 556–557 / PDF563–564** của bản scan người dùng cấp, bảng Thượng Sóc cùng cách xác định theo Can năm. Không có quyền chọn mốc đổi Can năm khi bản gốc chưa nói.
- **Hán Q11 §2**, bản nguồn WYG_011-6a, ghi chú Kị nguyên: (又忌禄空上朔等日/見鋪註條例餘倣此). Chữ **等日** bao gồm các ngày khác chưa liệt kê hết. **Phủ định một tên Thượng Sóc không thể phủ định cả ghi chú Kị này**, và không phải kết quả Phô chú Q10.

## Điều kiện cần duy nhất không phụ thuộc năm

Tập mười cặp đích Can Chi của Hán Q9 là **10 phần tử khác nhau trong chu kỳ 60 Can Chi ngày**. Cho dù chọn Can năm nào, Thượng Sóc nhất thiết phải rơi vào một trong mười cặp này:

**Nếu Can Chi ngày không nằm trong bất kỳ cặp nào trong mười cặp Q9, ngày đó không thể phạm riêng yếu tố 上朔 theo bất kỳ Can năm nào.**

- **50/60** Can Chi là phủ định nguồn chắc chắn, không cần mốc Lập Xuân, Tết âm hay mốc Dương lịch. Trên **12 tháng ×60 Can Chi =720 tổ hợp**, **600** chắc chắn ngoài tập; **120** chỉ là ứng viên (10 cặp lặp theo tháng), tuyệt đối chưa được xác nhận.
- Với **10/60** Can Chi trong tập, vẫn chưa biết Can năm nào được dùng vào tháng 1–2; kết quả **CHUA_DU_CHUNG_CU**. Chỉ trùng cặp của một Can năm giả định không chứng minh ngày ấy thật sự là Thượng Sóc.
- Kết quả **của yếu tố nguồn năm/ngày trên ngày thực** vẫn là CHUA_DU_CHUNG_CU suốt tháng 1–2 vì mốc đổi Can năm nguồn chưa được phân xử, kể cả khi điều kiện cần chắc chắn không khớp. Tách hai lớp tránh dùng một chứng phủ định tập hợp làm kết luận Kị.

## Cài đặt và bảo vệ chống giả

- q11-q6-q9-shangshuo-original-source.ts: phuDinhThuongSocNgoaiMuoiCanNamQ6Q9 xét **đủ mười Can năm** từ bảng Q9 đã pin, khóa mười cặp đích khác nhau; trả **ketQuaCanChiCanThiet = KHONG_KHOP_DIEU_KIEN hoặc CHUA_DU_CHUNG_CU**, đồng thời cung cấp ứng viên Can năm nếu cặp ngày nằm trong bảng, **không** coi đó là Can năm đã xác định. Hoàn toàn không gọi lịch để chọn năm hoặc tính thần sát.
- Chứng thư mới đặt trong nguồn Thượng Sóc của cùng kernel Q10/Q11. Không thay **ketQuaDieuKien** của tháng 1–2, không thay phạm vi bản gốc, không đổi ghi chú §2, không cấp duocPhepPhoChu hoặc duocKetLuanNgay.
- q10-q11-source-consistency.ts đối chiếu lại chứng thư tập-mười từ **Can Chi ngày đã xác thực** và Hán Q9, chống giả Can năm, trạng thái TRUE, giả Kị Q11 hoặc giả nguồn. Kể cả khi trường trong parent nguồn bị đổi cùng lúc, cổng vẫn chặn.

## Kiểm thử độc lập

- Pin checksum của Hán Q6, Q9, Q11, kiểm toàn bộ mười cặp bằng bản chép **độc lập** trong test, không dùng bảng từ code để làm đáp án giả.
- Tất cả 60 Can Chi hợp lệ và 12×60 tổ hợp: chính xác **50 phủ định / 10 ứng viên mỗi chu kỳ**.
- **731 ngày dân sự thật 2026 và 2028 nhuận** được kiểm trực tiếp trên bảng mười Can (không chạy lại 73 mục Q11 cho từng ngày); toàn bộ tháng 1–2 được kiểm riêng chứng thư Q6/Q9 nhẹ, còn 29 ngày qua kernel Q10/Q11 đầy đủ, mỗi ngày một lượt factor: chứng thư tập-mười có thể phủ định riêng yếu tố ở ngày thường nhưng ghi chú §2, tháng 1–2, và phép Phô chú vẫn không phát quyết định.
- **201 năm 1900–2100 ×3 IANA ×5 ngày sát Lập Xuân/tháng 1–2 = 3.015 trường hợp**: mốc đổi năm vẫn UNKNOWN cả trước, trong và sau Lập Xuân, bất kể chứng phủ định tập-mười.
- 29 lượt tra nguồn cùng một factor pass/ngày, anti-forgery sửa năm giả, cặp gốc, phạm vi, trạng thái §2 và quyền phán ngày đều bị từ chối.

**Giới hạn phát hành**: Không đóng issue **#390** khi chưa tìm được mốc Can năm nguyên thư. Không kết luận ghi chú Q11 §2 do còn **禄空** và **等日**. Q10 Phô chú vẫn 0/31 full-day (**#388**), còn #377 / #395. Không chọn ngày, giờ hay hướng.
