# D1 — bảng 60 cặp can chi trong “Bàn về tương chủ” (Quyển 33)

Ngày đọc trực tiếp: 30/11/2026. Nguồn là ảnh scan **Tập II, trang PDF 742–743**, tương ứng **trang in 739–740**. Đoạn văn đầu trang in 739 tiếp tục bàn về quan hệ xung giữa bản mệnh và trụ năm/tháng/ngày/giờ, sau đó dẫn bảng cặp “kị”. Ngay dưới bảng trang in 740 là đoạn **THÍCH Ý**, nhấn mạnh lấy **năm sinh** để xét tương chủ, không lấy riêng ngày sinh; tu tạo xét năm mệnh chủ nhà, an táng xét vong mệnh. Đây là văn bản về **tương chủ**, không phải lịch âm/dương đánh dấu ngày tốt.

## Đã chuyển thành dữ liệu nguồn (không OCR hàng loạt)

- Ảnh được **đọc trực tiếp** hai trang, có **28 cặp** trên trang 739 và **32 cặp** trên trang 740, tổng **60/60 cặp**. Mỗi cặp lưu _can chi bản mệnh → can chi sách ghi “kị”_, mã Q33, đúng trang PDF, trang in.
- Bảng giữ **nguyên các cặp chữ Việt đã in**. Không sinh bảng bằng công thức xung chi, tương khắc Ngũ hành hay một quy luật tính Can Chi tự suy.
- Lấy 60 can chi hợp lệ làm kiểm tra miền đầu vào và kiểm kê đủ 60 bản mệnh; kiểm tra **xung địa chi cách 6 vị trí** chỉ như phép kiểm tra cấu trúc độc lập. Kết quả **không** được dùng để suy ra bộ quy tắc “thiên khắc địa xung” áp dụng mọi trường hợp hoặc cân cát/hung Q10.
- Một truy vấn `traCapTuongChuTrongBangQ33` trả `CO_CAP_TRONG_VAN_BAN_Q33` hoặc `KHONG_TIM_THAY_CAP_TRONG_BANG_Q33`. Kết quả chỉ có nghĩa **“sách có/không có dòng này”**; **không** có nghĩa “ngày xấu/ngày tốt”. Đầu vào không phải một trong 60 can chi trả `CAN_CHI_KHONG_HOP_LE`.
- `duocPhepKetLuanNgay=false` trong toàn bộ 60 dòng và cả ba nhánh của hàm tra. Sai nguồn, trùng bản mệnh, thiếu cặp, sai trang, cặp không xung chi hoặc nâng trạng thái thành phép luận đều bị kiểm tra từ chối.

Để ngăn lỗi đánh máy sau này, unit test giữ thêm SHA-256 của **60 dòng đã nhập theo thứ tự cột sách**, ngoài các test độc lập về 60/60 vòng Can Chi và một tập ví dụ cố định đọc ở cả hai trang.

## Mức đối chiếu

- **Đã đọc bản Việt** đúng từng trang in 739–740; **chưa kiểm tra đối chiếu bản Hán theo từng cặp**. Manifest Hán Quyển 33 (`KR3g0051_032.txt`) được ghim, nhưng việc có SHA của cả quyển **không thay** việc đọc nguyên văn từng dòng.
- Không coi 60 dòng này là 60 oracle hoàn chỉnh. Chưa kiểm chứng các ngoại lệ, thứ tự ưu tiên Q10, quan hệ với dụng sự Q11, Long/Sơn/Hướng Q2/Q3/Q8 và phép dụng Q33–34. Không cấp kết luận theo ngày hoặc chọn ngày.
- Mọi nhập liệu sinh niên phải đi qua luồng hồ sơ đã nguồn hóa (một chủ nhà tu tạo, người mất an táng); không tự đòi ngày sinh hoặc lọc theo giới tính.

**Code:** `apps/api/src/sources/hiep-ky-q33-60-tuong-chu-pairs.ts`; kiểm thử: `hiep-ky-q33-60-tuong-chu-pairs.spec.ts`. Đây là một phần D1/D5 có nội dung sách, chưa làm toàn Quyển 33 hay toàn bộ 36 quyển hoàn tất.
