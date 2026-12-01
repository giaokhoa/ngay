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

- **Đã đọc và đối chiếu cả hai bản**: Việt Tập II trang in 739–740/PDF 742–743 và Hán `論相主` quyển 33, tờ **WYG_032-38b (24 cặp), 39a (24 cặp), 39b (12 cặp)**. SHA-256 archive Hán `KR3g0051_032.txt` là `adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87`, khớp manifest từng byte. **Đủ 60/60 cặp hai nguồn**, có test độc lập đọc nguyên văn archive, kể cả chữ **夘** in gốc cho Mão. **Thứ tự Hán và thứ tự hai cột bảng Việt khác nhau**, phải khớp theo cặp sinh niên → cặp kị, không dựa vị trí mảng.
- Không coi 60 dòng này là 60 oracle hoàn chỉnh. Chưa kiểm chứng các ngoại lệ, thứ tự ưu tiên Q10, quan hệ với dụng sự Q11, Long/Sơn/Hướng Q2/Q3/Q8 và phép dụng Q33–34. Không cấp kết luận theo ngày hoặc chọn ngày.
- Mọi nhập liệu sinh niên phải đi qua luồng hồ sơ đã nguồn hóa (một chủ nhà tu tạo, người mất an táng); không tự đòi ngày sinh hoặc lọc theo giới tính.

**Code:** `apps/api/src/sources/hiep-ky-q33-60-tuong-chu-pairs.ts`; kiểm thử: `hiep-ky-q33-60-tuong-chu-pairs.spec.ts`. Đây là một phần D1/D5 có nội dung sách, chưa làm toàn Quyển 33 hay toàn bộ 36 quyển hoàn tất.

## Kết nối D1.7: bảng nguyên thư không tự biến thành luật chọn ngày

Sau khi chuyển 60 dòng, cổng nạp luật dùng cùng một tra cứu `traCapTuongChuTrongBangQ33` thay vì xây bộ điều kiện theo từng loại dụng sự. Lời đề xuất quy tắc có thể kèm `capTuongChuQ33` với **hai trường** `namSinhCanChi`, `canChiDangXet`.

- **Nghiên cứu:** chỉ khi hai Can Chi có trong lục thập hoa giáp, đúng **cặp và chiều** của cả dòng bản Việt và Hán, hệ thống mới trả đúng `dongNguonTuongChuQ33` (quyển, trang, trạng thái chưa được phép kết luận). Thiếu cặp hoặc giả cấu trúc sẽ bị từ chối ngay cả như một citation.
- **Kích hoạt:** dù có dòng văn bản thật, vẫn bắt buộc trả lý do chặn: dù đã đối chiếu Hán từng dòng, vẫn thiếu ngoại lệ và oracle Q10/Q11; không tự coi một chữ **kị** là Kị toàn ngày.
- **Dữ liệu đầu vào:** không bắt năm sinh khi người dùng tra ngày thông thường; chi tiết 60 cặp chỉ dùng khi nghiên cứu/đề xuất nguồn tương chủ, không được lưu hoặc xuất thông tin cá nhân.
- **Bản kê riêng:** `soCapTuongChuQ33DaDocViet=60`, `soCapTuongChuQ33DaDoiChieuHan=60`, `soCapTuongChuQ33ChuaDoiChieuHan=0`, `soCapTuongChuQ33DuocPhepKetLuanNgay=0`. Hai trục không gộp thành một tỷ lệ phần trăm hoàn thành quyển.
- **Độc lập sửa lỗi:** hàm kiểm toán runtime cũng kiểm SHA256 bản chép tay 60 cặp theo thứ tự, ngoài 60 khóa Can Chi duy nhất và quan hệ xung chi. Một cặp khác cùng xung chi, hoặc hoán vị thứ tự, không còn lọt qua nếu ai sửa dữ liệu mà chưa đọc lại nguồn và cập nhật dấu vết.

Khi mở PR, phải bật lại CI GitHub, chạy kiểm thử cục bộ và Verify đầy đủ trên đúng commit. Trong lúc phát triển nhiều phần nguồn liên quan, CI có thể tạm tắt để tránh lặp chạy nặng; **không được merge nếu chưa bật lại và đạt cổng kiểm chứng**.
