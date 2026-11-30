# D7 Q3 — Tang Môn và Thái Âm/Điếu Khách: hai chi trước/sau Thái Tuế

**30/11/2026 — chỉ là chứng cứ NIÊN THẦN PHƯƠNG VỊ, D7 gate chưa đạt.**

## Nguồn gốc Hán–Việt đã mở

- **Bản Việt Tập I, Quyển 3 Nghĩa lệ I**, **Tang Môn: PDF 249, trang in 243** có hình hai vòng năm/chi và câu năm Tý tại Dần, tuần hành 12 chi; **Thái Âm–Điếu Khách: PDF 250, trang in 244** có hình cùng ví dụ năm Tý tại Tuất, Sửu tại Hợi, Dần tại Tý. Đọc riêng theo từng loại, không trộn với tháng/ngày.
- **Hán Kanripo/WYG Quyển 3** tệp nguồn KR3g0051_003.txt đã pin SHA256 44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616 trong PR đi trước. Đoạn 喪門 ở WYG_003-28b ghi 歲前二辰 và 子年在寅順行十二辰; đoạn 太隂 ở 29b–30a ghi 歲後二辰, 子年起戌; đoạn 弔客 tại 30b cùng ở 歲後二辰/子年在戌.
- Hán WYG_003-30a–30b ghi rõ **四利三元** cũng gọi 太隂 nhưng tính **前三位**, và **同名不同位**. Không thể lấy phép Thái Âm khác làm đồng nghĩa hoặc thay vị trí của Q3.

## Hợp đồng lớp nguồn

Module mới trong apps/api/src/spatial/q3-annual-front-back-two-branches.ts nhận đúng một trong 12 Địa chi năm Hán do bộ lịch độc lập xác minh, cùng một ô sơn tác động Q2 tùy chọn. Nó KHÔNG tự tính năm dân sự/Lập Xuân; không lấy GPS/địa chỉ hoặc DOB để đo phương nhà. Theo vòng 12 chi được lọc từ vòng 24 sơn Q2 đã chứng thực:

- Tang Môn: sơn chi +2 vị trí trong 12 chi; ví dụ Tý → Dần.
- Thái Âm và Điếu Khách: sơn chi -2 vị trí, cùng ô trong chính Q3; ví dụ Tý → Tuất. KHÔNG gộp với phép Thái Âm của Tứ lợi Tam nguyên.

Mỗi ô có cung Q2 tương ứng. Nếu thiếu sơn tác động, trả UNKNOWN. Nếu có sơn, chỉ trả một trong: trùng ô Tang Môn, trùng ô Thái Âm–Điếu Khách, hoặc không trùng **hai ô đã kiểm này**. Trường hợp không trùng không cho biết gì về những vị trí Q3 khác hay tính tốt/xấu của một ngày. Các mã day-factor trùng tên từ Q4/Q6 không được tái sử dụng.

Mọi output có duocPhepKetLuanPhuongTotXau=false, duocKetLuanNgay=false, source revision/checksum/trang song bản. Không đổi production calendar, factor, activities, không bổ sung hàng loạt ngày kị.

## Độ phủ và gate

5 test mới: pin chữ Hán và SHA cùng page marker; 12 cặp trước/sau độc lập từ hai chứng bản, 12×24 ô nguồn, input giả/UNKNOWN, cấm verdict; kiểm đúng sự khác biệt Thái Âm trong một hệ thống khác.

Mới có bốn danh tính phương vị nguồn từ Q3 đã thể hiện bằng hai nhóm PR: Thái Tuế, Tuế Phá–Đại Hao, Tang Môn, Thái Âm–Điếu Khách. **Q3 có 36 mục** và nhiều ngoại lệ chuyên ngành; không có oracle trọn quyển hoặc chuyên môn Q33–34. **D7 gate CHƯA ĐẠT**.
