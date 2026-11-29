# D4 — Một chỉ mục chứng cứ Quyển 11 cho cả hai chiều tra cứu

**Trạng thái:** chỉ mục **chứng cứ dương tính từng quy tắc Q11**, chưa phải bảng Nên/Kị đã cân Q10, chưa kích hoạt kết luận chọn ngày.

## Nền tảng từ sách

Hán Quyển 11 mở đầu **用事** và quy định cách đọc:

`選擇用事宜忌備矣然鋪註萬年書則以事為經以神為緯選擇吉日時則以神為目以事為綱蓋鋪註以事序而選擇由事起也`

Nghĩa thực hành: _ghi phô chú lịch_ và _tra chọn theo việc_
là hai cách truy xuất cùng quan hệ Dụng sự–Thần sát,
không phải hai bộ tính Q11 khác nhau. Repo đã khóa
**73 heading nguồn** của `KR3g0051_011.txt` bằng SHA của
corpus pinned. Trong số đó, **38 mục có crosswalk hiện tại**
và **35 mục chưa có rule hoạt động**, nhưng **không** có
nghĩa 35 mục vắng hoặc bị cấm trong sách.

## Một phép lấy chỉ mục, không thêm vertical/API

`lapChiMucChungCuNguonQ11(nguonRule, yeuTo, canChiNgay)`
lặp đúng **73 section theo thứ tự Hán**, dùng cùng
`DungSuService.layQuyTac` đã tồn tại cho **38 crosswalk**,
và dùng đúng **một** phép
`layChungCuTungRuleNguonQ11` của bước Q11 previous.

Chỉ mục trả:

- `theoMuc`: 73 phần tử mỗi phần tử có
  `nenCoChungCu[]`, `kyCoChungCu[]` (từng **rule**
  đã source-lock Q11 + Q5 Can Chi), cùng dấu thiếu
  nguồn/thiếu phương pháp.
- `maMucCoNenChungCu` và `maMucCoKyChungCu`:
  chỉ các **mục có ít nhất một chứng cứ dương tính**
  đang được phương pháp hẹp đọc thấy; đây **không**
  phải `宜/忌` đã phô chú cuối cùng.
- `maMucChuaCoNguonRule`: **35 source-section IDs**
  chưa có vertical hợp lệ để đối chiếu rule hiện có;
  không sinh mục thứ 74, không phán “không Nên”.
- `phamVi: Q11_SOURCE_POSITIVE_ONLY_NOT_CALENDAR_ANNOTATION`.
  Không có xếp loại, không có `DuKienPhoChuQ10[]`
  làm từ dữ kiện chưa cân.

Đúng hai trải nghiệm trên cùng dữ liệu:

1. **Ngày → việc**: một ngày thực được tính Can Chi/thần sát
   bởi các dịch vụ lịch đang có; chỉ mục cho biết _những
   mục có chứng cứ Nên nguồn từng rule_, chưa quyết định
   thực nên làm.
2. **Việc → ngày**: chạy **chính hàm này** trên từng ngày
   trong khoảng và lọc theo `maMucNguon`. Danh sách
   nhận được là **ngày có witness nguồn**, không đồng
   nghĩa “ngày tốt” hoặc “ngày không Kị”.

## Kiểm thử và chặn suy sai

6 tests ở `q11-one-book-index.spec.ts` xác minh:

- Danh mục đúng 73 và đúng thứ tự, 38/35 không bị
  tự nhân thêm.
- 35 chưa có rule, trong đó `宣政事`,
  `布政事`, `開渠穿井` không tự tạo Nên/Kị.
- Ngày thực tháng 11/2026 có `鳴吠` cho §71/§72;
  chiếu về từng rule khớp với kết quả một-mục,
  và filtering chiều ngược theo §72 khớp các ngày
  có factor nguồn Q5.
- Thiếu một witness không tự chuyển thành
  kết luận “ngày này không Nên”.
- Dữ kiện thần sát đầu vào không bị thay đổi và
  các trạng thái luôn còn `daKhoaToanBoMucQ11=false`.

Các giới hạn kế tiếp vẫn còn: các Q11 rule khác
ngoài hai factor fixed Q5 cần oracle thời điểm/tháng,
các tác vụ gộp và precedence Q10 đầy đủ, Q33/Q34
theo người/hướng khi sách thực sự yêu cầu. Chỉ mục
này vẫn **SHADOW**, không nối API production hoặc
tự sinh khuyến nghị lịch.

Xem [kiểm kê nguồn/rule Q11 hiện có và thiếu phương pháp](d4-q11-rule-implementation-coverage-audit.md),
[hai phép chiếu ngày→việc và việc→ngày trên cùng chỉ mục](d4-q11-dual-source-views.md),
[kiểm nhất quán nguồn một ngày Q10/Q11](d4-q10-q11-source-consistency-gate.md),
[Thổ Vượng nguồn Q11 theo Tứ Lập](d4-q11-earth-reign-witness.md),
[ngày âm Q11 từ lịch Sóc theo múi giờ](d4-q11-lunar-day-witness.md),
[Can Chi ngày nguồn Q11 từ lịch chung](d4-q11-day-stem-branch-witness.md),
[Thập nhị Trực gốc Q11 trong cùng chỉ mục](d4-q11-twelve-officer-witness.md),
[bundle nguồn Q10/Q11 dùng một lần tính factor theo ngày](d4-q10-q11-one-day-source-bundle.md),
[Kị nguồn Q11 theo tháng tiết Q4/Q6](d4-q11-month-factor-witness.md),
[positive witness Q11](d4-q11-native-positive-witness.md),
[73 heading gốc](d1-q11-73-han-source-index.md),
[luồng book-led](../decisions/0013-book-led-core-flows.md).
