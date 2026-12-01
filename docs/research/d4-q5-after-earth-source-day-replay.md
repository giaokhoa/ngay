# D4/D8 — Mẫu Thương Q5: replay ranh “sau Thổ Vượng” tại reader Q11

**Ngày:** 01/12/2026. **Trạng thái:** source-only replay; D4 chưa đạt gate, tuyệt đối không cho kết luận ngày.

Nguồn đã đối chiếu trực tiếp: [Q5 “sau Thổ Vượng”](d2-q5-mau-thuong-after-earth-day-boundary.md), Việt Tập I trang in **415–416/PDF 422–423**, Hán Q5 **WYG_005-26b–27a**. Hai chứng bản cùng ghi **土王後** — “sau Thổ Vượng”; không có oracle độc lập nói rằng toàn bộ khoảng 18 ngày đang Thổ Vượng của Q1 đều ứng đúng mệnh đề này.

## Một kernel, không thêm thuật toán chọn ngày

- **BoChungCuQ10Q11TheoNgay.ranhMauThuongQ5** được tạo từ **chính các khoảng Q1 đã tính** trong bundle, không chạy thêm evaluator. Ghi ngày, đầu kỳ, ngày Lập, vùng ranh, Q1 đang Thổ Vượng, sau ngày mở đầu hay chưa, mã chặn Q5_MAU_THUONG_THO_VUONG_HAU_CHUA_KHOA và hai cờ phát hành **false**.
- **kiemTraTinhNhatQuanNguonQ10Q11** tái tính witness từ khoảng Q1 đang có; sai/giả ngày, vùng, ngày Lập, cờ nguồn, cờ phát hành hoặc xóa chứng cứ sẽ bị từ chối.
- **traChungCuHaiChieuQ11** giữ **cùng một chứng cứ** ở cả ngày→việc lẫn việc→ngày. Phạm vi bốn mục Q11 có chữ 母倉: **§53 納財, §68 栽種, §69 牧養, §70 納畜**; mục khác trả null ở chi tiết. Không tăng số lần tính thần sát.
- **GET /book/volumes/11/day-source-evidence** (endpoint đã có) cho phép tra lời giải thích theo chính ngày và mục đang chọn, nhưng outcome vẫn CHUA_KET_LUAN, không có field ngày tốt hoặc ngày xấu.
- Client **kiemTraRanhMauThuongQ5** kiểm nguồn Q11, khoảng chính xác 18 ngày và bốn vùng trước/đầu/sau/ngày Lập, trạng thái chưa chứng minh phép dùng. Với một trong bốn mục có 母倉, **xóa hẳn chứng cứ hoặc trả null cũng bị client từ chối**; chỉ mục ngoài phạm vi chấp nhận null. Giao diện SSR hiển thị đúng nguồn Việt–Hán và cảnh báo **không phải kết luận chọn ngày**.

## Fixture độc lập và giới hạn

- Q1 calendar 2026 tại Asia/Ho_Chi_Minh: 16/04 ngoài 18 ngày; **17/04 ngày đầu**, 18/04 sau ngày đầu trước Lập; **05/05 ngày Lập**. Cả bốn trường hợp Q5 đều CHUA_DU_CHUNG_CU, tuyệt đối không tự thăng cấp một raw Nên vì flag Q1 đang Thổ Vượng.
- Trong Q11 §§53/68/69/70: bốn ngày chỉ có **bốn** lần tính factors, không phải 4×4; mọi raw Nên từ riêng Mẫu Thương tiếp tục bị chặn. §27 hay §72 không được nhận chứng cứ riêng Q5.
- Test anti-tamper ở server và web kiểm đổi ranh, giả ngày và giấy phép Nên, cùng test HTTP thật cho bốn mốc, ngày không thuộc phạm vi và outcome ba trục.
- Chưa thể mở phép nguồn: thiếu oracle độc lập cho ranh 土王後 từ Nguyệt biểu Q20–31, phép cân Q10 (0/31 oracle toàn ngày) và ngoại lệ lịch ngày. Mọi D4/D5 vẫn PARTIAL; không suy vắng Mẫu Thương thành ngày Kị.
