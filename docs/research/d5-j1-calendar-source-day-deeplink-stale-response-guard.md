# D5 J1 ↔ J2 ↔ D8: một ngày dân sự, đúng chứng cứ nguồn, không hiển thị phản hồi cũ

**02/12/2026 — lỗi luồng sản phẩm đã sửa; không thay đổi oracle sách.**

## Sự cố trong mã đã nhập trước đó

Trước PR này, lịch công khai **J1** tại /lich/:date nhận ngày dân sự nhưng nút dẫn sang /chon-ngay **không giữ ngày**; cũng không có đường thẳng tới phần chứng cứ nguồn Q11 trong /tra-cuu. Người dùng phải nhập lại ngày, dễ xem sai ngày mà không nhận ra.

Màn hình nguồn **D8** TraChungCuNguonQ11TheoNgay còn một lỗi khác: khi đang gọi HTTP, đổi ngày hay mục nguồn chỉ xóa nội dung hiển thị, **không abort request cũ**. Nếu câu trả lời cũ đến chậm, nó lại đưa chứng thư của ngày/mục cũ lên giao diện mới, tức là sai ngữ cảnh nguồn. Màn đọc nguyên văn Hán Q11 có cùng kiểu race khi đổi mục trong lúc tải.

## Sửa đúng một luồng nguồn, không thêm engine

- Từ **mỗi ChiTietNgay** của J1 có hai deep links, dùng **ngày đang chọn, không dùng hôm nay**:
  - /tra-cuu?ngayDanSu=YYYY-MM-DD → reader chứng cứ Q11 cho ngày đó.
  - /chon-ngay?tuNgay=YYYY-MM-DD&denNgay=YYYY-MM-DD → chọn _mục Q11_ để đọc **chứng cứ nguồn trong đúng ngày**, không được coi là kết quả tuyển ngày.
- TrangTraCuu đọc ngày và mã mục nguồn từ query, chỉ nhận ngày dân sự thật YYYY-MM-DD (gồm năm nhuận) và mục nằm trong **danh mục nguyên thư 73 mục Q11 đã tải**. Tự mở nhóm Dụng sự khi có ngày nguồn hợp lệ. Reader hiển thị **prefill nhưng không auto-fetch**; người dùng vẫn phải chủ động bấm “Tra chứng cứ nguồn”.
- Khi thay URL khác đang ở cùng route, key ngày/mục đổi theo query để khởi tạo form mới và hủy mọi request cũ của component.
- Cả source-day reader và original-Hán reader dùng cùng **CongYeuCauTraNguon**: một request active tại mỗi thời điểm; submit mới, đổi input, unmount đều abort request trước. Khi HTTP mock/proxy không tôn trọng AbortSignal và trả muộn, **kiểm chính xác identity của AbortSignal trước khi set kết quả/lỗi/loading** vẫn loại bỏ nguồn cũ vĩnh viễn. Late-finally không xóa state của request mới.
- Không thêm route API/backend, không thêm lượt tính factors, không thay bảng thần sát hay chứng thư Việt–Hán.

## Cổng test

- Deep link ngày nhuận **2028-02-29**, ngày ổn định **2026-11-29**; J1 SSR có đúng hai URLs, giữ ngày chính xác, không tham số ngày sinh/cách gọi ngày tốt.
- Nguồn Q11 render có ngày/mục prefill hợp lệ; mã Q11 giả/không thuộc catalog, ngày sai nhuận/30 tháng 2/chuỗi chèn ngayTot/ngaySinh, năm 0000 đều không được prefill hoặc gọi URL giả. Không tự fetch source khi route chỉ có prefill.
- Mô phỏng response chậm bỏ qua AbortSignal, thay input lúc đang tải, submit lần thứ hai và unmount: chỉ request còn hiệu lực được phép hiển thị, không biến lỗi cũ thành lỗi của ngày mới.
- Hồi quy chung các component tra nguyên văn Q11, tra chứng cứ Q11, J1 và J2, các deep links D6 cũ vẫn hoạt động.

## Giới hạn

Dữ kiện ngày (Can Chi, Trực, tiết khí/âm lịch) của J1 dùng API lịch hiện có. Tra nguồn Q11 và Q10 chỉ đọc bằng **cùng API chứng cứ** cũ; D5 chưa có oracle đủ để kết luận ngày chọn từ sách. Không thêm nhãn ngày tốt, giờ tốt, đánh giá Kị mới. Các blocker **#388** (31 phép Phô chú Q10; hiện 0/31 full-day), **#377** (土王用事後), **#390** (mốc Can năm 上朔), **#395** (Hai Xã/Phục Xã) vẫn mở. CI GitHub vẫn disabled_manually; yêu cầu pnpm run verify:local PASS trước merge.
