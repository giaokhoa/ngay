# A1 / Issue #440 — M2–M4 cụm nguồn Thổ Vượng/Mẫu Thương (02/12/2026)

**Scope:** PR #445, chỉ các file A1; không sửa shared kernel, không thêm engine Dụng sự và không bật CI. Trạng thái chứng thư: **VERIFIED_SUBSET** cho bảng chi theo mùa Q5 và phép **phủ định cần thiết** của Mẫu Thương; **SOURCE_ONLY / BLOCKED_SOURCE_BOUNDARY** cho 15 Kị `土王用事後`, mọi phép Nghi Mẫu Thương dương tính và ngày giao tiết. Chưa phải `PRODUCTION_WIRED` hoặc phán Nên/Kị cả ngày.

## M2 — bốn Nghi Mẫu Thương, nguồn Việt/Hán và scope

**Nguồn định nghĩa chung**: Việt Tập I in415–416/PDF422–423, Hán Q5 WYG_005-26b..27a, phiên bản Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA Q5 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`. Hai câu **`如遇土王後則以巳午為之`** và **`春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午`** ghi rõ bảng mùa và nhánh thay thế `巳午`, nhưng **không** ghi ngày đầu `後`.

| Nguồn Q11 | Việc / nguyên Hán       | Việt Tập I in/PDF | Hán tờ           | Loại                                                            |
| --------- | ----------------------- | ----------------- | ---------------- | --------------------------------------------------------------- |
| §53       | Nạp tài `納財`          | 857–858 / 864–865 | WYG_011-20b..21a | **`宜母倉`**                                                    |
| §68       | Trồng trọt `栽種`       | 861 / 868         | WYG_011-24a      | **`宜母倉`** cùng **`忌…土王用事後`**; hai mệnh đề phải độc lập |
| §69       | Chăn thả `牧養`         | 861 / 868         | WYG_011-24b      | **`宜母倉`**                                                    |
| §70       | Nhận/nạp gia súc `納畜` | 861–862 / 868–869 | WYG_011-25a      | **`宜母倉`**                                                    |

**Bảng literal Q5**: Xuân → Hợi/Tý (`春亥子`), Hạ → Dần/Mão (`夏寅卯`), Thu → Thìn/Tuất/Sửu/Mùi (`秋辰戌丑未`), Đông → Thân/Dậu (`冬申酉`); nhánh `土王後` → Tị/Ngọ (`巳午`). Trên ngày **không** đổi Chi tháng theo giao Jie, chỉ có thể chứng _không thuộc Mẫu Thương_ khi Chi ngày **ngoài cả** tập mùa và Tị/Ngọ. Đây là kết quả **`KHONG_KHOP_DIEU_KIEN` cho đúng một mệnh đề Nghi**, không là Kị, không phải kết luận ngày xấu. Ngày thuộc tập mùa hay Tị/Ngọ vẫn **`CHUA_DU_CHUNG_CU`** cho toàn Mẫu Thương khi mốc `後` chưa được chứng. Tọa độ nhánh theo mùa riêng có thể `KHOP` hoặc `KHONG_KHOP`, không được biến nó thành `宜母倉` TRUE.

**Dị bản giữ nguyên**: Q10 Hán WYG_010-11a `土王後之己午日`; Q28 đầu tháng Hán WYG_027-2a `己午`, khác Q5 `巳午` và ba ghi chú Q22/25/31 `巳午`. Việt tháng 9 và 12 **không in** dòng Mẫu Thương; Việt Q10 đọc Tị/Ngọ. Chưa có phép sửa nguồn `己` thành `巳` tự động.

**Bốn header tháng (chỉ chứng chữ)**:

| Tháng tiết khí | Việt Tập II  | Hán ghi chú                                       | Tình trạng                       |
| -------------- | ------------ | ------------------------------------------------- | -------------------------------- |
| Tháng 3 / Thìn | in367/PDF368 | Q22 WYG_021-2b `土王用事後忌修造動土巳午日添母倉` | Hai bản có câu bổ sung           |
| Tháng 6 / Mùi  | in451/PDF453 | Q25 WYG_024-2b `土王用事後忌修造動土巳午日添母倉` | Hai bản có câu bổ sung           |
| Tháng 9 / Tuất | in535/PDF538 | Q28 WYG_027-2a `土王用事後忌修造動土己午日添母倉` | Việt lược Mẫu Thương; Hán `己午` |
| Tháng 12 / Sửu | in622/PDF625 | Q31 WYG_030-2b `土王用事後忌修造動土巳午日添母倉` | Việt lược Mẫu Thương             |

**Vắng note ở tám tháng còn lại** không đủ phép kết luận Q11 Kị FALSE; ngày giao Jie không được gắn note theo duy nhất Chi tháng giữa trưa. Note đầu tháng **không phải ngày/giờ mốc**, không phát Kị hoặc Nghi.

## M3 — ma trận trạng thái theo nguồn (chứ không dùng output implementation làm expected)

Ký hiệu `L` là ngày dân sự chứa một tiết Lập, `S=L−18` chỉ theo convention Q1. Bảng expected từ sách có 18 ngày Q1 (khoảng `[S,L)`) nhưng **chưa xác định ngày đầu cho `土王用事後`**:

| Vị trí trong ma trận    | Q1 đang Thổ Vượng | Mốc Q5 `土王後` | Q11 `土王用事後`  | Nghi Q5 `母倉`                                         |
| ----------------------- | ----------------- | --------------- | ----------------- | ------------------------------------------------------ |
| `L−19`                  | FALSE             | UNKNOWN         | UNKNOWN cho 15 Ji | FALSE nếu Chi ngoài cả hai tập nguồn; khác thì UNKNOWN |
| `L−18` (ngày đầu)       | TRUE              | UNKNOWN         | UNKNOWN           | như trên                                               |
| `L−17` (ngày trong)     | TRUE              | UNKNOWN         | UNKNOWN           | như trên                                               |
| `L−1` (ngày cuối)       | TRUE              | UNKNOWN         | UNKNOWN           | như trên                                               |
| `L` (ngày Lập/giao Jie) | FALSE             | UNKNOWN         | UNKNOWN           | UNKNOWN cả ngày                                        |
| `L+1` (ngoài kỳ)        | FALSE             | UNKNOWN         | UNKNOWN           | chỉ FALSE ngoài cả hai tập                             |

Thử nghiệm thực tế gồm bốn Lập × ba IANA (`Asia/Ho_Chi_Minh`, `Asia/Shanghai`, `America/Los_Angeles`) × sáu offset × hai năm **2026, 2028 (năm nhuận)** = **144 ngày, 2.160 Kị UNKNOWN và 576 mệnh đề Nghi** (không ghi Nghi TRUE). Mọi chứng thư do **một** `lapBoChungCuNguonQ10Q11TheoNgay` sinh, không gọi factor lần hai.

**Cặp ngày đối chứng tập Chi mùa đông (kiểm riêng trên calendar chung, không là oracle hậu Thổ Vượng):** 29/11/2026 có Chi **Mùi** ngoài cả `冬申酉` và `土王後巳午` → bốn Nghi `母倉` đều **`KHONG_KHOP_DIEU_KIEN`**. 30/11/2026 có Chi **Thân**, nằm trong `冬申酉`: tọa độ nhánh mùa `KHOP_DIEU_KIEN`, **nhưng** bốn Nghi nguyên thư vẫn `CHUA_DU_CHUNG_CU` vì điều kiện `土王後` chưa được chứng minh. Cả hai ngày không giao Jie đổi tháng, và 15 Kị `土王用事後` vẫn UNKNOWN. Đây là cặp so sánh **mệnh đề mùa Q5 đã có phép nguồn**, không phải cặp ô _ngày Thổ Vượng_ từ nguyên thư, vì chưa tìm được ô ấy. Trên §68, chứng thư đồng thời chứa một `母倉` Nghi và một `土王用事後` Kị riêng biệt.

**§56 `開渠穿井` và §58 `補垣塞穴`**: §56 sau câu Kị còn `壬日止忌開渠` / `卯日止忌穿井`, tách hai phép xét Can/Chi **theo đúng công việc con**, nối Q10 PC08 Hán WYG_010-74a (chữ `夘` trong Q10, `卯` trong Q11). Hai phép Can/Chi này có TRUE/FALSE độc lập nếu đã biết Can Chi ngày, nhưng **không** giải `土王用事後` hoặc tự phát Kị. §58 có `止忌補垣`: chỉ Kị vá tường, **không** tự Kị lấp hố; không biến vắng Kị thành Nghi hay kết luận ngày.

## M4 — typed proof sử dụng được từ kernel hiện tại

Code mới: `apps/api/src/evaluation/a1-temporal-cluster-source-proof.ts` và focused spec `a1-temporal-cluster-source-proof.spec.ts`. Input duy nhất của `lapChungCuCumThoVuongMauThuongA1` là **`BoChungCuQ10Q11TheoNgay` gốc** từ kernel Q10/Q11, output một object typed gồm Q1, Q5, 15 Ji, 4 Yi, 4 header, §56, §58, phạm vi và không có verdict. Các test xác minh 1 factor pass và phép tra ngược dùng **cùng object/identity**, không đánh giá lại luật; so sánh **bốn bộ Chi nguồn chép độc lập**, chữ `母倉` và `土王用事後`, tờ/trang, giới hạn việc, chống sửa giả ngày/tháng/chữ nguồn.

**Integration gate:** typed projection là `SOURCE_ONLY / VERIFIED_SUBSET`, **chưa được gắn vào shared kernel, API/Web public hoặc bộ điều phối ngày** do issue yêu cầu phê duyệt integrator trước khi sửa file dùng chung. Mốc này là contract & regression có thể tích hợp, **không được quảng cáo `PRODUCTION_WIRED`**. Source kernel hiện hữu đã xử lý Q5 âm tính và vẫn duy trì Q10 0/31 full-day oracle. Khi người tích hợp cho phép, chỉ cần gọi typed projection từ **bundle chung đã có**, không thêm ngày-engine riêng.

## Blockers để đạt DoD / reviewer nghiệm thu

Mốc ngày `後` vẫn còn **không đủ chứng bản**, đặc biệt ngày `S`, `S+1`, `L` và thời điểm giao tiết. Không tự lựa một trong ba giả thuyết ở research `d4-a1-440-sau-tho-vuong-book-evidence.md`. Chưa có cặp ô ngày **độc lập từ nguyên thư** chứng minh lần đầu `後` có hiệu lực; các mẫu kiểm chỉ có Q1 interval và Q5 seasonal operand. 15 Kị không thể thăng TRUE/FALSE, 4 Nghi không thể thăng TRUE chỉ từ chữ Hán về mùa. Cần người tích hợp kiểm chứng code/contract, reviewer độc lập xem đúng hai chứng bản và chỉ sau các gate, merge PR mới đóng #440. **Không bật CI.**

## M4 bổ sung: hàm tra cứu ngược **thực sự**, không phải chỉ assertion trong test

`traChungCuCacNgayTheoMucA1(proofs, so)` nhận **một danh sách chứng thư A1 đã tính cho từng ngày** và số mục Q11 (thuộc 15 Kị hoặc 4 Nghi), trả về từng `DongChungCuMucTheoNgayA1` theo thứ tự ngày mà caller đã cấp. Nghịch đảo của `traChungCuMucTheoNgayA1`: `dong.ky`/`dong.nghi` giữ **cùng tham chiếu** với đối tượng ở `proof.cacKy`/`proof.cacNghiMauThuong`; `soLanTinhYeuToNgay=1` trên proof nguồn. Không gọi calendar, factor, original-day evaluator hoặc `DanhGiaNgayService` một lần thứ hai. Có chặn **danh sách rỗng, ID mục ngoài cụm, ngày trùng/đảo thứ tự, IANA khác, thay đổi trạng thái UNKNOWN, cấp Nghi/Kị giả và cờ kết luận ngày giả**. Không lọc các ngày UNKNOWN khỏi kết quả và không đặt `ngayCoChungCuKy` khi chỉ có văn bản.

**Kiểm thử độc lập M4**: 29 ngày liên tiếp tháng 11/2026 × bốn mục Nghi và sáu mục Kị, cùng một object theo cả hai chiều; tổng đúng 29 factor pass cho 29 nguồn ngày, **0** factor pass khi tra ngược. §68 trả đồng thời một Kị UNKNOWN và một Nghi (FALSE nguồn hoặc UNKNOWN) mà không nhập chúng thành phán ngày. Kiểm thử đảo thứ tự, trùng ngày, trộn `Asia/Ho_Chi_Minh` và `Asia/Shanghai`, thay một bản Nghi thành `KHOP_DIEU_KIEN`: đều phải throw.

**Hình ảnh nguyên bản Tập II đã kiểm lại trực tiếp**: Việt Tập II in367/PDF368 (Q22, tháng 3); in451/PDF453 (Q25, tháng 6); in535/PDF538 (Q28, tháng 9); in622/PDF625 (Q31, tháng Chạp). Bốn trang đều bắt đầu bằng **bảng can/kiến theo tháng** và ghi chú Nghi–Kị tháng; dòng “Sau Thổ vượng dụng sự: Kị tu tạo, động thổ” nằm **dưới** phần “Kị tu tạo, chọn đất”, không có tọa độ ô ngày Can Chi cụ thể. Đặc biệt hai bản Việt Q28/Q31 không có câu “Ngày Tị Ngọ thêm Mẫu Thương” dù Hán nguyên quyển có dòng `添母倉`. Đây là **kiểm chứng bằng ảnh nguyên thư**, chứ không phải một ngày oracle mới. Không dùng bảng tháng để mở 15 Kị `土王用事後`.

**Gate:** read-only A1 helper thực sự có test hai chiều, nhưng **chưa được dây vào shared kernel/public API** vì issue yêu cầu integrator phê duyệt trước khi sửa source/outcome chung. Kết quả nguồn vẫn `VERIFIED_SUBSET` M2–M4 và `BLOCKED_SOURCE_BOUNDARY` M1.
