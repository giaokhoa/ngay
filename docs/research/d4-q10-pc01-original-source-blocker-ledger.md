# D4 — Q10 PC01: thống kê **các mệnh đề gốc Q11 còn UNKNOWN** để định hướng khảo chứng, không chọn ngày

**Ngày kiểm 01/12/2026.** Nguồn quy tắc thao tác: _Hiệp Kỷ Biện Phương Thư_ bản Việt Tập I **trang in 835 / PDF 842** và Hán Quyển 10 **WYG_010-73b**: tra Nên/Kị của Dụng sự trước, cân cát/hung sau, rồi mới quyết định chú. Nguyên văn mệnh đề còn thiếu lấy từ Hán Q11 `KR3g0051_011.txt`, sha256 **`b81db33eba341b0de0e2cc36b704db8e6d89200fb8182b6cb85e69df619df1be`**. Các trang Việt của mỗi mục do ledger Q11 đã gắn (đây không phải đợt đọc lại toàn bộ 73 trang Việt).

## Kết quả ngày thật — chỉ là **trạng thái thiếu chứng cứ**

Một source bundle duy nhất `2026-11-29`, múi giờ `Asia/Ho_Chi_Minh`:

- **73/73** mục đã có hợp đồng nguyên văn Q11; **37/73** mục chứng thực được tất cả điều kiện theo ngày; **36/73** mục còn điều kiện `CHUA_DU_CHUNG_CU`.
- Trong 36 mục thiếu, có **66 lá điều kiện gốc còn UNKNOWN**, nhóm theo **đúng chữ Hán và loại điều kiện** thành **25 nhóm**. Đây là các mệnh đề cần nghiên cứu, **không phải 66 Kị hiện hành**.
- **土王用事後** (sau Thổ vượng): xuất hiện trong **15 mục Q11 đã chuẩn hóa**, tất cả UNKNOWN. Việc dùng cờ **đang trong Thổ vượng** từ Quyển 1 để thay cho **sau Thổ vượng** sẽ cho kết quả sai. Cần chứng minh giới hạn chữ **後**, ngày bắt đầu/kết thúc, giao tiết và tương tác quy tắc trước khi đọc TRUE/FALSE.
- **母倉** (Mẫu Thương): **4 mục**; phải đối chiếu công thức Quyển 5 theo các giới hạn mùa/`土王後`, không lấy bảng legacy hoặc absence-as-false.
- **臨日** (Lâm Nhật): **4 mục**, chưa có phép định ngày đầy đủ nguồn. Những tên Hán khác với cùng số lần cần giữ nguyên, không tự đồng nhất làm một loại thần.

Hán bản nguyên byte Q11 hiện có **10 chuỗi liền mạch** `土王用事後`, trong khi **15 mục** nguồn theo hoạt động còn điều kiện liên quan. Các ngữ cảnh có dấu xuống dòng và dẫn chiếu `同` cần giữ ranh giới: **không** biến số chuỗi thô thành tỷ lệ hợp đồng, cũng **không** tự coi 15 cụm là 15 lần chữ Hán liên tiếp độc lập. Test checksum và kiểm từng tên nổi bật có mặt trong kho Hán, vẫn cần ledger trang và kiểm từng quan hệ theo đúng mệnh đề gốc.

**Ngày giao tiết Lập Xuân 04/02/2026:** **0/73 mục** đủ điều kiện toàn ngày và có **113 nhóm điều kiện UNKNOWN** (nhiều nhất là `月厭` ở **59 mục**); đây thường là **thiếu một nguồn tháng ổn định trong cả ngày**, **không** chứng minh công thức Nguyệt Yếm thiếu. Không dùng độ nhiều UNKNOWN để suy ngày xấu.

## Thuật toán và bằng chứng

- Mở rộng **chính** `kiemTraNguonQ11TheoNgayTruocPC01`, duyệt các clause đã xuất bởi **một kernel Q10/Q11**; nhóm bằng khóa `(loai,chuHan)` và lưu `maMucNguon, trangHanMoDau, trangViet` của Q11 source certificate. **Không** thêm engine hay factor pass, không nội suy TRUE/FALSE cho bất kỳ clause nào.
- Kết quả đếm chính xác toàn bộ nhóm (kèm tổng số lá UNKNOWN) và **chỉ xuất năm nhóm xuất hiện nhiều nhất** để tránh page ngày × source trở thành payload khổng lồ. Lượt sắp xếp này là **thứ tự điều tra**, tuyệt đối **không phải thứ hạng ngày hay quy tắc cát hung**.
- `GET /book/volumes/11/activity-source-pages` và client Web xác minh số nhóm, số mục, thứ tự, mã Q11 và trang nguồn; Web chỉ mở chi tiết khi người dùng cần đọc; không thể giả cấp quyền Q10. Mọi kết quả vẫn `daKhoaCanCatHungVaNgoaiLeQ10:false`, `duocQuyetDinhChuNenKy:false`.
- Regression kiểm đầy đủ 2026-11-29, Lập Xuân 2026-02-04, chữ Hán pin, mutation dữ liệu theo mã mục, trang source và trạng thái giả Q10; Nest HTTP thực + Web client.

## Công việc nguồn tiếp theo (chưa hoàn thành)

Ưu tiên khảo chứng cụ thể **sau Thổ vượng** (§§40–44/46/55–58/60–62/68/71), **Mẫu Thương**, **Lâm Nhật** bằng câu nguồn Việt và Hán từng mục, oracle ngày/tiết độc lập và kiểm ngoại lệ. Không kích hoạt khi chỉ có thống kê `UNKNOWN`. Quyển 10 **31/31 chữ nguồn nhưng 0/31 full-day balanced oracle**, Q11 không thể công bố ngày Nên/Kị cuối cùng; toàn dự án vẫn **PARTIAL**.

**Cập nhật 01/12/2026 — gỡ đúng 4 lá 臨日:** [Q6 Lâm Nhật nguyên thư, Hán WYG_006-6b..7a/Việt I p479–480](d4-q6-lam-nhat-author-corrected-four-q11-yi.md) giải bốn lá Q11 §§4/5/23/24 khi cả ngày có tháng tiết khí ổn định. Mốc **29/11/2026** thay 21 nhóm/56 lá UNKNOWN bằng **20 nhóm/52 lá**; Q11 **41/73** mục trọn điều kiện nguồn. Các số trong phần nghiên cứu trước đó là snapshot cũ, không phải trạng thái hiện hành. Q10 vẫn 0/31.

**Cập nhật Q6 Binh Cát 01/12/2026:** [Hán WYG_006-28b..29a, Việt I in504–505/PDF511–512](d4-q6-binh-cat-four-branches-three-military-yi.md) giải ba lá Nghi `兵吉` của Q11 §§20/21/22 trên ngày có tháng tiết khí ổn định. Mốc 29/11/2026: **19 nhóm/49 lá UNKNOWN**, so với **20 nhóm/52 lá** sau Q6 Lâm Nhật; Q11 vẫn **41/73** mục trọn điều kiện vì các thần quân sự khác chưa đủ phép. Phô chú Q10 **0/31** full-day.

**Cập nhật Q6/Q10 Binh Cấm 01/12/2026:** [Hán Q6 WYG_006-52b..53a, Q10 WYG_010-62b và Việt I pp534–535/821](d4-q6-binh-cam-q10-still-ji-with-virtue-no-date-verdict.md) giải **ba** lá Kị `兵禁` của Q11 §§20/21/22, giữ nguyên yêu cầu Kị dù gặp Đức Hợp/Xá/Nguyện theo nguyên thư Q10. Mốc 29/11/2026 **18 nhóm/46 lá UNKNOWN** thay vì 19/49 sau Binh Cát, **41/73** mục Q11 toàn mệnh đề ngày, Q10 **0/31** full-day oracle.

**Cập nhật Q6/Q10 Đại Sát 01/12/2026:** [Bảng Lí Đỉnh Tộ, giới hạn ba Kị Q11 và tác giả Q10 bác Kị dân sự cũ](d4-q6-dai-sat-q10-virtue-still-ji-no-xa-nguyen.md) làm rõ ba lá `大煞` của Q11 §§20–22, từ **18 nhóm/46 lá** xuống **17 nhóm/43 lá UNKNOWN** tại 29/11/2026; **41/73** mục Q11 đủ điều kiện ngày, Q10 **0/31** oracle toàn ngày.

**Cập nhật Q5 Chuyên/Phạt 01/12/2026:** [24 cặp Can Chi nguồn, Q5 giới hạn Kị Chuyên là việc quân, Q10 giữ Kị với Đức Hợp/Xá/Nguyện](d4-q5-chuyen-phat-24-fixed-day-pairs-q10-military-ji.md) giải **sáu lá Kị Q11 §§20–22**. Mốc 29/11/2026 từ **17 nhóm/43 lá** xuống **15 nhóm/37 lá UNKNOWN**, Q11 **41/73** mục toàn nguồn ngày, Q10 **0/31** full-day.
