# D4 Q10 PC15 — đổi nhãn phô chú Tuyên chính sự → Bố chính sự khi gặp Vãng vong

**Trạng thái:** source-backed shadow display-label projection, không thay chọn ngày production.

## Nguồn Việt/Hán đã đối chiếu

- **Hán pinned** Quyển 10 `鋪註條例`, khoản 15,
  WYG_010-74b..75a:
  `凡宜宣政事之日遇往亡則改宣為布`.
- **Việt Tập I**, Quyển 10 “Điều lệ phụ chú”,
  trang in 836 (PDF 843): khi đã có Nên _Tuyên chính sự_
  mà gặp _Vãng vong_ thì **đổi chữ Tuyên thành Bố**.
- **Q11 source sections**:
  `Q11:SECTION_12` = `宣政事` (WYG_011-9a),
  `Q11:SECTION_13` = `布政事` (WYG_011-9b).
  Trong Hán Q11 hai mục này là **hai section thật**,
  không được đồng nhất thành một hoạt động.
- **Q10 khoản 2**: khi đồng thời hai việc Nên thì
  chỉ ghi Nên Tuyên chính sự. Phép PC15 áp **sau**
  việc lựa dòng Nên, nên kết quả trên ngày Vãng vong
  có thể hiển thị nhãn Bố mà không sinh thêm một
  quy tắc Nên nguồn.

> Chứng cứ Vãng vong theo **ngày thật** sau bước này nằm ở [adapter Q6 → Q10 PC15](d4-q10-pc15-real-day-evidence.md), không thay bảng Nên nguồn Q11.

## Triển khai vào một kernel chung

Truyền trường `context.doiNhan` trong đối tượng chứng cứ có kiểu `NguCanPhoChuQ10` cho `thuKernelPhoChuQ10Shadow(...)`.
`NguCanDoiNhanQ10` có `maKhoan=Q10:PHO_CHU_15` và cờ
`daKhoaVangVong`; bắt buộc nơi tính thần sát có oracle
độc lập mới được cấp cờ này ngoài fixture test.

Kernel trả `vetDoiNhanNen` gồm:

- `maMucNguon=Q11:SECTION_12`: Nên gốc vẫn thuộc Tuyên
  chính sự, không xóa.
- `maNhanDuocGhi=Q11:SECTION_13` **chỉ khi** source đã khóa,
  điều kiện Vãng vong đã khóa và Nên Tuyên còn được chú.
- Nếu thiếu oracle hoặc không có Nên Tuyên cần đổi, ghi
  `CHUA_KHOA_VANG_VONG_HOAC_NGUON` hoặc
  `KHONG_CO_NEN_DE_DOI`, không tự suy.
- `coNenGoc` và `chuNen` trong trạng thái Tuyên/Bố
  **không bị sửa**. Dữ kiện Bố chính sự không bị gán
  `coNenGoc=true` nhờ phép đổi nhãn; đây là **projection
  của dòng lịch**, không là mệnh đề tuyển chọn.
- Trùng condition bị từ chối.
- Kết quả gồm trace phô chú căn bản, cross-use relation
  và **projection đổi nhãn**, giữ cùng một Q11 source graph.

## Kiểm thử

Bốn synthetic tests:

1. Ngày có Nên Tuyên + cờ Vãng vong đã khóa →
   projection hiển thị Bố, không tạo Nên nguồn cho Bố.
2. PC02 cùng có Nên Tuyên và Bố → PC02 chỉ giữ Tuyên;
   PC15 projection nhãn Bố khi có Vãng vong.
3. Thiếu chứng cứ Vãng vong hoặc source, hoặc không có
   Nên Tuyên → không tạo phép đổi nhãn.
4. Không nhận condition trùng, không tạo xếp hạng hoặc
   quyết định ngày.

**Không** tính được Vãng vong cho một ngày mới ở đây;
hàm chỉ dùng cờ nguồn đã được chuẩn bị. Chưa có independent
date oracle, chưa chạy từ API `/calendar`,
`/date-selection`, và Q10 **khoản 16** cũng có
tình huống đổi Tuyên/Bố nhưng phải xử lý riêng
với các điều kiện công vụ liên quan (không tự gộp vào PC15).

Xem [Q10 31 khoản](d1-q10-pho-chu-clause-matrix.md),
[Q10 priority PC02–06](d4-q10-priority-proof.md),
[unified shadow](d4-unified-annotation-shadow.md).
