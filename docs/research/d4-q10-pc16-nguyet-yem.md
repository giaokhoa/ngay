# D4 — Q10 khoản 16: Nguyệt yếm, chặn Nên công vụ và đổi Tuyên → Bố

**Mức hoàn thành:** semantic shadow transformation có điều kiện, **chưa có date/factor oracle**.

## Nguồn đọc đối chiếu

- **Việt Tập I, trang in 836 (PDF trang 843)**: Khi
  _Nguyệt yếm_ Kị đế vương xuất hành, lên quan, không ghi Nên
  cho _ban chiếu, thi ân phong chức, ra lệnh công khanh/chiêu hiền,
  cử chính trực_; nếu có Nên Tuyên chính sự thì đổi thành Bố chính sự.
- **Hán pinned**, Q10 `鋪註條例`, `WYG_010-75a`,
  nguyên khoản:
  `凡月厭忌行幸上官不註宜頒詔施恩封拜詔命公卿招賢舉正直遇宜宣政事之日則改宣為布`.
- **Q11 headings nguyên bản**:
  `SECTION_06 頒詔`, `SECTION_08 施恩封拜`,
  `SECTION_09 詔命公卿招賢`,
  `SECTION_10 舉正直` là bốn mục bị lược **chú Nên**.
  `SECTION_12 宣政事` là nguồn Nên cần đổi nhãn thành
  `SECTION_13 布政事`. Hành hạnh và Thượng quan liên quan
  đến các section gộp, không tự suy điều kiện từ một chữ
  `行幸` hay một cờ `月厭` riêng.

## Một điều kiện nguồn, hai hiệu ứng — không thêm evaluator

Truyền **`context.nguyetYemPC16`** thuộc đối tượng ngữ cảnh có kiểu `NguCanPhoChuQ10` cho `thuKernelPhoChuQ10Shadow`,
và **một** bảng `MUC_Q11_KHONG_CHU_NEN_PC16` gồm đúng 4
source-section IDs. Tuyệt đối không tạo endpoint hoạt động
`/pc16` hay một bộ chấm ngày riêng.

`CanCuNguyetYemPC16.tinhTrang` nhận một trong ba trạng thái:

| Trạng thái                                        | Ý nghĩa                                                       | Kết quả                                                                                 |
| ------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `CHUA_XAC_MINH`                                   | Chưa có oracle độc lập cho tổ hợp Nguyệt yếm + hai Kị công vụ | Không thay chú, trace thiếu chứng cứ                                                    |
| `DA_XAC_MINH_KHONG_PHAM`                          | Đã xác minh **không** phạm tổ hợp nêu trong PC16              | Không thay chú, trace không phạm                                                        |
| `DA_XAC_MINH_NGUYET_YEM_KY_HANH_HANH_THUONG_QUAN` | Đã có chứng cứ đúng tổ hợp từ lớp factor/date độc lập         | Chỉ bỏ `chuNen` cho bốn đích được khóa và đổi nhãn Tuyên → Bố khi Tuyên thực có chú Nên |

- `vetNguCanPC16` ghi quyết định cho từng source-section ID.
  Kết quả **không** xóa `coNenGoc` hay đổi `coKyGoc`.
- PC16 còn tạo `vetDoiNhanNen` tương tự PC15 nhưng gắn
  `maKhoan=Q10:PHO_CHU_16`, **không** phát sinh một `宜`
  gốc mới ở Bố chính sự.
- PC15 dùng Vãng vong, PC16 dùng Nguyệt yếm; cả hai
  có thể có trace riêng, nhưng không tạo hai verdict hoặc
  hai Dụng sự mới. Hiển thị/chống trùng label là việc của
  renderer phô chú sau khi tất cả clauses được source-lock.
- Target nguồn chưa khóa, không có Nên hoặc absent thì không
  tạo kết quả Nên mới. Không truyền điều kiện PC16 qua
  PC13 hoặc bất kỳ quan hệ khác như hiệu ứng tự động.

## Kiểm thử và giới hạn bắt buộc

**9 synthetic tests** khóa Hán văn, bốn đích, phép đổi nhãn,
ba trạng thái proof, input raw bất biến, thiếu source,
trùng PC15+PC16, và không suy PC16 khi không có ngữ cảnh.

**Chưa được xác minh**: thời điểm Nguyệt yếm trong từng
tháng tiết khí, việc `行幸`/`上官` trong trường hợp
Q11 gộp, và oracle độc lập cho ngày cụ thể.
`DA_XAC_MINH...` hiện chỉ được cấp bởi test fixture,
không có đường nào tự lấy từ production. Tất cả vẫn
**SHADOW**; không sửa API trả kết luận chọn ngày.

Xem [bộ dựng chứng cứ Nguyệt yếm từ ngày thực](d4-q10-pc16-real-day-evidence.md),
[31 clause Q10](d1-q10-pho-chu-clause-matrix.md),
[projection PC15](d4-q10-pc15-annotation-rename.md),
[kernel shadow chung](d4-unified-annotation-shadow.md).
