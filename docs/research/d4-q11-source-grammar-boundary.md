# D4 — Biên ngữ pháp nguyên văn Q11 vào cổng raw-witness, không suy Nên/Kị sai

**Trạng thái:** cổng fail-closed ngay **trước khi** tạo `nenCoChungCu/kyCoChungCu`; không phải một bộ phô chú mới và không cho phép kết luận ngày.

## Sự cố phát hiện qua đối chiếu sách

Sau khi hệ thống đã lưu **73 đoạn Hán** và nhận diện **cấu trúc ngữ pháp có chữ và offset**, vẫn tồn tại lỗ hổng: một _tên sao đúng chữ_ trong câu phức tạp có thể bị nhận như **một mệnh đề Nên độc lập**; đặc biệt phép `THO_VUONG` của Q1 **trong 18 ngày trước Tứ Lập** đã bị dùng để phát **raw Kị Q11 `土王用事後`**, dù chữ Hán ghi rõ **sau Thổ vượng**.

Bản chép nguyên văn **Q11 §55/68/71**, Việt Tập I trang in 858/861/862; Hán WYG_011-21b/24a/25b. Q1 `惟土居無所定乃於四立之前各旺一十八日` là một **khoảng lịch**, không chứng minh chữ `後` trong Q11. Không thể sửa bằng đảo cờ một cách tùy tiện: mốc “sau” và thời điểm tiết khí vẫn thiếu oracle.

## Một cổng ngữ pháp cho mọi mục sách

`q11-source-grammar-boundary.ts` đối chiếu `DauVetDieuKienNguonQ11.chuHanCuaDieuKien` với các dấu hiệu trong `q11-original-grammar-ledger.ts`. Mọi trường hợp chưa đủ ngữ pháp phải tăng `soRuleChuaDuPhuongPhap`, **không được sinh chứng cứ Nên/Kị dương tính**:

| Mẫu Hán gốc                                              | Điều kiện còn thiếu                                                              | Quy tắc an toàn                                                                                                          |
| -------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `又…與…併者` §6/9/12/46                                  | Phép kết hợp nguyên mệnh đề, không chỉ tên thần sát                              | Chặn tên chỉ xuất hiện **bên trong nhóm ghép**, giữ các tên độc lập ngoài nhóm                                           |
| `止宜/止忌` §8/56/58                                     | Phạm vi công việc con (lãnh tước/sắc phong, đào kênh/giếng, sửa tường/lấp huyệt) | Không gắn lời Nên/Kị chung của đề mục khi chưa có định danh việc con                                                     |
| `土王用事後` tại 15 mục                                  | Chưa chứng minh mốc **sau** kỳ Thổ vượng Q1                                      | **Không** nhận `dangThoVuong=true` là raw Kị Q11; vẫn kiểm nghiêm ngặt đúng bốn khoảng Q1 để từ chối dữ kiện lịch bị giả |
| `立冬後立春前`, `霜降後立春前`, `雨水後立夏前` §63/65/66 | Khoảng thực giữa hai tiết khí theo ngày/múi giờ                                  | Chặn Yi chỉ dựa vào `危日`, `收日`, Chi ngày riêng lẻ                                                                    |
| `(又忌…見鋪註條例餘倣此)` §2                             | Bổ sung từ Quyển 10, bao gồm ngoại lệ                                            | Không nhận token của lời chú là một Kị chắc chắn khi chưa có ngữ nghĩa Q10                                               |

**Cổng kiểm nhất quán** `kiemTraTinhNhatQuanNguonQ10Q11` kiểm cả **đúng chữ trong nguyên đoạn Hán** và kết quả cổng ngữ pháp; một trace bị sửa ở ngoài nhằm giả nhận `土王用事後` cũng bị từ chối, kể cả khi các refs Q11 và cờ lịch Q1 trông có vẻ hợp lệ. Hai tra cứu ngày→việc/việc→ngày vẫn dùng cùng index.

## Kiểm chứng / không được suy thêm

- 18 ngày Q1 × bốn Lập × ba múi giờ, ranh trước/sau, cờ lịch giả/thiếu vẫn được kiểm; **không** sinh nhầm raw Kị Q11 §55/68/71.
- Các cụm ghép, `止`, khoảng tiết khí và chú Q10 đều được đối chiếu **trực tiếp chữ Hán, offset và đúng phía 宜/Kị** trong mục nguyên thư, **không tạo bộ calculator mới** cho 35 mục chưa có crosswalk.
- Các raw witnesses độc lập không mang ràng buộc ngữ pháp chưa giải (ví dụ §72 鳴吠/ 月厭) vẫn giữ; không được chặn tất cả vì một mục có dấu hiệu `又`.
- Tất cả mục Q11 `daKhoaToanBoMucQ11=false`; không có `ngayTot`, `duocKetLuanNgay`, `chuKy` phô chú cuối.

**Tiêu chuẩn tiếp để mở một mệnh đề:** định nghĩa đúng **phạm vi và phép toán** từ cả nguồn Hán–Việt; chứng minh theo ngày thực, ngày giao tiết, múi giờ; sau đó đưa kết quả qua ưu tiên–ngoại lệ Q10, không biến quy tắc chưa đủ thành điểm cộng/trừ. `614/624` rule _code_ có method không đổi — cổng mới làm nghiêm ngặt hơn cách **cho phép phát chứng cứ**. 35 mục nguồn chưa crosswalk và 31 khoản Q10 chưa đủ full oracle vẫn còn.

Đối chiếu [nguyên văn 73 mục](d1-q11-73-verbatim-han-clauses.md), [dấu hiệu ngữ pháp](d4-q11-original-han-grammar-ledger.md), [sửa ranh Thổ Vượng](d4-q11-earth-reign-witness.md), [Q10/Q11 cùng ngày](d4-q10-q11-source-consistency-gate.md).

**Đã thử một phép đọc có cấu trúc mà không phá cổng:** [Điều kiện nguồn `止宜/止忌` §8/56/58](d4-q11-scoped-source-propositions.md) nay giữ tên việc con và TRUE/FALSE/UNKNOWN theo đúng cặp Can/Chi hoặc thiếu oracle. Dù điều kiện khớp, Q11 raw Yi/Ji và phô chú Q10 vẫn không được mở.

**Bước tiếp (câu ghép):** [§6/9/12/46 đã giữ cấu trúc hai vế `又…與…併者` trong một source proposition](d4-q11-compound-source-clauses.md), với `CHUA_KHOA` cho logic nội bộ từng nhóm. Cổng chặn các token đơn lẻ vẫn bắt buộc; chưa phát raw Nên hoặc chọn ngày.
