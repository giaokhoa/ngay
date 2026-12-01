# D2.4 Q32 — Giáp Thân đến Mậu Tý, đủ 60 ô phạm vi hẹp Việt/Hán

**Đọc ảnh gốc bản Việt trực tiếp 01/12/2026.** `Hiệp Kỷ Biện Phương Thư`, Tập II, **trang in 661–662 / PDF trang 664–665**: bảng giờ theo năm cột Giáp Thân, Ất Dậu, Bính Tuất, Đinh Hợi, Mậu Tý; sáu giờ Tý–Tị trang 661, sáu giờ Ngọ–Hợi trang 662. PDF người dùng tải lên SHA-256 `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c` (tài liệu thực tế chứa 1001 trang). So đối Hán `KR3g0051_031.txt` SHA `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`, folio `WYG_031-10b..13a`.

| Ngày             | Ngũ Bất Ngộ Việt/Hán | Folio Hán |
| ---------------- | -------------------- | --------- |
| Giáp Thân (甲申) | Ngọ (午)             | 10b–11a   |
| Ất Dậu (乙酉)    | Tị (巳)              | 11a–11b   |
| Bính Tuất (丙戌) | Thìn (辰)            | 11b–12a   |
| Đinh Hợi (丁亥)  | Mão (夘)             | 12a–12b   |
| Mậu Tý (戊子)    | Dần (寅)             | 12b–13a   |

**Đối chiếu tên Thần giờ:** 60/60 ô Việt có tên; transcript Hán có **58 tên viết liền**, còn **hai tên tách chữ do bố cục**: Giáp Thân giờ Dậu có `天官貴人武/路空  元` tương ứng **Huyền Vũ/元武**, và Mậu Tý giờ Mùi có `天乙貴人陳/日害  勾` tương ứng **Câu Trận/勾陳**. Đây không phải bằng chứng chữ Hán bị thiếu hoặc sai với bản Việt. Không tự chuẩn hóa câu gốc; giữ trạng thái `HAN_BO_CUC_TACH_*` ở đúng ô. Năm marker `五不` khớp trực tiếp cả hai bản.

**Phạm vi kết luận:** module `q32-hours-21-25-source.ts` là 60 chứng cứ tĩnh của **Thần giờ và Ngũ Bất Ngộ**, không chứng thực đầy đủ các cột Nhật Lộc, Nhật Mã, Hình, Không hoặc mọi điều kiện địa phương. Cờ `duocPhepKetLuanGio=false`, `duocPhepKetLuanNgay=false`, cùng guard trước HTTP và build fingerprint kiểm source đổi chữ, thứ tự, trang, cờ. Test so Hán riêng từng giờ và công thức hiện có `xetCacGioTrongNgay`, tuyệt đối không mở một engine mới.

**Tiến độ mới:** cộng đúng 5 hàng/60 ô, **27/60 hàng ngày và 324/720 ô giờ phạm vi hẹp**; 25 hàng đầu được so transcript Hán, hai hàng xa hơn đã xác minh Việt. Q10 vẫn **0/31 full-day oracle**; D2.4 và D4 chưa đạt phép kết luận ngày/giờ tốt.
