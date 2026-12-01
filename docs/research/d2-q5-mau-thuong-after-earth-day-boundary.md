# D2.2/D4 — Mẫu Thương Q5: “sau Thổ Vượng” khác phép tính legacy “đang Thổ Vượng”

**Ngày kiểm chứng:** 01/12/2026. **Tình trạng:** ĐÃ ĐỌC HAI CHỨNG BẢN / MỆNH ĐỀ NGÀY VẪN BLOCKED / Q10 0/31 full-day oracle.

## Nguồn gốc đã đọc trực tiếp

- **Việt canonical Tập I, Quyển 5, trang in 415–416 (PDF 422–423)**, mục **MẪU THƯƠNG**: đoạn “Thiên bảo lịch” dùng cụm **“Như gặp sau Thổ vượng, thì đó là Tị Ngọ”**. Đoạn “Lịch lệ” khép bảng bằng **“Sau Thổ vượng là Tị Ngọ”**; bốn mùa còn lại lần lượt Xuân **Hợi/Tý**, Hạ **Dần/Mão**, Thu **Thìn/Tuất/Sửu/Mùi**, Đông **Thân/Dậu**. Các tên và vị trí đều được đọc trực tiếp trên ảnh trang in, không OCR.
- **Hán pin Quyển 5, WYG_005-26b..27a**: `天寳歴曰母倉者五行當王所生者為母倉如遇土王後則以巳午為之` và `歴例曰春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午`. Archive `KR3g0051_005.txt`, revision `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA-256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`.
- **Hán Quyển 10 (source phụ trợ), WYG_010-11a** còn bàn sự mạnh yếu của ngày Mẫu Thương quanh `土王後`; transcript ở đây in **`己午`**, trong khi Q5 in **`巳午`**. Đây là _một dấu hiệu phiên chép cần rà ảnh Hán độc lập_, không được sửa im lặng hoặc nhận dạng `己午` thành hai ngày Can-Chi hợp lệ.

**Thêm chứng bản Q1 chính trang nguồn (đã xem ảnh PDF):** Tập I, Quyển 1, mục **“NGŨ HÀNH DỤNG SỰ”**, trang **in 83 / PDF 84**. Đoạn \`Lịch lệ\` ghi bốn Lập cho Mộc/Hỏa/Kim/Thủy và **“Thổ ở trước bốn vị trí đó, mỗi chỗ vượng mười tám ngày”**. Đây là chứng cứ **độ dài và vị trí kỳ Thổ Vượng**, không có câu đồng nhất hóa chữ “Sau” của Q5 với toàn bộ 18 ngày.

## Hai lớp nghĩa KHÔNG được đánh đồng

1. **Sự thật cấu trúc ngày Q1 (đã có hợp đồng lịch):** bốn khoảng Thổ Vượng, mỗi khoảng 18 **ngày dân sự** trước Lập Xuân/Hạ/Thu/Đông theo ADR 0006. `dangThoVuong=true` cho toàn khoảng **[ngày mở đầu, ngày Lập)**; đây là một **quy ước lịch pháp của dự án**, không phải phép chứng nguyên bản rằng “sau” bắt đầu ngay từ phần tử thứ nhất.
2. **Mệnh đề Q5 về Mẫu Thương:** nguồn gốc dùng chữ **`後` (“sau”)**, không dùng `中` (“trong”). **Tập chi Tị/Ngọ rõ**, nhưng **ngày đầu của phép đổi tập** chưa được hai câu nguồn xác nhận độc lập theo độ phân giải ngày dân sự/timezone. Phép legacy hiện thay set khi `dangThoVuong=true`; đặc biệt ngày mở đầu 18 ngày là một **điểm có khả năng khác nghĩa**. Không có phép cân/cách ghi Phô chú Q10 đầy đủ, do đó **không mở dù chỉ một Nghi của Q11 từ factor legacy**.
3. **Không suy ngược:** chưa thể kết luận “hôm đó không phải Mẫu Thương” khi source đang UNKNOWN; `false` của mã nguồn legacy không phải một mệnh đề Kị của Q11.

## Đã biến điểm nghẽn thành chứng cứ kiểm thử được

- `apps/api/src/factors/q5-mau-thuong-after-earth-source.ts` định danh câu nguồn Việt/Hán, đúng **4 mùa + Tị/Ngọ**, và scope của **4 mục Q11 §§53/68/69/70** đang chặn. `kiemTraNguonMauThuongQ5` kiểm nguồn, chữ gốc, trang, SHA pin, set chi và policy cấm phát hành; cổng **Nest startup D1.7** chạy proof; `sourceRegistryRevision` hash toàn dữ liệu nguồn này với **1 mệnh đề ranh ngày bị chặn / 0 oracle ngày**.
- `xetRanhSauThoVuongNguonQ5` dùng **duy nhất** `TinhThoVuongService` hiện có để phân biệt **ngày trước**, **ngày đầu**, **ngày đã qua đầu nhưng chưa tới Lập**, **ngày Lập**, **ngoài khoảng**. Mọi đầu ra đều `ketQuaMenhDeMauThuong=CHUA_DU_CHUNG_CU`, `duocPhepGhiNhanNhanToQ11=false`, `duocPhepKetLuanNgay=false`. Không tạo một bộ tính Thổ Vượng hoặc evaluator ngày khác.
- **Regression 2026:** đúng bốn khoảng `17/01–04/02`, `17/04–05/05`, `20/07–07/08`, `20/10–07/11` (ngày kết thúc exclusive) ở `Asia/Ho_Chi_Minh`; cùng mốc Lập Xuân ở `Asia/Shanghai` và chuyển ngày với `UTC`/`America/Los_Angeles`. Trong mọi trường hợp, `NGAY_DAU_18_NGAY` đã có flag DURING nhưng **chưa có chứng Q5 “sau”**.
- Test đọc và checksum toàn văn Hán pin ngay trong repo, giữ đúng chữ Hán, kiểm các vị trí ranh, và thử giả đổi `土王後` thành `土王中`, đổi trang/tập, phá set và nâng cờ oracle. `maternal-storehouse-definition.ts` chỉ sửa **ghi chú provenance gây hiểu nhầm**, không thay kết quả legacy.
- **Không có thay đổi** `TinhYeuToNgayService`, Q11 original compiler, API chọn ngày, thứ tự ưu tiên Q10, hay lọc ngày ứng viên. Nâng cờ oracle vẫn bị chặn dù 4 seasonal sets đã đọc đúng.

## Điều kiện tháo chặn

Phải đối chiếu **ảnh** ngày Thổ Vượng dụng sự và nhãn “後” ở ít nhất một Nguyệt biểu Q20–31 tại ranh mùa, kiểm thêm ngữ cảnh Q1 về ngày 18 trước Lập, đối chiếu trực tiếp hai bản Việt/Hán tại những hàng ngày liên quan, tìm fixtures **không suy từ chính implementation**, rồi cập nhật hợp đồng Q5/kiểm thử theo thứ tự roadmap. **Không suy chỉ từ chữ “sau”** rằng tất cả 18 ngày hoặc chỉ 17 ngày đã chắc chắn là nguồn đúng; chưa đạt gate D4, không gắn nhãn ngày tốt.

**D4/D8 public replay 01/12/2026:** [Một Q10/Q11 bundle trả ranh Q1/Q5 và nguyên nhân chưa đủ chứng cứ cho §§53/68/69/70, ngày→việc và việc→ngày cùng chứng cứ, có HTTP/web anti-tamper](d4-q5-after-earth-source-day-replay.md). Chỉ source explanation, không mở Yi/Ji.

**D4 CHỈ PHỦ ĐỊNH NGHI MẪU THƯƠNG KHI THIẾU CẢ HAI TẬP CHI (01/12/2026):** [Chứng bảng nguồn Q5 Xuân/Hạ/Thu/Đông cộng Tị/Ngọ khi `土王後`](d4-q11-q5-mau-thuong-union-necessary-negative.md). Dù **chưa biết ngày bắt đầu chữ “sau”**, riêng ngày có Chi **ngoài cả tập mùa lẫn Tị/Ngọ** và không giao Jie có thể chứng **KHONG_KHOP** cho một leaf `母倉` Q11; không bao giờ **KHOP**, không giải ranh Q5. Ví dụ 29/11/2026 (Chi Mùi, mùa Đông) bốn leaf nguồn §§53/68/69/70 đều không khớp, nhưng §68 còn Kị `土王用事後`. Q11 source-day-complete 52→55/73 trên ngày này, Q10 0/31.

**CHỨNG THƯ Q20–Q31 01/12/2026:** [12 Nguyệt biểu cùng sách, bốn dòng 土王用事後 ở tháng 3/6/9/12](d4-q20-q31-four-after-earth-month-headers-book-only.md). Đối chiếu ảnh Việt Tập II **in367/451/535/622** (PDF368/453/538/625). CẢNH BÁO sai khác: Hán **WYG_027-2a** tháng chín in **己午** (Can Kỷ) trong khi Việt **Tị Ngọ**, và Hán Q21/Q24/Q30 in **巳午**. Chứng thư làm rõ _đầu tháng có ghi chú_, chưa khóa ngày bắt đầu 土王後, không nâng Mẫu Thương Nghi hoặc 15 Kị Q11, Q10 vẫn 0/31.

**ĐÍNH CHÍNH KIỂM ẢNH VIỆT CHÍNH XÁC 01/12/2026:** Bốn trang Việt T2 chỉ có 2 dòng Mẫu Thương: **tháng 3 in367/PDF368 và tháng 6 in451/PDF453**. **Tháng 9 in535/PDF538 và tháng chạp in622/PDF625 chỉ in dòng Kị tu tạo/động thổ, HOÀN TOÀN KHÔNG CÓ DÒNG "Ngày Tị Ngọ thêm Mẫu thương"**; Hán WYG_027-2a/030-2b vẫn có 日添母倉. Riêng Hán tháng 9 có **己午**, ba Hán còn lại **巳午**. Cả trường Việt NULL và glyph Hán được giữ; không thể suy Mẫu Thương source-day. [Dossier đã sửa](d4-q20-q31-four-after-earth-month-headers-book-only.md).

**D2 CHỨNG THƯ ĐỘC LẬP TẠI BOOT (PR #376 đã giải xung đột với main, 01/12/2026):** [Bốn ghi chú gốc Q20–31 trong startup source registry](d2-q20-q31-four-after-earth-month-headings.md), chép Hán/Viet tháng 3/6/9/Chạp chính xác, tháng 9/Chạp **Việt thiếu hẳn dòng Mẫu Thương**, và Hán tháng 9 **己午** khác 巳午. Đảm bảo các trường quyền nguồn/Ngày đều FALSE. `土王用事後` **vẫn UNKNOWN**, không tự chọn ranh ngày.
