# D2.4 — Oracle Hán trực tiếp 59 hàng Quyển 32 và 1.369 đột biến ô giờ

**Ngày:** 01/12/2026. **Mục đích:** bảo đảm test **đọc nguyên văn Hán ngoài dữ liệu runtime** thay vì nhân đôi bảng Thần giờ trong cả test và production; phân biệt chứng bản Hán đã kiểm với hàng/ô chỉ có chứng bản Việt. Không mở phép phán đoán giờ/ngày.

## Hai chứng bản và phạm vi có thể kiểm độc lập

- Dữ liệu production chứa 60 ngày × 12 giờ = **720 ô**: hai dấu hẹp **tên Thần giờ** và **Ngũ Bất Ngộ** chép từ bản Việt Tập II. Hán kiểm trong nguyên thư `KR3g0051_031.txt`, sha256 `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`, đã pin trong `HAN_CORPUS_MANIFEST`.
- Trong **Hán bản thực**, có **59/60 hàng giờ đọc được**: `己亥` bị in thành `巳亥` (vẫn có nội dung) và hàng `壬子` **bị lược trọn hàng**; không được ghi 60/60 Hán hay sinh ra 12 ô Hán giả cho Nhâm Tý.
- **708/708** dấu `五不` ở 59 hàng có văn Hán khớp trực tiếp dữ liệu Việt. **659/708** ô có tên Thần giờ Hán **nguyên chữ liền mạch** và trùng dữ liệu Việt; **47/708** ô thiếu tên nguyên chữ liền mạch (tách dòng/chữ, dị dạng, thiếu tên), đã có các kiểm thử/ledger chuyên biệt theo mỗi đợt, không được tự nâng lên chứng nhận nguyên chữ. **2/708** ô có tên Hán hoàn chỉnh nhưng **khác tên Việt**: `辛亥:戌` Việt Kim Quỹ/Hán 天刑; `辛亥:亥` Việt Bảo Quang/Hán 朱雀. Bảo lưu nguyên khác biệt, không “sửa” dữ liệu để hai bản giống giả.
- Với 12 ô ngày `壬子` chỉ được ghi nhận **bản Việt**, không có phép kiểm Hán độc lập. Không thể dùng test này để tuyên bố 720/720 ô đều song ngữ Hán khớp.

## Cách kiểm được khóa bằng mutation

- `q32-corpus-han-independent-mutations.spec.ts` **đọc bytes Hán vào test** và kiểm checksum, tự tìm 59 heading + 12 thời chi theo thứ tự; tự giải tên Hán từ **12 tên gốc** mà không dùng `xetCacGioTrongNgay`, `kiemTraNamDong...` hoặc bất cứ mảng expected tên giờ nào từ runtime.
- Đối chiếu trước: đúng **708 Ngũ Bất Ngộ / 659 Thần giờ nguyên chữ**, 2 dị biệt Hán–Việt ghi riêng và 47 ô chỉ có dấu vết thiếu/tách chữ.
- **708 mutation**: đảo boolean `nguBatNgo` tại từng ô Hán sẵn có, chạy lại auditor; **708/708 sai lệch bị bắt**.
- **661 mutation**: thay tên Thần giờ tại mỗi ô có tên Hán nguyên chữ (659 tên khớp + 2 tên Hán khác Việt), chạy lại auditor; **661/661 sai lệch bị bắt**, kể cả không cho hai ô dị biệt âm thầm đổi sang tên của bản Hán.
- 47 ô không có tên Hán nguyên chữ và 12 ô vắng hàng Hán **không được chứng nhận bằng phép mutation tên**; phải giữ đối chiếu trang Việt và ledger ngoại lệ. Kiểm thử này kiểm khả năng phát hiện lỗi nhập bảng, **không chứng minh kết luận ngày/giờ** hay ngoại lệ Quyển 10.

**Gate:** Q32 720/720 chỉ chứng hẹp tên Thần giờ/Ngũ Bất Ngộ ở dữ liệu đã nhập; chính xác hơn, chứng bản Hán trực tiếp cho 708 dấu NBN và 659 tên liên chữ + 2 dị bản; Quyển 10 full-day oracle vẫn 0/31, D2.4/D4/D5 tuyển trạch **PARTIAL**.
