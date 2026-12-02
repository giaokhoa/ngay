# Q10 母倉 — thứ tự ba cặp Chi trong nguyên thư; Hán 己午 khác 巳午 và Việt “Tị Ngọ”

**Ngày khảo sát: 02/12/2026.** Đây là chứng thư **thứ tự tương đối tại vị trí Chi** trong lời bình Quyển 10, không phải cách xếp ngày tốt, không chứng phép cân cát–hung, không xác nhận Nên Mẫu Thương của Quyển 11. Giữ #377 và #388 OPEN.

## Nguyên thư đã mở trực tiếp

- **Việt Tập I, Quyển 10, trang in 771–772 / PDF trang 778–779**: đã mở lại **chính ảnh PDF người dùng cung cấp**, không dựa vào lịch vạn niên hay bản scan internet. Mục **MẪU THƯƠNG** in rõ mùa Xuân “ngày Hợi cát, ngày Tý là thứ”, mùa Hạ “ngày Dần là cát, ngày Mão là thứ”, mùa Đông “ngày Thân là cát, ngày Dậu là thứ”. Đoạn tiếp trên p772 nói **Tị Ngọ** sau Thổ Vượng với sự **khác nhau về thịnh suy**, không cho phép mặc định cặp Thu/Thổ Vượng có cùng thứ tự như ba cặp trên.
- **Hán ghim Q10**, tệp KR3g0051_010.txt, SHA256 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5, **WYG_010-10b..11a**:
  - 春月亥日吉子日次之
  - 夏月寅日吉卯日次之
  - 冬月申日吉酉日次之
  - 至秋月之辰戌丑未日土王後之己午日則衰旺各有不同是又不可以不辨
- **Hán ghim Q5**, tệp KR3g0051_005.txt, SHA256 93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4, **WYG_005-26b**: **如遇土王後則以巳午為之**.
- Sự khác biệt phải giữ chính xác: Hán Q10 **己午** (chữ **己**, Can Kỷ) trong câu ghi ở WYG_010-11a, khác Q5 **巳午** (chữ **巳**, Chi Tị), trong khi bản Việt Q10 p772 in **“Tị Ngọ”**. Đây là **dị tự/câu nguồn**, không có chứng độc lập để tuyên bố lỗi in, tự hiệu chỉnh, hoặc lấy chữ Việt thay thế Hán. Q28 Nguyệt biểu còn có một dị tự 己午 riêng; không suy chúng là cùng quy tắc ngày.

## Toán hạng được mở, tuyệt đối không phán ngày

Tầng nguồn duy nhất Q10/Q11 hiện thêm đối tượng **thuTuMauThuongQ10** từ cùng **chi tháng tiết tại giữa ngày, chi ngày thực, cờ Jie đổi tháng và guard Q5 土王後**.

| Mùa gốc theo tháng tiết | Chi có ghi 吉 | Chi có ghi 次之 | Kết luận                                  |
| ----------------------- | ------------- | --------------- | ----------------------------------------- |
| Xuân (Dần, Mão, Thìn)   | Hợi           | Tý              | Hai tọa độ tương đối, không phải Nên thực |
| Hạ (Tị, Ngọ, Mùi)       | Dần           | Mão             | Hai tọa độ tương đối, không phải Nên thực |
| Đông (Hợi, Tý, Sửu)     | Thân          | Dậu             | Hai tọa độ tương đối, không phải Nên thực |
| Thu (Thân, Dậu, Tuất)   | **Không**     | **Không**       | Chưa có thứ tự hai Chi: **UNKNOWN**       |

Khi ngày dân sự có **Jie đổi chi tháng**, thứ tự **cả ngày UNKNOWN**, dù trùng Chi ở giữa ngày. Ngay cả khi bộ tọa độ trả “Chi xếp trước” hoặc “Chi xếp sau”, **chưa xác nhận ngày hợp điều kiện Mẫu Thương** vì Q5 **土王後** còn chưa có oracle ngày, đặc biệt ranh 18 ngày trước Tứ Lập. Không được dùng chữ “吉” làm nhãn ngày tốt hay điểm số để bỏ Kị từ Q10.

Cờ bất biến: duocPhepGhiNhanMauThuongQ11=false, duocPhepCanCatHungQ10=false, duocKetLuanNgay=false. Trạng thái dị tự CHUA_PHAN_XU_KHAC_CHU_KY_HAN_Q10_VA_SI_HAN_Q5_VIET. Chứng thư xuất qua **cùng reader Q11 ngày→việc/việc→ngày**, chỉ dành cho 4 mục dùng Mẫu Thương §§53/68/69/70; các mục khác là null. API thật và Web validator kiểm cả hai tên Hán, chữ Việt, source page và cấm cho phép phô chú. Web hiển thị **thứ tự nguồn** cùng lời cảnh báo, không gọi engine ngày riêng.

## Kiểm thử

- Hán Q10+Q5 SHA256 pin, câu theo từng mùa và chữ **己午/巳午** không thể giả.
- **12 tháng × 60 Can Chi = 720** phép độc lập: đúng 45 tọa độ Chi xếp trước, 45 xếp sau, 450 ngoài cặp ba mùa và 180 tháng Thu UNKNOWN.
- **365+366 = 731 ngày dân sự thật** năm 2026/2028, **12 Jie × 3 IANA**, duy nhất một lần tính factor/chứng thư cho mỗi ngày; không nâng Chi tại giữa ngày thành kết luận ngày.
- Mã danh tính, chữ nguồn, mùa, phần nguồn và cờ không-xóa-Nên/Kị được cổng nhất quán Q10/Q11 tái chứng; Web tự kiểm nguyên thứ tự nguồn và mutation. Endpoint Nest thực nhận đúng bốn mục và trả null mục không liên quan.
- Giữ **Q11 mẫu 29/11/2026 = 56/73 điều kiện nguồn ngày** (không phải kết quả chọn ngày), và **Q10 = 0/31 oracle cân cuối cả ngày**, vì chứng thư mới chỉ làm rõ cấp bậc tương đối của một thần cát.

Không mở thêm API chọn ngày, không thêm factor/day evaluator và không suy ngày/giờ tốt. GitHub Actions CI vẫn **disabled_manually** theo yêu cầu.
