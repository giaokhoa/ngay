# D4 — Quyển 5 母倉: đã chứng thực bảng Chi theo mùa, nhưng **chưa** chứng thực mệnh đề Nên theo ngày

**Khảo chứng trực tiếp 01/12/2026:** PDF tiếng Việt Tập I **trang in 415–416 / PDF422–423** (đọc ảnh trực tiếp), đoạn và vòng bảng nhan đề **Mẫu Thương**. Hán Quyển 5 **WYG_005-26b..27a**, bytes `KR3g0051_005.txt`, sha256 **`93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4`**. Trong cả hai bản, Mẫu Thương là Chi nuôi dưỡng tương sinh theo mùa; một dòng điều kiện riêng ghi **“Sau Thổ vượng là Tị Ngọ”**, Hán `如遇土王後則以巳午為之`. **Không** đọc chữ **“sau”** thành cờ `dangThoVuong=true` của Quyển 1.

## Hai toán hạng độc lập phải tách rời

| Mùa Q5 (được chứng minh bảng Chi) | Chi được nêu nguyên thư           | Trạng thái                                                                 |
| --------------------------------- | --------------------------------- | -------------------------------------------------------------------------- |
| Xuân (`春`)                       | `亥子` — Hợi, Tý                  | Đã đối chiếu bảng nguyên văn                                               |
| Hạ (`夏`)                         | `寅卯` — Dần, Mão                 | Đã đối chiếu bảng nguyên văn                                               |
| Thu (`秋`)                        | `辰戌丑未` — Thìn, Tuất, Sửu, Mùi | Đã đối chiếu bảng nguyên văn                                               |
| Đông (`冬`)                       | `申酉` — Thân, Dậu                | Đã đối chiếu bảng nguyên văn                                               |
| **Sau Thổ vượng (`土王後`)**      | `巳午` — Tị, Ngọ                  | **Chỉ xác minh chữ gốc**, chưa khóa oracle ranh **“sau”** trên ngày dân sự |

Nguyên thư Hán Quyển 10 có đoạn chép dị bản `土王後之己午日`, khác chữ `巳午` của Quyển 5; không tự sửa hai chứng bản cho khớp. Kỳ 18 ngày **trước Tứ Lập** của Quyển 1 là một bằng chứng về lịch, **không chứng minh mốc sau**. Hình vòng bảng và đoạn **Thích ý** Việt Tập I trang 415–416 đồng thời nêu mối liên hệ với các việc nuôi, trồng, nạp tài, nhưng cũng không phải giấy phép tự suy ngày tốt khi chưa cân cát/hung Q10.

## Hợp nhất trong kernel, không làm thêm engine

- `doiChieuChiMuaMauThuongQ5` chỉ sinh `ketQuaViTriChiTheoMua = KHOP/KHONG_KHOP/UNKNOWN` cho **bảng Chi mùa** đã khóa, lấy cùng `chiThangTheoTiet` và `canChiNgay` của kernel Q10/Q11. Trong ngày giao tiết đổi Chi tháng, **UNKNOWN** thay vì dùng tháng tại giữa ngày; không có extra ephemeris, factor pass hoặc thuật toán theo từng nghiệp vụ.
- Khi generic Q11 compiler đọc đúng **mệnh đề gốc `母倉`** ở §§53,68,69,70, nó kèm **chứng thư vị trí Chi mùa Q5** `chiMuaNguonMauThuongQ5`. Mệnh đề gốc `ketQuaDieuKien` vẫn **`CHUA_DU_CHUNG_CU`**, trường `ketQuaRanhSauThoVuong` vẫn **`CHUA_DU_CHUNG_CU`**, `duocKetLuanNgay:false`. Ở §68 còn cả một Kị `土王用事後` độc lập cũng chưa được định ngày.
- Web tra chứng cứ Quyển 11 hiển thị riêng toán hạng **“Chỉ vị trí Chi Mẫu Thương Q5 theo mùa…”** với trang hai bản nguồn, và câu **“Chưa xác minh mốc sau Thổ vượng; KHÔNG phải Nên Q11 hay ngày tốt.”** Client khóa năm chứng cứ gốc: chuỗi nguồn, trang, mùa và tập Chi, `UNKNOWN` của phần “sau” và quyền kết luận không được giả thành true.

## Kiểm thử độc lập theo nguồn và giới hạn

- Pin checksum Hán Quyển 5, nguyên văn bảng `春亥子夏寅卯秋辰戌丑未冬申酉土王後巳午` cùng câu `如遇土王後則以巳午為之` (có thể bị chia dòng qua folio), kiểm trang Việt đã đọc trực tiếp.
- **2.880 lần đối chiếu vị trí mùa** = 4 mục Q11 × 12 Chi tháng × 60 Can Chi ngày; **600 vị trí khớp** và **2.280 không khớp**. Đây **không phải** số mệnh đề Nên đã thỏa. Tất cả mệnh đề Q11 vẫn UNKNOWN, giao tiết 12/12 tháng UNKNOWN, năm/ngày thật vẫn không có ngày chọn. Kiểm giả nguồn ở API và Web cùng hồi quy Q11 trồng trọt/chăn nuôi.
- **Quan trọng:** Không tự giảm số mục UNKNOWN (vẫn giữ chặn 母倉) và không nâng **Q10 0/31** full-day balanced oracle; Q5, D4, D5 và cả dự án vẫn **PARTIAL**. Để thực sự mở phép tính 母倉 phải xác minh độc lập ranh sau Thổ vượng, đối chiếu Quyển 1/5/10/11 và giao tiết/múi giờ, rồi mới có cơ sở lập oracle ngày.
