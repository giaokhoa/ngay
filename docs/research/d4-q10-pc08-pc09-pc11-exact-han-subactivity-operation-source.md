# D4 — Q10 PC08/09/11: năm phạm vi việc con có chứng thư chữ thao tác Hán nhưng KHÔNG được lược Nên

**02/12/2026. Đây là chứng thư chữ thao tác Q10/Q11, không phải phép cân cát–hung toàn ngày. Q10 0/31 full-day oracle, issue #388 vẫn OPEN.**

## Đối chiếu trực tiếp bản gốc

- **Việt Tập I, trang in 835 / PDF842**: đã mở trực tiếp ảnh trang Điều lệ phu chú từ PDF người dùng (không OCR). Câu đầu nói thứ tự: theo việc dùng → xét ngày nên/kị → cân cát–hung nặng nhẹ → quyết định phô chú. Vì thế một câu không chú Nên không tự cho phép xóa Nên trên ngày cụ thể.
- PC08 “Phàm ngày Mão kị đào giếng, không chú nên khai mương. Ngày Nhâm kị khai mương, không chú nên đào giếng”.
- PC09 “Phàm ngày Tị kị xuất hành, không chú nên xuất quân, sai sứ”.
- PC11 “Phàm ngày Đinh kị cạo đầu cắt tóc, cũng không chú nên trang điểm dung nhan”.
- **Hán pin Quyển 10**, archive KR3g0051_010.txt SHA256 48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5, WYG_010-74a (PC08/09) và 74b (PC11):
  - PC08: 凡夘日忌穿井不註宜開渠壬日忌開渠不註宜穿井
  - PC09: 凡巳日忌出行不註宜出師遣使
  - PC11: 凡丁日忌剃頭亦不註宜整容
- **Hán pin Quyển 11**, archive KR3g0051_011.txt SHA256 b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be:
  - Q11 §56 開渠穿井 WYG_011-21b có đúng hai câu Kị có phạm vi: 卯日止忌穿井 và 壬日止忌開渠. Q10 viết **夘**, Q11 viết **卯**; giữ cả hai dị tự, KHÔNG chuẩn hóa âm thầm.
  - Q11 §19 行幸遣使(出行同/) WYG_011-11a có Kị cố định 巳日; Q10 PC09 liên quan cả §19 遣使 và §22 出師 WYG_011-12a, hai đích khác nhau.
  - Q11 §34 整容剃頭 WYG_011-15b có 丁日每月十二日十五日 trong đoạn Kị; hai việc con là khác phạm vi nhưng cùng một đề mục Q11.

## Đóng năm chứng thư độc lập

| Khoản | Mục Q11, việc con đích | Chữ thao tác Q10 xác thực | Chữ Kị nguồn Q11            |
| ----- | ---------------------- | ------------------------- | --------------------------- |
| PC08  | §56 開渠               | 夘日忌穿井不註宜開渠      | 卯日止忌穿井                |
| PC08  | §56 穿井               | 壬日忌開渠不註宜穿井      | 壬日止忌開渠                |
| PC09  | §22 出師               | 巳日忌出行不註宜出師遣使  | 巳日 thuộc §19, §22 là đích |
| PC09  | §19 遣使               | 巳日忌出行不註宜出師遣使  | §19 Kị 巳日                 |
| PC11  | §34 整容               | 丁日忌剃頭亦不註宜整容    | §34 Kị 丁日                 |

Type VetPhoChuCoNguonQ10 có thêm thuộc tính tùy chọn viecConDichHan, nhưng với PC08/09/11 đây là điều kiện **bắt buộc** để phân biệt đích thật. timChuThaoTacNguonQ10 chỉ trả chứng thư nếu đúng cả khoản, mục Q11, việc con, chữ gốc, vị trí trong đoạn và nguồn Kị liên quan. Sai khoản, mục 74, mượn câu PC07/23, tráo việc con hoặc thiếu việc con đều phải FAIL CLOSED. Mọi chứng thư vẫn phamVi=CHU_THAO_TAC_HAN_Q10_CHUA_KHOA_ORACLE_CAN_CAT_HUNG, duocPhepPhoChu=false.

**Vá thêm lỗ hổng nguồn cũ:** Bảy khoản Q10 PC02/03/06/07/10/13/14 trước đây cho chứng thư chữ gốc mà chưa kiểm chặt **mục Q11 đích**, có thể gán sang việc khác. Nay khóa chính xác **18 đích**: PC02 §§12/13, PC03 §§40/41, PC06 tám mục §28/31/49–54, PC07 §§2/3, PC10 §15, PC13 §§8/10, PC14 §9. Test **7×73=511** cặp source-operation, cho **18** cặp hợp lệ và từ chối **493** cặp sai. Không thay đổi bộ phép chọn ngày thực tế.

## Tích hợp chỉ chứng cứ nguồn vào cùng kernel

kiemTraTinhNhatQuanNguonQ10Q11 đọc hai họ quan hệ đã tính sẵn (lienHePhamViQ10Q11 PC08; lienHeNgayCanChiQ10Q11 PC09/11), bắt buộc đúng năm thao tác nguyên Hán tương ứng đích Q11. Không thêm factor calculation, không lập 73 evaluator, không gọi endpoint mới và không chuyển phép đối chiếu điều kiện ngày thành quyền lược Nên. Test độc lập checksum hai nguồn Hán; xác nhận bản Việt trang in 835 trực tiếp; 5 trường hợp và dị tự **夘/卯**; 7×73 mutation scopes; **29 ngày dân sự thực** từ kernel chung, một lượt factor/day, không phán Nên/Kị.

## Giới hạn phát hành

Cần độc lập xác minh điều kiện ngày thật sự áp dụng, đầy đủ trên ngày giao tiết, phép cân **吉凶**, ngoại lệ **遇德猶忌** và thứ tự ưu tiên sau cân trước khi cho phép bất kỳ thao tác lược Nên hay phán ngày. Quyển 10 **0/31** oracle ngày đủ nguồn; các issue **#388, #377, #390, #395** vẫn mở. Đây là mở rộng **độ đúng chứng thư**, không phải tăng độ phủ kết quả chọn ngày.
