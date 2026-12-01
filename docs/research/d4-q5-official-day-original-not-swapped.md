# D4 Q5 — 官日 Quan nhật giữ bảng nguyên thư, không dùng tên 王日 Vương nhật đời sau đảo lẫn

**Đối chiếu 01/12/2026 từ chính hai chứng bản.** Việt _Hiệp Kỷ Biện Phương Thư_, Tập I, các trang in **426, 427, 429 / PDF scan 433, 434, 436**. Hán _欽定協紀辨方書_ Quyển 5, **WYG_005-34b..36a**; archive `KR3g0051_005.txt` pin Kanripo `8b5522eb0299afbd575f1cb556e972c71c40c42a`, SHA256 `93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`.

## Nguyên thư lưu cả bảng cũ và phép đảo tên về sau

Trong lời dẫn Lịch lệ Q5 Hán WYG_005-34b có hai câu riêng `王日者春寅夏巳秋申冬亥(今易為/官日)` và `官日者春卯夏午秋酉冬子(今易為/王日)`. Dòng trong ngoặc ghi **việc người sau đảo tên**, không phải quyết định cuối của tác giả. WYG_005-35b..36a nói `至王日向為寅巳申亥官日向為卯午酉子後人兩易其位` và lập luận **`然細繹其理不如舊說為高`** (bản cũ phù hợp hơn), xét vua dùng dương, quan dùng âm. Việt trang in 427–429 cũng giữ vị trí cũ **Quan nhật Mão/Ngọ/Dậu/Tý** và giải thích bảng Vương/Quan đã bị đảo tên. Không tráo nguồn gốc với Vương nhật hiện dùng trong engine.

| Mùa (theo tháng tiết khí) | **Quan nhật 官日 gốc** | Vương nhật 王日 gốc, không dùng thay |
| ------------------------- | ---------------------- | ------------------------------------ |
| Xuân                      | **Mão**                | Dần                                  |
| Hạ                        | **Ngọ**                | Tỵ                                   |
| Thu                       | **Dậu**                | Thân                                 |
| Đông                      | **Tý**                 | Hợi                                  |

Đây là hai **định nghĩa nguồn khác nhau**, không phải cùng một `MaYeuTo` hoặc alias của nhau. Quan nhật cũng khác Thủ nhật 守日, Tướng nhật 相日 và Lâm nhật 臨日. Quyển 11 mục **§23 上官赴任** và **§24 臨政親民** (Việt I p850, Hán WYG_011-12b) liệt kê cả 王日 và 官日 trong Nghi, vì vậy phải giữ từng mệnh đề nguồn riêng. Câu ghép ở §8 `官日守日相日止宜襲爵受封` có ngữ nghĩa hẹp **chưa khóa**; một bảng đúng không tự giải quyết câu ghép này.

## Thuật toán nguồn duy nhất và ranh giới phô chú

- Hàm thuần `doiChieuQuanNhatKhongDaoQ5(chiThang,chiNgay,daKhoaCaNgay)` xác định mùa từ Chi tháng theo tiết khí, so Chi ngày với bảng gốc Xuân Mão/Hạ Ngọ/Thu Dậu/Đông Tý. Không hardcode ngày dân sự, không đưa kết quả nguyên bản thành ngày “tốt”, không tạo evaluator việc quan trường và không tính lại factor/ngày.
- Test oracle độc lập kiểm cả nguồn Hán SHA+chữ gốc **và ghi chú đảo tên**, câu `不如舊說為高`. **720 tổ hợp tháng×CanChi** có 60 khớp/660 không khớp và **60 phản ví dụ** khi lấy Vương nhật Dần/Tỵ/Thân/Hợi làm Quan nhật. Chặn đổi tên, lệch trang, sai checksum hoặc cờ tự cho phép phô chú.
- Gặp tiết khí đổi Chi tháng trong cả ngày dân sự, nguồn tháng của Q5 chưa đủ ổn định cho toàn ngày, giữ `CHUA_DU_CHUNG_CU`; không lấy tháng tại chính ngọ thay cho toàn ngày. Chỉ đúng **lá Nghi 官日 riêng trong §§23/24** đổi từ UNKNOWN thành TRUE/FALSE; `相日`, `臨日` và các phép tổ hợp vẫn UNKNOWN, không tự sinh Kị/Nghi theo Quyển 10.
- Ngày **29/11/2026**, sau khi đã xác minh Tứ Kích và Thủ nhật, còn **22 nhóm / 58 lá UNKNOWN** (so với 23/60 trước đó). Số đề mục Quyển 11 đủ tất cả điều kiện gốc theo ngày vẫn **37/73**, Quyển 10 có **0/31 full-day oracle cân cát–hung và ngoại lệ**, do đó **không chọn ngày** nhậm chức, xuất quân hay việc khác theo nguyên thư.

**Kết luận học thuật:** đây là một lá định vị cát thần nguồn và chứng minh chống đảo tên, **không** hoàn tất phô chú. D4/D5 tiếp tục PARTIAL.
