# D4 — Phủ định có chứng cứ đối với Nghi mùa vụ ghép Q11 §63/§65/§66

Ngày 30/11/2026. Đây là phần triển khai **hợp đồng điều kiện cần** từ ba câu nguồn Q11, không phải oracle chọn ngày và **không mở Nên/Kị toàn ngày**.

## Văn bản được khóa

Ba câu Nghi Hán gốc Quyển 11, đối chiếu tại Việt Tập I trang in 860–861/PDF867–868, Hán WYG_011-23b..24a:

| Mục nguồn | Chữ Nghi nguyên thư          | Chứng cứ cần                                                                |
| --------- | ---------------------------- | --------------------------------------------------------------------------- |
| §63 伐木  | `宜立冬後立春前危日午日申日` | Sau Lập Đông, trước Lập Xuân; và điều kiện Trực Nguy / ngày Ngọ / ngày Thân |
| §65 畋獵  | `宜霜降後立春前執日危日收日` | Sau Sương Giáng, trước Lập Xuân; và điều kiện Trực Chấp / Nguy / Thu        |
| §66 取魚  | `宜雨水後立夏前執日危日收日` | Sau Vũ Thủy, trước Lập Hạ; và điều kiện Trực Chấp / Nguy / Thu              |

**Cổng ba trị chỉ xác nhận trường hợp không thể thỏa mãn một điều kiện cần:** nếu đã có chứng cứ mùa vụ `KHONG_KHOP_DIEU_KIEN` **hoặc** ngày (Trực/Chi) chắc chắn không khớp, cả mệnh đề Nghi ghép là `KHONG_KHOP_DIEU_KIEN` trong phạm vi câu gốc. Nếu các điều kiện cần đều khớp, trả `CHUA_DU_CHUNG_CU` chứ **không bao giờ** trả `KHOP_DIEU_KIEN`: chưa có phép ưu tiên/ngoại lệ Q10 và chứng minh toán tử đủ để chú Nên. Cũng không suy ngày xấu từ một mệnh đề Nghi không khớp.

## Một kernel, không dựng thêm lịch tính thần sát

- `q11-seasonal-necessary-predicate.ts` nhận **đúng ba** `ChungCuKhoangTietNguonQ11` có xác minh nguồn theo thứ tự §63/65/66, một Can Chi ngày và Chi tháng đã tính trong Q10 bundle, cờ giao tiết. Căn cứ là phép Trực hiện có `tinhThapNhiTruc` và hai nhánh Ngọ/Thân riêng §63. Không gọi thêm `TinhYeuToNgayService.tinh`.
- Nếu giao tiết đổi Chi tháng, **không sử dụng Trực giữa ngày để phủ định cả ngày**. Chi ngày ổn định vẫn có thể là một điều kiện khớp, nhưng không thay Trực toàn ngày; mốc đầu/cuối tiết khí của mùa vẫn UNKNOWN theo vùng giờ. Ngoài cửa sổ mùa đã chứng minh thì có thể phủ định câu ghép mà không cần dùng giờ.
- `BoChungCuQ10Q11TheoNgay.phuDinhNghiMuaVuQ11` thêm mảng nguồn-only, cổng `kiemTraTinhNhatQuanNguonQ10Q11` tính lại độc lập từ cùng ngày/cùng cửa sổ mùa và từ chối trace sai ID, sai kết quả, giả chú Nên. Hai chiều date→activity và activity→date sử dụng **cùng mảng kết quả**, không tính thêm một bộ nhân tố.
- Gắn `phuDinhNghiMuaVuQ11` vào trường của **endpoint nguyên thư hiện có** `GET /book/volumes/11/day-source-evidence` khi chọn §63/65/66. Mục khác `null`. Web client có validator giới hạn ba chữ Hán nguyên bản và đại số `FALSE`/UNKNOWN cùng điều kiện cửa sổ mùa, không chấp nhận một `KHOP_DIEU_KIEN` toàn mệnh đề. Giao diện báo “Có chứng cứ loại trừ **mệnh đề Nghi** mùa vụ” và “Không khớp mệnh đề Nghi không có nghĩa ngày xấu”.

## Kiểm chứng và phạm vi

- Unit độc lập **12 Chi tháng × 60 Can Chi ngày × 3 mục = 2.160 tổ hợp** cho điều kiện Trực/Chi và phủ định, cả khi mùa được xác nhận trong phạm vi thử. Không tuyên bố 2.160 **oracle toàn ngày**.
- **365 ngày dân sự 2026**, các ngày biên mùa ở **3 múi giờ IANA**; không suy Trực giữa ngày là lời kết toàn ngày khi giao tiết. Cổng từ chối nguồn bị tráo/tăng quyền Nên, thứ tự mục, phần tử giả và chứng nhận ngày gốc bị sửa.
- **HTTP thực** trên ba mục với ngày 2026-07-15 (nằm ngoài cả ba khoảng Nghi) chứng nhận `KHONG_KHOP_DIEU_KIEN` **cho đúng mệnh đề mùa vụ**, trong khi `ketQuaLuanSachTheoMuc.phoChu.loai=CHUA_KET_LUAN` và `duocKetLuanNgay=false`.
- Test web chứng nhận sai cặp ngày-khoảng mùa, thay chữ Hán, giả `duocKetLuanNgay=true` hoặc nâng thành `KHOP_DIEU_KIEN` đều bị chặn. TypeScript và lint cục bộ; GitHub CI vẫn **tắt theo yêu cầu**.

**Chưa đạt:** chưa thể chứng nhận toàn mệnh đề Nghi là **khớp**, chưa có cách xử lý mọi ngoại lệ/ưu tiên Q10; mệnh đề Nghi trong chứng nhận gốc `chungNhanTronMenhDeNguonQ11` vẫn UNKNOWN, không nâng 16/73 thành full Q11, không tạo danh sách ngày chọn. Số oracle Q10 đầy đủ vẫn **0/31**. Đây là tiến độ **D4 PARTIAL**, không nghiệm thu Gate D4.
