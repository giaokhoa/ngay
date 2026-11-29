# D4 — **Một ngày, một lần tính thần sát** cho hai chiều nguồn Q10 và Q11

**Trạng thái:** kết quả chứng cứ **theo ngày thực**, ở lớp _research/source shadow_; không phải giải đầy đủ Phô chú hoặc kết luận ngày tốt.

## Vì sao cần gộp đúng tầng

Q10 `鋪註條例` của Hiệp Kỷ quy định thứ tự và ngoại lệ của chú lịch; Q11 `用事` cho các mục Dụng sự và tập Nên/Kị theo thần sát. Cùng một ngày đã có:

- Chứng cứ điều kiện Q10 từ ngày thực: `往亡` Q6 (PC15), `月厭` Q4 (PC16), Trực `開` theo Q4 (PC27). Các ngày giao tiết đổi Chi tháng được giữ UNKNOWN cả ngày.
- Chỉ mục Q11 đúng **73 section gốc**, hiện có chứng cứ **dương tính từng rule** Q5 `鳴吠/鳴吠對`, Q4 `月厭` và Q6 `往亡`. **38** section có crosswalk hiện tại, **35** chưa có rule/vertical, không được giả rằng 35 mục bị Kị hoặc không Nên.

Nếu để hai lối lấy chứng cứ tính thần sát bằng hai lần khác nhau hoặc lấy kết quả Q10 đã phô chú làm _raw_ Q11, sẽ có nguy cơ lệch thời điểm và **suy luận vòng**.

## Chỉ một entrypoint, không sinh thêm evaluator/API

Hàm `lapBoChungCuNguonQ10Q11TheoNgay(ngayDanSu, muiGio, lich, nguonYeuTo, nguonQuyTac)` trong `q10-q11-source-day-bundle.ts`:

1. Gọi **chính** `lapChungCuPhoChuQ10TuNgay`, giữ cùng bộ lịch, Chi tháng theo tiết, Chi ngày, Trực tại chính ngọ, và guard ngày giao tiết.
2. Bọc `TinhYeuToNgayService.tinh` bằng một collector **chỉ chấp nhận một lượt**; nhận đúng danh sách factor có nguồn được Q10 đã kiểm từ cùng ngày, **không tính lại** factor cho Q11.
3. Dùng các factor đó và Can Chi ngày từ cùng `TinhLichService` để chạy **một lần** `lapChiMucChungCuNguonQ11` theo đủ 73 heading. Q11 chỉ đọc raw rule/ref source; không lấy từ kết quả sau Q10.
4. Trả `{q10, q11, soLanTinhYeuToNgay: 1, phamVi}`; không trả `ngayTot`, `xepLoai`, `coNenGoc`, `chuKy`, tuổi/hướng và không sửa `calendar/date-selection` production.

Như vậy:

- **Ngày → việc**: đọc `q11.theoMuc`/`maMucCoNenChungCu` theo đúng thứ tự sách; đây chỉ là những mục có _chứng cứ Nên gốc từng rule_, **không** là danh sách việc nên làm cuối cùng.
- **Việc → ngày**: áp **cùng hàm này** trên nhiều ngày rồi lọc một `maMucNguon`; **không** phải ứng viên đã cân hết cát/hung.
- Q10 nhận `q10.nguCan` để sau này phô chú **khi** đã có đầu vào raw Q11 được khóa toàn diện cùng phép cân; chỉ mục Q11 **chưa** được bơm vào `DuKienPhoChuQ10[]` bằng cờ `daKhoaNguon=true`.

## Kiểm thử nguồn, sai lệch và giới hạn

8 tests mới trên ngày thực tháng 11/2026 và ba timezone tại Lập Xuân:

- spy xác minh **tính factor đúng một lần** cho cả Q10 và Q11.
- Có `月厭`: PC16 verified và witness Kị Q11 §72 cùng tồn tại, nhưng không sinh verdict/không tự áp cân.
- Có `往亡`: PC15 verified và witness Kị Q11 §64 cùng tồn tại; **không** dựng Nên nguồn Tuyên chính sự §12.
- Có `鳴吠`: witness Nên Q11 §71/72 theo bảng Q5.
- Chiều ngược §72 lấy đúng ngày _có chứng cứ_, không tự coi ngày thiếu chứng cứ là xấu.
- Giao tiết đổi Chi tháng: Q10 và Q11 đều **không** khẳng định chứng cứ tháng cho **cả ngày**.
- Ngày/múi giờ sai, factor table mismatch đều fail closed. Mục Q11 không có crosswalk vẫn không có dữ kiện giả.

**Ranh giới chưa được mở:** chưa giải đủ 73 nguồn Q11, chưa cân cát–hung Q10, các ngoại lệ `遇德猶忌` và quy định 31 khoản, các mệnh đề cần ngày âm/giờ/định hướng/tương chủ theo Q33/Q34. Đây là một nguồn chứng cứ theo sách, **không có cơ sở để public kết luận tốt/xấu**.

Xem [11 bảng Quyển 6 nạp qua cùng factor pass](d4-q11-q6-monthly-registry-witness.md),
[tra hai chiều dùng chung chính bundle](d4-q11-dual-source-views.md),
[cổng kiểm nhất quán Q10/Q11 trước khi trả bundle](d4-q10-q11-source-consistency-gate.md),
[Thổ Vượng trong cùng lịch/Q11 index](d4-q11-earth-reign-witness.md),
[ngày âm theo Sóc trong cùng bundle nguồn Q11](d4-q11-lunar-day-witness.md),
[Can Chi ngày làm raw rule Q11](d4-q11-day-stem-branch-witness.md),
[Thập nhị Trực gốc Q11](d4-q11-twelve-officer-witness.md),
[Q11 một chỉ mục](d4-q11-one-book-index.md),
[Nguyệt yếm / Vãng vong Q11](d4-q11-month-factor-witness.md),
[Nguyệt yếm Q10 ngày thực](d4-q10-pc16-real-day-evidence.md).
