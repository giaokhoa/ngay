# D4 / D8 — Quyển 10 PC30: Việt **Nguyệt kiến** khác Hán **月厭**, chặn nguồn cân/xóa Kị

**Ngày phát hiện: 02/12/2026. Trạng thái: BI_CHAN_NGUON. Chỉ đối chiếu hai chứng bản và bảo toàn sự khác biệt, KHÔNG cho phép luận ngày hoặc tự giải một trong hai chữ.** Blocker [#388](https://github.com/giaokhoa/ngay/issues/388).

## Mở đúng bản in và chữ Hán

- **Việt Tập I, trang in 837 / PDF trang 844** (ảnh PDF nguyên gốc người dùng đưa, mở trực tiếp, không suy từ các ghi chú cũ): câu khoản cuối về Tuế Bạc/Trục Trận viết **“cứ nơi theo chỗ kị của Nguyệt kiến mà xóa bỏ, chỗ kị vẫn theo ngày đó”**. Từ đang in thực tế là **Nguyệt kiến**, không phải “Nguyệt Yếm”.
- **Hán Quyển 10, WYG_010-77a**: 凡嵗薄逐陣日所宜事照月厭所忌刪所忌仍從本日. Tệp Hán ghim KR3g0051_010.txt SHA256 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5; exact 月厭 (Nguyệt Yếm) xuất hiện ngay sau 照, không phải 月建.
- **Hai khái niệm KHÁC**: 月建 (Nguyệt Kiến, thuộc hệ tháng/Trực) và 月厭 (Nguyệt Yếm, một thần sát) đã có định danh/vị trí nguồn riêng. Không tự cho là tác giả/dịch giả cố ý đồng nghĩa; chưa đủ bằng chứng gán đây là lỗi in. Không có một tên Kị chung đã xác nhận để cho phép cân/xóa Kị PC30.

## Hợp đồng và cổng cấm mạo nhận

Trước khi mở ảnh gốc, registry DIEU_LE_PHO_CHU_Q10[29] ghi đúng chữ Hán nhưng MUC_NGUON_PHO_CHU_Q10[29] **nhầm thành DA_DOI_CHIEU_VIET_HAN**, đồng thời chỉ trả kyHanGioiHan: 月厭. Điều này che mất bất đồng nguồn Việt.

Bây giờ giữ câu Hán byte-exact, **không sửa chữ Việt**, gắn sai khác Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM vào registry nguồn, đổi riêng PC30 sang BI_CHAN_NGUON và **giữ cả hai tham chiếu Việt/Hán** (khác với PC23 bị lược hẳn). Kiểm tra ma trận Q10 cùng nguồn 6 khoản và shared source gate xác thực mismatch, cấm tự nâng trạng thái đồng thuận.

Hai chứng thư thuộc cùng một bundle Q10/Q11 hiện có ghi **song song** tên Hán 月厭; tên Việt Nguyệt kiến, trạng thái CHUA_PHAN_XU_SAI_KHAC_VIET_HAN_PC30. Bảng Tuế Bạc/Trục Trận Q4 **8 cặp** chỉ là toán hạng nguồn; ngày chứa Jie đổi Chi tháng vẫn **UNKNOWN** cả ngày. Cờ duocXoaKy=false, duocPhepBoChuKy=false và duocKetLuanNgay=false bất biến.

D8 **GET /book/volumes/10/original-clauses?maKhoan=Q10:PHO_CHU_30** (endpoint đã có) trả chiTietSaiKhac với exact glyphs, trang chứng bản, cờ false. Web TraNguyenVanHanQ10 hiển thị cả hai; client từ chối sai tên, bịa trang/folio, làm biến mất sai khác hoặc mạo nhận quyền xóa Kị. Các khoản 01–29/31 giữ chứng thư riêng, PC23/31 không bị lẫn PC30.

Kiểm thử gồm fixture chép trực tiếp ảnh Việt và hash Hán, regression 31 khoản Q10, anti-forgery, 8 cặp Tuế Bạc/Trục Trận, HTTP thật và Web SSR/validator. Công việc **không nâng 0/31 oracle Q10 toàn ngày**, không tăng **56/73 Q11 nguồn ngày mẫu** và không giải #377/#390/#395. GitHub Actions tiếp tục disabled_manually.

## 02/12/2026 — Bằng chứng Hán nội bộ và hai ngoại lệ Đức/Nguyện từ Q10 WYG_010-48b

Chính trong Quyển 10 (WYG_010-48b), sau khi liệt kê Tứ nguyệt Bính/Mậu Ngọ, Thập nguyệt Nhâm/Mậu Tý thuộc Tuế Bạc; Lục nguyệt Bính/Mậu Ngọ, Thập nhị nguyệt Nhâm/Mậu Tý thuộc Trục Trận, nguyên văn viết **「皆從月厭所忌四月丙午六月戊午亦不從德願所宜」**. Phần 「皆從月厭所忌」 là đối chứng Hán nội bộ độc lập với khoản PC30 WYG_010-77a cũng ghi 月厭, củng cố cách ghi Hán, **không** cấp phép sửa chữ _Nguyệt kiến_ ở bản Việt. Không có bản dịch Việt xác minh riêng cho câu WYG_010-48b trong lần mở PDF PC30 này; không coi lời Hán là hai bản đã thống nhất.

Điểm nguồn cụ thể chưa được xuất trong chứng thư Q10 PC30: **「四月丙午」** (tháng theo tiết chi Tỵ, ngày Bính Ngọ) và **「六月戊午」** (tháng theo tiết chi Mùi, ngày Mậu Ngọ) có lời thêm **「亦不從德願所宜」**. Không suy rằng mọi ngày Tuế Bạc/Trục Trận đều có lời ngoại lệ Đức/Nguyện: chỉ **2 trong 8** cặp. Bảng nguồn Q4 đang ghim chính hai cặp đó ở thuộc tính boNen=DUC_NGUYEN; nối vào chứng thư pc30 của **cùng Q10/Q11 day-source bundle**, không gọi thêm factor service hoặc chạy engine Q10 thứ hai.

Các trường haiNgayKhongTheoDucNguyenTaiGiuaNgay, nguonHaiNgayKhongTheoDucNguyen=Q10:WYG_010-48b và ketQuaHaiNgayKhongTheoDucNguyenCaNgay chỉ phản ánh **tọa độ hai cặp Hán**. Khi ngày chứa một Jie đổi chi tháng, trạng thái **UNKNOWN cả ngày** dù thuộc cặp ở giữa ngày. tinhTrangPhepDucNguyen=CHUA_CO_ORACLE_NEN_SAU_CAN_Q10, duocLoaiNenDucNguyen=false cùng duocXoaKy=false, duocKetLuanNgay=false vẫn luôn cố định. Nguyên thư Q10 đòi đủ trạng thái Nên của Đức/Nguyện _sau cân_, và PC30 chưa hòa giải dị văn Việt–Hán về Nguyệt Yếm/Kiến.

Test độc lập tách khỏi bảng runtime Q4 gồm **12 tháng × 60 CanChi = 720** (khớp **đúng hai** cặp), **731 ngày thực 2026+2028**, **12 Jie × 3 múi giờ**, cố định SHA Hán WYG_010-48b và cả câu PC30 WYG_010-77a, cùng giả mạo nguồn/cờ/chuỗi Hán bị shared Q10/Q11 gate bác bỏ. **Q10 0/31** full-day oracle, issue **#388 OPEN**.
