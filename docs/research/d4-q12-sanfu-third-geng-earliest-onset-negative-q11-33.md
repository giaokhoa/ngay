# D4 Quyển 12 三伏: trước Canh thứ ba tính từ Hạ chí không thể là ngày Phục — phủ định nguồn Q11 §33

**02/12/2026. Đây là một điều kiện cần để phủ định riêng leaf 忌伏社日 của Q11 §33, không phải phép chọn ngày Phục, ngày Xã hoặc phô chú Nên/Kị Quyển 10.**

## Đọc nguyên bản Việt và Hán

- **Việt Tập I trang in 870 / PDF877** từ bản scan gốc người dùng: “Sau Hạ Chí Canh 3 là sơ phục, Canh 4 là trung phục, sau Lập Thu sơ Canh là mạt phục”; câu tiếp “Như ngày Canh Hạ chí lấy làm sơ Canh, ngày Canh Lập Thu lấy làm mạt Canh”. Ngày Canh trùng Hạ chí được tính là **Canh thứ nhất**.
- **Hán Q12 WYG_012-10b**, archive SHA256 0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb: 三伏; 夏至後三庚為初伏四庚為中伏立秋後初庚為末; 伏如庚日夏至即為初庚庚日立秋即為末伏. Không hiểu sai chữ 後 thành loại ngày Hạ chí Canh ra khỏi phép đếm.
- **Hán Q11 §33 沐浴 WYG_011-15b**, nguyên 忌伏社日; **Việt Tập I trang in 853 / PDF860**, Tắm gội: Kị ngày Phục Xã. Đây chỉ là điều kiện Kị của việc Tắm gội, không phải mọi công việc.
- **Hán Q12 二社** có ngày Mậu gần hai Phân, chú thích Việt khác chính văn lại kể hai Lập. Bất đồng vẫn chưa giải. **Độ dài mỗi kỳ Phục không có chứng cứ xác định**, dù ngày đầu kỳ có ngày Canh nêu rõ.

## Chứng minh biên dưới bảo thủ

Trước Canh thứ ba từ Hạ chí không thể là Sơ Phục. Mỗi ngày trước ranh ấy không thể là Phục. Nếu ngày ấy cũng không thể thuộc ngày Xã thì leaf Kị 忌伏社日 được chứng **KHONG_KHOP_DIEU_KIEN**.

Để bảo vệ sai khác giờ địa phương và quy đổi ngày dân sự Hạ chí, code không chọn một quy tắc lịch cổ. Nó thử **ba mốc Hạ chí−1, Hạ chí, Hạ chí+1**, đếm ba ngày Canh **kể cả chính mốc nếu Canh**, lấy **ứng viên Canh thứ ba sớm nhất**, còn bảo vệ **một ngày trước ứng viên đó** trong dải UNKNOWN. Đây là biên kỹ thuật cố ý rộng hơn nguồn, **không phải ngày Sơ Phục được sách chứng nhận**.

| Bối cảnh ngày dân sự                                | Kết quả của riêng Kị nguồn Q11 §33                           |
| --------------------------------------------------- | ------------------------------------------------------------ |
| Trước biên bảo thủ Canh thứ ba, ngoài bốn cửa sổ Xã | KHONG_KHOP_DIEU_KIEN, chưa thể là Phục hoặc Xã               |
| Từ biên bảo thủ Canh thứ ba đến Lập Thu+60 ngày     | CHUA_DU_CHUNG_CU, kể cả ngày không mang Can Mậu              |
| Ngoài dải Phục, trong cửa sổ có thể là Xã           | Không Mậu thì KHONG_KHOP_DIEU_KIEN; Mậu vẫn CHUA_DU_CHUNG_CU |
| Ngoài mọi cửa sổ Phục/Xã                            | KHONG_KHOP_DIEU_KIEN, không suy Nên                          |

Không khẳng định một ngày cụ thể là Phục: **nguồn chỉ đủ chứng minh những ngày quá sớm không thể là Phục**. Cũng không suy ngày cuối kỳ hoặc ngày tốt, giờ, hướng.

## Mã nguồn và cổng bảo vệ

- Module q11-q12-fu-she-negative.ts bổ sung phép đếm Canh thứ ba từ Can ngày dân sự đã xác thực, **không gọi factor service**. Chứng thư ghi nguyên Hán Q12, mốc Hạ chí, ba ứng viên, ứng viên sớm nhất và tên cổng kỹ thuật. Chỉ thay đổi biên **đầu** của dải Phục, không thay biên cuối Lập Thu+60 hoặc bốn vùng Xã.
- q10-q11-source-consistency.ts tái tính ba Canh thứ ba từ mốc Hạ chí, kiểm kết quả sớm nhất và biên có đệm; khi có lịch nguồn, dựng lại toàn bộ chứng thư từ lịch Hạ chí. Không tin phép phán ngày hoặc nguồn tampered, không bổ sung lượt tính thần sát. Q11 §33 vẫn chung một source-day kernel.
- Test: **201 năm 1900–2100 ×3 IANA ×3 giả thuyết mốc = 1.809 lần kiểm Canh thứ ba độc lập**, xác nhận cách 10 ngày; **731 ngày thật 2026 và 2028 nhuận**, kiểm cặp ngày trước Phục vừa được loại UNKNOWN nhưng mọi ngày sau Canh thứ ba vẫn UNKNOWN; 36 Jie×3 IANA, ngày tra hai chiều, anti-forgery mốc và chứng thư nguồn.
- Không nâng giấy phép phô chú toàn ngày; Q10 vẫn 0/31 full-day oracle, #388 OPEN. #395 (phạm vi Phục và ngày Xã), #377 (土王用事後), #390 (上朔 mốc Can năm) đều OPEN.
