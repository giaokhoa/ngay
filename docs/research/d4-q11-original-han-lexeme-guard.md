# D4 — Đối chiếu chữ Hán đúng mục và đúng phía 宜/忌 cho từng rule Q11

**Phạm vi:** cổng chứng cứ nguyên văn Hán **trước** khi tạo một dấu vết Nên/Kị từng quy tắc. Không phải bộ phân tích cú pháp đầy đủ, không phải phép cân Quyển 10, không cấp ngày tốt.

## Vì sao cần cổng này

Trước đây `sourceRuleQ11DaKhoa` chứng nhận rule có đủ hai ref **cùng đề mục Q11**; phép tính thần sát độc lập chứng nhận một factor đúng ngày. Nhưng hai điều ấy **chưa** chứng minh đúng **từ thần sát/điều kiện trong chính câu 宜 hoặc 忌 của mục gốc**: một rule đặt nhầm yếu tố hoặc đảo phía Nên/Kị vẫn có thể trông như “nguồn đầy đủ”.

Sau khi đã khóa nguyên văn Hán 73 mục, [hồ sơ Hán Q11](d1-q11-73-verbatim-han-clauses.md), thêm cổng thứ ba:

**Đúng Q11 section ID → đúng raw 宜/忌 side → chữ Hán/tên khác đã đối chứng → đúng phép tính factor → raw witness.**

Không được tạo raw witness chỉ vì một mục có dòng 宜. Mỗi `DauVetDieuKienNguonQ11` nhận `chuHanCuaDieuKien`: **nguyên chữ Hán**, vị trí ký tự trong đoạn gốc, loại bằng chứng `TEN_GOC`, `DI_THE_CHU`, `TEN_KHAC_NGUON_GOC` hoặc `CU_PHAP_NGAY_TRUC`. API tra ngày hiển thị chữ ấy bên cạnh ref Hán–Việt. Không có chữ đúng phía → **`soRuleChuaDuNguon` tăng, không sinh Nên/Kị giả**.

## Tên khác phải đến từ đúng sách

- **天后** trong §36 求醫療病 thay cho **驛馬** là cùng vị trí theo Hán Q6 WYG_006-8b, không sinh hai thần sát; ghi nhận phép đồng vị theo nguồn.
- **除神** là tên khác của **五離** ở Q5; **咸池** cùng **大時** ở Q6; **九焦** cùng **九坎** ở Q5. Chỉ cho phép danh sách alias tường minh này, không suy tên có chữ gần giống.
- Dị thể tự dạng `德/徳`, `刼/劫`, `䕶/護` được chuẩn hóa **chỉ khi so khớp**; dấu vết trả về vẫn là **chữ Hán đúng như bản WYG**, không đổi byte nguồn.
- `天徳` **khác** `天徳合`, `月徳` khác `月徳合`: bộ tìm chữ không được lấy một phần tên Hợp làm bằng chứng cho Đức đơn. `一日` không được lấy từ `二十一日` của cùng đoạn.
- Nhóm chữ `建日` có trường hợp Hán `月建`, `破日` có `月破`; `亥子日` là nhóm hai Chi ngày, không phải một thần sát mới. Các phép đọc Can, Chi, Trực, ngày âm và Thổ vượng được xác nhận **đúng từ**, chưa tự giải hết phạm vi nguồn.

## Oracle và ý nghĩa của số liệu

Trên **614 rule code đã có phương pháp đọc** và **đã được gắn nguồn nguyên bản Q11**, đã kiểm từng rule against **đúng đoạn raw Hán 宜 hay 忌**, đủ chữ, vị trí và bản sao tên khác. Đây là **614/614 so khớp chữ trong TẬP CODE ĐÃ ĐỌC ĐƯỢC**, không là số mệnh đề đã biên dịch hết Quyển 11. 10 rule code vẫn chặn nguồn (Mẫu Thương, Vô Lộc, Thượng Sóc, Phục/Xã, Sóc–Huyền–Vọng); 35/73 mục chưa crosswalk.

Các kiểm thử bổ sung bao gồm **sai phía Nên/Kị**, source-ref chính xác nhưng factor tên sai, nguồn không có dòng 宜 (§67), dị thể Hán/Q5/Q6, 614 rule matched spans và API client từ chối dấu vết không có hoặc sai chữ nguồn. Hai phép tra ngày→việc và việc→ngày dùng chung logic; không tính lại factor.

**Cảnh báo đặc biệt:** `又`, `與`, `併`, `止`, `後`, dấu chú trong ngoặc và thứ tự ưu tiên/ngoại lệ Quyển 10 vẫn **chưa được chứng minh là đã biên dịch hết**. Tìm đúng tên trong văn bản không có nghĩa đã đủ toàn bộ tổ hợp điều kiện. Giữ `daKhoaToanBoMucQ11=false`, `duocKetLuanNgay=false`, Q10 0/31 full oracle và gate fail-closed. Khi làm tầng cú pháp tiếp theo phải bảo toàn nguyên chữ và gắn chứng cứ cho **toàn mệnh đề**, không chỉ token.

Xem [lõi một danh tính Q10/Q11](d4-q10-q11-original-section-identity.md), [nhóm nguồn còn chặn](d4-q4-yinyang-set-unread-source-gates.md), [mô hình hệ thống](../system-blueprint.md).

**Sau cổng lexical:** [Cổng ngữ pháp source-witness](d4-q11-source-grammar-boundary.md) vẫn có quyền **chặn** một rule tìm đúng chữ, nếu chữ chỉ nằm trong mệnh đề \`又…與…併者\`, \`止\`, \`土王用事後\` hoặc khoảng tiết khí chưa có oracle. Khớp chữ không phải khớp ý nghĩa.
