# D4 — Bảy công thức Quyển 5, dùng chung nguồn để đọc mệnh đề Q11

**Trạng thái:** phép đọc chứng cứ Q5, **SHADOW**; không có ngày tốt/xấu hay điểm số theo sách.

## Cách nhóm theo bản chất quy tắc của sách

Cùng một **Quyển 5, Hiệp Kỷ Biện Phương Thư**, nhưng các quy tắc không đồng dạng. Đã đối chiếu Hán Quyển 5 và bản Việt Tập I đính kèm (trang in; PDF trang +7).

| Yếu tố              | Hán gốc Q5       | Việt T1 in | Công thức                                                                                             |
| ------------------- | ---------------- | ---------- | ----------------------------------------------------------------------------------------------------- |
| Dân Nhật **民日**   | WYG_005-34b..37a | 426–427    | Xuân Ngọ, Hạ Dậu, Thu Tý, Đông Mão                                                                    |
| Vương Nhật **王日** | WYG_005-34b..37a | 426–427    | Xuân Dần, Hạ Tỵ, Thu Thân, Đông Hợi — **giữ thuyết cũ**, vì phần 按 bác đổi vị trí Vương/Quan đời sau |
| Phục Nhật **復日**  | WYG_005-61b..62a | 464–465    | Chi tháng → Can ngày (Dần Giáp, Mão Ất, tháng tứ quý có Mậu/Kỷ)                                       |
| Tứ Hao **四耗**     | WYG_005-41b..42a | 436–437    | Xuân Nhâm Tý, Hạ Ất Mão, Thu Mậu Ngọ, Đông Tân Dậu                                                    |
| Cửu Không **九空**  | WYG_005-39b      | 432        | Giêng Thìn, nghịch Tứ Quý: Thìn → Sửu → Tuất → Mùi                                                    |
| Trọng Nhật **重日** | WYG_005-56b      | 458        | Hai Chi ngày Tỵ/Hợi cố định, không theo tháng                                                         |
| Ngũ Hợp **五合**    | WYG_005-57a..57b | 459        | Hai Chi ngày Dần/Mão cố định                                                                          |

Nguồn ngoài tác phẩm không được dùng làm oracle. Đặc biệt **Vương Nhật** phải giữ đúng thuyết mà chính phần “Xét/按” ưu tiên, không tráo với Quan Nhật đời sau. **Phục Nhật** ở đây là Can ngày theo Chi tháng, **khác** Phục/Xã (`伏社`) đang có sai khác nguồn Q12; không được dùng để mở nút Q12.

## Kiến trúc chung

- `q5-extended-source-proof.ts` thêm bốn identity nguồn có **cùng các phương pháp đã xây**: Dân/Vương theo Chi ngày mùa, Phục Nhật theo Can ngày/Chi tháng, Tứ Hao theo Can Chi mùa. Không tạo evaluator riêng theo việc.
- `q11-monthly-verified-registry.ts` thêm bảng Cửu Không tháng → Chi ngày và thêm Trọng Nhật/Ngũ Hợp vào phép kiểm Chi ngày cố định Q5; dùng **cùng** source-reader, audit, consistency gate Q10/Q11 và hai chiều tra nguồn.
- Oracle kiểm thử mới gồm **12 Chi tháng × 60 Can Chi × 7 yếu tố**, tách rõ phương pháp mùa, Can ngày, Can Chi ngày, tháng và ngày cố định; kiểm **365 ngày thực**, nguồn Việt/Hán, ref giả/mất/trùng, Lập Xuân 3 múi giờ và 30 ngày tra hai chiều 30 lượt factor. Các phép tháng/mùa không được xác minh cả ngày khi giao tiết; Trọng Nhật/Ngũ Hợp vẫn chỉ phụ thuộc Chi ngày.
- Thêm **24 phương pháp đọc rule code**: nay **604/624 rule code có nguồn Q11 đã khóa**, còn **20** rule code chưa có phương pháp; 141 rule code khác, 38/73 crosswalk. Đây **không** là tỷ lệ hoàn tất nguyên sách hoặc giấy phép phô chú Nghi Kị.

Cổng kết luận vẫn **fail-closed** do 73 mục chưa được khóa đủ nguyên văn, Q10 31 điều lệ chưa có full oracle, PC23 thiếu chứng bản Việt, Hai Xã Q12 còn cách tính không thống nhất. Xem [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md), [audit Q11](d4-q11-rule-implementation-coverage-audit.md).
