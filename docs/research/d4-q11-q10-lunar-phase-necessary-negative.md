# D4 PC01 — Q11 §36 `朔弦望日`: chứng âm tính chỉ ngoài **bốn** siêu khoảng pha trăng Q10

**Đối chiếu trực tiếp 01/12/2026, chỉ dùng hai bản Hiệp Kỷ đã ghim và lịch thiên văn dùng chung.** KHÔNG đưa khuyến nghị khám, chữa bệnh, chọn ngày, chọn giờ hoặc luận Kị dương tính.

## Nguyên văn cả hai quyển và chỗ KHÔNG được đồng nhất

1. **Việt Tập I Quyển 10 in p829 / PDF p836**, đề mục **SÓC – HUYỀN – VỌNG**: `Kị: Cầu thầy chữa bệnh`; chú giải “Sóc là nhật nguyệt đồng độ. Huyền là gần một, xa ba. Vọng là nhật nguyệt đối nhau” rồi liên hệ Kiến/Phá/Bình/Thu. Đã **mở lại ảnh trang**, không sử dụng bảng lịch bên ngoài để đọc sách.
2. **Hán pinned Q10** `KR3g0051_010.txt` SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`, **WYG_010-71a**, ghi **`朔弦朢`**, `忌求醫療病` và `按朔為日月同度弦為近一逺三朢為日月相對`. **GIỮ bản tự `朢` ở Q10**, không sửa thành `望`.
3. **Việt Tập I Quyển 11 in p853 / PDF p860**, đề mục **CẦU THẦY, CHỮA BỆNH** có Kị độc lập **ngày Mùi, mỗi tháng ngày 15, Sóc–Huyền–Vọng**; 15 Nghi/22 Kị nguồn. Đã **mở lại trang ảnh**.
4. **Hán pinned Q11** `KR3g0051_011.txt` SHA256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, **WYG_011-16a..16b** ghi `忌...未日每月十五日朔弦望日` (**`望` tại Q11**, khác `朢` Q10). Bởi vậy **`十五日` là một leaf riêng**, không suy diễn chính là Vọng và không biến tất cả ngày 15 thành `朔弦望`.

## Phép âm tính bảo thủ, không phải oracle xác nhận pha theo ngày

Quyển 10 định nghĩa hình học **nhật–nguyệt đồng độ**, hai **huyền** và **nhật–nguyệt đối độ**. Lịch dùng chung đã có `timThoiDiemPhaTrang` cho các góc **0°, 90°, 180°, 270°** và chuyển sự kiện thành ngày dân sự IANA; đây là **phương pháp thiên văn của phần mềm**, không phải chính lịch ngày Phô chú đã được chứng trong sách. Vì nguồn chưa ấn định chính xác **quy ước gán cả một ngày dân sự** cho sự kiện thiên văn, tuyệt đối không nhận pha dương tính.

Mỗi lần lập chứng thư cho §36, lấy **toàn bộ** thời điểm của bốn góc từ chính ephemeris đang dùng cho lịch âm, từ tháng 12 năm trước tới tháng 2 năm sau. Chuyển thời điểm sang ngày dân sự đúng múi giờ và bảo lưu **±3 ngày dân sự xung quanh MỖI sự kiện**. Cửa sổ **±3** là lựa chọn SIÊU PHỦ bảo thủ của mã, **không được gán thành lịch/điều luật của Hiệp Kỷ**:

- Nếu ngày được hỏi **nằm ngoài tất cả** cửa sổ, **đúng leaf Kị `朔弦望` của §36** là `KHONG_KHOP_DIEU_KIEN`. **Không** có lời khuyên chữa bệnh hoặc luận ngày tốt.
- Nếu ngày nằm **trong một hoặc nhiều** cửa sổ, kể cả chính ngày có sự kiện Sóc/Huyền/Vọng, mệnh đề gốc vẫn **`CHUA_DU_CHUNG_CU`**, không bao giờ `KHOP_DIEU_KIEN`.
- Với **năm ngoài miền kiểm thử 1900–2100**, luôn **UNKNOWN**; không suy đoán/nhận âm tính ở những năm chưa chấp nhận nguồn lịch thiên văn.

Dữ liệu bất biến `phuDinhKyPhaQ10` của `q10-q11-source-day-bundle.ts` ghi đúng cặp `ngayDanSu/muiGio`, danh tính nguyên thư `Q11:SECTION_36`, **những sự kiện pha trong siêu khoảng**, kết quả FALSE/UNKNOWN và `duocKetLuanNgay=false`. Phép compile vẫn là **một và chỉ một bộ xử lý Q11 73 mục**; không tạo vertical, route, factor calculation hay một calendar/song song. Các thời điểm UTC được cache **theo năm**, ngày dân sự được cache **theo năm + múi giờ** để không tính lại quỹ đạo trên mỗi ngày.

Legacy `MaYeuTo.SOC_HUYEN_VONG` không được nâng thành nguồn Kị dương tính. Khi một ngày đã chứng Kị nguyên thư không khớp, test trace/leaf cho phép đúng **một** thiếu phương pháp legacy riêng §36; không mở phép xác nhận Nghi/Kị hay cứu trường hợp khác. Cổng toàn chứng thư `kiemTraTinhNhatQuanNguonQ10Q11` tính lại độc lập vị trí pha từ cùng thiên văn, từ chối giả mạo ngày, múi giờ, pha, chuỗi Hán, chuyển FALSE→TRUE/UNKNOWN, và kể cả giả đồng thời proof + leaf.

## Đối chiếu regression

- **Hán Q10, Q11**: SHA256 chính xác, folio, chữ `朢` khác `望`, và **hai mệnh đề độc lập** `十五日`/`朔弦望`; Việt đã mở ảnh.
- **4 pha × 4 năm 2000/2026/2028/2030 × 3 múi giờ × 7 ngày quanh từng pha**: mọi `0/90/180/270` đều được giữ UNKNOWN trong siêu khoảng, không Kị TRUE.
- **365 ngày 2026 + 366 ngày 2028**, **12 Jie × 3 IANA**, **29 ngày truy vấn hai chiều**: cả ngày giao tiết và lịch âm dùng chung; vẫn một factor pass/ngày và `duocKetLuanNgay=false`.
- **Fixture 29/02/2028 Asia/Ho_Chi_Minh**: ở ngoài các khoảng nên **§36 朔弦望 Ji FALSE**, số mục Q11 source-day-complete trên ngày này **51→52/73**. **Ngày mẫu 29/11/2026** vẫn **52/73**, **5 nhóm/22 lá UNKNOWN** vì gần một pha, không nâng phần thiếu.
- **Cổng Q10 0/31**, Thổ Vượng “sau” 15 Kị, Mẫu Thương 4 Nghi, §2 chú thích, §38 Huyết Kị còn thiếu. D4/D5 **PARTIAL**, tuyệt đối không dùng kết quả này trì hoãn/chọn ngày khám, chữa bệnh.

**Không mượn ngữ cảnh bên ngoài thay nguyên thư; kết quả thiên văn âm tính là một SUY LUẬN bảo thủ minh thị của mã từ định nghĩa hình học Q10, không phải bảng ngày do bản sách in ra.**
