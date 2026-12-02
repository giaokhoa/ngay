# A3 M4 — Q32 giờ hẹp: nguồn–múi giờ–rìa ngày, chưa chọn giờ

**02/12/2026 · VERIFIED_SUBSET / NOT_PRODUCTION_WIRED · LOCAL_FOCUSED_TEST_PASS / CI_NOT_RUN.**
Không mở một hour engine riêng; code chỉ là **audit adapter** dùng hai
hàng nguồn đã đối Việt và bộ 60 hàng Q32 của đường chung.

## Đã mở hai scan canonical và Hán ghim

- **Việt Tập II (1001 PDF pages), SHA256**
  `2bd06dc981e8146c7de68243ebcf58d063ed7a9961c66dc66c3d5f173772672c`.
  Đã mở ảnh **PDF670/in667** (Kỷ Hợi), **PDF674/in671** (Nhâm Tý),
  **PDF680/in677** (đề mục bảng Quý Đăng Thiên Môn) và
  **PDF686/in683** (Tứ Đại Cát). Tập II là chứng bản dịch, KHÔNG phải
  lịch pha thiên văn độc lập.
- **Hán** `KR3g0051_031.txt`, SHA256
  `6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce`.
  **WYG_031-1a** nói giờ lấy **ngày làm gốc**, sau khi đã được ngày tốt
  mới xét giờ; có đúng ba heading `六十日時辰定局`,
  `貴登天門時定局`, `四大吉時定局`.
  Bảng 60 ngày nằm khoảng **WYG_031-2a..28a**;
  Quý Đăng Thiên Môn **WYG_031-28a trở đi**;
  Tứ Đại Cát **WYG_031-37b..45a**.
- Hán transcript **chỉ 59/60 hàng / 708/720 ô**: `WYG_031-23a`
  bỏ toàn dòng **壬子**; ở `WYG_031-17a..17b` ghi nhầm **巳亥**
  thay **己亥**. Hai bảng Việt có đủ 12 giờ: Kỷ Hợi Thìn
  **Tư Mệnh**, Nhâm Tý Thìn **Thiên Lao**. Không “phục dựng”
  một hàng Hán rồi gọi nó Hán nguyên bản.
- **Hán Q9** `KR3g0051_009.txt` **WYG_009-34b..36b** phân Thời thần
  từ Can ngày, Chi ngày và Nguyệt tướng; `四大吉時` theo Nguyệt tướng,
  `貴登天門時` theo Nguyệt tướng và Can Chi ngày.
  Đây là **phân loại nguồn**, không cấp phép chọn giờ.

## Proof có thể nối vào kernel chung (cần integrator duyệt)

`apps/api/src/date-selection/q32-a3-civil-hour-source-proof.ts`:

- Nhận **UTC instant thực** và IANA; chiếu sang **ngày dân sự / giờ đồng hồ**
  bằng `Intl`, giữ nguyên instant; đây là **phép ánh xạ phần mềm**,
  không tự giả là ngày Can Chi chính thức của Phô chú.
- Đọc `kiemTraPhu60DongQ32` của source table chung: đúng **60 Can Chi,
  720 vị trí Thời**, nhưng chỉ hai cột kiến thức **tên Thần giờ và
  Ngũ Bất Ngộ** (không claim đầy đủ các nhãn, không full 720 oracle Hán).
- Nếu Can Chi ngày dân sự của phần mềm trùng **Kỷ Hợi/Nhâm Tý**, chỉ lấy
  `thanGioNguonDaDoi`/`nguBatNgoNguonDaDoi` từ **hai hàng Việt đã
  chứng riêng**. Mọi ngày khác không tự gắn tên “nguồn đã đối”.
- **23:00–00:59** là giờ Tý cắt ranh ngày dân sự; sách Q32/Q9 tại
  các chứng cứ trên **chưa khóa quy tắc rollover ngày Can Chi theo IANA**.
  Do đó `CHUA_DU_CHUNG_CU_RANH_GIO_TY` và **không gắn tên Thần giờ
  từ hàng Can Chi bị tranh chấp**. Các giờ khác cũng chỉ là đối chiếu
  kỹ thuật, không quyết định được lựa chọn giờ.
- `貴登天門` cần **Nguyệt tướng tại instant, Âm/Dương quý,
  ngày/đêm và tọa độ/sunrise–sunset**; `四大吉` cần **八干四卦,
  đơn vị vị trí/thời đoạn chi tiết hơn 12 giờ Địa Chi**. Hai đầu mục
  luôn UNKNOWN, không lấy tên đẹp trong 60×12 làm “giờ tốt”.
- Kết quả luôn `ketQuaNguonGio=CHUA_DU_CHUNG_CU`,
  `duocKetLuanGio=false`, `duocKetLuanNgay=false`,
  `duocPhepChonGio=false`; bao gồm phản ví dụ gần nửa đêm,
  năm nhuận, đồng hồ DST. `kiemTraChungCuGioNguonHepQ32A3` kiểm lại
  witness với **instant + zone gốc độc lập**, từ chối giả source và quyền.

## Test vectors và giới hạn

`q32-a3-civil-hour-source-proof.spec.ts` có:

- checksum Hán, đủ ba heading và **đúng lỗ hổng Hán Nhâm Tý**;
  60 hàng/720 ô **nguồn hẹp**.
- **2028-02-29T23:30Z**: Việt Nam 01/03 06:30 (Mão),
  Los Angeles 29/02 15:30 (Thân), Auckland 01/03 12:30 (Ngọ).
  Đây là vector **IANA/Gregorian kỹ thuật**, không phải “giờ nguyên thư”.
- **2026-11-29T16:30Z** ⇒ VN 29/11 23:30, và
  **2026-11-29T17:30Z** ⇒ VN 30/11 00:30, cùng giờ Tý:
  không mượn nhãn ngày cũ hoặc mới để kết luận nguồn.
- Hai hàng nguồn Việt (Can Chi ngày dân sự lấy từ lịch hiện có,
  **không coi phép tính là bảng năm 1949 của nguyên thư**). **IANA
  Asia/Ho_Chi_Minh năm 1949 có UTC+08**: để kiểm Thìn 07:00,
  vector dùng **04/11 23:00Z → 05/11 07:00** cho Kỷ Hợi,
  **17/11 23:00Z → 18/11 07:00** cho Nhâm Tý, không lấy UTC+07
  hiện nay kéo ngược về năm 1949. Kèm anti-tamper source meta,
  UTC, IANA, số ô, cờ chọn giờ.

**Mục M4 có test fixture và typed gate mới; chưa kết nối public hour
API** (file shared/outcome chưa được integrator cho sửa). Nếu thiếu
calendar convention, vị trí, sunrise/sunset hoặc Nguyệt tướng thì giữ
`CHUA_DU_CHUNG_CU`. Không tính xếp hạng, không khuyến nghị giờ.
Local **A3 focused M4 spec PASS**, Prettier/ESLint scoped PASS, API
typecheck/build PASS ở lượt đầu. Bổ sung case DST Los Angeles 2026:
**08/03 09:59Z → 01:59, 10:00Z → 03:00** (nhảy mất 02h);
**01/11 08:59Z → 01:59, 09:00Z → 01:00** (01h lặp lại);
cùng nhãn dân sự không thể tráo hai UTC instants. Không suy giờ tốt.
**CI tổng hợp, GitHub Actions, deploy = NOT_RUN**; chỉ nghiệm thu
khi reviewer đối chiếu cây cuối và phép kiểm cục bộ PASS.

**Integration noninterference:** cùng test A3 dùng UTC instant thật để
xác thực Q32 source-only và kiểm output công khai của
`XemNgayService` trước/sau **không đổi (1/1 PASS)**. Chưa có phép
mở API chọn giờ hoặc gắn nhãn nguồn Q32 vào kết luận cuối.

**Final A3 related regression:** 8 spec **53/53 PASS** +
noninterference riêng **1/1 PASS**; các case IANA, DST và
60/60 / 720/720 đều thuộc test này. CI chưa bật/chạy.
