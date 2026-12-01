# D1.3/D7 — “Bàn về tu sơn phương”: phân ba loại phương, không dùng làm lịch phán ngày

Ngày đọc: 30/11/2026. Trực tiếp mở hình **Tập II PDF pp747–749, trang in 744–746**; đoạn quy tắc gốc ở trang in **744–745**, trang **746** là phần “THÍCH Ý” diễn giải lại và chưa chuyển độc lập thành oracle. Hán: `論修山` Quyển 33, **WYG_032-40b..42a**, văn bản archive `KR3g0051_032.txt` SHA-256 `adef32b89b2d117ec9800a0fef043ee40471db459561852de661f0d44acb5b87`.

**Chú ý sai khác tên mục:** bản Việt in “BÀN VỀ TU SƠN PHƯƠNG”, Hán bản ghi `論修山`; đây là tên đề mục từng bản, không tự sửa nhan đề bản kia.

## Các mệnh đề đã chuyển sang dữ liệu typed có source

| Nội dung nguồn                                                                                                      | Trang Việt / tờ Hán | Giới hạn code                                                                   |
| ------------------------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------- |
| Định Trung cung, dùng la kinh xác định phương tu                                                                    | 744 / WYG_032-40b   | Không lấy một độ la bàn do frontend tự tính làm Long/Sơn/Hướng đủ oracle        |
| Kiểm phương theo **năm → tháng → ngày**                                                                             | 744 / 41a           | Không đảo thứ tự và không tuyên chọn được một ngày                              |
| Các trường hợp bất khả tu: Mậu Kỷ năm, Tuế phá, Thái tuế **mang hung sát**, Đại nguyệt kiến/Tiểu nhi sát theo tháng | 744 / 41a           | Không biến “mọi phương Thái tuế đều kị” thành nguyên tắc tuyệt đối              |
| Loại 1: **không lợi phương** (không đại hung, không đại cát)                                                        | 744 / 41a           | Cần thêm tháng/ngày đúng nguồn; không mặc định tốt                              |
| Loại 2: **phương có cát thần**, Thái tuế mang cát không mang hung                                                   | 744 / 41b           | Phải xét điều kiện đầy đủ và bản mệnh, không mặc định tốt                       |
| Phương cát “**phù thì tốt, khắc thì không**”                                                                        | 745 / 42a           | Nguồn có nguyên tắc nhưng chưa có bộ tính tháng/vượng tướng đã được oracle kiểm |
| Loại 3: **hung sát có thể chế**, trừ Mậu Kỷ/Tuế phá/Thái tuế mang hung                                              | 745 / 42a           | Chữ “có thể chế” không có nghĩa tự chứng minh được cách chế                     |
| Mâu thuẫn **phù cát** với **khắc sát**                                                                              | 745 / 42a           | Không áp cả hai vào một điểm số; phải giải ngoại lệ và điều kiện riêng          |

Dữ liệu `MENH_DE_TU_PHUONG_Q33` lưu **8 nguồn có trang/tờ Hán nguyên văn**, nhan đề song ngữ, phân loại và giới hạn. Hàm `traNhomNguonTuPhuongQ33` chỉ chọn nguồn để **đọc**: nhóm `KHONG_LOI_KHONG_HUNG`, `CAT_THAN`, `HUNG_SAT`; nếu `CHUA_KHAO_SAT`, trả không có nguồn áp dụng đã xác định; không chọn hướng/ngày. Không yêu cầu DOB hoặc áp quan hệ năm sinh cho luồng xem lịch phổ thông.

`kiemTraMenhDeTuPhuongQ33` khóa 8 ID, trang Việt/PDF và chính xác câu Hán ở tờ nguồn, chống nguồn giả, scope giả, đảo tên đề mục và lỗi nâng `duocPhepKetLuanNgay` thành true. Được nối vào **bootstrap source registry audit** và source build revision, tức thay nội dung statement sẽ có source fingerprint khác; không biến fingerprint thành `ruleRevision` cho kết luận Q10.

**Kiểm thử**: trích đúng chữ Hán trên từng folio, ba loại nguồn, chưa khảo sát, mẫu không thể tu, không trộn phù/khắc, từ chối nguồn giả và kết luận ngày. **8/8 focused tests** cho dữ liệu này, 21/21 khi kiểm cùng bootstrap/revision đã đạt. Đã chạy TypeScript và lint cục bộ. **GitHub CI vẫn tắt** theo yêu cầu; chưa mở PR, chưa merge hoặc nghiệm thu D4/D7.

**Phần còn thiếu:** cách định Trung cung bằng la kinh có reference space/Q2/Q3/Q8, bảng tính đầy đủ Mậu Kỷ/Tuế phá/Tam sát/Đại nguyệt kiến/Tiểu nhi sát và phép chế hợp lệ, các ngữ cảnh chủ nhà D1.5, oracle ngày Q10/Q11 và ngoại lệ xung đột. Không tự phán ngày trong bất kỳ nhánh nào.

## Mở tra cứu công khai có kiểm chứng

Chính tám mệnh đề này đã được đưa vào reader hiện có \`GET /book/volumes/33/source-evidence\`, không tạo API lịch mới. Web hiển thị ở **Tra cứu → Lợi dụng → Quyển 33**, có kiểm literal witness và scope trước khi hiển thị. Trường \`duocPhepKetLuanNgay=false\` trên mỗi đoạn và \`soMenhDeTuPhuongDuocPhepKetLuanNgay=0\` trên toàn bảng **không đổi**. Dấu vết \`sourceRegistryRevision\` bao gồm nội dung tám mệnh đề, nhưng không chứng minh quyết định cát/hung.
