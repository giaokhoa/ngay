# D4 — Quyển 10 PC29: ba ngoại lệ Tứ Phế, Tuế Bạc, Trục Trận chỉ là toán hạng nguồn

**02/12/2026 — SOURCE-DAY OPERAND ONLY. KHÔNG phải oracle phô chú, phân loại Tử/Bại hoàn chỉnh hoặc kết luận ngày.** Thuộc blocker [#388](https://github.com/giaokhoa/ngay/issues/388).

## Bằng chứng độc lập

- Hán Q10, **WYG_010-76b**, khoản 29 có văn bản `凡天吏大時不以死敗論者遇四廢嵗薄逐陣仍以死敗論`. Đã mở lại file nguồn ghim `KR3g0051_010.txt`, SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`. Bản Việt Tập I ghi khoản tại **trang in 837/PDF844**; phần khái niệm Tử/Bại và phép hậu cân vẫn chưa có chứng thư ngày đầy đủ.
- Hán Q5 **WYG_005-42a**, `KR3g0051_005.txt` SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`, `歴例曰春庚申辛酉夏壬子癸亥秋甲寅乙卯冬丙午丁巳`. Việt Tập I Quyển 5 trang in **439**. Đây là bốn cặp Tứ Phế mùa theo **Chi tháng tiết**, không phải Can Chi cố định quanh năm.
- Bảng Q4 được dẫn ở **Hán Q10 WYG_010-48b**, tám dòng Tuế Bạc/Trục Trận đã đối chiếu trong `q4-yem-special-days.ts`: tháng Tị/Hợi, Tuế Bạc có Bính Ngọ, Mậu Ngọ / Nhâm Tý, Mậu Tý; tháng Mùi/Sửu, Trục Trận có cặp tương ứng. Nguồn này đã có kiểm chứng độc lập từ trước, không sao chép logic từ màn hình lựa ngày.

## Phép kiểm mới và giới hạn

`doiChieuUngVienNguonPC29PC31TheoNgay` **dùng lại cùng lịch và bảng Q5/Q4 đã khóa**, thêm chứng thư `pc29.baNgoaiLeTaiGiuaNgay` cho ba tên gốc `四廢/嵗薄/逐陣`, nơi bám Hán riêng và ba trạng thái nguồn `KHOP_DIEU_KIEN`, `KHONG_KHOP_DIEU_KIEN`, `CHUA_DU_CHUNG_CU`. Ngày có **giao tiết đổi Chi tháng** luôn `CHUA_DU_CHUNG_CU` ở độ phân giải **ngày dân sự** dù giữa trưa có/không trùng; đây không phải phép chọn vế theo giờ.

Bài `q10-pc29-three-original-exceptions-source.spec.ts` có fixture độc lập **12 tháng×60 Can Chi**, **365 ngày 2026 + 366 ngày 2028**, **12 giao tiết×3 múi giờ IANA**, kiểm SHA và nguyên chữ Hán, trường hợp không tồn tại, và 1 lượt tính yếu tố/ngày từ **chính một** source bundle Q10/Q11. Không tạo per-clause evaluator và không chèn factor, thang điểm hoặc kênh công bố Nghi/Kị mới.

**Quan trọng:** Không có oracle đầy đủ về việc `天吏/大時` được luận Tử/Bại thế nào trong từng tình huống, không có cân cát hung và ngoại lệ, không được dùng ba toán hạng này để đổi Kị sau cân. `pc29.tinhTrang = CHUA_DU_ORACLE_TU_BAI_BA_NGOAI_LE`, `duocThayDoiPhanLoai=false`, `duocKetLuanNgay=false` vẫn cố định. Q10 **31/31 chữ nguồn, 0/31 full-day balance oracles**, Q11 **73/73 văn bản, mẫu 29/11/2026 56/73 nguồn ngày**; blocker #388 vẫn mở. GitHub CI tiếp tục `disabled_manually`; kiểm thử local phải ghi rõ, không gọi là GitHub CI.

## 02/12/2026 — Hoàn thiện **hai tiền đề Q6** của khoản 29 (chưa phép Tử/Bại)

Quyển 10 **WYG_010-76b**, bản Việt T1 **in 837/PDF 844** không chỉ nêu ba ngoại lệ mà bắt đầu bằng **天吏 / 大時**. Quyển 6 của _chính sách_, Hán **WYG_006-20b/24b**, dùng hai chu trình **bốn Trọng** khác nhau: `大時者正月起夘逆行四仲`, `天吏者正月起酉逆行四仲`. Bản Hán `KR3g0051_006.txt` SHA256 `f7920ffe391d73acc3fd259e7d3454f58f4a906678e68d3497b24466f53a734a`; Việt Tập I Q6 trang **496/500**; định nghĩa thần theo chi tháng đã có test Q6 độc lập từ trước. Đây là **phép đọc vị trí nguồn**, không phải kết luận yếu tố bị thăng cấp/lược bỏ.

Chứng thư `pc29` nay gắn **đúng hai tiền đề** `haiTienDeTaiGiuaNgay=['天吏','大時']` (tập con), `nguonTienDeQ6='Q6:WYG_006-20b,24b'` và `ketQuaTienDeCaNgay`. Hai điều kiện Q6 được đối chiếu trên cùng **chi tháng tiết tại trưa địa phương + chi ngày** mà bộ Q10/Q11 đang dùng, không gọi factor thứ hai. Thêm `coGiaoTienDeVaNgoaiLeTaiGiuaNgay` và `ketQuaGiaoHaiTapCaNgay` chỉ **giao của hai tập thuộc bảng**, không chứng rằng ngày đó thuộc phạm vi `不以死敗論者` hay cách cân Tử/Bại. Giao tiết đổi chi tháng trong **một ngày dân sự** khiến cả tiền đề, ngoại lệ và giao đồng thời **UNKNOWN ở độ phân giải toàn ngày**, kể cả khi giá trị lúc trưa trùng bảng.

Fixture **độc lập** theo câu Q6, không nhập từ implementation Q6, kiểm **12 chi tháng × 60 CanChi**, bao gồm ngày hai tập đồng xuất hiện; **731 ngày 2026+2028**, **12 Jie×3 IANA**, giữ cùng một factor pass và chống giả tên tiền đề, nguồn Q6, giao, trạng thái bằng cổng Q10/Q11. Q10 PC29 **vẫn** `tinhTrang='CHUA_DU_ORACLE_TU_BAI_BA_NGOAI_LE'`, `duocThayDoiPhanLoai=false`, `duocKetLuanNgay=false`. Toàn bộ Q10 **0/31** full-day oracle không thay đổi; issue [#388](https://github.com/giaokhoa/ngay/issues/388) phải **OPEN**. Không truyền các trạng thái này sang Nên/Kị của bất kỳ việc nào.
