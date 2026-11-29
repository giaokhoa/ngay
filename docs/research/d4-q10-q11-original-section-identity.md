# D4 — Quyển 10 ↔ Quyển 11: một danh tính nguồn cho một bộ luận

**Mốc kiến trúc:** sau khi khóa nguyên văn Hán **31 khoản Q10** và **73 mục Q11**, không để hai namespace đi vào cùng kernel. **SHADOW**, không nâng kết luận ngày.

## Lỗi kiến trúc được loại bỏ

Lớp Phô chú đầu tiên có 11 mã quy chiếu lịch sử gắn với vertical phần mềm, ví dụ `Q11:CAU_PHUC`, `Q11:KHAI_THI`, `Q11:AN_TANG`; lớp Quyển 11 đã quy chuẩn theo đúng thứ tự mục sách `Q11:SECTION_02`, `Q11:SECTION_51`, `Q11:SECTION_72`. Khi một tác động Q10 truyền sang Q11 bằng ID cũ, bộ luận phải đổi lại ID mới; làm vậy trong vòng lặp từng quy tắc dễ tạo **hai mạng tác động cùng một việc**, rủi ro lược Kị nhầm mục.

**Quyết định:** `Q11:SECTION_01..73` là **danh tính duy nhất bên trong bộ luận nguồn**. Legacy ID là **khóa alias ở ranh nhập liệu/di sản**, tuyệt đối không thành mệnh đề nguồn thứ hai.

## Cách triển khai

- `q10-q11-source-link-graph.ts` chiếu **11 liên kết cũ** vào **11 mục nguyên thư duy nhất** bằng khóa đồng thời: mã vertical, **đầu đề Hán gốc** (một đầu đề có thể bắt đầu bằng `般移` rồi có chữ tiếp), **trang mở đầu WYG**, và ledger nguyên văn Hán 73 mục. Không tra bằng tên tiếng Việt hoặc chuỗi URL.
- **13 hướng liên thông** của PC12/19/22/24/25 được chiếu thành cặp **mã `Q11:SECTION_XX`**. Nguyên văn tương ứng của **31 khoản Q10** phải chứa tên nguồn và tên đích (kiểm alias chữ viết **啓/啟**, **劵/券**). Từ chối nguồn thiếu, mệnh đề tự nối chính nó, ID lặp hoặc thiếu.
- `thuKernelPhoChuQ10Shadow` dùng **trực tiếp** source IDs từ bản đồ, không đổi từ `Q11:CAU_PHUC` sau khi tính. Kết quả `vetLienThong` theo **một danh tính sách** giống `vetNenKy`, `vetLienThongMucNguon` và `q11-native-fact-witness`. Không thay dữ kiện Nên/Kị gốc khi một Kị bị lược khỏi bản chú.
- `thuPhoChuLienThongQ10` cũng dùng **cùng source graph làm mặc định**, fail-closed với input/link chứa ID di sản hoặc section không thuộc 73. Các mã di sản tồn tại ở `hiep-ky-q10-q11-canonical.ts` **chỉ như nguồn mapping cần kiểm**, không là mặc định của bộ luận.
- PC23 **không tạo cạnh mới**: Hán có cụm `開市立劵交易` nhưng bản Việt lược khoản, và cụm từ ấy không phải một mục Dụng sự thứ 74. Không tạo danh tính mới, không bật runtime.

## Chứng cứ và giới hạn

Bộ oracle ghép nguồn kiểm **11 ánh xạ** và **13 hướng** với đúng 31 đoạn Hán Q10, 73 đoạn Hán Q11 và trang WYG; kiểm các trường hợp PC22 **không lan dây chuyền** (đọc điều kiện từ trạng thái nguồn trước vòng cập nhật), PC19 **遇徳猶忌** giữ Kị, PC25 cần **有宜** chứ không chỉ không chú Kị, PC23 không tạo bộ máy, input alias cũ fail-closed. Cùng bộ kiểm cũ thử các mệnh đề bằng cùng namespace mới; không phát sinh phép chọn ngày.

**Chưa xong:** 13 hướng SHADOW mới đồng bộ danh tính **không đồng nghĩa 13 oracle ngày thực**; Q10 31 khoản full-oracle vẫn 0, Q11 73 mục full-oracle chưa đủ, nhiều câu `又`/`止`/`後` còn cần biên dịch theo điều kiện. Bản Việt PC23, hai Xã Q12, phương vị/người/giờ chuyên biệt vẫn là cổng chặn.

Xem [Nguyên Hán Q10](d1-q10-31-verbatim-han-integrity.md), [Nguyên Hán Q11](d1-q11-73-verbatim-han-clauses.md), [cổng nguồn hiện tại](d4-q10-q11-source-readiness-gate.md).
