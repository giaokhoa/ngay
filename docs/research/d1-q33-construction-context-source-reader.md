# D1.5/D7/D8 — Tra cứu đúng mệnh đề tu tạo Quyển 33 theo bối cảnh

Ngày 30/11/2026. Dùng **duy nhất** nguồn Việt Tập II trang in **742–743 / PDF745–746** và Hán bản Quyển 33 `論開山立向與修山修向不同`, tờ **WYG_032-39b..40b**, từ [bản đọc source scope](d1-q33-construction-orientation-scope.md). Mục tiêu là **chọn đoạn nguyên thư cần đọc**, không chọn một ngày.

## Đã có API HTTP và giao diện

**`POST /book/volumes/33/construction-source-scope`** là thao tác tra nguyên thư, HTTP **200**, không ghi dữ liệu người dùng. Nhận chính xác một trong các bối cảnh:

- `{"loai":"LAM_MOI"}`: tra **khai sơn lập hướng**; không tự xem việc này là tu sơn hoặc tu hướng nhà đang ở.
- `{"loai":"SUA_NHA_DANG_O","viTriTuSua":"PHIA_SAU"}`: tra **tu sơn**, phép tu phương, chứng cứ Tam sát ở hướng.
- `{"loai":"SUA_NHA_DANG_O","viTriTuSua":"PHIA_TRUOC"}`: tra **tu hướng**, phép tu phương, chứng cứ Tam sát/Tuế phá ở sơn.
- `"nhaHaiPhia":true` khi sửa: thêm mệnh đề **Trung cung** vì có nhà cả trước và sau chỗ sửa.
- Chưa biết vị trí / `"viTriTuSua":"KHAC"`: báo **`CHUA_KHOA_PHAM_VI_THUC_TE`**, `thieuNguCanh=["viTriTuSua"]`, không tự áp một loại tu sửa khác.

Input tuyệt đối **không nhận** `namSinh`, `ngayDanSu`, địa chỉ, góc la bàn hoặc các trường không thuộc hợp đồng; sai kiểu hoặc bịa thông tin bị HTTP **400**, không echo lại dữ liệu cá nhân. Không gọi ephemeris/dịch vụ ngày, không tính toán Can Chi sinh hoặc xem tuổi.

Response trả `quyen=33`, `tinhHuongNguon`, danh sách **ID đúng các mệnh đề nguyên thư** `maMenhDePhaiDoc`, nguyên đoạn Hán/Việt và folio/trang của chúng; nếu thiếu bối cảnh thì trả danh sách rỗng, không suy an toàn. Luôn giữ `canBoSungNguonQ2Q3Q8Q10=true`, `duocPhepKetLuanNgay=false`. Dữ liệu 8 mệnh đề đã qua `kiemTraMenhDeTuTaoQ33()` ở bootstrap.

Giao diện **Tra cứu → Lợi dụng → Quyển 33** đã có phần “Tra mệnh đề xây mới hoặc tu sửa — không chọn ngày”, hiện sau khi tải source Q33 gốc. Người dùng chọn loại công việc, vị trí tương đối, có/không nhà hai phía; bấm tra mới POST, không tự gửi khi mở trang; hiển thị mệnh đề nguồn hoặc thiếu ngữ cảnh, không hiển thị ngày tốt/xấu. POST được abort khi đổi lựa chọn hoặc unmount để không đè kết quả cũ.

**Client anti-tamper**: `q33-construction-scope.ts` so response với chính **8 đoạn đã xác minh** của `GET /book/volumes/33/source-evidence` và chuỗi ID cần đọc tương ứng từng lựa chọn, có kiểm đúng số lượng, thứ tự, lời trích Hán, hai source refs, cờ no-day-oracle và không có trường thừa. Tráo lời dẫn hoặc tự nâng `duocPhepKetLuanNgay` phải bị chặn. Không sinh một engine ngày khác ở frontend.

## Kiểm thử và giới hạn

- Unit API: xây mới / tu sơn sau nhà / tu hướng trước nhà / Trung cung / thiếu vị trí / sai input / dữ liệu cá nhân.
- **HTTP Nest thực:** 200 với 4 chứng cứ tu sơn + Trung cung, 400 với `namSinh`/ngày/góc tự ý, 404 với GET vì đây là POST cho bối cảnh; không phá `GET /book/volumes/33/source-evidence`.
- Unit web kiểm bộ chứng nguồn thật theo trạng thái yêu cầu, giả kết quả chọn ngày, tráo lời Hán, thay source list, thiếu Trung cung, thiếu vị trí, HTTP lỗi/abort; SSR đầu trang không tự fetch.
- Kiểm thử tập trung, TypeScript và lint cục bộ. **CI GitHub workflow tắt theo yêu cầu, draft PR #334 chưa merge.**

Đây là **bước D1.5 nhập bối cảnh nguồn**, không có mệnh đề chứng minh một ngày tốt hoặc xấu. Chưa có giải Long–Sơn–Hướng, ngữ cảnh tuổi nhà/bản mệnh chuyên sâu, nguồn Q2/Q3/Q8/Q10 và ngoại lệ Q33–34; **D1.5, D7, D8 vẫn PARTIAL**.
