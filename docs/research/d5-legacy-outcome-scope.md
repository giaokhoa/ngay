# D5 — Cổng giới hạn nguồn cho tất cả kết quả chọn ngày legacy

**Trạng thái:** đã bổ sung metadata và cảnh báo công khai trên **cùng** adapter, chưa thay phép luận production. Không coi labels `TOT/TRUNG_BINH/NEN_TRANH/DAI_KY` là lời của nguyên thư khi chưa qua kernel Q10/Q11 hoàn chỉnh.

## Lý do và căn cứ

Tổng luận Tập I và Hán Quyển 10 `鋪註條例` (Việt T1 pp835–837, Hán WYG_010-73b..77a) đòi phép cân cát–hung, ưu tiên và ngoại lệ trước chú lịch. Hán Quyển 11 `用事` phân biệt việc ghi lịch với tra chọn giờ. Hệ thống `date-selection` cũ trả `xepLoai` theo 38 hoạt động có code riêng; `TRUNG_BINH` có thể lẫn việc cân bằng **không chú** với việc chưa có nguồn. Đây là mô hình legacy, không phải kết luận đã qua phép Q10 đầy đủ; [ADR 0013](../decisions/0013-book-led-core-flows.md) và [ADR 0014](../decisions/0014-product-first-complete-system.md) cấm đưa một rule Nên thành ngày chọn.

## Hợp đồng thống nhất, không sửa 38 vertical

`date-selection/legacy-evaluation-scope.ts` khai báo **một** `GIOI_HAN_DANH_GIA_LEGACY` bất biến:

- `phamVi: LEGACY_RULES_NOT_FULL_HIEP_KY_PHO_CHU` — mọi kết quả dùng quy tắc cũ.
- `trangThaiKetLuanSach: CHUA_DU_CHUNG_CU_Q10_Q11`, `hoanTatPhoChuQ10:false`, `hoanTatDungSuQ11:false`, `coDuCoSoDeChonNgay:false` — xếp loại cũ KHÔNG cấp quyền kết luận ngày được chọn theo toàn bộ sách.
- `moTa` giải thích nhãn đang có chỉ để tham khảo và **thiếu chứng cứ không nghĩa là ngày xấu**. Chuỗi công khai nói bằng ngôn ngữ người dùng, không phơi ID quyển/địa chỉ corpus.

Controller `date-selection.controller.ts` tự động thêm metadata vào toàn bộ endpoints dùng wrapper ngày, hai cách xem tháng, tổng quan 38 hoạt động và chi tiết ngày–giờ. Dữ liệu xếp loại cũ và các URL vẫn giữ cho tương thích; **không** sửa `calendar-public` độc lập/không ngày sinh. Bản web có type `GioiHanDanhGiaLegacyApi` và **một** component cảnh báo dùng chung cho mọi trang hoạt động cùng trang tổng quan tháng legacy. Có link quay về **lịch pháp không cần ngày sinh** và tra cứu sách, thay vì thêm 38 cảnh báo copy.

## Thử nghiệm và các điều kiện tháo giới hạn

- API regression kiểm cùng metadata cho ngày, một mục tháng, tổng quan 38 việc, chi tiết giờ; không lộ trường nội bộ `Q11:SECTION_` trong public source ref.
- 3 test SSR xác minh cảnh báo chung khi chưa nhập ngày sinh/ngày, metadata thật khi có, đường dẫn tới lịch nguồn và tra cứu, không nhân component riêng.
- Tổng CI cục bộ tại thiết bị: **15.472 backend tests + 63 web tests**, format/lint/typecheck/build đều đạt.

**Chưa xong:** cần D4 đủ nguồn nguyên bản Q11, 31 khoản Q10 và source discrepancies gồm PC23 (Việt thiếu) và Q12 Phục/Xã; cần độc lập ngày/context oracle và parity annotate/select cùng engine, sau đó mới thay metadata bằng trạng thái verified theo đúng phạm vi. Bản này là **cổng truyền đạt giới hạn và bảo toàn backward-compatibility**, không phải phép hợp thức hóa điểm cũ.
