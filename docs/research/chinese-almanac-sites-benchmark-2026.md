# Benchmark Trung Quốc: website xem Hoàng lịch, tuyển ngày và nguồn sách

Status: **RESEARCH / NON-NORMATIVE**, 2026-11-29. Không sửa quyết định
kiến trúc của [ADR 0013](../decisions/0013-book-led-core-flows.md);
đây là khảo sát để kiểm chứng/hoàn thiện thiết kế.

## 1. Câu hỏi và kỷ luật bằng chứng

Cần phân biệt ba câu hỏi: (a) nền tảng nào thực sự có lưu lượng lớn,
(b) người dùng đi từ đâu đến đâu trên website, và (c) có **chứng cứ
sử dụng** `欽定協紀辨方書` hay chỉ tự nhận là “Hoàng lịch”.
Không lấy website lớn làm oracle đúng sách. Không dùng traffic của
**toàn domain** làm traffic riêng của trang lịch hoặc ứng dụng mobile.

**Đo lường kiểm chứng được (Similarweb tháng 6/2026, ước tính,
không phải analytics nội bộ):**

| Domain       | Lượt truy cập ước tính/tháng | Xếp hạng toàn cầu | Chú ý                                                          |
| ------------ | ---------------------------: | ----------------: | -------------------------------------------------------------- |
| `2345.com`   |               **30,9 triệu** |            #2.609 | Cổng điều hướng và công cụ tổng hợp; phần lịch chỉ là một phần |
| `tianqi.com` |                **1,6 triệu** |           #39.923 | Hệ thống thời tiết; phần lịch thuộc `wannianli.tianqi.com`     |
| `buyiju.com` |                **1,1 triệu** |           #44.404 | Cổng thuật số tổng hợp; Hoàng lịch là một phân hệ              |

Nguồn: https://www.similarweb.com/website/2345.com/ ;
https://www.similarweb.com/website/tianqi.com/ ;
https://www.similarweb.com/website/buyiju.com/ .
Số liệu kỳ **6/2026**, không nói là mới nhất tháng 11/2026.
Không có lượng truy cập đáng tin của riêng `tools.2345.com/rili`,
`wannianli.tianqi.com`, `zhenghuangli.com`, `lexcn.net` hoặc
`huangdaojiri.com`: ghi **CHƯA XÁC MINH**, không tự ước lượng.

## 2. Nhóm A: nền tảng lớn, học luồng người dùng

### 2345 万年历 / 吉日查询 — phân tầng lịch và tìm ngày

- Lịch: https://tools.2345.com/rili
- Tìm ngày: https://tools.2345.com/shhfw/jiri
- Chọn năm/tháng, việc (dropdown khoảng 18 việc thường dùng:
  `搬家/安床/祭祀/丧葬/动土/装修/出行/订婚/结婚/赴任/开业/怀孕/
开工/理发/沐浴/祈福/乔迁/交易`) và `宜` hoặc `忌`.
- Trang tìm ngày có dùng cụm `以事为经以神为纬，以神为目以事为纲`,
  rất gần **lời dẫn Q11**. Điều này là **chứng cứ sử dụng thuật ngữ/phương
  pháp**, **không** chứng minh code đọc toàn bộ Q10/Q11.
- Các bảng Nên/Kị theo từng việc được đơn giản hóa; chưa công khai
  corpus, thuật toán xử lý xung đột, oracle/phiên bản sách.
- **Học:** lịch là công cụ phổ thông; tuyển ngày là thao tác riêng;
  việc ẩn trong selector, không nhân 18 sản phẩm. **Không học:** rút
  phô chú thành danh sách sao tốt/sao xấu không có nguồn kiểm chứng.

### 天气网万年历 — landing theo tháng và việc

- https://wannianli.tianqi.com/
- Ví dụ https://m.wannianli.tianqi.com/laohuangli/202611zhuangxiu.html
- Đi từ nhu cầu “sửa nhà tháng 11/2026” → danh sách 4 ngày ứng viên
  (theo site) → mỗi ngày có Can Chi, Nên/Kị, link xem giờ; có trang
  năm/tháng và liên kết nhiều mục. Danh sách dài từ khóa bên dưới phục
  vụ SEO, **không** nên mô phỏng vào điều hướng chính.
- **Học:** kết quả tuyển ngày xem theo tháng, có thể mở chi tiết từng
  ứng viên; nội dung và URL có thể hỗ trợ tìm kiếm theo nhu cầu.
- **Không suy:** số ngày được chọn hay kết luận từng ngày là oracle
  của _Hiệp Kỷ_. Không thấy công bố độc nhất nguồn Hán Q10/Q11.

### 卜易居 — phân hệ Hoàng lịch trong cổng rộng

- https://www.buyiju.com/
- Trang chủ đưa Hoàng lịch hôm nay (Nên/Kị) và đường dẫn phổ biến
  `搬家/装修/入宅/订婚/结婚/领证/开业/动土/出行`.
- Các mục “xem ngày” còn được khai triển thành trang SEO theo tháng
  và từng việc; các thuật khác được đặt ở nhóm điều hướng tách biệt.
- **Học:** chọn vài mục phổ biến làm quick actions; không đặt tất cả
  73 danh mục Q11 ngang cấp. **Không học:** trộn Hoàng lịch, tử vi,
  đặt tên, bói toán thành một engine hay một cơ sở nguồn.

### 老黄历网 / 特黄 sắc tìm việc (quy mô chưa xác minh)

- https://huangli.qqday.com/chajiri/
- Chọn `事项` + phạm vi `近3个月/整月`, liên kết chỉ khoảng **54**
  mục ở phía cuối. Ví dụ tuyển `订婚` bằng đối chiếu với
  `纳采/问名/订盟`:
  https://huangli.qqday.com/chajiri/dinghun
- Đây là ví dụ rõ về **mapping nhu cầu đời sống ↔ Dụng sự cổ**.
- **Giới hạn:** là phép lọc mục `宜` sẵn có (site tự nói như vậy),
  chưa chứng minh có luận phức tạp Q10/Q33.

## 3. Nhóm B: website công khai dùng Hiệp Kỷ (traffic chưa xác minh)

### 寿星·万年历 (寿星黄历)

- https://www.sxwnl.cn/
- Công khai dựa vào `钦定协纪辨方书` cho Hoàng lịch và tuyển ngày;
  lịch âm/dương theo tiêu chuẩn `GB/T 33661-2017`.
- UX mô tả nhiều module: `万年历`, `老黄历`, `择吉日`,
  `节日节气`, `藏历`, v.v. Tuyển ngày chia **生活 / 工商 / 建筑 /
  祭祀**. Phần mini-program có screenshot trên site.
- **Học:** phân biệt lịch / lịch chú / chọn việc, nhóm việc theo
  mục tiêu, đặc biệt xây dựng. Tự công bố nguồn, chưa chứng minh đầy đủ
  `鋪註條例`.

### 正黄历 (zhenghuangli)

- https://zhenghuangli.com/about
- https://zhenghuangli.com/zhishi/yiji
- https://zhenghuangli.com/jiri/2026-08/kaiye
- Tuyên bố dùng `钦定协纪辨方书` cho `宜忌/神煞/建除/黄黑道`.
  Tự diễn đạt bốn bước: định thần sát → tra từng Nên/Kị →
  điều chỉnh khi cát/hung gặp nhau → chú theo việc của Thông thư;
  nhắc Q3–9, Q10 (`宜忌等第`, `鋪注條例`), Q11.
- Trang chọn khai trương chú thích xét **ngày và năm sinh xung hợp**,
  **không** tự nhận là đã xét bát tự/giờ của cá nhân.
- **Học:** có nguồn và phạm vi rõ; hiển thị một việc hiện đại “khai
  trương” nhưng đối chiếu `開市` gốc; không giả vờ tính đầy đủ
  chuyên sâu. **Giới hạn:** tuyên bố site, chưa có độc lập source-oracle.

### 乐测命理 (lexcn.net) — xem đa phiên bản sách

- https://lexcn.net/about
- https://lexcn.net/guides/huangli-version-conflicts
- https://lexcn.net/guides/huangli-auspicious-days
- Default `钦定协纪辨方书`, cho chuyển giữa:
  `永吉通书`, `鳌头通书`, `象吉通书`, `玉匣记`, và
  **hiện đại thông hành**. Chính site cho ví dụ cùng ngày
  2026-09-18, `開市` được nhận là Kị ở bản thông hành,
  Nên ở tập rule Hiệp Kỷ đang hỗ trợ.
- Đáng chú ý: FAQ nói **lớp ngày** theo thông thư được chọn,
  nhưng **12 giờ** theo bản thông hành hiện đại; bản đối chiếu có
  **phạm vi hiện triển khai**, không cam kết kiểm hết sáu sách.
- **Học:** provenance phải có **book edition/version và tầng
  quy tắc**, không trộn kết quả nhiều sách rồi gắn một nguồn.
  Không cần mở tính năng đổi sách trước khi Ngày thật sự có
  hơn một corpus đã kiểm chứng.

### 黄道吉日 (huangdaojiri.com) — mô tả algorithm audit

- https://huangdaojiri.com/guanyu/suanfa/
- https://huangdaojiri.com/cidian/yiji/
- Tuyên bố port `cnlunar 0.2.5`, sửa theo _Hiệp Kỷ_, bổ sung
  `遇德猶忌`, `專忌`, `止忌某事餘皆不忌`, các loại ngày đặc biệt,
  đối chiếu Q10 `鋪註條例`. Có từ điển khoảng 113 thuật ngữ.
- **Học:** phân biệt nguồn cổ/thuật toán triển khai/dữ liệu mở rộng,
  glossary thuật ngữ cổ, xử lý xung đột dạng rules.
- **Giới hạn:** cần lấy ngày mẫu đối chiếu thực sự trước khi công nhận
  họ thực hiện đúng; traffic chưa rõ.

### 黄历 chinesehuangli.com — ánh xạ việc hiện đại

- https://chinesehuangli.com/zh/
- https://chinesehuangli.com/zh/modern-activities.html
- Tuyên bố dựa theo Q10/Q11/đẳng bảng/`鋪註條例`;
  ánh xạ `面试/签约/约会/产品发布/软件上线` sang việc cổ và
  **giải thích sự tương ứng**; công bố nguồn bổ sung như
  `GB/T 33661-2017`, Astronomy Engine, Open-Meteo và thư tịch.
- **Học:** không nhân “phát hành phần mềm” thành thần sát mới;
  dùng mapping có giải thích, nêu trường hợp không có tương
  đương chính xác. **Chú ý:** một số mapping chỉ là **diễn giải
  của nhà phát triển**, không nằm nguyên văn trong _Hiệp Kỷ_;
  không sao chép nguyên tắc như oracle.

## 4. Nhóm C: công cụ mã nguồn có tham khảo trực tiếp sách

**`OPN48/cnlunar`:** https://github.com/OPN48/cnlunar

- README mô tả tách lịch pháp, truyền thống và phần bổ sung; mỗi
  thần sát có tên, điều kiện xuất hiện, tập Nên/Kị.
- Tài liệu mô tả `get_AngelDemon` và bảng thần sát,
  dẫn trực tiếp Q9–11 của _Hiệp Kỷ_; kể cả `鋪注條例`.
- Tác giả **thừa nhận** chưa hoàn thành chuyển đổi toàn bộ nguyên thư
  và một số cách hiểu có thể chưa chính xác.
- Repo hiện ghi license **MIT**; phải kiểm tra mã/phiên bản/license
  của **đúng commit dùng**, không sao chép cả nội dung/code thành
  nguồn chân lý; testcase cần lấy trực tiếp từ bản Việt và Hán pin
  trong Ngày.
- Có `cnlunar-js` port theo MIT, nhưng port **không đồng nghĩa**
  oracle đúng sách: https://github.com/zither/cnlunar-js

## 5. Kết luận benchmark: thiết kế Ngày nên học và không học

| Bài toán                 | Lối vào nên dùng                                            | Nguồn học                 | Điều phải giữ đúng sách                                             |
| ------------------------ | ----------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------- |
| Xem ngày bất kỳ          | Lịch tháng → mở ngày → Nên/Kị có nguyên nhân                | 2345, 天气网              | Dữ kiện nguồn và Q10; không “ngày tốt vì N việc tốt”                |
| Chọn ngày cho việc       | Mục đích thường gặp/search → tháng → ngày ứng viên          | 2345, 天气网, qqday       | `選擇由事起`; không chỉ filter raw `宜` nếu cần luật phối hợp       |
| Việc có vai trò/ngữ cảnh | Progressive disclosure đúng role; giờ/phương vị nếu luật có | 寿星, lexcn, 正黄历       | Chỉ hỏi người, giờ, long/sơn/hướng khi sách có căn cứ               |
| Hiểu vì sao              | Trace từ việc → thần sát → Q10/ngoại lệ → dòng phô chú      | 正黄历, 黄道吉日, cnlunar | Việt + Hán có quyển/trang, confidence, không chép diễn giải website |
| Diễn giải việc hiện đại  | `modernIntent -> canonicalDungSu[]` có giải thích           | chinesehuangli, qqday     | Mapping là lớp sản phẩm, không được nhận là điều sách               |
| So khác biệt nguồn       | Khóa **edition** cho từng kết quả; nếu nhiều thì chọn rõ    | lexcn                     | Không pha Ngọc Hạp / Tượng Cát vào Hiệp Kỷ                          |

**Phản mẫu không nên lấy từ thị trường:**
trang nhiều từ khóa SEO được đặt thành top-nav, điểm sao tổng hợp,
chọn việc bằng tổng số mục Nên, coi cùng ngày ở mọi thông thư có cùng
một kết luận, ép mọi người nhập ngày sinh, và tuyên bố “đúng 100% sách”
chỉ vì nhắc đến sách trong trang giới thiệu.

## 6. Đề xuất quyết định tiếp theo (CHƯA phê chuẩn sửa code)

Trước khi mock UI mới, nên khóa ba user journeys với tình huống
test thực tế: (1) mở lịch ngày hôm nay không DOB, (2) chọn ngày
khai trương trong một tháng, (3) động thổ có chủ sự và phương vị.
Mỗi journey dùng cùng kết quả source-lock Q10/Q11, nhưng
hỏi **context khác nhau**, có trạng thái `CHUA_XAC_MINH` nếu
Q33–34 chưa đủ rule. Nên có màn hình so sánh nguồn **để nghiên cứu**,
không tự khẳng định mình hỗ trợ nhiều truyền thống.

**Chưa được khẳng định**: website nào là #1 riêng mảng trạch cát;
bao nhiêu traffic của từng trang Hoàng lịch; và website nào đã xử lý
chuẩn toàn bộ 36 quyển. Muốn công nhận tính đúng sách cần đối chiếu
nhiều ngày độc lập, Q10 boundary và Q33 source cases.
