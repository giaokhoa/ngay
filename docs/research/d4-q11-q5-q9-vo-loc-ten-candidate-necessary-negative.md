# D4 PC01 — Q5/Q9 **Vô Lộc 無禄**: chỉ loại trừ nguồn khi không thuộc 10 cặp Can Chi

**01/12/2026: Bước bổ sung một toán hạng chứng thư nguồn Q5/Q9, không phải oracle Vô Lộc nguyên ngày.** Vẫn giữ phụ chú nguyên Q11 §2 `(又忌禄空上朔等日/見鋪註條例餘倣此)` UNKNOWN và cân Nên/Kị Q10 **0/31**.

## Chứng cứ hai bản và mười ngày ứng viên

- **Bản Việt Tập I Q5 in p455–456 / PDF p462–463** vừa mở lại hai ảnh trang thực: hình “VÔ LỘC”, sách “Thông thư” liệt kê **Giáp Thìn, Ất Tị, Canh Thìn, Tân Tị, Bính Thân, Mậu Tuất, Đinh Hợi, Kỷ Sửu, Nhâm Thân, Quý Hợi**; nguyên chú **không được khái coi mười ngày ấy luôn là Vô Lộc** vì có việc _điền thực_ theo năm, tháng, Thái Tuế, Nguyệt Kiến, Thái Dương. Trong nguyên thư ngày **Quý Hợi** có trường hợp ngoại lệ “can chi đều tận” ở Q10, nhưng _vẫn không biến bảng ứng viên thành kết luận cát hung_.
- **Bản Hán Q5 `KR3g0051_005.txt`** pinned SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`, **WYG_005-54b..55b**: `通書云甲辰乙巳庚辰辛巳丙申戊戌丁亥己丑壬申癸亥此十日禄皆落空故云無禄` rồi phê bình `填實則不空非不論年月而概以此十日為禄空也`. **Không sửa “禄/祿” thành một chữ khác trong archive.**
- **Hán Q9 `KR3g0051_009.txt`** SHA256 `22a7783d06d7b63a3927b60f62f76342f80115e8e919d0e624cfdd137e975a8a`, **WYG_009-33a**, mục `無禄` in đúng 10 ngày `甲辰 乙巳 丙申 丁亥 戊戌 己丑 庚辰 辛巳 壬申 癸亥`. Đã có bản gốc nguyên byte trong `source-archive` ở PR trước, bảng đối chiếu Q9 _độc lập_ với implementation Q5.
- **Hán Q10 `KR3g0051_010.txt`** SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`, **WYG_010-67a..68b**, mục `無禄日`: có các nhóm **Thiên Đức/Nguyệt Đức, điền thực năm/tháng, trung khí Thái Dương, Tuế Đức Hợp/Nguyệt Đức Hợp, Thiên Đức Hợp/Tuế Đức, thiên can tam bằng**, cùng **Quý Hợi** bất biến. Không có phương pháp đối chứng đầy đủ _một ngày cùng ngữ cảnh người_ được khóa để nâng Kị dương tính hoặc kết quả phô chú.
- **Hán Q11 `KR3g0051_011.txt`** SHA256 `b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`, **WYG_011-6b**, câu `(又忌禄空上朔等日/見鋪註條例餘倣此)` trong **Cầu phúc §2** vẫn có `上朔`, `等日` và phạm vi Phô chú Q10 chưa biết; không được thu hẹp toàn bộ chú này thành một mệnh đề Vô Lộc.

## Chứng âm tính nguồn theo điều kiện cần

**Nếu Can Chi ngày không thuộc cả mười cặp trong danh sách gốc**, thì ngày **không thể là Vô Lộc** theo định nghĩa danh sách gốc (ngoài miền năm bảo thủ 1900–2100 mã giữ UNKNOWN). Chỉ riêng toán hạng `無禄` của Q5/Q9 được ghi `KHONG_KHOP_DIEU_KIEN`; nó **không có nghĩa ngày ấy tốt**.

Nếu Can Chi ngày thuộc **bất kỳ một trong 10 cặp**, kể cả **Quý Hợi** (Q10 có quy tắc đặc thù), toàn bộ toán hạng Vô Lộc của bộ chứng này là **`CHUA_DU_CHUNG_CU`**, tuyệt đối không ghi `KHOP_DIEU_KIEN` khi chưa xem phép điền thực/ngày theo năm tháng và các giới hạn tác động Q10. Mã giữ `ngoaiLeDienThucTheoNamThang=CHUA_DU_CHUNG_CU`, `phuChuGocQ11Muc02=CHUA_DU_CHUNG_CU`, `duocPhepPhoChu=false`, `duocKetLuanNgay=false` cho **mọi ngày**, cả khi một trong hai kết quả chữ nguồn đã xác định.

Khác `上朔` phụ thuộc **Can năm** (do đó cần guard **toàn tháng 1–2 UNKNOWN** ở PR #389), `無禄` 10 ứng viên nguồn chỉ đối chiếu **Can Chi ngày dân sự** do một lịch chung đã chứng minh; bảng gốc không có toán hạng Can năm trong **bước ứng viên** này. Không mượn ngày giao Jie làm lý do phủ định thiếu: khi month day Jie, Can Chi ngày còn đúng nhưng **ngoại lệ năm tháng** UNKNOWN.

## Mô tả tích hợp

- `q11-q5-q9-vo-loc-candidate-negative.ts`: bảng nguồn 10 cặp **deep immutable**, trường chứng thư, kết quả âm tính/UNKNOWN theo ngày dân sự và múi giờ.
- `q10-q11-source-day-bundle.ts` chứa **cùng object `voLocUngVienQ5Q9`** được gắn thêm vào `q10-pc12-q11-day-source-bridge.ts` dưới tên `voLocNguon`, cạnh toán hạng độc lập `thuongSocNguon`. Một factor pass/ngày, 73 bộ chứng thư Q11, không tạo calendar hay phương pháp tính ngày khác, không tăng vertical hay controller.
- Cổng `q10-q11-source-consistency.ts` tính lại bảng 10 cặp từ ngày/CanChi đã xác thực, so khớp byte dữ liệu chứng thư, từ chối sửa **FALSE→UNKNOWN/TRUE**, cặp nguồn, id/chữ Hán, ngoại lệ, ngày/múi giờ, hoặc giành quyền kết luận. Cổng PC12 vẫn không cấp phép cân/phô chú.
- Số mục Q11 đủ điều kiện trên ngày mẫu **29/11/2026 giữ nguyên 55/73**, **4 nhóm/18 lá** UNKNOWN (chữ `禄空上朔等日` là một lá **chưa giải**). Không suy số mục đủ nguồn = số ngày tốt. Q10 full-day **0/31**.

## Regression

- Byte-exact SHA Hán Q5/Q9/Q10/Q11, đúng folio, chính văn danh sách 10 ngày Q5 và Q9, ngoại lệ Q10 và nguyên chú Q11.
- **60 ngày Can Chi tuần hoàn**: 10 ứng viên UNKNOWN, 50 ngày ngoài danh sách FALSE (mỗi mệnh đề là toán hạng, không thăng `KHOP`).
- **365 ngày thực 2026 + 366 ngày nhuận 2028**, giữ 10 tập nguồn và phụ chú UNKNOWN, **12 Jie ×3 IANA**, **29 ngày tham chiếu PC12**, cùng một factor pass/ngày, độc lập `上朔`.
- Anti-tamper trên bundle Q10/Q11: giả FALSE→TRUE/UNKNOWN, cặp CanChi, nguồn Việt/Hán/Q9, cờ ngoại lệ điền thực, thiếu bảng, đổi chứng gốc, PC12 clone, ngày được kết luận đều **throw**.
- Năm ngoài 1900–2100 UNKNOWN; múi giờ rỗng bị từ chối. **Không khẳng định hoàn tất §2, Q10 hay hệ thống chọn ngày giờ**.

Đường tiếp: chứng minh độc lập toàn bộ phép `禄空` Q5/Q10 theo ngữ cảnh, `等日` của §2, [Huyết Kị §38](https://github.com/giaokhoa/ngay/issues/387) và cổng [31 phép Q10](https://github.com/giaokhoa/ngay/issues/388), đồng thời [CI GitHub đang tắt](https://github.com/giaokhoa/ngay/issues/381).
