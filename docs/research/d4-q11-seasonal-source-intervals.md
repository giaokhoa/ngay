# D4 — Chứng minh khoảng sau/trước tiết khí của §63/65/66, không suy Nên

**Trạng thái:** ĐÃ KHÓA NGUYÊN CHỮ HÁN + TRANG VIỆT VÀ RANH GIỚI THỜI GIAN THEO MÚI GIỜ; **CHƯA** biên dịch toàn bộ Nên/Kị của bất kỳ mục mới nào. Chưa nối ngày vào phô chú Quyển 10 hoặc UI chọn ngày.

**Cập nhật sau bước nguồn độc lập:** [chứng cứ ba khoảng đã được nối vào cùng bundle và API tra nguồn Q11, chỉ ở mức điều kiện thời gian](d4-q11-seasonal-bundle-integration.md); vẫn không phô chú hay chọn ngày. Phần cuối của tài liệu này giữ mô tả giới hạn ở thời điểm trước khi nối bundle.

## Vị trí và cách đọc hai chứng bản

Đã mở **trực tiếp ảnh scan Việt Tập I, trang in 860**, PDF page 867 của đúng file canonical user cung cấp. Đối chiếu Hán bản Kanripo WYG pin Q11:

| Mục gốc                       | Bản Việt T1, tr. 860                                          | Hán bản WYG_011 | Câu Nên nguyên văn           |
| ----------------------------- | ------------------------------------------------------------- | --------------- | ---------------------------- |
| §63 `伐木` — Chặt cây, đốn gỗ | Sau **Lập Đông**, trước **Lập Xuân**; ngày Nguy, Ngọ, Thân    | 23b             | `宜立冬後立春前危日午日申日` |
| §65 `畋獵` — Săn bắt          | Sau **Sương Giáng**, trước **Lập Xuân**; ngày Chấp, Nguy, Thu | 23b             | `宜霜降後立春前執日危日收日` |
| §66 `取魚` — Đánh bắt cá      | Sau **Vũ Thủy**, trước **Lập Hạ**; ngày Chấp, Nguy, Thu       | 24a             | `宜雨水後立夏前執日危日收日` |

Nội dung Kị và sự tương tác giữa các điều kiện ngày trong từng mục **chưa** được chứng nhận đầy đủ. Đây là ba **mệnh đề nguồn có khoảng thời gian**, không phải ba bộ chọn ngày mới.

## Ranh ngày và tính đúng theo lịch nguồn hiện có

`apps/api/src/evaluation/q11-seasonal-source-interval.ts` nhận **ngày dân sự, múi giờ IANA và calendar service đã có**; đọc exact Hán heading, `宜`, offsets của `KHOANG_TIET_KHI` từ grammar ledger, các token ngày theo trật tự chữ Hán. Không dùng “mùa Đông” suy từ tháng, hoặc nguồn ứng dụng lịch bên ngoài.

- Thời điểm bắt đầu/kết thúc lấy từ cùng `TinhLichService.tinhThoiDiemTietKhi` của hệ thống, giữ kết quả và ngày dân sự chuyển đổi trong múi giờ yêu cầu.
- Với §63/65, khoảng đi **qua năm dương lịch**: ví dụ cửa sổ bắt đầu năm 2025 và kết thúc tại Lập Xuân 2026, hoặc bắt đầu 2026 và kết thúc Lập Xuân 2027. Phải kiểm **hai cửa sổ kề** để không nhận tháng 1–2 là ngoài mùa.
- §66 giữ cả hai mốc trong cùng năm. Không nhầm **Vũ Thủy** (trung khí) với **Lập Xuân** (tiết đổi tháng).
- Ngày dân sự **trùng đúng ngày giao tiết của đầu hoặc cuối khoảng** trả `CHUA_DU_CHUNG_CU`, vì ngày có thể chia thành trước/sau thời điểm tiết khí. Các ngày hoàn toàn nằm giữa mốc trả `KHOP_DIEU_KIEN`, các ngày hoàn toàn ở ngoài trả `KHONG_KHOP_DIEU_KIEN`. Cả hai chỉ đánh giá **riêng khoảng thời gian**, không khẳng định Nên hoặc Kị.
- Biên năm 0001/9999 không đủ dữ kiện cửa sổ kề: **UNKNOWN**, không gán FALSE tùy tiện.

`ketQuaToanMenhDe='CHUA_DU_CHUNG_CU'`, `duocKetLuanNgay=false` **mọi trường hợp**. `cacNgayNguonHan` giữ `危日/午日/申日` hay `執日/危日/收日` theo nguyên văn nhưng chưa được hợp thành lời Nên. Cổng `q11-source-grammar-boundary.ts` cũ vẫn chặn raw Yi từ điều kiện ngày đứng sau khoảng nếu chưa có full seasonal oracle.

## Oracle/tests và phạm vi tích hợp

- Test exact ba section Hán, trang WYG, câu nguồn ở phía 宜, offset + cấu trúc các token ngày.
- Test ngày trong/ngoài cho ba khoảng, năm giao nhau, **365 ngày dân sự 2026** và dự đoán ranh giới từ hai mốc tiết khí independently of source field.
- Test **hai ngày ranh cho mỗi mục × ba múi giờ** (Việt Nam / Los Angeles / Auckland) và ngày trước/sau. Không nâng ngày ranh lên TRUE/FALSE bằng thời điểm giữa trưa.
- Test fail closed với lịch giả đảo thứ tự thời gian, ngày/múi giờ sai và năm ngoài cửa sổ nguồn.

**Quan trọng:** Đây là **source-only certified temporal operand**, **chưa nối vào `BoChungCuQ10Q11TheoNgay`, API hoặc product**, để tránh giả rằng mới khóa toàn bộ ba mục. Cần xác minh riêng phép phối hợp các token ngày, đúng nghĩa `後/前` với ranh từng ngày theo source, và toàn Q10/ngoại lệ rồi mới đề xuất admission vào cùng kernel. **5/73** mục đã đối chiếu đủ văn bản Việt–Hán từ trước và **4/73** mục kiểm đủ tất cả mệnh đề theo ngày ổn định **không đổi**. Q10 full day oracle vẫn **0/31**, không có lời khuyên chọn ngày.

Xem [cổng ngữ pháp](d4-q11-source-grammar-boundary.md), [câu ghép](d4-q11-compound-source-clauses.md), [sơ đồ hệ thống](../system-blueprint.md) và [quy tắc nguồn](../source-policy.md).
