# D1.3 — Ma trận 31 khoản 鋪註條例 (Q10) và liên hệ 用事 (Q11)

**Cổng nguyên văn đã có:** [Đọc nguyên chữ Hán 31 khoản với checksum và oracle so khớp tất cả đoạn](d1-q10-31-verbatim-han-integrity.md); không đồng nhất khớp chữ với 31 rule đã thực thi.

**Trạng thái:** D1.3 **PARTIAL — source-backed inventory and research graph**, 2026-11-29.
Không có phép runtime mới, không mở thêm Dụng sự Q11.

## 1. Chính xác phần sách đã đọc/đối chiếu

**Bản Việt canonical Tập I** do người dùng upload, file **979 trang**,
trong phần Quyển 10 **“Điều lệ phụ chú”**, trang **in 835–837** tương ứng
**PDF trang 842–844**. Tiếp theo PDF 845 là _Gợi ý_, **không phải**
một khoản Phô chú tiếp theo.

**Hán bản nguyên thư** pin Kanripo WYG commit
`8b5522eb0299afbd575f1cb556e972c71c40c42a`,
file `KR3g0051_010.txt`, SHA-256
`48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5`;
mục **`鋪註條例` WYG_010-73b..77a**.
Đã kiểm checksum đúng manifest repo trước khi trích.

**Sai khác vừa khóa:** Bản Việt Tập I p837 (PDF p844) đi từ khoản tương ứng
PC22 (khai thị, giao dịch, nạp tài) sang PC24 (mục dưỡng, nạp súc), **không
thấy mệnh đề PC23 về khai kho và `專忌`**. Đoạn liên quan p836 (PDF p843)
cũng đã được kiểm. Do đó không được gán `BAN_VIET` p837 cho riêng PC23;
[biên bản kiểm nguồn và cổng chặn](d1-q10-pc23-vietnamese-omission.md).

**Hình thức nguồn:** trong Hán có **30** khoản mở bằng `凡`, theo sau
**một** đoạn riêng mở đầu bằng `二月甲戌` ghi các trường hợp đặc biệt
`諸事不忌`. Code giữ nguyên **31 đơn vị**, không bỏ khoản kết chỉ
vì không mở bằng `凡`.

Nguồn Hán gốc của mỗi đơn vị được giữ nguyên chữ trong
`apps/api/src/sources/hiep-ky-q10-pho-chu.ts`,
có mốc WYG và trang Việt. Bản Việt đang dùng để đối chiếu ý nghĩa;
không sao chép nguyên văn toàn bộ bản dịch vào repo.

## 2. Nhóm vấn đề nguồn chỉ ra — KHÔNG phải thứ bậc giả của sách

| Khoản | Hán WYG | Trang in Việt                               | Họ công việc để biên dịch tiếp                                         |
| ----- | ------- | ------------------------------------------- | ---------------------------------------------------------------------- |
| 01    | 73b     | 835                                         | Nguyên tắc: xem Nên/Kị theo từng việc, sau đó cân cát/hung             |
| 02–03 | 73b     | 835                                         | Tổng hợp/ưu tiên cách ghi một mục Nên                                  |
| 04–06 | 73b–74a | 835                                         | Gặp cát vẫn phải giữ **Kị chuyên biệt**, kể cả cát thắng/cân           |
| 07–11 | 74a–74b | 835                                         | Có Kị liên quan thì **không chú Nên** việc khác, theo đúng điều kiện   |
| 12    | 74b     | 836                                         | Cầu phúc/giả tự liên thông khi cát hung cân                            |
| 13–14 | 74b     | 836                                         | Lệnh công khanh/điều phong chức: chặn Nên theo Kị liên hệ              |
| 15–16 | 74b–75a | 836                                         | Chuyển cách chú `宣` thành `布` theo điều kiện                         |
| 17–18 | 75a–75b | 836                                         | Nhóm hôn sự, quan đới, nạp thái, xuất nhập, di chuyển                  |
| 19–20 | 75b     | 836                                         | Di chuyển↔An giường; Giải trừ↔chỉnh dung/tóc/móng                      |
| 21    | 75b–76a | 836–837                                     | Nhóm công trình nhiều việc liên đới, giữ Kị `遇德猶忌`                 |
| 22    | 76a     | 837                                         | Tam giác **Khai thị ↔ Khế ước giao dịch ↔ Nạp tài**                    |
| 23    | 76a     | **Vắng câu gốc (837 chỉ là trang liền kề)** | Hán có Khai thị/giao dịch → khai kho, **giữ 專忌**; **BLOCKED_SOURCE** |
| 24    | 76a     | 837                                         | **Mục dưỡng ↔ Nạp súc**                                                |
| 25    | 76b     | 837                                         | **An táng ↔ Khải toản**: điều kiện **có Nên**, không chỉ không Kị      |
| 26–30 | 76b–77a | 837                                         | Giới hạn tên việc ghi, riêng 開日, 四忌/四窮, xử lý chết/bại           |
| 31    | 77a     | 837                                         | Danh sách trường hợp tháng/ngày được nêu “mọi việc không Kị”           |

**Dấu chốt để không viết sai engine:** ngữ nghĩa **“cát hung cân không
chú Kị”** (Q10 PC19, PC22) **không đồng nghĩa** với “không có rule”;
ngữ nghĩa **“có Nên”** ở PC25 khác PC19; `遇德猶忌` và
`專忌` phải còn hiệu lực khi nguồn nói vậy.

Họ biên dịch trong code (ví dụ `LIEN_THONG`,
`GIU_KY_NGOAI_LE`, `DOI_MUC_CHU`) **là taxonomy kỹ thuật
để lập kế hoạch**, chưa trở thành 31 phép toán production.

## 3. Bộ dữ liệu đã đưa vào code

- `DIEU_LE_PHO_CHU_Q10`: 31 khoản giữ nguyên **Hán paragraph**
  từ bản pin, số thứ tự, ID Q10, WYG page(s), trang in Việt, loại xử lý.
- `MUC_NGUON_PHO_CHU_Q10`: 31 khoản Hán được định vị trong **source registry chung**.
  **PC23 chỉ có tham chiếu Hán**, trạng thái `BI_CHAN_NGUON` và discrepancy ID
  `Q10_PHO_CHU_PC23_VIET_OMISSION`; p837 là **trang Việt liền kề**, không phải
  một câu dịch PC23 được xác minh. Các khoản còn lại giữ trạng thái đối chiếu
  hiện hành ở **mức định vị**, không phải `DA_TEST_ORACLE` hay đã chạy production.
- `LIEN_THONG_DUNG_SU_Q10`: 15 liên hệ **theo câu Hán**, giữ hướng
  và điều kiện (chẳng hạn `CO_NEN_KHI_CAN_BANG` cho Q10 PC25).
  Tất cả `choPhepRuntime: false`.
- `kiemTraMaTranPhoChuQ10`: kiểm đủ 31 khoản, source links,
  không bỏ câu cuối, ID, raw graph links, không bật runtime.
- `hiep-ky-q10-pho-chu.spec.ts`: regression cho số khoản,
  ngoại lệ, quan hệ Q11 và reference boundaries.

**Giới hạn quan trọng:** 15 links là **những mối quan hệ được trích
một phần**. Những khoản 07–11, 13–16, 26–31 cũng có logic liên thông
hay điều kiện đặc thù nhưng chưa được biên dịch thành quan hệ máy chạy.
Các chuỗi Hán như `修造動土豎柱上梁` hoặc
`開市立劵交易` trong graph hiện là **nhóm chữ Hán thô**, không là một
canonical `DungSuId` riêng. Phải tách đúng các mục Q11 và phối hợp
điều kiện trước khi runtime nhận graph này.

## 4. Cổng trước khi cho ảnh hưởng đến kết quả ngày (D1.3 còn lại)

1. Tra từng mục liên quan Q11, tạo **canonical identity + aliases**
   theo sách; tách danh từ gộp thành set/logic AND/OR khi Hán yêu cầu;
   không mặc định một cụm chữ Hán = một mục.
2. Với mỗi clause Q10: `trigger` theo ngày/sao/Trực/việc
   - `affected` + `operation` giữ/bỏ Nên/Kị/tên
   - `precedence` + `exception` + source proof.
3. **Six-grade Q10** không tự quy thành trọng số toàn engine;
   test theo trường hợp Hán và bản Việt cụ thể.
4. Oracle độc lập: ngày có/cân/vắng cát-hung, `遇德猶忌`,
   `專忌`, override `不將`, `亥日厭對`,
   `四忌四窮`, relation 2 chiều và vòng lặp delegation.
5. Bảo đảm cùng ngày/việc/context kết quả qua **Xem lịch** và
   **Chọn ngày** giống nhau mới bật.
6. Cho đến khi đủ các điều trên: **chỉ research inventory**.
   Không thay evaluator, `TRUNG_BINH`, scoring UI hay source oracle.

## 5. Thứ tự tiếp tục

- D1.3b: canonical Q11 activity graph và bản dịch operation/trigger
  của khoản Q10 có độ rủi ro cao (4–6, 17–25).
- D1.4: Q36 rejected-rule safeguards. Phân biệt `反證`,
  correction và historical footnote; **không blacklist toàn quyển**
  hay ghi rule sai vì chưa hiểu ngữ cảnh.
- D1.5–1.6: context role/space/time và outcome ba chiều theo ADR 0014.
- D4 sau đó mới bắt đầu thay evaluator, không theo số vertical.

Xem [blueprint](../system-blueprint.md),
[roadmap](../implementation-roadmap.md)
và [source catalog](../source-catalog.md).
