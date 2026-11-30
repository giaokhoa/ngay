# D1.5/D7 — Q33: khai sơn lập hướng KHÔNG đồng nghĩa tu sơn/tu hướng

Đọc **trực tiếp hai ảnh PDF Tập II trang 745–746, trang in 742–743**, mục **“Bàn về khai sơn lập hướng không giống với tu sơn, tu hướng”**. Hán bản đúng cùng đoạn: Kanripo `KR3g0051_032.txt`, tờ **WYG_032-39b..40b**, SHA-256 `adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87`. Không dùng OCR; các chữ nguyên Hán được test đối chiếu trong tệp archived byte-exact.

## Mệnh đề nguồn đã nhập

| Mã định danh                     | Tập II trang in / PDF | Tờ Hán  | Phạm vi có điều kiện                                                                                                              |
| -------------------------------- | --------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `KHAI_SON_LAP_HUONG:MOI`         | 742/745               | 39b     | Làm mới, dựng lại gọi khai sơn lập hướng; không luận chung bộ thần tu phương năm/tháng                                            |
| `TU_SON:SAU_NHA_CU`              | 742/745               | 39b–40a | Nhà đang ở sửa phần **sau** gọi tu sơn, **không** coi là khai sơn; phải xét phạm vi tu phương                                     |
| `TU_HUONG:TRUOC_NHA_CU`          | 742/745               | 40a     | Sửa phần **trước** gọi tu hướng, không phải lập hướng mới; không bỏ tu phương                                                     |
| `TU_TRUNG_CUNG:CO_NHA_TRUOC_SAU` | 742/745               | 40a     | Chỗ sửa phía trước **và** phía sau đều có nhà thì thêm phạm vi Trung cung                                                         |
| `TU_TAO:CHU_NHA_KHONG_LOI`       | 743/746               | 40a     | Chủ nhà đang ở gặp trường hợp nhà hiện hữu không lợi và sửa gấp, nguồn đề cập tránh ra ở nơi khác; không biến thành phép chọn giờ |
| `TU_PHUONG:KHONG_BO_SAT_PHUONG`  | 743/746               | 40b     | Tu sơn/tu hướng còn xét phương sát; khai sơn lập hướng mới không đồng nhất quy tắc                                                |
| `TU_SON:TAM_SAT_O_HUONG`         | 743/746               | 40b     | Tu sơn không được bỏ Tam sát ở **hướng**, văn bản còn điều kiện tháng                                                             |
| `TU_HUONG:TAM_SAT_TUE_PHA_O_SON` | 743/746               | 40b     | Tu hướng vẫn xét Tam sát/Tuế phá ở **sơn**; không chỉ xét hướng trước nhà                                                         |

Đây là **8 mệnh đề có điều kiện**, không phải 8 oracle theo ngày. Không tự tính Tam sát/Tuế phá chỉ nhờ có chữ trong bản sách; chưa kiểm toàn bộ thứ tự Q2/Q3/Q8/Q10, chưa có Long–Sơn–Hướng được định vị chính xác, chưa có kiểm chứng cùng hoạt động Q11 và ngoại lệ.

## D1.5 phân loại điều kiện đầu vào, không lấy DOB

`phanLoaiNguonTuTaoQ33` phân loại đúng bối cảnh được người dùng **chỉ rõ**: `LAM_MOI` (khai sơn lập hướng), `SUA_NHA_DANG_O` + `PHIA_SAU` (tu sơn), `SUA_NHA_DANG_O` + `PHIA_TRUOC` (tu hướng). Nếu trước và sau chỗ sửa đều có nhà (`nhaHaiPhia=true`), hàm thêm mệnh đề Trung cung tương ứng. Sửa nhà nhưng **không nêu rõ phía** trả `CHUA_KHOA_PHAM_VI_THUC_TE`, không tự chọn một hướng. Đầu vào giả, mâu thuẫn hoặc sai kiểu được từ chối bằng `LOI_CAU_TRUC`.

Kết quả chỉ là **`maMenhDePhaiDoc`** để tra nguồn; mọi nhánh `duocPhepKetLuanNgay=false`. Không yêu cầu tuổi/năm sinh riêng ở bước này; không đổi các profile chuyên sâu thành lựa chọn ngày đã chứng minh.

## Cổng nguồn và phiên bản

- `MENH_DE_TU_TAO_Q33` lưu ID, tên Việt, tờ/trang, chữ Hán và hai nguồn, trạng thái `VIET_HAN_DA_DOI_CHIEU_CHUA_CO_ORACLE`.
- `kiemTraMenhDeTuTaoQ33` chống thiếu/trùng, sửa câu Hán, dời folio/trang Việt, bịa trạng thái verified day; được gọi tại bootstrap trước Nest app.
- Dấu vết `HIEP_KY_SOURCE_REGISTRY_V1:<SHA>` tính thêm tám mệnh đề. Thay bản chép/điều kiện nguồn sẽ đổi source content revision; **không** cấp phép oracle D4.
- Focused tests so khớp trích chữ với đúng tờ của Hán bản, kiểm phân loại mới/sau/trước/Trung cung/sai đầu vào/không cho tự quyết định. TypeScript/lint đạt. **CI toàn repo tắt theo chỉ thị trước của người dùng**, chưa merge hoặc cấp chứng nhận.

**Chưa đạt:** D1.5/D7 full profile và phép không gian; D4/D5 toàn phần; 0/31 Q10 full-day oracle. Các quy tắc ở đây là nguồn có điều kiện, không phải lời khuyên xây nhà hoặc ngày tốt.

**Luồng tra cứu bối cảnh ở API/UI:** [D1.5 Q33 construction-source-scope](d1-q33-construction-context-source-reader.md) đã gắn phép phân loại này vào POST nguồn và form reader, không cần DOB/ngày dân sự. Đây **không** phải phép chọn ngày.

## Đưa nguồn vào cùng tra cứu nguyên thư Q33

Mục Q33 trong \`GET /book/volumes/33/source-evidence\` có thêm chính tám mệnh đề này (cùng với 60 cặp tương chủ + bốn mệnh đề trước bảng), không mở evaluator mới. Giao diện **Tra cứu → Quyển 33** cho đọc cả tám đoạn bằng hai nguồn Việt–Hán. Client fail-closed với ID/folio/chữ Hán/scope/trang, không cho một thay đổi “thêm oracle chọn ngày” đi qua. Build \`sourceRegistryRevision\` có tính toàn bộ tám đoạn; bối cảnh chọn ngày vẫn cần Q2/Q3/Q8/Q10/Q33–34 nên chưa khẳng định ngày tốt.
