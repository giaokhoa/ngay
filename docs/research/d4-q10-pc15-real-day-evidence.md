# D4 — Chứng cứ Vãng vong **ngày thật** cho Q10 PC15 trong cùng ngữ cảnh lịch

**Nguồn khóa:** Hán Quyển 6 `往亡` (bảng 12 Chi tháng), bản Việt Tập I p.550, Hán Q10 `WYG_010-75a` khoản PC15 `凡宜宣政事之日遇往亡則改宣為布`. Q11 có mục nguồn `SECTION_12 宣政事` và nhãn chú được đổi `SECTION_13 布政事`.

## Kết nối đã làm

Mở rộng **cùng** `apps/api/src/evaluation/q10-calendar-evidence.ts`, không tạo evaluator chuyên biệt hay route riêng:

- `lapChungCuNgayKhaiPC27` vẫn lấy ngày dân sự, múi giờ, Chi tháng theo tiết, Can Chi ngày và Trực từ `TinhLichService`.
- `lapChungCuPhoChuQ10TuNgay` gọi chính **`TinhYeuToNgayService.tinh`**, chỉ lấy identity `MaYeuTo.VANG_VONG`. Các yếu tố khác dù được service tính không dùng làm chứng cứ này.
- Đối chiếu kết quả factor service với định nghĩa Quyển 6 `DINH_NGHIA_BLOCKER_CUOI_HOI_QUYEN_6` đã có oracle **12×12** trong `q6-wedding-blockers.spec.ts`. Sai lệch, yếu tố trùng: **throw**.
- Chỉ cho phép áp PC15 khi source refs `BAN_VIET` + `HAN_BAN` Quyển 6, tên Hán `往亡`, cùng `daXacMinh: true`, và nguồn fact khớp bảng. Nhờ đó không nhầm `Vãng vong` với **Khí Vãng vong** sau tiết khí (mục khác, chưa triển khai).
- Chứng cứ **không tạo `宜` nguồn**. Kernel chung vẫn kiểm trước rằng §12 đã có **Nên gốc, còn chú Nên** rồi mới xuất projection chữ §13.

## Các trạng thái giữ khác biệt

| Kết quả của ngày thực                                              | Chứng cứ PC15                 | Đầu vào kernel                                                      |
| ------------------------------------------------------------------ | ----------------------------- | ------------------------------------------------------------------- |
| Q6 có Vãng vong + hai nguồn đã xác minh, không giao tiết đổi tháng | `DA_XAC_MINH_VANG_VONG`       | `doiNhan: [{maKhoan: 'Q10:PHO_CHU_15', daKhoaVangVong: true}]`      |
| Q6 không có Vãng vong, không giao tiết                             | `DA_XAC_MINH_KHONG_VANG_VONG` | **Không có** trigger PC15                                           |
| Ngày giao tiết **đổi Chi tháng**                                   | `CHUA_XAC_MINH_GIAO_TIET`     | **Không có** trigger PC15, vì nhãn giữa ngày không đại diện cả ngày |
| Factor trùng/bảng không nhất quán                                  | Throw/fail closed             | **Không có** chứng cứ                                               |
| Source factor thiếu xác minh                                       | `CHUA_KHOA_NGUON_YEU_TO`      | **Không có** trigger PC15                                           |

Cùng object `NguCanPhoChuQ10` nay có thể chứa **chứng cứ ngày Khai PC27** và **Vãng vong PC15** cho **cùng một ngày dân sự**. Không có hai bộ luận ngày riêng. Không bắt buộc ngày sinh, hướng nhà hoặc sinh nhật.

## Kiểm thử và giới hạn

8 tests mới (`q10-pc15-real-factor-evidence.spec.ts`) dùng tháng 11/2026, ngày Vãng vong thật, ngày không Vãng vong, ba múi giờ vào ngày Lập Xuân, bảng source Quyển 6, nguồn giả/chưa khóa, trùng factor và lỗi đầu vào.

**Vẫn chỉ SHADOW:** Các Q11 source facts trong test PC15 được cấp bằng fixture tổng hợp; date/factor oracle không tự động suy ra `宜宣政事` của ngày ấy. Chưa giải full Q10/11 precedence, PC16 Nguyệt yếm, PC28 ngoại lệ Kị, và không thay các API production `calendar/date-selection`.

Xem [cùng factor service hiện cấp Nguyệt yếm PC16 có nguồn Q4](d4-q10-pc16-real-day-evidence.md),
[chứng cứ PC27 ngày thực](d4-q10-pc27-real-day-evidence.md), [Q10 PC15 projection](d4-q10-pc15-annotation-rename.md), [context Q10 dùng chung](d4-q10-single-context-contract.md).
