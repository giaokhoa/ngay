# D4 — PC31 phải giữ UNKNOWN khi Q5 Thiên Đức Hợp chỉ là phương quẻ

**02/12/2026. Đây là sửa độ đúng của CHỨNG CỨ NGUỒN, không phải hoàn thành 31 phép cân hay cho ngày tốt.**
Issue #388 phải vẫn OPEN; bản Việt và Hán là nguồn duy nhất quy định thần sát/Phô chú.

## Mở đúng ảnh PDF Việt và bản Hán gốc

Đã mở trực tiếp PDF Tập I người dùng tải lên, **trang PDF405–406 / in 398–399**, mục **THIÊN ĐỨC HỢP**. Đồ hình in p398 có **bốn vị trí trống Can ngày** ở các tháng **Mão, Ngọ, Dậu, Tý**. Lời dẫn Lịch lệ in p399 nói bốn tháng trọng “không có hợp” khi hiểu theo Can ngày. Phần Khảo nguyên vẫn luận Hợp theo phương quẻ. Đáng chú ý, phần Gợi ý ghi rõ “Lịch lệ thừa nhận là bốn tháng trọng không có hợp, sách này lại nhận cho là có”, nhưng chỉ dưới dạng bàn nghĩa/phương, **không cấp một Can ngày để so**. Không được bóp hai ý đó thành một mệnh đề Hợp/ngày đã chứng nhận.

Hán KR3g0051_005.txt **SHA256 93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4**, **WYG_005-12b–13a**, chữ nguyên văn **四仲之月天徳居四維故無合也**; đoạn 按 giải rằng trong bốn quẻ không có thập Can để gọi ngày, nhưng có cách luận **phương**. Đối chiếu với Q5 lập chứng nguồn (q5-extended-source-proof.ts), bốn tháng này đã được xác định **coPhepDocNgay=false**: không được suy thiếu factor ở snapshot thành một mệnh đề **không khớp Can ngày** có thẩm quyền nguồn.

Q10 **WYG_010-77a / Việt T1 in837/PDF844**, khoản PC31 ghi điều kiện cuối **徳合與赦願所㑹之辰諸事不忌**. Ngữ pháp Đức Hợp đồng hội với Thiên Xá/Thiên Nguyện, cách hiểu tháng và dị bản Hán 8 cặp / Việt 7 cặp đều chưa được đóng bằng chứng cứ. Bốn yếu tố Q5 trong chứng thư PC31 vẫn là bốn yếu tố RIÊNG, không được ghép thành thuật toán đồng hội, không cho xóa Kị.

## Bug thật và sửa đổi

Trước thay đổi, hàm doiChieuBonYeuToNguonQ5ChoPC31 lập expected từ month→Can; khi phần tử Thiên Đức Hợp không định nghĩa cho bốn tháng trọng, so undefined === Can ngày thành **false**, rồi trả **KHONG_KHOP_DIEU_KIEN** dù Q5 cấm diễn giải ô trống thành Can ngày. Hơn nữa hàm chỉ được thử riêng, CHƯA được áp dụng vào một kernel Q10/Q11 có cổng kiểm nhất quán.

Nay phép ghi nhận trả **coPhepDocNgayNguonQ5** riêng từng yếu tố. Trong bốn tháng trọng, Thiên Đức Hợp có flag **false** và **ketQuaDieuKien=CHUA_DU_CHUNG_CU** trên mọi Can Chi ngày, bất kể có giao Jie hay không; tháng ổn định khác có Can nguồn thì vẫn so chính xác TRUE/FALSE. Bốn yếu tố Q5 khác (Nguyệt Đức Hợp, Thiên Xá, Thiên Nguyện) **không** bị kéo vào UNKNOWN oan, trừ ngày giao tiết nơi bốn yếu tố đều chưa chứng cả ngày. Nếu snapshot lén chứa Thiên Đức Hợp giả ở tháng chỉ có quẻ, hàm bác bỏ.

Đã gắn chứng thư vào **BoChungCuQ10Q11TheoNgay.bonYeuToNguonQ5ChoPC31** từ CHÍNH factor snapshot sau một lượt tính Q10. **kiemTraTinhNhatQuanNguonQ10Q11** tái tính bốn chứng thư từ Can Chi/tháng nguồn và chính snapshot, từ chối mọi giả chứng/thiếu witness/đổi UNKNOWN thành FALSE, nguồn Hán/Việt sai, cờ miễn Kị giả. Không thêm lần tính thần sát, không sửa đầu ra Nên/Kị, không động đến nguồn Q11, không chuyển bất cứ chứng cứ Q5 riêng lẻ thành quy tắc PC31 trọn vẹn.

## Kiểm thử độc lập

- Đóng đúng SHA Hán Q5/Q10, các folio và lời nguyên thư; PDF Việt được kiểm trực tiếp.
- **12 tháng Chi theo tiết ×60 Can Chi =720** tổ hợp độc lập: **240** trạng thái Thiên Đức Hợp phương quẻ phải là UNKNOWN (4×60), **48** lần khớp một Can nguồn ở 8 tháng còn lại (8×6); bốn Q5 không thành quyền miễn Kị.
- **365 ngày dân sự 2026** qua Q10/Q11 kernel thật, đúng một factor pass/ngày; chỉ bốn tháng Mão/Ngọ/Dậu/Tý giữ UNKNOWN ở trạng thái không giao tiết.
- **12 Jie đổi tháng ×3 múi giờ IANA** giữ bốn Q5 chưa chứng toàn ngày; **29 ngày Q11** độc lập giữ 73 đề mục và không có phán ngày.
- Cổng chống giả Hán/Việt, trạng thái âm tính sai, quyền đồng hội và Kị trên nhiều ngày nguồn, cả trường hợp xóa witness.

## Giới hạn release

Điều này sửa một **false-negative source-day** và mở chứng thư Q5 PC31 vào kernel chung, **không** tăng số oracle Quyển 10 hoàn tất từ **0/31**. Q10 PC31 vẫn **chưa có** tháng âm gốc, tháng nhuận, parse logic đồng hội Đức Hợp/Xá/Nguyện và luật phô chú cân cát–hung; riêng Hán 8 / Việt 7 còn sai khác. Cũng chưa giải #377 ranh 土王後, #390 Can năm 上朔, #395 Hai Xã. Không xếp ngày tốt/xấu.
