# D7 Q3 — Hoàng Phan / 豹尾, bốn tam hợp và phép KHÔNG đếm lặp niên thần

**30/11/2026 — SOURCE-ONLY; hai sai khác chứng bản phải được bảo toàn, không kết luận ngày/hướng tốt-xấu.**

## Hai nguồn nguyên thư và sai khác không được xóa

- **Việt Tập I Quyển 3**, đã mở trực tiếp PDF **261–263**, trang in **254–256**: mục **Hoàng Phan**, hình tam hợp và bảng rõ **Dần–Ngọ–Tuất→Tuất**, **Thân–Tý–Thìn→Thìn**, **Hợi–Mão–Mùi→Mùi**, **Tỵ–Dậu–Sửu→Sửu**; mục kế tiếp trên PDF262 trang in255 được in **CẨU VĨ** (không được tự đổi thành Báo Vĩ). Hình cho thấy ở đối xung Hoàng Phan. Trang in256 Tổng luận nói các vị trí này trùng các niên thần đã gọi tên khác tùy nhóm năm.
- **Hán Kanripo/WYG**, file KR3g0051_003.txt đã pin revision 8b5522eb0299afbd575f1cb556e972c71c40c42a, SHA256 44c9d7730af3841aded304d5b5eed7cbd3b67fb6184901d92911d8761b128616: **WYG_003-36b** liệt kê 4 tam hợp của **黄&KR1814;** (glyph escape của bản Hán); **37b** gọi thần đối xung bằng chữ **豹尾**; **38a** nói rõ hai tên này đã trùng vị trí các thần cũ: 子午夘酉年 Hoàng Phan = Quan Phù, 豹尾 = Điếu Khách; 寅申巳亥年 Hoàng Phan = Bạch Hổ, 豹尾 = Tang Môn; 辰戌丑未年 Hoàng Phan = Thái Tuế, 豹尾 = Tuế Phá. Nguyên thư kết **二神固虛設也**: không nên biến chúng thành hai trọng số Kị độc lập.
- **Sai khác 1:** Hán **豹尾** (Báo Vĩ) khác tiêu đề Việt in **CẨU VĨ**. Ghi mã HAN_BAO_WEI_豹尾_VIET_CAU_VI_CHUA_HIEU_DINH; chưa có đủ cơ sở khẳng định lỗi nào hay tự sửa tên bản Việt.
- **Sai khác 2:** phần Tổng luận Hán tại **WYG_003-38a** thực sự ghi **寅申己亥**, có chữ 己 (Kỷ) chứ không phải chữ chi 巳 (Tỵ) ở nhóm tứ mạnh. Các bảng Q3 khác và nguyên bản Việt cho nhóm Tỵ, nhưng không được thay chữ Hán gốc thành 巳 một cách im lặng. Mã HAN_WYG_003_38A_GHI_寅申己亥_KHONG_DOI_THANH_寅申巳亥.

## Hợp đồng kỹ thuật mới

Module apps/api/src/spatial/q3-annual-huangfan-baowei-source.ts nhận duy nhất một **chi năm Hán** và tùy chọn một ô sơn thuộc 24 sơn Q2. Tra vị trí Hoàng Phan theo đúng 4 tam hợp, 豹尾 theo sơn đối vị từ Q2, giữ nguyên tên và sai khác trong chứng cứ trả về; dùng các module Thái Tuế, Tang Môn/Điếu Khách, Quan Phù/Bạch Hổ đã nguồn-lock để so độc lập mọi vị trí đồng danh.

Trả **đúng một** trong bốn quan hệ: thiếu sơn tác động/UNKNOWN, trùng ô Hoàng Phan, trùng ô 豹尾, không trùng hai ô; trạng thái **khongDuocDemHaiLan=true**, duocKetLuanNgay=false và duocPhepKetLuanPhuongTotXau=false với **mọi** input hợp lệ. Không nhận ngày dân sự, ngày sinh, GPS, độ la bàn, không phát tác vụ chọn ngày/hướng. Không nhập Q3 vào ngày Kị Q4, không tạo hai bộ chấm điểm mới. Trùng tên/vị trí không chứng nhận thêm trọng số.

## Kiểm thử và giới hạn

6 test mới: exact SHA/Hán marker và hai glyph discrepancy; bảng 12 năm đối chiếu 4 tam hợp, 12×24 ô sơn; **12/12** nhóm đồng vị được kiểm lại với ba module Q3 trước; thiếu phương UNKNOWN; dữ liệu giả bị chặn. Chỉ là provenance/identification; chưa có oracle cân Q10 hoặc scope-by-activity.

**D7 Gate CHƯA ĐẠT**: Q3 vẫn chỉ source-lock một phần mục, không có bộ phép chọn ngày/hướng hợp lệ. D4–D9 chưa đạt nghiệm thu toàn phần.
