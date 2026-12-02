# D8 — Mở lời dẫn sáu đẳng Q10 và hai ví dụ Chuyên Kị Hán gốc qua trang Tra cứu

**02/12/2026. Công khai chứng cứ sách đã ghim, không mở API phân đẳng ngày/giờ. Q10 vẫn 0/31 oracle full-day #388.**

## Nguồn và ranh giới

- Hán gốc `KR3g0051_010.txt`, SHA256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`; **WYG_010-33b..34a**: đúng lời dẫn `除建破等日條例簡易及專忌之日無庸分别外餘分為六等`, tiếp đúng 6 đẳng `其上、上次、中等、中次、其下、最下`. Đây là **lời bình về cách phân biệt**; không có công thức gán ngày thực vào một đẳng.
- Hán cùng Q10 **WYG_010-27a** `又為土府專忌...` nêu 15 cụm việc xây dựng, và **WYG_010-37b** `又為血支專忌針刺` nêu riêng châm cứu. Hai ví dụ chưa phải toàn bộ Chuyên Kị trong 36 quyển; không suy một Kị chung.
- Bản Việt Tập I Lời nói đầu chỉ là tổng luận; không gán nhầm thành bản dịch Việt có đối chiếu từng chữ của folio Hán 33b..34a. Sai khác bản Việt–Hán Q10 PC23/PC30/PC31 vẫn giữ trong chức năng tra 31 khoản hiện có.

## Thiết kế đúng một nguồn, không tạo calculator

- Đường công khai read-only `GET /book/volumes/10/six-grade-commentary` trả sáu nguyên câu Hán từ **cùng** hàm `lapChungCuSauDangNguonQ10` đã dùng trong hồ sơ PC01, cùng hai ví dụ Chuyên Kị mới ghim nguồn. Không nhận ngày, Can Chi, Đức, DOB, hướng hay công việc người dùng. Cờ `duocPhepPhoChu=false`, `duocKetLuanNgay=false` và trạng thái `CHUA_CO_ORACLE_XAC_DINH_MOT_TRONG_SAU_DANG` giữ nguyên.
- Client `layLoiDanSauDangQ10` kiểm đủ 6 đẳng đúng thứ tự Hán, 2 nguồn chuyên kị đúng folio, bất kỳ quyền ghi Kị/đánh giá ngày nào bị từ chối. Không nhận response đánh tráo phạm vi.
- Trang `/tra-cuu`, nhóm **Nghi Kị Quyển 10**, có mục mở riêng “Đọc sáu đẳng cát–hung và Chuyên Kị nguyên bản Hán” bên cạnh 31 khoản Phô chú. Chỉ khi người dùng bấm đọc mới gọi endpoint; có trạng thái tải/lỗi, văn Hán `lang=zh-Hant`, 6 câu thứ tự nguồn, 2 cụm chứng cứ riêng việc và cảnh báo cuối **Q10 0/31**.
- Không kéo theo đánh giá ngày, không nhân bản engine Q10/Q11, không dùng kiến thức ngoài sách, không đánh tráo “đọc được nguồn” với “đã chứng ngữ nghĩa điều lệ”.

## Kiểm thử / công bố

- SHA-256 đúng nguyên bản Q10 Hán, kiểm folio 27a/33b/34a/37b và nguyên toàn lời dẫn 6 đẳng, hai câu Chuyên Kị 15+1 cụm chữ.
- API controller read-only + HTTP Nest thật, so phản hồi với chứng thư nguồn PC01 chính thức, vẫn đọc riêng đúng khoản Q10 PC23 Hán-only, không gửi ngày/sinh.
- Web SSR có nhãn nguồn, không form ngày sinh hay công bố ngày tốt. Client thử payload giả có quyền ghi Kị, xóa một đẳng, giả danh nguồn, sửa tên việc, sai folio đều fail-closed.
- Nghiệm thu `pnpm run verify:local` trên HEAD sạch sẽ ghi riêng; Docker và GitHub Actions không phải chứng nhận nếu không chạy.

**Điều kiện xuất bản chưa thay đổi:** #388 vẫn 0/31 oracle cân cát–hung/ngoại lệ theo _ngày dân sự_, #377/#390/#395 thiếu chứng cứ nguyên thư; không một ngày tốt, ngày xấu, giờ hay hướng được cấp từ trang mới.
