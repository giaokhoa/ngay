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
