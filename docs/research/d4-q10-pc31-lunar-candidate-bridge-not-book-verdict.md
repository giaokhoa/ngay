# D4 Q10 khoản 31 — ghép ứng viên tám cặp tháng/CanChi với **lịch tháng âm hiện đại**, **chưa cho phép xóa bất kỳ Kị nào**

**Ngày 01/12/2026.** [Tầng lịch thiên văn Sóc–Đông chí](d2-lunisolar-month-modern-astronomy-source-boundary.md) bổ sung `thang`, `namAm` và `laThangNhuan` theo quy ước hiện đại, có QA HKO riêng, nhưng **không đồng nghĩa số tháng quy định trong sách**. Đây là một phép tìm ứng viên vận hành có phạm vi tường minh; **không là oracle phô chú cuối cùng**.

## Hai nguồn khác mục đích, không thể tráo

**Nguyên thư duy nhất dùng cho luật:** Hán _欽定協紀辨方書_ Q10 **WYG_010-77a**, pin `KR3g0051_010.txt` SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`; Việt _Hiệp Kỷ Biện Phương Thư_, Tập I **trang in 837/PDF scan 844**, cuối danh sách 31 khoản _Phô chú_. Nguyên bản Hán liệt kê đúng **tám cặp** `二月甲戌` / `四月丙申` / `六月甲子` / `七月戊申` / `八月庚辰` / `九月辛夘` / `十月甲子` / `十二月甲子`, nối **`徳合與赦願所㑹之辰諸事不忌`**. Bản Việt p837 có lời “Đức hợp cùng với thời của Xá, Nguyện hội” nhưng chỉ in **BẢY cặp**: thiếu `七月戊申` (tháng bảy Mậu Thân) so với tám cặp Hán. [Sai khác hai bản đã khóa riêng](d4-q10-pc31-seven-eight-bilingual-discrepancy.md). Không tự chép thêm một tháng vào lời Việt, không bỏ điều kiện đồng hội khi code.

**Nguồn ngoài sách chỉ để thử máy:** Hong Kong Observatory chính thức [bảng đổi Gregorian–Lunar 2026](https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2026e.pdf), [hướng dẫn](https://www.hko.gov.hk/en/gts/time/conversion.htm). HKO xác nhận tháng âm hiện đại 2026, không làm bằng chứng rằng quy tắc PC31 hiểu “tháng” theo đúng quy ước này hay cách xử lý năm/tháng nhuận trong sách.

## Phép projection giới hạn

`doiChieuPC31UngVienThangAmThienVan(ngayDanSu,muiGio,lich)` chỉ đọc **một lần** kết quả `tinhThangAmTuSocDongChi` từ kernel lịch chung và tính **Can Chi ngày** bằng công thức đã có (không tạo factor service hoặc hoạt động riêng). Nó trả:

- `cacCapTrungCanChiNgay`: cặp văn bản gốc có cùng Can Chi **ngày**, không xét tháng; trước đây PC31 đã có phần này.
- `cacCapTrungUngVienThangHienDai`: **chỉ** cặp trong tám dòng gốc cùng **số tháng âm hiện đại** và Can Chi ngày **khi không phải tháng nhuận**. Đây là số liệu tham khảo ở tầng lịch, **không phải phán quyết tháng/Q10**. Trường hợp `laThangNhuan:true` hoặc `thang:null` vẫn giữ danh sách này rỗng, không tự suy quyền dùng tháng nhuận cho luật.
- `coTheXetPhepThangLichHienDai` thể hiện duy nhất trạng thái **có giá trị tháng âm bình thường để đối chiếu**, không phải quyền kết luận.
- `tinhTrangThangNguonQ10:'CHUA_CHUNG_NHAN_THANG_GOC_Q10_DAC_BIET_THANG_NHUAN'`, `tinhTrangDucHopXaNguyen:'CHUA_CO_ORACLE_DONG_HOI'`; mọi nhánh `duocXacNhanKhopQuyTacPC31:false`, `duocBoTatCaKy:false`, `duocKetLuanNgay:false`, và `phamVi:'PC31_THANG_AM_HIEN_DAI_CHI_LA_UNG_VIEN_KHONG_PHO_CHU'`. Không nhận cờ kết luận từ dữ liệu UI, không trộn với `Q4` tháng theo **tiết khí**.

Nguồn Hán gốc được khóa kiểm byte, văn bản tám cặp và **toàn câu Đức Hợp/Xá/Nguyện** trước khi so bất kỳ ngày. Lớp tra cứu PC29–31 hiện hữu, các API hoạt động/tuyển ngày và cổng final remain unchanged.

## Oracle độc lập và chống tạo kết quả sai

- **365 ngày thật của năm 2026**: số tháng/năm âm từ mốc HKO độc lập; tám hàng **tự chép nguyên Hán trong bài test**; đối chiếu cả nhóm chỉ đúng Can Chi và nhóm đúng cả số tháng hiện đại. Cả hai đều **không cấp quyền `諸事不忌`**, ngay cả khi trùng đầy đủ dữ kiện sơ bộ.
- **Bốn tháng nhuận**: tháng 2 nhuận 2023, tháng 6 nhuận 2025, tháng 5 nhuận 2028, tháng 11 nhuận 2033. Không gán một tháng nhuận bất kỳ vào điều kiện `二月`/`六月` theo sách.
- **Ba ngày có chứng thư Q10/Q11 thật**: kết quả Sóc dùng cùng lịch, Chi ngày khớp Q10, số lần tính factor vẫn đúng **một lần/ngày**, không giả tạo một Nên/Kị Q11.
- Ngày ngoài phạm vi lịch pháp hiện đại thử nghiệm (1800, 2105) bị từ chối; lỗi nguồn tháng hoặc dữ liệu Hán thay đổi phải fail closed. Tính theo múi giờ IANA tường minh.

**Chưa hoàn thành:** khóa lịch tháng âm lịch sử theo đúng tác phẩm; hiểu chính xác vai trò các tháng nhuận; xác nhận ngày “Đức Hợp và Xá/Nguyện cùng hội” và cấu trúc ngữ pháp, rồi mới xét thứ bậc của cả 31 khoản và luật hoạt động Q11. Tám cặp Hán là **dữ liệu nguồn bắt buộc**; việc đem chúng so lịch tháng âm hiện đại **không** thể thay thế chứng cứ hoàn chỉnh. Q10 **0/31** full-day oracles, D4/D5 tiếp tục **PARTIAL**.

**Đính chính kiểm bản 01/12/2026:** [Hán 8 cặp, Việt 7 cặp](d4-q10-pc31-seven-eight-bilingual-discrepancy.md). Code hiển thị nhóm ứng viên Hán và nhóm thực có ở **cả hai bản**; riêng `七月戊申` chỉ có Hán. PC31 bị chặn ở nguồn song bản; vẫn không có phép miễn Kị.
