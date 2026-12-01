# D4 — Đối chiếu nguồn Hai Xã Quyển 12 và thuật toán Phục/Xã hiện hành

**Trạng thái: SOURCE_DISCREPANCY, SHADOW / NOT PRODUCTION.** Chỉ đối chiếu để phát hiện bất đồng nguồn; không sửa lịch đang vận hành, không chứng nhận `伏社` đã có ngày thật, không kết luận Nên/Kị.

## Nguồn gốc và nguyên nhân phải đối chiếu

- **Hán Quyển 12 `WYG_012-10b`, mục `二社`**: `歴例曰二分前後近戊為社`. Quy tắc theo **Xuân phân/Thu phân và Mậu gần nhất**.
- **Bản Việt đính kèm, Tập I Quyển 12, trang in 870 (PDF trang 877)**: mục “Hai xã” có câu dịch về Mậu gần hai phân, kèm chú giải một cách tính khác sau các tiết Lập. Không được lấy phần chú để lặng lẽ thay nội dung chính.
- **Hán Quyển 10 `WYG_010-70b..71a`, Quyển 11 `WYG_011-15b`, bản Việt Tập I trang in 853 (PDF trang 860)**: ghi Phục/Xã Kị Tắm gội, nhưng **không phải bảng độc lập khóa thuật toán Xã nhật**.
- **Code cũ** `calendar/fu-she-day.ts` đang tính Xuân/Thu Xã bằng ngày **Mậu thứ năm sau Lập Xuân/Lập Thu**. Các fixture 2026/2027/2021/2023 chứng minh code theo cách cũ, chưa kiểm được nguyên văn Q12 tại các năm phân biệt. Các nguồn ngoài từng dùng không được phép thay nguồn chính của sản phẩm (ADR 0014).

## Kết quả nguồn từ một lịch chung

`doiChieuHaiXaNguonQ12` trả cho từng phân: ngày phân theo múi giờ dân sự, danh sách Mậu có **khoảng cách nhỏ nhất**, khoảng cách, ngày legacy, trạng thái `MOT_NGAY_MAU_GAN_NHAT` hoặc `HAI_NGAY_MAU_CACH_BANG_NHAU`, và so sánh `TRUNG_NGAY/KHAC_NGAY/CHUA_KET_LUAN_KHI_HAI_NGAY_GAN_NHU_NHAU`. Phép tìm dùng cùng `tinhThoiDiemTietKhi` và `tinhCanChiNgay` với runtime; chỉ có 11 ngày [-5,+5] quanh mỗi phân nên đủ bao quát chu kỳ 10 Can.

Các mốc phân biệt theo Việt/Hán Q12 và lịch Can Chi:

| Năm  | Mục     | Mậu gần hai phân | Legacy | Nhận xét                                                 |
| ---- | ------- | ---------------- | ------ | -------------------------------------------------------- |
| 2001 | Xuân Xã | 16/3             | 26/3   | lệch 10 ngày                                             |
| 2000 | Thu Xã  | 27/9             | 17/9   | lệch 10 ngày                                             |
| 2026 | Xuân Xã | 15/3 và 25/3     | 25/3   | khoảng cách cùng 5 ngày; `近戊` **không có câu chọn vế** |
| 2026 | Thu Xã  | 21/9             | 21/9   | trùng, không đủ chứng minh toàn phép                     |

**8 tests** `q12-two-she-source-proof.spec.ts`: 2 năm sai khác, 1 năm hòa khoảng cách, năm trùng, kiểm stems độc lập cho 9 năm, 3 múi giờ, input không hợp lệ, bất biến production 2026.

## Đường nâng cấp an toàn

- **Không** sửa `calendar/fu-she-day.ts`, `factors/factors.service.ts`, `date-selection.service.ts`, API/UI hoặc các kết quả legacy trong PR này.
- **Không** đưa `PHUC_XA` vào allowlist witness Q11 hay gắn `daKhoaToanBoMucQ11=true`; §33 Tắm gội vẫn chưa có oracle ngày cho Phục/Xã.
- Muốn sửa production theo nguyên thư cần xác nhận phép phân xử 2 Mậu cùng gần nhất từ **bảng/quy định trong cùng sách**, đối chiếu độc lập thêm năm mốc, khóa migration policy rồi mới viết test từ source và đổi engine chung. Tránh “fix” nguyên văn Q12 bằng cách đặt một vế tự ý.
- Quyết định xem [ADR 0015](../decisions/0015-q12-she-date-source-discrepancy.md) và [tình trạng Tắm gội](activity-tam-goi.md).

**ĐÍNH CHÍNH BẢO TOÀN CHÚ THÍCH VIỆT — 01/12/2026:** [Đã mở lại ảnh Tập I in870/PDF877](d4-q12-two-she-viet-editorial-alternative-negative-guard.md). Ngoài Hán Q12 WYG_012-10b `二分前後近戊為社`, **ngoặc chú thích của bản Việt** còn nhắc Mậu cạnh **Lập xuân/Lập thu**, ghi **“Cần khảo cứu thêm ND”**; đây là chú thích, không đổi chính văn Hán hay được cho là công thức chọn Xã đã khóa. Vì vậy chứng thư nguồn §33 **không** được phủ định ngày gần Lập xuân chỉ vì ngoài vùng Xuân phân: thêm riêng `khoangChuThichVietXuanXaGanLapXuan` và `khoangChuThichVietThuXaGanLapThu` (±8 ngày có chủ đích mở rộng UNKNOWN, **không phải ngày Xã theo sách**), giữ tất cả provenance/cổng không phô chú. Ví dụ 04/02/2026 Việt Nam trước đây FALSE → nguồn UNKNOWN, không phải Kị TRUE. Quyển 11 **73/73 văn bản**, mẫu 29/11/2026 **56/73 mệnh đề ngày**, Q10 **0/31**.
