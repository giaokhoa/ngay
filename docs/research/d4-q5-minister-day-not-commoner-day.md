# D4 — Q5 相日 Tướng nhật KHÁC 民日 Dân nhật, không dùng câu hỏi tu từ làm bảng Nghi

**Đối chiếu trực tiếp 01/12/2026.** Bản Việt _Hiệp Kỷ Biện Phương Thư_ Tập I **trang in 427–429 / PDF scan 434–436**, gồm phần _Thích ý_ trang 429: **“Tướng nhật là Xuân Tị, Hạ Thân, Thu Hợi, Đông Dần”**; Dân nhật là **“Xuân Ngọ, Hạ Dậu, Thu Tý, Đông Mão”**. Hán _欽定協紀辨方書_ Q5 **WYG_005-34b..37a**, archived `KR3g0051_005.txt` pin Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a` SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`.

## Phân biệt câu hỏi tu từ và quyết định của nguyên thư

Hán Q5 WYG_005-34b trích `相日者春巳夏申秋亥冬寅`, `民日者春午夏酉秋子冬卯`. WYG_005-36a..36b lý giải bốn Chi Tướng theo **四序之相氣** và **đặt câu hỏi**: `相宜以午酉子卯而以午酉子卯為民日而不曰相者何也`. Đây là nghi vấn **“sao lại không lấy Ngọ/Dậu/Tý/Mão làm Tướng”**, không phải lệnh đổi vị trí. Chính ngay sau đó Hán trả lời: `巳陽火陽土也申陽金也亥陽水也寅陽木也故為相也`, đối với dân `午隂火隂土也酉隂金也子隂水也卯隂木也故為民也`. Bản Việt ở p427 có lời nêu giả định Tướng nên lấy Ngọ/Dậu/Tý/Mão, nhưng phần biện giải p427–428 và **Thích ý chốt p429** giữ **Tướng Tị/Thân/Hợi/Dần** và **Dân Ngọ/Dậu/Tý/Mão**. Không được dùng cụm `相宜以` để hardcode nhầm.

| Mùa theo Chi tháng tiết khí | **Tướng nhật 相日** | Dân nhật 民日 (không dùng thay) |
| --------------------------- | ------------------- | ------------------------------- |
| Xuân                        | **Tị**              | Ngọ                             |
| Hạ                          | **Thân**            | Dậu                             |
| Thu                         | **Hợi**             | Tý                              |
| Đông                        | **Dần**             | Mão                             |

## Một phép toán nguồn, không tạo kết luận cát–hung

- `doiChieuTuongNhatNguonQ5(chiThang,chiNgay,dayScopeStable)`: so Chi ngày với bảng nguồn Tướng theo mùa; chỉ dùng ở mệnh đề Nghi gốc `Q11:SOURCE:相日` trong **§23 上官赴任 và §24 臨政親民** (Việt I p850, Hán WYG_011-12b). Giữ riêng Quan nhật 官日, Thủ nhật 守日, Vương nhật 王日, Dân nhật 民日, Lâm nhật 臨日; không mở **câu ghép §8 `官日守日相日止宜襲爵受封`** khi chưa có oracle ngữ cảnh.
- Test đọc chính file Hán pin, kiểm CRC/SHA256 Hán byte, vị trí hai bảng và thứ tự lập luận **câu hỏi → trả lời**. Bảng oracle độc lập **12 Chi tháng ×60 Can Chi ngày = 720 ca**, trong đó **60 khớp, 660 không khớp**, thêm **60 phản ví dụ** khi mượn Dân nhật Ngọ/Dậu/Tý/Mão để gán Tướng nhật. Chặn giả nguồn, tên, trang, trạng thái quyết định. Không bổ sung evaluator Q11 theo từng việc, không tính lại thần sát.
- Tháng đổi tại một tiết **Jie** trong ngày dân sự phải trả `CHUA_DU_CHUNG_CU` thay vì lấy tháng tại chính ngọ cho cả ngày; test 365 ngày thật năm 2026, 12 Jie ×3 múi giờ, 29 tra cứu hai chiều và HTTP nguồn.
- Ngày **29/11/2026** sau Quan nhật còn **21 nhóm / 56 lá mệnh đề Q11 UNKNOWN**, so với **22 nhóm / 58 lá** trước đó. **37/73 mục** đủ điều kiện gốc Q11 theo ngày, không đổi. **Quyển 10 vẫn 0/31 oracle toàn ngày cát–hung/ngoại lệ**, không đủ điều kiện chọn ngày nhậm chức/chính sự.

Đây là phép nguồn riêng của một chữ **相日**. Không biến câu hỏi tu từ thành một luật khác, không lấy **khớp Nghi Q11** làm nhãn ngày tốt. D4 và D5 vẫn **PARTIAL**.
