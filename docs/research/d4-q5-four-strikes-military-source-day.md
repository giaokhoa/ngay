# D4 — 四擊 Tứ Kích: kiểm điều kiện Kị nguyên thư Q5 trong đúng ba mục quân sự Q11

**Ngày 01/12/2026. Nguồn đã mở lại:** Việt _Hiệp Kỷ Biện Phương Thư_ Tập I **trang in 430–431, PDF scan 437–438**, hình tròn TỨ KÍCH và hai đoạn “Thống thư” / “Khảo nguyên”. Hán _欽定協紀辨方書_ Q5 **WYG_005-38b..39a**, nguồn lưu `KR3g0051_005.txt`, sha256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`, revision Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a`.

## Nguyên văn và quy tắc

Hán Q5 ghi: `通書曰四擊者春戌夏丑秋辰冬未其日忌軍事`; tiếp theo giải thích Tứ Kích xung với mộ thần của bốn mùa và **忌出軍防邊等事**. Bản Việt p430 ghi: **“Tứ kích: Xuân Tuất, Hạ Sửu, Thu Thìn, Đông Mùi. Ngày này kỵ việc quân.”** Trang 431 phân tích từng mùa và chốt lại **kị xuất quân**. Đây là bốn cặp **mùa (theo tháng tiết khí) × Chi ngày**, không phải bốn ngày dân sự hardcode hay điểm cát–hung.

| Mùa theo Chi tháng tiết khí | Chi ngày mang 四擊 |
| --------------------------- | ------------------ |
| Xuân (Dần, Mão, Thìn)       | Tuất               |
| Hạ (Tị, Ngọ, Mùi)           | Sửu                |
| Thu (Thân, Dậu, Tuất)       | Thìn               |
| Đông (Hợi, Tý, Sửu)         | Mùi                |

Hán Q11 nguyên văn §20 **安撫邊境**, §21 **選將訓兵**, §22 **出師** lần lượt WYG_011-11b, 11b, 12a; Việt I **p849–850/PDF856–857** đều ghi `四擊` **trong Kị**, mỗi mục một lá riêng, không gộp Kị với bất cứ tên khác như `四廢`, `四忌`, `兵禁`.

## Cách tính và giới hạn

- `doiChieuTuKichNguonQ5(chiThangTheoTiet,chiNgay,coGiaoTietDoiThang)` kiểm **một biểu thức nguồn chung** cho §§20–22; lịch dùng lại CanChi ngày, Chi tháng tiết khí từ một kernel Q10/Q11. Không thêm ngày cụ thể, không tạo vertical quân sự hay tính thần sát lần thứ hai.
- Có đủ nguồn tháng/ngày và **không** có giao tiết đổi tháng thì xác minh TRUE hoặc FALSE cho đúng lá `四擊`; thiếu nguồn hoặc có giao tiết thì **`CHUA_DU_CHUNG_CU`** cho toàn ngày (không lấy kết quả chính ngọ áp cả ngày). FALSE chỉ có nghĩa điều kiện Tứ Kích riêng không khớp, **không** có nghĩa các Kị khác vắng mặt.
- Kiểm soát riêng dữ liệu tham chiếu Việt/Hán, checksum và câu Hán từ **archive raw**, 12 tháng × 60 CanChi = **720 trường hợp**, cộng 3 đề mục Q11 = **2.160 lá được so với oracle độc lập**, 365 ngày dân sự 2026, 36 giao tiết × 3 múi giờ IANA, 29 ngày tra hai chiều và dữ liệu giả. Một lần tính factor cho mỗi ngày.
- Trên ngày 29/11/2026, còn **24 nhóm/63 lá nguyên thư chưa định được** trong toàn bộ 73 mục (so với 25 nhóm/66 lá trước khi chứng minh Tứ Kích); **37/73 mục** đủ toàn bộ điều kiện Q11 theo ngày không tăng. Ba mục quân sự tiếp tục thiếu `守日`, `兵吉`, `兵禁`, `大煞`, `專日`, `伐日` và/hoặc những lá nguồn khác.
- Quyển 10 yêu cầu **tra mệnh đề → cân nặng nhẹ cát–hung/ngoại lệ → mới chú**, hiện **0/31 khoản full-day oracle**. `KHOP_DIEU_KIEN` của Tứ Kích **không** đồng nghĩa ngày Kị cuối cùng, và `KHONG_KHOP_DIEU_KIEN` **không** cho phép xuất quân. D4/D5 **PARTIAL**.
