# D4 Q6/Q9 Thượng Sóc — phủ định bất biến qua đủ 10 Can năm

**Đối chiếu nguồn ngày 02/12/2026. Phạm vi: một toán hạng phủ định điều kiện cần; không giải mốc năm gốc, không thay Q10/Ji hoặc chọn ngày. Issue #390 vẫn MỞ.**

## Chứng cứ nguồn nguyên tác

- **Việt canonical Tập I**, Quyển 6, **trang in 556–557 / PDF trang 563–564**: ảnh gốc có đồ hình Thượng Sóc và câu “Năm dương lấy can của năm gia vào Dần ... Năm âm ... gia vào Sửu”. Đã mở lại hai trang scan ngày 02/12/2026, gốc SHA256 60908370f63cbb0e7c8d14a3a977053198e0aa8d0d732ef7f553e0df56d9829d. **Không có quy định chọn mốc Can năm cho Jan–Feb**.
- **Hán Q6** KR3g0051_006.txt, WYG_006-70b..71a, SHA256 f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a: 歴例曰陽年以年干加寅順數至亥隂年以年干加丑順數至巳; phiên chép gốc có ngắt dòng 陽/年, không sửa.
- **Hán Q9** KR3g0051_009.txt, WYG_009-33a..33b, SHA256 22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a: 甲年癸亥, 乙年己巳, 丙年乙亥, 丁年辛巳, 戊年丁亥, 己年癸巳, 庚年己亥, 辛年乙巳, 壬年辛亥, 癸年丁巳.
- **Hán Q11 §2**, WYG_011-6b: 又忌禄空上朔等日/見鋪註條例餘倣此 — chữ 等日 và các phép cân Q10 vẫn chưa được khóa; phủ định một sao không thể giải câu Kị hoặc cả ngày.

## Suy ra chỉ một điều kiện cần — không phụ thuộc mốc năm

Bảng Q9 có **đúng 10 cặp Can Chi ngày có thể mang tên Thượng Sóc**, ứng với **mọi Can năm** Giáp→Quý. Trên chu kỳ lục thập, **50/60 ngày** nằm ngoài cả 10 cặp. Một ngày nằm ngoài cả 10 **không thể** là Thượng Sóc bất kể quy ước đổi Can năm nào: KHONG_KHOP_DIEU_KIEN. Nếu thuộc một cặp, khi mốc Can năm chưa rõ thì vẫn **CHUA_DU_CHUNG_CU**, không cấp KHOP_DIEU_KIEN.

Đối với tháng 1–2 năm 1900–2100, canNamTheoLapXuan = null và canChiThuongSocTuBangQ9 = null như trước. Chỉ có phủ định bất biến trên Can Chi ngày được cấp, từ đúng bảng Hán Q9. Trước thay đổi mọi ngày tháng 1–2 đều UNKNOWN; điều đó là biên an toàn kỹ thuật cũ, không phải lời nguyên thư. Đối với tháng 3–12, chứng Can năm lịch chung và nguyên bảng Q9 giữ nguyên. Ngoài 1900–2100 vẫn UNKNOWN cho mệnh đề nguồn.

phamViCanNam mới: CHI_KHOA_CAN_NAM_THANG_3_12_CHI_PHU_DINH_NGOAI_10_CAN_CHI_Q9, với trường độc lập phuDinhBatBienCanNam, không hề là mốc đổi Can năm được tác giả xác nhận. Không tạo phép tính thần sát thứ hai: một bundle Q10/Q11, một factor pass/ngày; phuChuGocQ11Muc02 = CHUA_DU_CHUNG_CU, duocPhepPhoChu = false, duocKetLuanNgay = false. Không xét quyền Nên/Kị, giờ tốt, hướng hoặc thứ hạng ngày.

## Kiểm thử và giới hạn

- SHA-256 hai văn Hán và đủ 10 câu Q9 pin byte-exact; chứng 10 cặp bảng original độc lập bảng code.
- 60 Can Chi ×10 Can năm (600 đối chiếu điều kiện), **50/60 phủ định** và **10/60 UNKNOWN** khi không xác định Can năm.
- 201 năm **1900–2100 ×3 múi giờ IANA × mọi ngày tháng 1–2**; thử riêng 2026 (365 ngày) và 2028 nhuận (366 ngày) trong source-bundle.
- 29 ngày tháng 2 nhuận đọc Q11 §2 một factor pass/ngày; cờ Q10/Ji luôn false và 等日 vẫn UNKNOWN; anti-tamper từ chối giả âm tính, nâng UNKNOWN thành TRUE, giả Can năm, giả cờ quyền và tráo nguồn qua PC12.
- **Issue #390 chưa đóng:** còn cần bằng chứng xác thực mốc Can năm gốc để quyết định 10/60 trường hợp khả dĩ theo năm. **#388 vẫn Q10 FULL 0/31**, #377 và #395 không đổi. Không tuyên bố hoàn thành dự án trạch cát.

Hai hồ sơ nghiên cứu trước ngày 02/12/2026 từng ghi mọi ngày tháng 1–2 UNKNOWN đã được cập nhật bằng kết quả phủ định qua **đủ mười Can năm** ở đây. Hai giả thuyết riêng (Can năm trước / hiện tại) vẫn không đủ để tự kết luận nếu không tra toàn bộ 10 cặp nguồn.
