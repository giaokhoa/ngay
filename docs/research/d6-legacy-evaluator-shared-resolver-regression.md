# D6 — Một bộ xử lý cho 37 công việc legacy, không cấp kết luận theo nguyên thư

**Ngày triển khai:** 01/12/2026. **Mục tiêu:** loại bỏ clone algorithm trong `evaluation.service.ts` trước khi chuyển 38 Dụng sự cũ sang bộ xử lý chung Q10/Q11 đã kiểm chứng. **Không** số hóa thêm nguồn; **không** chứng nhận `TOT/NEN_TRANH/NEN_DUNG` legacy là phán quyết _Hiệp Kỷ Biện Phương Thư_.

## Đổi kiến trúc, không đổi phép luận

- Trước đây `DanhGiaNgayService.danhGia` chứa 35 nhánh `if (congViec === ...)` và **36 hàm** `danhGia...` riêng cho các công việc phi-cưới-hỏi, mà gần như tất cả cùng gọi `apDungResolverTheoCongViec`, lọc điều kiện Nên/Kị rồi dựng `KetQuaDanhGia` theo một khuôn mẫu.
- Nay **một** `danhGiaDungSuTheoCauHinh` xử lý **37** loại việc phi-cưới-hỏi, với `CAU_HINH_DANH_GIA_LEGACY` khai báo rõ đúng 37 bộ quy tắc Q10. `satisfies Readonly<Record<Exclude<LoaiCongViec, LoaiCongViec.CUOI_HOI>, ...>>` đảm bảo TypeScript báo lỗi khi thêm công việc mà quên cấu hình. **Nhánh cưới hỏi** vẫn có ngoại lệ chưa được chuyển; không gom bừa làm sai nghiệp vụ.
- Hai hành vi cũ có khả năng gây hiểu nhầm được lộ ra thay vì giấu trong hàm riêng: `NHAP_HOC`, `QUET_DON_NHA_CUA` chỉ tổng hợp Kị từ Q10 resolver, **không** từ các Kị Q11 raw. Đây chỉ là **compatibility quirk** có cảnh báo, không phải đặc cách đã kiểm theo sách.
- Các bộ rule có `nguon` và kiểu điều kiện vẫn giữ nguyên, resolver precedence vẫn một chỗ, không tạo bản sao engine hay bảng kết luận ngày.

## Chứng cứ không đổi hành vi và giới hạn của test

- Trước khi sửa, chạy **unmodified `main` `6067388`** để ghi **2.280** kết quả của **38** công việc × **60** bối cảnh Can/Chi, tháng, Trực, factor set và Thổ Vượng tổng hợp. Ngoài nhãn Nên/Kị và cấm, đối chiếu toàn bộ `dongGop` (effective/removed + lý do), `xungDotDaApDung` và lỗi khi bối cảnh giả mâu thuẫn. Có **289** trường hợp giả hợp nhiều yếu tố trái nhau khiến bản cũ **throw**; bản mới phải throw **y hệt** thay vì lặng lẽ sửa ngữ nghĩa.
- Chạy lại trên phiên bản refactor: **2.280/2.280 hoàn toàn trùng đầu ra**. `legacy-activity-config-parity.spec.ts` lưu **38 SHA256** của các vectors gốc và tái tính khi CI; mỗi SHA là một baseline hồi quy, không phải câu trích hay oracle sách.
- Các bài test Q10 riêng từng công việc đang có vẫn chạy trong full CI. Các test hồi quy này có giá trị **bảo toàn hành vi kỹ thuật**, nhưng **không chứng minh bộ nhãn legacy đúng với toàn bộ Quyển 10/11**; tuyệt đối không sử dụng làm source admission.

## Ranh giới cần giữ

- `GIOI_HAN_DANH_GIA_LEGACY.phamVi = LEGACY_RULES_NOT_FULL_HIEP_KY_PHO_CHU` và cổng `kiemTraKetQuaLuanHiepKyTruocCongBo` **không thay đổi**. Q10 31 khoản full-day oracle vẫn 0/31; Q11 không được suy kết luận bằng thuật toán legacy.
- D6 **PARTIAL**: mới dọn clone evaluator legacy; chưa thay semantic cưới hỏi và chưa chuyển 38 cách đánh giá cũ sang Q10/Q11 canonical. Muốn công bố Nên/Kị theo sách phải có oracle cân cát–hung và ngoại lệ toàn ngày độc lập.
