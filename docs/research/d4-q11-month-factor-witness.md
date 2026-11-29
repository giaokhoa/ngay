# D4 — Chứng cứ **Kị gốc Q11** từ Nguyệt yếm Q4 và Vãng vong Q6 trên ngày thực

**Phạm vi:** source-positive từng rule, read-only, không chấm ngày, không xóa Kị sau phép cân Q10 và không tự suy rằng thiếu witness tức là không Kị.

## Nguồn sách và phụ thuộc đúng lớp

- **Hán Q11**, các mục riêng `§71 破土`, `§72 安葬`, `§73 啓攢` đều có `月厭` trong các thần sát Kị; bản Việt T1 p862 và Hán WYG_011-25a–26a được gắn source ref trong các rule Q11.
- **Q11 §64 捕捉** Kị `往亡`; bản Việt T1 p860 và Hán WYG_011-23b đã được ghi trong bộ rule cũ.
- Vị trí thần sát theo nguồn: **Q4 `月厭`** Việt T1 p347 + Hán Q4, và **Q6 `往亡`** Việt T1 p550 + Hán Q6, đều có bảng Chi tháng × Chi ngày đã kiểm trong repo.
- **Q10 PC16** có Kị Nguyệt yếm cho việc Hành hạnh/Thượng quan, nhưng **không được hồi tố điều bổ sung Q10 thành câu chữ của Việt Q11**. Đặc biệt Q11 §19 xuất hành có mâu thuẫn nguồn Hán–Việt về `月厭`; thuật toán này từ chối chuyển rule `XUAT_HANH_Q10_KY_NGUYET_YEM` thành chứng cứ _Q11 gốc_.

## Một verifier thần sát nguồn Q4/Q6, dùng cho cả Q10 và Q11

Chuyển helper `kiemTraYeuToTheoChiThangDaKhoa` từ file adapter Q10 sang module **trung lập** `factors/monthly-source-proof.ts`. Hai tầng được dùng cùng phép kiểm:

1. Định danh sao cụ thể (không gộp `地火` với `月厭`).
2. Vị trí có/không theo bảng nguồn 12×12 **đúng Chi tháng tiết khí** và Chi ngày.
3. Thần sát hiện diện do `TinhYeuToNgayService.tinh` trả phải đồng nhất với bảng. Sai, trùng → throw; thiếu source verified → không cấp proof.
4. Hán và Việt ref đúng Quyển 4/6 + tên gốc, đều đã xác minh.
5. Source rule của Dụng sự **phải thuộc đúng Q11**, có nguồn Hán–Việt nguyên tên section; không chấp nhận rule đã bổ sung từ Q10.

`layChungCuTungRuleNguonQ11` và chỉ mục 73 mục
`lapChiMucChungCuNguonQ11` nay có tham số tùy chọn
`ChungCuChiThangQ11` chứa:

- `chiThangTheoTiet`, phải lấy từ **cùng** bộ tính lịch đang có.
- `tietKhiDoiChiThangTrongNgay`; **nếu không rỗng**:
  không gắn **Kị nguồn theo tháng cho _cả ngày_**
  chỉ từ vị trí giữa ngày; giữ thiếu phương pháp.

Không cấp ngữ cảnh tháng thì bộ raw-Q11 vẫn hoạt động
an toàn ở phạm vi Q5 fixed Can Chi, **không tự chạy** Q4/Q6.
Điều này giữ đúng ranh giới nguồn của từng loại thần sát
và tránh làm mọi chứng cứ phụ thuộc vào một giả định ngầm.

## Kiểm thử và giới hạn

**8 synthetic/source-backed real-date tests** ở
`q11-month-factor-witness.spec.ts`:

- Trên ngày thực có Nguyệt yếm tháng 11/2026: raw Kị
  ở **§71/72/73** nếu nguồn Q11 khớp.
- Ngày Vãng vong: raw Kị **§64 捕捉**.
- Không có context tháng → không sinh Kị Q4/Q6;
  Q5 Ô phệ/đối vẫn giữ được witness như cũ.
- Ngày Lập Xuân 2026 ở **3 timezone**: không khẳng định
  Kị theo tháng của cả ngày.
- Factor đúng tên nhưng sai bảng Q4, duplicated, nguồn
  chưa xác minh → fail closed.
- Rule bổ sung nguồn Q10 của xuất hành **không** bị mạo
  danh Q11 native, bất biến đầu vào.

**Chưa có:** oracle đầy đủ 73 mục gồm các rule hỗn hợp,
mệnh đề kết hợp, cân cát–hung Q10, ngoại lệ Kị chuyên biệt
và Q33/Q34 khi thật sự xét người/hướng. `coKyGoc` có thể
được **khẳng định ở mức từng rule**, nhưng **không**
được từ đây tự dựng một row `DuKienPhoChuQ10` đã cân.
Không bật production `calendar/date-selection`.

Xem [11 bảng Quyển 6 qua cùng registry nguồn đã có oracle](d4-q11-q6-monthly-registry-witness.md),
[bundle theo ngày Q10/Q11 không tính lại thần sát](d4-q10-q11-one-day-source-bundle.md),
[một chỉ mục 73 mục Q11](d4-q11-one-book-index.md),
[raw witness Q11](d4-q11-native-positive-witness.md),
[Nguyệt yếm ngày thực Q10](d4-q10-pc16-real-day-evidence.md),
[Vãng vong ngày thực Q10](d4-q10-pc15-real-day-evidence.md).
