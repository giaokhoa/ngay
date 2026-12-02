# D4 Q10 khoản 28 — phủ định hẹp Tứ Kị, Tứ Cùng, Ô Phệ, Ô Phệ Đối; KHÔNG phô chú ngày

**02/12/2026. Đây là chứng cứ điều kiện cần nguyên sách, không phải phép cân cát–hung toàn ngày. Q10 vẫn 0/31 khoản có oracle hoàn chỉnh.**

## Đối chiếu bản gốc trực tiếp

- **Việt Tập I trang in 837 / PDF844**, đọc trực tiếp ảnh sách scan người dùng cung cấp: “Phàm Tứ kị, Tứ cùng, chỉ kị an táng, như gặp Ô phệ, Ô phệ đối cũng không chú nên phá vỡ đất, cải táng”. Không dùng câu này để suy AND/OR hay cho phép xóa Nên.
- **Hán Q10 WYG_010-76b** SHA256 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5: 凡四忌四窮止忌安葬如遇鳴吠鳴吠對亦不註宜破土啟攢. Nguồn Hán và Việt chưa đủ giải nghĩa phép tổ hợp điều kiện và ngoại lệ sau cân.
- **Việt Tập I trang in 439–440 / PDF446–447**, mở ảnh trực tiếp: Quyển 5 cho 4 mùa Tứ Kị **Xuân Giáp Tý, Hạ Bính Tý, Thu Canh Tý, Đông Nhâm Tý**; Tứ Cùng **Xuân Ất Hợi, Hạ Đinh Hợi, Thu Tân Hợi, Đông Quý Hợi**.
- **Hán Q5 WYG_005-42a..42b** SHA256 93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4: 神煞起例曰四忌春甲子夏丙子秋庚子冬壬子; 歴例曰春乙亥夏丁亥秋辛亥冬癸亥. Như vậy, bất kể mùa hay mốc giao tiết, Tứ Kị chỉ có **Chi Tý**, Tứ Cùng chỉ có **Chi Hợi**.
- **Hán Q11 WYG_011-25a/25b/26a** SHA256 b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be: §71 破土 hai Nghi khác nhau 鳴吠 và 鳴吠對; §72 安葬 hai Kị 四忌, 四窮; §73 啓攢 chỉ Nghi 鳴吠對. §71 còn 土王用事後 chưa thể định ngày.

## Phủ định điều kiện nguồn cần thiết, không cấp quyền thi hành PC28

| Hai vế nguyên Hán PC28                               | Khi chắc chắn không có nhân tố được nêu                                                                                                                   | Khi còn nhân tố có thể khớp                    |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| 四忌 / 四窮, liên quan An táng §72                   | Nếu Chi không phải Tý hoặc Hợi, cả hai nguồn chắc chắn không khớp **kể cả ngày giao tiết**. Hoặc cả hai leaf Kị Q11 §72 được chứng độc lập là không khớp. | UNKNOWN, vì thiếu AND/OR và quy tắc Kị sau cân |
| 鳴吠 / 鳴吠對, liên quan §71 Phá thổ và §73 Cải táng | Khi cả hai leaf Nghi Q11 §71 đều không khớp, mệnh đề “như gặp” các yếu tố đó không thể thỏa.                                                              | UNKNOWN, không được tự động bỏ Nên §71/§73     |

Trạng thái phủ định chỉ mang nghĩa **mệnh đề có nhân tố này trong Q10 không thể kích hoạt**; không đồng nghĩa “không Kị An táng” hoặc “nên Phá thổ, Cải táng”. Ngay cả khi một/hai yếu tố KHOP, kết quả Q10 vẫn UNKNOWN do thiếu nguồn ngữ pháp, phép cân và ngoại lệ.

## Mã và kiểm thử

- q10-remaining-source-day-bridges.ts tái sử dụng **đúng sáu chứng thư Q11 đã xác thực**, lấy bốn leaf của §71/72/73 và khóa bốn mùa Q5, không thêm lượt tính factor. Chứng thư Ô Phệ Đối ở §71 và §73 phải giống nhau, từ chối kết quả tự mâu thuẫn.
- Hai điều kiện cần mới ketQuaCanThietKyAnTang và ketQuaCanThietNghiPhaThoCaiTang chỉ có KHONG_KHOP_DIEU_KIEN hoặc CHUA_DU_CHUNG_CU. Các cờ duocPhepBoChuNen, duocPhepGhiKy, duocKetLuanNgay vẫn FALSE; kyAnTangSauCan vẫn CHUA_CO_ORACLE_KY_DA_PHEP_CHU_Q10.
- Cổng kiemTraTinhNhatQuanNguonQ10Q11 tính lại nguồn Q11 và PC28 trong **một kernel** để chặn tráo ngày, chữ Hán, nguồn Ji/Yi và phán quyết giả.
- Các test khóa SHA Hán Q5/Q10/Q11, kiểm nguyên bản Việt in439–440 và in837; **12 tháng ×60 Can Chi** có **600/720** trường hợp Chi chắc chắn ngoài hai thần sát và **24/720** lần thực sự thuộc hai nhân tố theo nguyên Q5; **731 ngày thật 2026+2028 nhuận**, **12 Jie ×3 IANA**, **29 ngày hai chiều** dùng chung một factor pass, test chống sửa đồng thời bản Q11 và PC28.

**Chưa hoàn thành:** Q10 nguyên gốc 31 khoản, 0 khoản có đủ oracle cân/ngoại lệ toàn ngày; #388 OPEN. Q11 §71 ranh “sau Thổ Vượng” #377 OPEN; #390 và #395 còn OPEN. Không chọn ngày, giờ, hướng, không ghi thêm Nên/Kị.
