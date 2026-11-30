# D4 — Q11 §61 平治道塗: Sửa sang đường sá; 1 Nghi, 5 Kị nguồn Hán

**Nguồn kiểm:** Việt Tập I trang in **859** (PDF p866), nhan đề **“SỬA SANG ĐƯỜNG SÁ”**; Hán Quyển 11 `KR3g0051_WYG_011-23a`, mục `平治道塗`. Đối chiếu cho đúng **1 Nghi và 5 Kị**, không thêm rule hay vertical production:

- **Nghi:** `宜平日` — Trực **Bình** theo Q4 Kiến trừ 12 trực.
- **Kị:** `忌土府月厭土符地囊土王用事後` — **Thổ Phủ 土府**, **Nguyệt Yếm 月厭**, **Thổ Phù 土符**, **Địa Nang 地囊**, **sau Thổ Vượng dụng sự 土王用事後**. Bản Việt p859 đồng thuận đúng năm tên.

## Đối chiếu phép kiểm độc lập

- **土府 Thổ Phủ**: Q4, **danh tính theo Trực** (`MaYeuTo.THO_PHU`) và nguồn riêng được kiểm theo CanChi tháng/trực; _không_ đồng nhất với Thổ Phù.
- **月厭 Nguyệt Yếm**: Q4, nguồn tính theo Chi tháng, không suy khi giao tiết đổi tháng.
- **土符 Thổ Phù**: Q6, thần sát theo **Chi ngày và Chi tháng** (`THO_PHU_TIN`), 12 tháng đối chiếu bảng nguồn. Không thay bằng Thổ Phủ.
- **地囊 Địa Nang**: Q6 theo **hai CanChi ngày / Chi tháng** trong **bảng đính chính của sách (按)**; bản truyền Lịch lệ có 23/48 chữ sai. Dùng chính phương pháp đã source-locked ở `q6-dianang-corrected-source-proof.ts`.
- **土王用事後 SAU Thổ Vượng**: KHÔNG phải 18 ngày **đang** Thổ Vượng trước bốn Lập trong Quyển 1. Source `WYG_011-23a` có chính chữ `後`; Q1 calendar chỉ chứng được bốn khoảng trước tiết Lập, không xác định cho §61 dấu mốc _sau_ một cách tương ứng cả ngày. **UNKNOWN mọi ngày**; không tự đảo `dangThoVuong` thành âm tính/phủ định.

Trên ngày không giao tiết, 1 Nghi Bình và **bốn Kị đầu** có thể kiểm true/false nhờ Q4/Q6; trên ngày dân sự giao tiết đổi Chi tháng chúng đều UNKNOWN. Kị thứ năm theo `後` chưa có nguồn-day oracle, nên §61 **không được coi đủ phép nguyên mục** ngay cả ngày ổn định. Q10 **0/31** full-day oracle, `duocKetLuanNgay=false`, không chọn ngày.

## Cổng chứng cứ và kiểm thử

Cùng một hợp đồng nguồn `Q11:SECTION_61` trong compiler chung `q11-original-section-closure.ts`, dùng lại `QUY_TAC_SUA_SANG_DUONG_SA` hiện có **6** rule. Bổ sung _loại biểu thức gốc_ `THO_VUONG` nhưng trả **CHUA_DU_CHUNG_CU**, tuyệt đối không dùng lịch Q1 DURING làm kết luận Q11 AFTER. Chỉ cho qua marker `SAU_THO_VUONG` chính xác của §61, còn marker các mục khác vẫn fail-closed. `q10-q11-source-consistency.ts` kiểm nguyên contract cùng một lần tính nguồn.

`q11-original-road-level-section-61.spec.ts` kiểm 720 tổ hợp tháng–CanChi, 365 ngày dân sự, 36 ngày đổi Chi tháng theo 3 IANA zones, 29 truy vấn hai chiều đúng một factor pass/ngày, và sửa giả provenance, gộp 土府/土符 hoặc nâng cấp kết luận. Giữ nguyên 765 legacy code rules.

**Sau merge (tiếp sau §33): 39/73** mục Quyển 11 được khóa đầy đủ văn bản, **16/73** đủ phép nguồn phổ quát ngày ổn định, **10** mục có điều kiện trong tám tháng. §61 không nâng nhóm đủ phép vì `土王用事後` UNKNOWN. Q10 0/31, chưa có phán ngày cát/hung.
