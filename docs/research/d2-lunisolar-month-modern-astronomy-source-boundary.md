# D2 — Mốc Sóc, tháng 11 chứa Đông chí và tháng nhuận: **chứng cứ tính lịch hiện đại**, KHÔNG phải oracle phô chú Q10 PC31

**Ngày 01/12/2026 — nguồn phải tách tuyệt đối.**

## 1. Vì sao cần tầng tháng âm

Quyển 10, `鋪註條例` khoản 31, Hán bản pin `KR3g0051_010.txt` **WYG_010-77a**, chữ nguyên bản `二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌`. Bản Việt _Hiệp Kỷ Biện Phương Thư_ Tập I **trang in 837/PDF 844** ghi tương ứng: tháng hai Giáp Tuất; tháng tư Bính Thân; tháng sáu Giáp Tý; tháng bảy Mậu Thân; tháng tám Canh Thìn; tháng chín Tân Mão; tháng mười Giáp Tý; tháng chạp Giáp Tý; **Đức hợp hội cùng Xá/Nguyện** mới “mọi việc không kị”. Bản Việt Quyển 10 **không** cấp quyền thay chữ “tháng” bằng một Chi tháng tiết khí hoặc tháng dương Gregorian.

Trước phần này `tinhThongTinNgayAm` chỉ cấp số ngày kể từ Sóc, ngày Sóc và ngày cuối tháng, **chưa tính số tháng âm và tháng nhuận**. Q10 PC31 vẫn chỉ so được một chữ Can Chi ngày thành tám **ứng viên văn bản** (không biết đúng tháng nào). Ngay cả khi đã biết số tháng âm, _chưa chứng thực quy ước tháng của nguyên thư theo lịch hiện đại_, _chưa chứng minh tháng nhuận_, và _chưa có phép độc lập cho điều kiện Đức Hợp/Xá/Nguyện cùng hội_. Vì thế **Q10 0/31 full-day oracle không đổi**.

## 2. Thuật toán mới và phạm vi nguồn

`apps/api/src/calendar/lunar-month.ts` cung cấp một hàm thuần `tinhThangAmTuSocDongChi(ngayDanSu,muiGio,lich)`, dùng lại **hai primitive lịch thiên văn hiện hữu** của Ngày: (a) `tinhThongTinNgayAm` từ mốc Sóc âm–dương ở ngày dân sự địa phương; (b) `tinhThoiDiemTietKhi` từ kinh độ biểu kiến Mặt trời, có kiểm tính nhất quán kinh độ 270° của Đông chí. **Không hardcode các ngày Tết hoặc bảng tháng dương** vào source runtime.

- Tháng âm chứa **Đông chí** được định danh tháng **11** từ ngày Sóc của chính tháng đó, không phải từ **ngày Đông chí** (có thể sau ngày Sóc hàng tuần).
- Giữa hai **tháng 11 chứa Đông chí** liên tiếp đếm được **12 hoặc 13** kỳ Sóc. Nếu có 13 kỳ, phép lịch hiện đại gán **tháng nhuận đầu tiên không chứa trung khí**, không đòi đó là kỳ Sóc thiếu trung khí duy nhất. Ngày, tháng, năm âm và `laThangNhuan` do phép này **tính toán**, không chép từ năm mẫu.
- Nếu 13 kỳ Sóc nhưng **không có kỳ nào vắng trung khí**, hoặc dữ liệu ngày Sóc hai nguồn không khớp, mã **không tự bịa số tháng**: trả `thang:null`, `laThangNhuan:null` hoặc throw khi hai nguồn mâu thuẫn. Hệ dùng đúng **ngày dân sự của múi giờ IANA**. Lịch lịch sử ngoài cửa sổ hiện đại 1902–2098 bị từ chối. **Phạm vi 1902–2098 không có nghĩa đã kiểm chứng hết 197 năm**.
- Kết quả mang `phamVi:'THANG_AM_THIEN_VAN_THAM_KHAO_KHONG_PHO_CHU_Q10'`, `duocXacNhanThangGocQ10PC31:false` và `duocKetLuanNgay:false` **kể cả khi số tháng tính được không mâu thuẫn chứng cứ lịch hiện đại**. Chưa kết nối bộ chọn ngày, phô chú Q10, Nghi/Kị Q11 hoặc profile người/hướng/giờ.

## 3. Các phép kiểm **ngoài sách** (chỉ kiểm máy tính thiên văn)

Nguồn đối chứng ngoài sách là **Hồng Kông Thiên Văn Đài / Hong Kong Observatory** chính thức: [Gregorian–Lunar Conversion Table](https://www.hko.gov.hk/en/gts/time/conversion.htm), [bảng 2026](https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2026e.pdf), [bảng 2033](https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2033e.pdf). Chúng **không** được dùng làm quy tắc mới của _Hiệp Kỷ Biện Phương Thư_. HKO sử dụng quy ước lịch hiện đại Hong Kong; test dùng `Asia/Shanghai` (UTC+8) tương ứng với ngày dân sự trong bảng.

- **365/365 ngày của năm dương 2026**, tháng âm, năm âm, ngày trong tháng và ngày Sóc được so với các mốc tháng **chép độc lập từ bảng HKO 2026**, gồm 17/02/2026 mùng Một tháng Giêng, 19/03 tháng 2, 14/07 tháng 6 và 09/12 tháng 11. **Dữ liệu oracle chỉ tồn tại trong test**, không trong production.
- Kiểm các tháng nhuận: **22/03/2023 nhuận tháng 2**, **25/07/2025 nhuận tháng 6**, **23/06/2028 nhuận tháng 5**. Cả ba đúng số tháng và cờ nhuận.
- Ngoại lệ quan trọng **2033**: 22/11/2033 là tháng 11 thường, **22/12/2033 là tháng 11 nhuận** theo bảng HKO. Có hơn một tháng không có trung khí trong chu kỳ, nên “**duy nhất** tháng không có trung khí” là một thuật toán sai; bộ kiểm thử buộc chọn **tháng vắng trung khí đầu tiên**. Không đưa `if(year===2033)` vào runtime.
- Mỗi mốc Sóc kiểm ngày trước, ngày chứa Sóc, ngày sau; đủ 4 múi giờ IANA trong kiểm thử khói; anti-forgery buộc Đông chí có hoàng kinh 270°, một giá trị Sóc giả không được phép xác nhận. Không xem đây là chứng thư độc lập cho lịch sử nhà Thanh.

## 4. Điều còn chặn Q10

1. Khóa theo **quy tắc lịch và thứ tự các tháng được sách sử dụng**, gồm ranh giới tháng nhuận, tại Việt Tập I và Hán Q9/Q12/13 cùng những quyển liên quan. HKO là bộ QA hiện đại, **không phải sách**.
2. Chỉ sau khi lịch tháng và Can Chi **cùng lịch pháp** đã chứng minh, mới có ứng viên chính xác hơn cho **tám cặp Hán PC31 (bản Việt chỉ bảy)**. Trước đó mọi match chỉ là **ứng viên**; tuyệt đối không coi vắng tháng nhuận là điều kiện đúng mặc nhiên.
3. Giải **đồng hội** chữ Hán `徳合與赦願所㑹之辰` theo đúng bản sách, so với từng ngày và Q10 các khoản cát–hung khác, rồi mới xét `諸事不忌`. Đoạn chữ Hán không tự cho phép xóa mọi Kị từ phép tính tháng âm.

**Kết quả:** bổ sung một **calendar primitive** xác định tháng/năm/nhuận theo quy ước thiên văn hiện đại có đối chứng, không có outcome lựa ngày mới. D2 PARTIAL; D4/D5/Quyển 10 full-day oracle vẫn BLOCKED. Không tuyên bố hệ thống 36 quyển hoàn chỉnh.
