# D1.7 — cổng kiểm tra nạp tri thức/rule của Hiệp Kỷ (bản đầu)

**Status:** STRUCTURAL GATE + CLAIM NEGATIVE POLICY TESTED / RUNTIME NOT INTEGRATED (2026-11-29)

## 1. Vấn đề

Đến D1.6 đã có:

- Một registry **36 quyển và hai chứng bản**.
- Q10 `鋪註條例`: **31 khoản Hán** đối chiếu Việt, 15 liên hệ
  Dụng sự **chưa được bật**.
- Q36 `辨訛`: **27 heading**, một mệnh đề cụ thể bị bác
  có source Việt/Hán.
- Q33 `相主`: hợp đồng nhập đúng vai trò, năm sinh; luồng
  chuyên sâu vẫn **blocked source**.

Các bảng như vậy chưa tự đảm bảo một developer không vô tình dùng
một đoạn đã định vị như một rule có oracle. Cần cổng _admission_
trước khi enable.

## 2. Code và tính chất của gate

`apps/api/src/sources/hiep-ky-rule-admission.ts`:

- `thamDinhRuleHiepKy(deXuat)`: kiểm ID nguồn đã tồn tại,
  nguồn bị chặn, claim Q36 bị bác, trạng thái
  `DA_TEST_ORACLE` và `maOracleTests` độc lập. Khi nguồn
  chưa đủ thì **không trả duocKichHoat=true**.
- Mục thuộc Q36 không thể làm nguồn duy nhất để khẳng định
  một ngày tốt/xấu; mệnh đề `THANG_DAI_LOI_HOP_HON`
  được chặn **dù** người viết rule đặt tên khác.
- `lapBaoCaoCauTrucHiepKy()`: một báo cáo của các registry
  cùng nhau: **36 quyển**, **23 partial/13 chưa implement**,
  **31 khoản Q10 đã định vị**, **0 liên hệ được phép runtime**,
  **27 heading Q36 đã định vị**; không tính một tổng % bịa ra.
- Validator liên kết `kiemTraCauTrucHiepKy`,
  `kiemTraMaTranPhoChuQ10`, `kiemTraDanhMucBienNguyQ36`;
  các lỗi xuất hiện qua test/CI thay vì lặng lẽ mất dữ liệu.

## 3. Những điều gate CHƯA làm

1. Chưa compiler executable rule hoặc orchestration hot path:
   hiện các source sections vẫn chỉ **research metadata**.
2. Chưa chứa **canonical 73 Q11 definitions** và schema
   `trigger`/ `precedence` của Q10, nên **không bật**
   clause Q10 nào chỉ vì Hán và Việt đã được trích đúng chữ.
3. Chưa gọi tự động từ `evaluation.service.ts` và
   chưa chuyển đổi toàn bộ 38 vertical cũ.
4. Q36 mới khóa một mệnh đề, không có quyền tuyên bố
   các mệnh đề khác đều đúng hoặc sai.
5. Không đọc file scan PDF trong production; chỉ pin nguồn
   và giữ references ở code/test.

## 4. Gate tiếp theo

- D1.3b: canonical Q11 IDs/aliases cùng operation, condition,
  precedence, exception và oracle độc lập; đưa từng nhóm
  Q10 PC vào `DA_TEST_ORACLE`.
- D1.7 tiếp: khi có rule compiler, bắt buộc gọi
  `thamDinhRuleHiepKy` cho mọi rule kích hoạt; mở rộng validation
  toàn bộ source refs.
- D2/D4: common evaluation kernel phải dùng cùng trace/contract
  cho phô chú lịch và tuyển ngày theo việc.
- D5: đổi UI chỉ khi không đánh tráo `CHUA_KET_LUAN`
  thành `KHONG_CHU`.

Dẫn: [D1 Q10 clause matrix](d1-q10-pho-chu-clause-matrix.md),
[D1 Q36](d1-q36-negative-evidence-guard.md),
[D1 context/outcome](d1-context-outcome-contract.md).
