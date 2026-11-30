# D7 — Quyển 2, tám cung ba sơn: hai chứng bản và nguyên Hán pin checksum

**30/11/2026 — SOURCE-LOCKED CHO DANH TÍNH KHÔNG GIAN, CHƯA CÓ ORACLE PHƯƠNG HƯỚNG/TUYỂN NGÀY.**

## Định vị hai chứng bản nguyên thư

- **Việt Tập I:** trực tiếp mở bản PDF người dùng cung cấp,
  **PDF p148–149 / trang in 147–148**, mục Nhị thập tứ phương vị.
  Đồ hình 24 sơn và văn sau hình ghi bốn duy, tám thiên can,
  mười hai địa chi và ví dụ Tý sơn–Ngọ hướng, Nhâm sơn–Bính hướng.
  Trang in 148 tiếp tục liệt kê 8 cung, mỗi cung 3 sơn.
- **Hán WYG/Kanripo:** trực tiếp tải nguyên tệp
  KR3g0051_002.txt của đúng tác phẩm từ repo Kanripo
  revision 8b5522eb0299afbd575f1cb556e972c71c40c42a,
  SHA256 **033682d16e14732d358ec6d0cd6b95475231ed0bb220ca1b6effa82e4de2ad8d**,
  chú trang **WYG_002-2b..3a**. Bản Hán có câu
  子山則必午向、壬山則必丙向 và nguyên đoạn
  8 cung 戌乾亥屬乾...庚酉辛屬兌.
  Tệp 34KB lưu trong apps/api/src/sources/source-archive
  là bản chép Hán, không phải bản quét PDF Việt.

Hai chứng bản xác nhận các nhóm sơn thuộc cung sau đây:

| Cung | Hán | Bộ ba sơn gốc | Tên Việt        |
| ---- | --- | ------------- | --------------- |
| Càn  | 乾  | 戌乾亥        | Tuất, Càn, Hợi  |
| Khảm | 坎  | 壬子癸        | Nhâm, Tý, Quý   |
| Cấn  | 艮  | 丑艮寅        | Sửu, Cấn, Dần   |
| Chấn | 震  | 甲卯乙        | Giáp, Mão, Ất   |
| Tốn  | 巽  | 辰巽巳        | Thìn, Tốn, Tỵ   |
| Ly   | 離  | 丙午丁        | Bính, Ngọ, Đinh |
| Khôn | 坤  | 未坤申        | Mùi, Khôn, Thân |
| Đoài | 兌  | 庚酉辛        | Canh, Dậu, Tân  |

**Bảo tồn chênh lệch chứng bản:** Hán chép
天干不用戊巳者戊巳為中央土無定位也, còn
bản Việt ghi **Mậu Kỷ**. Chữ 巳 khác chữ 己
trong bản Hán tải về: **không tự thay hay hiệu đính**;
trạng thái HAN_WYG_GHI_戊巳_VIET_GHI_MAU_KY_CHUA_HIEU_DINH.
Dù vậy, nhóm **8 can dùng làm sơn** đều
không có 戊/己, còn 巳 là một địa chi trong 12 sơn.
Đây là hai lớp dữ liệu không được hòa lẫn do chỗ sai tự.

## Hợp đồng kiểm chứng hẹp

- TAM_SON_TAM_CUNG_Q2 là 8 nhóm x 3 ký tự
  trong source Hán. Mỗi một trong 24 sơn có **đúng một** cung,
  không gán thuận/nghịch, ngày tốt/xấu hay số độ la bàn.
- timCungQ2TheoSon và doiChieuCungSonHuongQ2
  sử dụng duy nhất định danh sơn và cặp đối hướng đã khóa.
  Một sơn sai hoặc lẫn tên thần sát bị từ chối.
- Contract nguồn Q2 trước đây đánh dấu Hán chưa đối chiếu
  đã được thay bằng Q2_HAN_WYG_002_2B_3A_DA_CHUNG_THUC_NGUON
  **chỉ ở phạm vi 24 sơn/8 cung và đối vị**.
  Không nâng status của toàn bộ Quyển 2 thành oracle.
- Ghi checksum cùng revision, bắt buộc đúng chữ và dấu phân
  trang WYG trong unit test để chặn nguồn giả/trôi revision.
- Hệ thống vẫn không có khẳng định hướng tốt hay ngày tốt:
  duocKetLuanHuongTotXau=false,
  duocPhepKetLuanHuongTotXau=false,
  duocKetLuanNgay=false với mọi sơn.

## Kết quả kiểm thử và phần còn thiếu

6 bài kiểm thử mới đối chiếu Hán nguyên thư, SHA,
bốn+ tám+ mười hai, 8 bộ ba cung gốc, từng cặp
đối hướng, sai khác chữ, ngăn nguồn giả và quyền luận ngày;
cộng 6 test lớp 24 sơn trước đó. Không thêm rule production.

**D7 gate CHƯA ĐẠT.** Nghiệp vụ công trình cần
độ/hệ la bàn có oracle, tọa–hướng/phương công trình,
Q3 và Q8, các bảng niên/phương Q14–19, phép giờ Q32,
Q33–34 theo vai trò và các case độc lập Hán–Việt.
Không được biến dữ liệu định hướng thành Kị ngày chung.
