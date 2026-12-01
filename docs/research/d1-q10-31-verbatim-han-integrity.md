# D1/D4/D8 — Quyển 10: khóa nguyên văn Hán **31 khoản Phô chú**, không giả có 31 oracle

**Phạm vi:** nguồn gốc nguyên văn **鋪註條例** WYG Quyển 10, không phải bộ cân Nghi Kị đã chạy. Tách **chữ nguồn** khỏi **ngữ nghĩa** và **kết luận ngày**.

## Nguồn và kiểm tra tái lập

- Bản Hán WYG/Kanripo cố định commit `8b5522eb0299afbd575f1cb556e972c71c40c42a`, tệp `KR3g0051_010.txt`, **SHA-256 `48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`**, nguyên byte tại `apps/api/src/sources/source-archive/KR3g0051_010.txt`. Không biên tập tệp nguồn để làm đẹp format.
- **30 khoản** mở bằng `凡` và **khoản 31** kết mở `二月甲戌`; chạy bộ kiểm nguồn độc lập trên chính tệp lưu, đối chiếu **từng chữ và trang WYG** với 31 `DIEU_LE_PHO_CHU_Q10` trong `hiep-ky-q10-pho-chu.ts`. Tính đến lần chốt này, **31/31 đoạn Hán khớp chữ**, bao gồm khoản xuyên trang 18 và 21, phần 31 ngoại lệ `諸事不忌`.
- Bản Việt canonical **Tập I trang in 835–837 / PDF 842–844**: dùng để đối chiếu vị trí và các mệnh đề có; **khoản 23 Hán WYG_010-76a (開倉庫出貨財, 專忌) bị lược** trong bản Việt trang 837. `trangVietDinhVi` của PC23 khi công khai luôn `null`, không lấy “trang 837 kề bên” làm mệnh đề Việt được xác minh. Xem [sai khác đã khóa](d1-q10-pc23-vietnamese-omission.md).
- Giữ nguyên `遇徳猶忌` khi cát thắng hoặc cát/hung cân; `如遇專忌之日則仍註忌` PC23; `止註所忌之事` khoản 18; `有宜安葬` khoản 25 khác với `不註忌`; `凡...` khoản 30 và đoạn riêng kết tháng/Can Chi khoản 31. Những dấu này là **ngôn ngữ nguồn của luật ưu tiên**, không phải câu chung có thể cộng điểm.

## Nối một luồng tra nguyên thư

- Dùng **một endpoint** `GET /book/volumes/10/original-clauses?maKhoan=Q10:PHO_CHU_XX` của controller sách, trả đúng khoản và trang Hán, định vị Việt (hoặc thiếu khoản 23), `duocPhepPhoChu=false`, `duocKetLuanNgay=false`. Không gửi rule nội bộ hay tự tính ngày.
- **01/12/2026:** endpoint trả thêm \`chiTietSaiKhac\` riêng PC23 lấy đúng registry sai khác, Hán WYG_010-76a và Việt Tập I in836–837/PDF843–844 chỉ là mốc khảo sát; 30 khoản khác \`null\`. [Chi tiết replay và cổng web chống giả bản dịch](d1-q10-pc23-vietnamese-omission.md). Vẫn không tạo nguyên văn Việt PC23 hay kết luận ngày.
- Một form trong nhóm sách **Nghi kị Q10** trên `/tra-cuu` để đọc **nguyên chữ Hán**; đặc biệt PC23 hiện thông báo thiếu câu Việt, không giả hai bản đã đối chiếu. Form Quyển 11 vẫn riêng biệt trong nhóm **Dụng sự Q11**, đọc 73 mệnh đề.
- API/client có cổng fail-closed kiểm đúng ID 01–31, trang WYG, trạng thái bản Việt, câu mở đầu, không chấp nhận output giả đã phô chú/ngày tốt. Regression đảm bảo mọi quan hệ liên thông Q10 hiện vẫn `choPhepRuntime=false`.

**Liên thông đã chứng nhận mệnh đề nguồn, chưa phô chú:** [PC08 liên kết hai việc con §56 Q11 theo đúng nguyên văn Hán và cùng Can Chi, không mở thao tác lược chú Nên](d4-q10-pc08-q11-56-source-condition-link.md).

**Cổng thao tác Q10 không mượn ngoại lệ:** [Phân biệt PC25 `有宜安葬/有宜啟攢` với PC04/05 `遇徳猶忌`, và kiểm chữ từng thao tác source-SHADOW trước khi ghi trace](d4-q10-annotation-action-source-proof.md). Cùng một khoản Hán có thể cần nhiều điều kiện và ngoại lệ, không thể cộng Nên/Kị ngang nhau.

## Điều gì vẫn chưa hoàn tất

**31/31 chữ Hán khớp hoàn toàn ≠ 31/31 oracle luật cân.** `Q10` vẫn **0/31 khoản đủ oracle trên ngày thực**, còn các yêu cầu:

1. Theo nguyên văn từng khoản, dựng phép **trigger → operation → precedence → exception** dựa trên **cùng** canonical identity Q11; `凡宜`, `不註宜`, `不註忌`, `遇徳猶忌`, `專忌`, `有宜` không đồng nghĩa.
2. Đối chiếu câu Việt và Hán đến đúng phạm vi; PC23 bị lược không tự nâng thành phép được chứng nhận hai bản.
3. Phép cân cát-hung và ngoại lệ bằng oracle độc lập **ngày thực**; test xung đột, cân, cát thắng, override, sai khác liên mục, ngày giao tiết, thời gian/địa phương.
4. Chỉ khi toàn bộ Q11 ứng dụng tương ứng cũng đã có oracle nguyên văn và Q32–34 (khi cần) mới cấp verdict ngày.

Không xây 31 evaluator Q10, không xây thêm 73 evaluator Q11; dữ liệu nguồn tách khỏi kernel date selection. Xem [ma trận điều lệ](d1-q10-pho-chu-clause-matrix.md), [kiến trúc sách](../system-blueprint.md), [cổng Q10/Q11](d4-q10-q11-source-readiness-gate.md).
