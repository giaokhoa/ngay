# Q12 Tam Phục (三伏) — ba ngày **bắt đầu** từ nguyên thư, không phải lịch Kị Quyển 11

**Ngày 01/12/2026. Phạm vi: đối chiếu nguồn Q12 Tam Phục, ba thời điểm khởi đầu. Không có kết luận chọn ngày tốt/xấu, không nhập ngày Kị Quyển 11 §33.** Chứng thư được viết từ chính Tập I bản Việt người dùng cung cấp và bản Hán ghim cùng tác phẩm, không dùng lịch thuật số bên ngoài.

## Chứng cứ đã đọc trực tiếp

- **Việt Tập I Quyển 12, in trang 870/PDF trang 877** (đã mở lại ảnh nguồn gốc): mục **Hai xã** ghi “trước sau hai Phân gần ngày Mậu là Xã”; mục **Tam phục**: “Sau Hạ Chí Canh 3 là sơ phục, Canh 4 là trung phục, sau Lập Thu sơ Canh là mạt phục. Như ngày Canh Hạ chí lấy làm sơ Canh, ngày Canh Lập Thu lấy làm mạt Canh.” Đó là **ngày bắt đầu được đặt tên**, không phải chứng cứ số ngày kéo dài của từng kỳ.
- **Hán Quyển 12** `KR3g0051_012.txt`, pinned original SHA256 **`0583e8a3b3b07435d3aba8d56d0387bac5f5621dd183447ad22640b0ea0e61cb`**, **WYG_012-10b**:
  > `二社` — `歴例曰二分前後近戊為社`
  >
  > `三伏` — `夏至後三庚為初伏四庚為中伏立秋後初庚為末伏`
  >
  > `伏如庚日夏至即為初庚庚日立秋即為末伏`
- **Q11 §33** có nguyên chữ `沐浴 忌伏社日`, Q10 `伏社 忌沐浴`, nhưng phần này **không xác định rõ “伏社日” của tác dụng Kị kéo dài trong toàn khoảng kỳ Phục hay chỉ trên ba mốc khởi đầu**. Vì vậy phép đối chiếu chỉ chứng “ba ngày đầu”, **không** nâng mệnh đề `忌伏社日` thành Kị dương tính, không thay bộ nguồn phủ định rộng Q11 hiện có.

## Đối chiếu lịch từng ngày dân sự

Dùng đúng **lịch tiết khí đã có trong project**, lấy ngày dân sự tại **múi giờ IANA đang xem** chứa thời điểm Hạ chí và Lập thu. Đọc **Can ngày** từ lịch Can Chi ngày dùng chung, không dùng ngày/tháng theo lịch dân sự để đoán Canh.

| Mốc có tên          | Quy tắc nguyên thư đã chứng                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| **Sơ Phục 初伏**    | Ngày **Canh thứ 3 kể từ** ngày dân sự chứa Hạ chí, **bao gồm** ngày Hạ chí nếu chính ngày đó có Can Canh |
| **Trung Phục 中伏** | Ngày **Canh thứ 4** kể từ ngày dân sự chứa Hạ chí, cũng tính Canh vào ngày tiết                          |
| **Mạt Phục 末伏**   | Ngày **Canh đầu tiên kể từ** ngày dân sự chứa Lập thu, cũng tính Canh vào ngày tiết                      |

Nguyên thư cho phép một trong ba _mốc_ được xác định từ vị trí Canh, nhưng **không cho phép kết luận toàn bộ các ngày giữa ba mốc đều mang Kị**. Mã `q12-three-fu-original-source.ts` chỉ xuất chứng thư `CHI_KHOA_BA_NGAY_BAT_DAU_PHUC_Q12_KHONG_KHOA_THOI_HAN_KY_Q11`, giữ **`duocPhepNhapKyQ11=false`**, **`duocKetLuanNgay=false`** trong mọi trường hợp. Không ghép thành factor `MaYeuTo.PHUC_XA`, không tạo vertical, không đổi API ngày tốt giờ tốt.

## Giữ Hai Xã và hệ thống hiện có tách biệt

Q12 viết **“hai Phân trước sau gần ngày Mậu là Xã”**, trong khi công thức legacy từng dùng **ngày Mậu thứ năm sau Lập Xuân/Lập Thu**. Chứng thư `doiChieuHaiXaNguonQ12` đã giữ cả hai khả năng đồng khoảng cách khi hai ngày Mậu cùng gần Xuân phân 2026 (15/03 và 25/03), **không tự chọn một ngày**. Ba mốc Canh của Tam Phục được xác minh riêng, không cung cấp căn cứ để thay đổi Hai Xã hoặc kết quả “Phục Xã” Quyển 11 §33. Việc bộ lịch hiện có tính ra các mốc Canh tương ứng **chỉ là kiểm tra chéo**, không coi production là nguồn để tạo expected.

## Kiểm chứng độc lập và các cổng

- Kiểm checksum byte-exact nguyên Hán Q12, đúng folio và từng câu, bao gồm ngoại lệ **“ngày Canh đúng tiết thì tính làm Canh đầu”**.
- Đối chiếu từng thứ tự Canh bằng **bộ đếm độc lập trong spec**, không gọi production `tinhCacNgayPhucXa` làm lời giải nguồn. Kiểm qua **1900, 1949, 2000, 2001, 2021, 2023, 2026, 2028, 2030, 2099, 2100 ×3 múi giờ IANA**. Sơ→Trung đúng 10 ngày, thứ tự Trung→Mạt, các khoảng ngày Canh lần 3/4/đầu; kiểm thêm **101 năm 1950–2050** tìm trường hợp Hạ chí/Lập thu tự mang Canh để chứng quy tắc đếm “gồm ngày tiết”.
- So với **chỉ ba mốc Tam Phục** của tính toán legacy, **không khẳng định** hai ngày Xã legacy hợp nhất với nguyên văn hai phân Q12; kiểm tình huống hòa ngày Mậu Xuân phân 2026 vẫn chưa khóa.
- Chứng thư được kiểm giả mạo ngày Hạ chí/Lập thu, ngày Sơ/Trung/Mạt, thứ tự, văn bản/nguồn, **bịa thời lượng kỳ Phục**, giả cờ `duocPhepNhapKyQ11=true`, giả quyết định ngày. **Năm và múi giờ của yêu cầu phải được truyền độc lập** vào hàm xác thực: vì các múi giờ khác nhau có thể cho **cùng ngày dân sự** chứa tiết khí, tự so lại `muiGio` lấy từ một chứng thư bị sửa sẽ không chặn được giả nguồn. Tất cả năm ngoài **1900–2100** UNKNOWN/throw khi gọi comparator mới; không sửa phương pháp lịch gốc.

**Trạng thái D4 không thay đổi từ PR #392:** ngày mẫu 29/11/2026 có **56/73 mục nguồn Q11**, **3 nhóm/17 leaf** UNKNOWN. Q10 vẫn **0/31** phép cân và ngoại lệ đầy đủ; Q11 §33 vẫn chưa được xác nhận Kị dương tính trong mọi kỳ Phục, không có ngày tốt/xấu. GitHub Actions CI đang `disabled_manually`; CI nội bộ phải được chạy, PR phụ thuộc theo chuỗi phải được duyệt/check trước khi merge.
