# D4 — Chứng cứ vị trí Binh Phúc/Binh Bảo trong Quyển 4, KHÔNG phải Nên xuất quân của Quyển 11

**Đối chiếu trực tiếp nguồn ngày 01/12/2026:** hai tập của _Hiệp Kỷ Biện Phương Thư_, riêng **Việt Tập I Quyển 4 trang in 302–307 / PDF309–314** và Hán Quyển 4 `KR3g0051_004.txt`, SHA-256 **`e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae`**, WYG_004-1a, 9b–10b và 12b–13a. Ngoài ra ba mục Quân sự Quyển 11 §20/21/22, Việt Tập I trang in 849–850 / PDF856–857, Hán WYG_011-11b/12a, đều có các tên Nên `兵福` và `兵寶` cùng `兵吉` như **ba danh tính riêng**.

## Điều biết chắc từ nguyên thư

| Tên nguồn        | Vị trí được chính Hán Q4 ghi                             | Bản Việt Q4                                 | Hán Q4                                    | Giới hạn                                                                                                                                                                    |
| ---------------- | -------------------------------------------------------- | ------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `兵福` Binh Phúc | **建** Trực Kiến                                         | p302–305, cụ thể p303                       | WYG_004-1a, 9b–10b                        | Vị trí đúng không chứng nhận ngày xuất quân: chú giải nói hướng kẻ địch ở phương Kiến có thể **bất lợi hành quân**; ngay cả Kiến Dần tháng đầu xuân cũng có điều kiện riêng |
| `兵寶` Binh Bảo  | **除** Trực Trừ, trước Kiến một địa chi theo thứ tự ngày | p302, p306–307                              | WYG_004-1a, 12b–13a                       | Chữ Hán và Việt đều ghi cùng vị trí Trừ, nhưng vẫn là thần quân sự có ngữ nghĩa riêng; không đồng nhất với Cát Kỳ hoặc Binh Phúc                                            |
| `兵吉` Binh Cát  | **Chưa có định nghĩa vị trí Q4 tương ứng**               | Chưa chứng nhận vị trí trong nguồn bảng này | Không có dòng `建(兵吉/)` hay `除(兵吉/)` | Giữ `UNKNOWN`; tuyệt đối không dùng Trực Kiến/Trừ hoặc Trực Bế thay cho Binh Cát                                                                                            |

Điểm quyết định: Nguyên thư Q4 **không** cho phép suy rằng cứ ngày Trực Kiến là một ngày quân sự có thể chọn. Câu `若敵在建方則不利行師` (Hán WYG_004-10b) và **Thích ý Việt T1 p305** nêu trường hợp hướng quân địch. Nguồn Q11 có danh từ `兵福/兵寶` trong dòng Nên nhưng không tự giải quyết phần ngữ cảnh này, chưa đầy đủ phép cân và ngoại lệ Q10.

## Thay đổi trong một engine gốc

- Thêm **một chứng thư vị trí phụ** `viTriNguonQ4` vào **hai mệnh đề gốc** Q11 có ID `Q11:MILITARY:兵福` và `Q11:MILITARY:兵寶` của **cùng generic 73-section source compiler**, không lập vertical quân sự hay engine thứ hai. Chứng thư lấy tên, trang, hàng nguyên Hán từ **Q4 22-position source ledger** và xác nhận factor presence của **một lượt** `TinhYeuToNgayService.tinh` qua `kiemTraYeuToTheoTrucDaKhoa`; reject khi nhập giả mạo hoặc factor/source không nhất quán.
- Phần `ketQuaViTriQ4` được phân biệt **KHOP/KHONG_KHOP/CHUA_DU_CHUNG_CU**: ngày có tháng ổn định kiểm Trực Kiến/Trừ; ngày giao tiết đổi Chi tháng toàn ngày **UNKNOWN**; không lấy Trực ở giờ chính ngọ chứng nhận cả ngày.
- Phần **`ketQuaDieuKien` của chính câu Nên Q11** và `ketQuaNenQuanSuQ11` **vẫn `CHUA_DU_CHUNG_CU` kể cả vị trí KHOP**, `duocKetLuanNgay:false` bất biến. `兵吉`, `守日`, `四擊`, `兵禁` và các nguồn quân sự chưa có oracle ngày không bị mở phép. Cùng chứng thư có trên API tra ngày theo mục; Web hiển thị vị trí Quyển 4 và cảnh báo **“KHÔNG phải Nên xuất quân”**, kiểm chặn giả cờ kết luận.
- **4.320 phép đối chiếu vị trí** = 12 Chi tháng × 60 Can Chi ngày × 3 mục Q11 × 2 danh tính; riêng 360 phép khớp vị trí, 3.960 phép không khớp. **12 × 3** mục quân sự ở ngày giao tiết giữ cả hai vị trí UNKNOWN. HTTP công khai, năm ngày kiểm, chứng cứ nguyên văn, mutation giả factor nguồn và Web SSR. Không có day ranking.

## Điều KHÔNG được nâng trạng thái

Bản chất các mệnh đề Quân sự Q11 §20–22 **vẫn chưa có full source-dated Yi/Ji** do nhiều factor và ngữ cảnh chưa chứng minh. Nguồn Q4 theo Trực chỉ là **chứng cứ một toán hạng**; không thể cấp `KHOP_DIEU_KIEN` cho lời Nên quân sự, không thay thế `兵吉` bằng `兵福`, không mở tuyển chọn ngày hoặc giờ. Quyển 10 **0/31 full-day balancing oracle**, D4 **PARTIAL**.

**Bổ sung 01/12/2026:** [Binh Cát 兵吉 thuộc phép lịch riêng Q6 12×4](d4-q6-binh-cat-four-branches-three-military-yi.md) nay đã có source-day predicate cho ba lá Nghi Q11; Binh Phúc 兵福 và Binh Bảo 兵寶 Q4 vẫn chỉ có **vị trí** cần ngữ cảnh hướng/quân địch, không được đồng nhất. Những câu trong báo cáo cũ nói “Binh Cát UNKNOWN” nay chỉ đúng **ngày giao Jie/thiếu tháng**, không đúng ngày ổn định. Không có kết luận quân sự Q10.
