# D4 — Q10 PC27: ngày Khai hạn chế chú Nên, Kị riêng chưa được xóa

**Trạng thái:** source-backed shadow **một phần**, không phải thuật toán PC27 đầy đủ.

## Đối chiếu nguyên sách

- **Việt Tập I, trang in 837** (PDF trang 844), điều lệ:
  _Phàm là ngày Khai, không chú nên phá vỡ đất, an táng, cải táng,
  cũng không chú kị, gặp ác thì chú._
- **Hán pinned** Q10, `鋪註條例`, `WYG_010-76b`,
  PC27: `凡開日不註宜破土安葬啟攢亦不註忌遇忌則註`.
- **Q11** ba mục riêng: `SECTION_71 破土`,
  `SECTION_72 安葬`, `SECTION_73 啓攢`.
  Ngày Khai là yếu tố lịch, **không phải** kết luận phù hợp
  cho mọi việc.
- **PC28 ngay sau** có điều kiện `四忌`/`四窮` và
  `鳴吠`/`鳴吠對`, nên không được suy
  “Khai ⇒ tuyệt đối không Kị an táng”.

## Phạm vi của phép thử code

Chứng cứ `context.ngayKhaiPC27` được truyền trong cùng đối tượng ngữ cảnh `NguCanPhoChuQ10` cho `thuKernelPhoChuQ10Shadow`, sau PC16, cùng kernel chung;
**không** có evaluator/endpoint riêng hoặc thay source Q11.

- Ba trạng thái tách biệt:
  `CHUA_XAC_MINH`, `DA_XAC_MINH_KHONG_KHAI`,
  `DA_XAC_MINH_NGAY_KHAI`. Nguồn cần đến từ oracle
  độc lập của ngày/Trực; hiện không tự tính.
- Chỉ khi **đã xác minh là ngày Khai** và mục Q11 đã khóa,
  bỏ **`chuNen`** tại ba mục nêu trên. Không xóa
  `coNenGoc` hay tạo Nên/Kị mới.
- Nửa sau `亦不註忌遇忌則註` **chưa hoàn thiện**:
  không được tùy ý xóa hoặc phục hồi `chuKy` khi chưa biết
  Kị riêng nào được sách cho phép giữ. Vì vậy hiện giữ
  `chuKy` nguyên như đầu ra các phép có nguồn trước,
  và ghi `chuKy=GIU_NGUYEN_CHUA_KHOA_NGOAI_LE_KY`
  trên mỗi trace PC27. Không diễn giải đây là PC27 verified full.
- Bản ghi source không có / chưa khóa, hoặc thiếu condition,
  **không** bị suy thành ngày tốt/xấu, không sinh target Q11.

## Kiểm thử, giới hạn

9 synthetic tests mới kiểm ba section, ba trạng thái trigger,
giữ nguyên fact đầu vào, **không xóa Kị gốc trên ngày Khai**,
thiếu nguồn và trạng thái giả; đồng thời khóa sự khác biệt
với PC28. Chưa có independent date + factor oracle hoặc
rule precedence hoàn chỉnh.

**Không** chạy production annotate/date-selection; không
nâng cổng kiểm chứng Q10 PC27 chỉ vì đã có bộ thử này.

Xem [adapter ngày Khai thực tế, bảo vệ ngày giao tiết](d4-q10-pc27-real-day-evidence.md),
[khoản 28 cũng chỉ giải nửa Nên](d4-q10-pc28-partial-bark.md),
[Q10 clause inventory](d1-q10-pho-chu-clause-matrix.md),
[source-section relations PC17/20](d4-q10-pc17-pc20-source-relations.md),
[kernel shadow](d4-unified-annotation-shadow.md).
