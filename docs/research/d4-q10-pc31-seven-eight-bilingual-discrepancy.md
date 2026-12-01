# Q10 Phô chú PC31: bản Việt **7** cặp, bản Hán **8** cặp tháng–Can Chi

**Đọc trực tiếp hai ảnh scan Việt Tập I in trang 837/PDF844 và 838/PDF845, đối chiếu Hán Quyển 10 WYG_010-77a; ngày 01/12/2026.** Đây là sai khác **nguyên văn ở nguồn**, không phải quy tắc mới hay sai số tính lịch.

## Hai bản có gì, không sửa ngầm

- **Hán Q10 WYG_010-77a**, kho `KR3g0051_010.txt` SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5` có nguyên văn: `二月甲戌四月丙申六月甲子七月戊申八月庚辰九月辛夘十月甲子十二月甲子徳合與赦願所㑹之辰諸事不忌`. Đây là **8 cặp**, có `七月戊申` (tháng bảy Mậu Thân); giữ nguyên tự dạng `辛夘` của archive, không đổi sang `卯` trong trích dẫn.
- **Việt Tập I trang in 837/PDF844** in nguyên đoạn cuối: “Tháng hai: Giáp tuất, tháng tư: Bính thân, tháng sáu: Giáp tý, tháng tám: Canh thìn, tháng chín: Tân mão, tháng mười: Giáp tý, tháng chạp: Giáp tý, Đức hợp cùng với thời của Xá, Nguyện hội, mọi việc không kị.” Đây là **7 cặp**, chuyển trực tiếp từ tháng **sáu** sang **tám**, _không có tháng bảy Mậu Thân_. Trang in 838/PDF845 đã sang mục **GỢI Ý**, không tiếp tục cặp này.

| Tháng/cặp Hán  | Bản Hán WYG_010-77a | Bản Việt p837          |
| -------------- | ------------------- | ---------------------- |
| Hai / 甲戌     | `二月甲戌`          | “Tháng hai: Giáp tuất” |
| Tư / 丙申      | `四月丙申`          | “tháng tư: Bính thân”  |
| Sáu / 甲子     | `六月甲子`          | “tháng sáu: Giáp tý”   |
| **Bảy / 戊申** | **`七月戊申`**      | **KHÔNG IN**           |
| Tám / 庚辰     | `八月庚辰`          | “tháng tám: Canh thìn” |
| Chín / 辛夘    | `九月辛夘`          | “tháng chín: Tân mão”  |
| Mười / 甲子    | `十月甲子`          | “tháng mười: Giáp tý”  |
| Chạp / 甲子    | `十二月甲子`        | “tháng chạp: Giáp tý”  |

Không kết luận bản nào “sai”; bảo tồn chứng bản riêng, ghi `Q10_PHO_CHU_PC31_VIET_THIEU_THANG_BAY_MAU_THAN` như **VIET_HAN_NOI_DUNG**, không đánh tráo thành biến thể Can/Chi hay tháng nhuận.

## Cổng chặn sản phẩm

- Registry source Q10 khoản 31 có cả **hai nguồn định vị**, nhưng `trangThai:'BI_CHAN_NGUON'`, ID sai khác và lý do rõ. Khoản 23 bị lược **cả câu** trong bản Việt là sai khác **khác loại phạm vi**, vẫn chỉ có nguồn Hán và chặn riêng; không đồng nhất PC31 với PC23.
- Endpoint `/book/volumes/10/original-clauses?maKhoan=Q10:PHO_CHU_31` trả Hán nguyên văn cùng `tinhTrangBanViet:'BI_LUOC_CAP_THANG_BAY_PC31'`, **7/8**, trang khảo sát 837–838/PDF844–845, chữ thiếu `七月戊申`, `duocPhepPhoChu:false`, `duocKetLuanNgay:false`. Client Web kiểm **chính xác toàn bộ chứng thư**; giả số cặp, thêm một cặp tiếng Việt, sửa anchor/chữ Hán hoặc đổi cờ cho phép đều bị từ chối. UI nêu cụ thể “Việt thiếu tháng bảy”, không hiển thị bừa cả tám như lời dịch của sách Việt.
- Hai phép nhìn theo ngày chỉ trả `(a)` những cặp **theo Hán** và `(b)` cặp **có trong cả hai bản**. Cặp tháng bảy Mậu Thân có thể xuất hiện trong nhóm `(a)` nhưng bị loại rõ khỏi `(b)`. **Đây vẫn chỉ là chứng cứ chữ gốc**; lịch tháng âm tính theo HKO chưa khóa lịch nguyên thư, Đức Hợp/Xá/Nguyện chưa có oracle đồng hội; không cặp nào tự cho phép “mọi việc không Kị”.
- Bảo lưu Quyển 10 **0/31 khoản có oracle cân Nên/Kị toàn ngày**, không sửa các nguồn bản Hán, không tạo rule chọn ngày hoặc giờ, không cố giải sao xung đột bằng ý kiến ngoài sách.

## Kiểm thử độc lập

Bài `q10-pc31-seven-eight-bilingual-source.spec.ts` chép **7 dòng Việt** _độc lập_ từ ảnh scan đã xem và **8 đoạn Hán** từ original archive; khóa SHA Hán và nguyên câu `徳合與赦願所㑹之辰諸事不忌`, xác nhận sai khác chính xác **chỉ `七月戊申`**; kiểm nguồn public/registry, phép tra Can Chi ngày, và phép giả sửa ID sai khác / giả thêm tháng bảy. API test riêng khóa chứng thư PC31; Web test chống sửa dữ liệu HTTP và hiển thị cảnh báo. Không dùng OCR để tự sinh bảng hay dùng lịch bên ngoài để quyết định nội dung sách.

**Còn phải giải:** nguồn tháng âm của chính nguyên thư, ngữ pháp đồng hội ở Q10, thứ bậc phô chú cát–hung và 73 điều kiện Q11. D4/D5 vẫn PARTIAL; tài liệu nguồn không phải oracle kết luận.
