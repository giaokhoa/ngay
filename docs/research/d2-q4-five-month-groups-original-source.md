# D2.2 — Quyển 4: 5 nhóm thần sát theo tháng, đồng vị không đồng nghĩa Nên/Kị

Ngày kiểm tra 30/11/2026. Hán nguồn `KR3g0051_004.txt`, SHA-256 `e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae` và Việt Tập I **trang in 347/353**. Không suy một ngày tốt/xấu từ định nghĩa tọa độ.

## Vị trí trong nguyên thư

- **Nguyệt Yếm (月厭)**: **WYG_004-47a** ghi “正月在戌逆行十二辰” — tháng Dần bắt đầu **Tuất**, sau đó nghịch hành từng Chi mỗi tháng. **Địa Hỏa (地火)**: **WYG_004-49a** độc lập ghi “地火者正月起戌逆行十二辰”; cùng vị trí với Nguyệt Yếm được tác giả nói rõ ở lời bàn. **Tên khác nhau, điều kiêng trong từng Dụng sự phải đọc riêng.**
- **Yếm Đối (厭對)**: **WYG_004-50b** ghi tháng giêng bắt đầu **Thìn** nghịch hành, nguồn còn có **Chiêu Diêu (招搖)** và điều kiện kị đi thuyền vượt sông nước. **Lục Nghi (六儀)** xuất hiện cùng nguồn tháng, nhưng **WYG_004-51a** nói rõ hai danh nghĩa cùng một vị trí lại trái nhau: Yếm Đối kị cưới, Lục Nghi có việc nên dùng. **WYG_004-51b** giữ rõ từng phạm vi. **Không** đồng nhất mã `YEM_DOI`, `LUC_NGHI`, `CHIEU_DIEU`.
- **WYG_004-2a** dùng cách ghi đồng vị `月厭(地火/)`, `厭對(六儀/)　(招搖/)`. Đây là **trục vị trí** chứ không phải phép suy tất cả chữ Nên/Kị có cùng semantics.

| Tháng tiết (địa Chi) | Nguyệt Yếm & Địa Hỏa | Yếm Đối, Lục Nghi & Chiêu Diêu |
| -------------------- | -------------------- | ------------------------------ |
| Dần                  | Tuất                 | Thìn                           |
| Mão                  | Dậu                  | Mão                            |
| Thìn                 | Thân                 | Dần                            |
| Tị                   | Mùi                  | Sửu                            |
| Ngọ                  | Ngọ                  | Tý                             |
| Mùi                  | Tị                   | Hợi                            |
| Thân                 | Thìn                 | Tuất                           |
| Dậu                  | Mão                  | Dậu                            |
| Tuất                 | Dần                  | Thân                           |
| Hợi                  | Sửu                  | Mùi                            |
| Tý                   | Tý                   | Ngọ                            |
| Sửu                  | Hợi                  | Tị                             |

## Mã nguồn và chống nhận sai

`CHUNG_BAN_5_THANG_Q4` chứa năm danh tính gốc Hán trên tờ đúng nguồn, tên Hán từng mã và trang Việt, kèm `duocPhepKetLuanNgay=false`. `kiemTraNamChungBanThangQ4` đối chiếu **tất cả 12 tháng của cả 5 mã** với bảng vector đã khóa **độc lập** khỏi `DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4`, kiểm đúng hai source ref Việt/Hán, chống tráo tháng–Chi, tên/nguồn/trang, trùng/thiếu mã. Năm danh tính cùng bảng nhưng không bị gộp thành một thần sát “tốt” hay “xấu”.

Test so **12 tháng × 60 Can Chi ngày × 5 mã = 3.600 đối chiếu** với **cùng** `TinhYeuToNgayService` đang chạy, thay vì viết một evaluator ngày khác; test trực tiếp các câu Hán đúng folio, tính đối xứng xung lục Chi và phản ví dụ đảo tên/đảo tháng. Cổng **trước Nest startup** và **`sourceRegistryRevision`** bao hàm cả năm chứng nguồn; đổi nguồn sẽ đổi SHA build.

**Giới hạn:** đây là oracle **tọa độ tháng–Chi** có nguồn, **không** là oracle đủ điều kiện cho một Dụng sự hoặc phép cân Q10; D4/Q10 full-day vẫn **0/31**. Tất cả ngày giao tiết đổi Chi tháng vẫn chưa được phép dùng factor tại giữa ngày để phán cả ngày. D2.2 còn **PARTIAL**. GitHub CI workflow vẫn tắt, PR #334 draft, chưa merge.
