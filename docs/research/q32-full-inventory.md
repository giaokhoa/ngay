# Quyển 32 — Nhật biểu full inventory

Status: HAN_INVENTORIED / VIET_EXACT_VERIFIED / ORACLE_PARTIAL

## Nguồn và denominator

- Hán: Kanripo `KR3g0051_031.txt`, revision pin, 卷三十二 `日表`.
- Hán mục lục có **3 heading chính**.
- Exact canonical Việt Tập II đã được mở trực tiếp và có đúng **3 mục**, khớp Hán.
- Trang in: 六十日時辰定局 p651, 貴登天門時定局 p677, 四大吉時定局 p683.

## Inventory 3/3

|   # | Mục Hán / Việt secondary                    | Product               | Ghi chú                                                                                                                              |
| --: | ------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
|   1 | 六十日時辰定局 / Thời định cục 60 ngày, giờ | ORACLE_TESTED_PARTIAL | Q32 vectors đang test Can-Chi giờ, Hoàng/Hắc đạo, Nhật Kiến/Lộc/Mã, Phá/Hình, Ngũ Bất Ngộ, Không vong; chưa claim toàn bộ 60×12 cell |
|   2 | 貴登天門時定局 / Quý Đăng Thiên Môn         | BLOCKED_TIME_LOCATION | Q7 đã compare; cần Nguyệt tướng tại instant + Âm/Dương quý + sunrise/sunset thực tế + time model chi tiết                            |
|   3 | 四大吉時定局 / Tứ Đại Cát Thời              | BLOCKED_FINE_TIME     | Q7 đã compare; dùng `八干四卦` và độ phân giải dưới 12 thời thần hiện tại                                                            |

## Vai trò source

Q32 nói rõ: sau khi đã chọn được ngày tốt, “cơ” phát động còn phải xét giờ; giờ lấy ngày làm gốc. Vì vậy Q32 là **hour-table oracle** chứ không phải lý do để mọi nhãn trong một cell tự động thành scoring factor.

### Ngũ Bất Ngộ và transcription defects

Exact Việt Tập II cho phép source-lock operational mapping thay vì chỉ dựa vào transcription Hán:

- printed p.653–656 chứa mười ngày đầu của vòng 60 và xác nhận đủ 10 lớp Can của Ngũ Bất Ngộ: Giáp→Ngọ, Ất→Tỵ, Bính→Thìn, Đinh→Mão, Mậu→Dần, Kỷ→Sửu/Hợi, Canh→Tý/Tuất, Tân→Dậu, Nhâm→Thân, Quý→Mùi;
- riêng **Mậu Thìn–giờ Dần** được exact Việt đánh Ngũ Bất Ngộ, nên operational table không áp trực tiếp lời biện Q7 về “ngày Thổ gặp Dần/Mão” như một cancellation rule;
- printed p.667–668 xác nhận row **Kỷ Hợi**; Kanripo chép nhầm header thành `巳亥`;
- printed p.671–672 xác nhận row **Nhâm Tý** đầy đủ và giờ Thân có “Thanh Long / Ngũ Bất Ngộ”; Kanripo text bỏ toàn row này khi nhảy từ `辛亥` sang `癸丑`.

Ba vấn đề được đăng ký lần lượt ở source discrepancy registry: `Q7_NGU_BAT_NGO_COMMENTARY_VS_Q32_TABLE`, `Q32_KY_HOI_KANRIPO_JI_AS_SI`, `Q32_NHAM_TY_KANRIPO_ROW_OMITTED`.

Production selected-hour theo **Q32 operational table**. Q7 prose vẫn được giữ như internal source tension, không bị xóa hay diễn giải ngầm thành một heuristic mới.

Các source vectors hiện production được khóa trong:

- `hoang-hac-dao.spec.ts`;
- `selected-hour.spec.ts`;
- `docs/research/q7-day-hour-auxiliary.md`;
- `docs/research/personal-year-and-hour-selection.md`.

## Bổ sung oracle độc lập D2.4 (01/12/2026)

[Hai hàng 12 giờ Kỷ Hợi/Nhâm Tý đã đọc trên đúng ảnh PDF Việt](d2-q32-two-source-hour-rows.md) và so với archive Hán \`KR3g0051_031.txt\` SHA-pinned, cho phép kiểm **24/24 ô** Thần giờ Hoàng/Hắc và **3 Ngũ Bất Ngộ**, không phải toàn bộ nhãn trong mọi cell. Hai sai khác phiên chép Hán giữ nguyên, test lỗi câu Hán và khi runtime đổi 24 vị trí. Source build fingerprint và cổng bootstrap đã nhận chứng cứ **2 hàng / 24 ô**. Các claim toàn bộ 60×12 và kết luận giờ Nên/Tránh vẫn **chưa được phép từ oracle này**.

## Bổ sung năm hàng đầu, đối chiếu từng chữ Hán (01/12/2026)

[Sổ chứng Giáp Tý, Ất Sửu, Bính Dần, Đinh Mão, Mậu Thìn](d2-q32-first-five-hour-rows-bilingual-audit.md): đúng hai trang Việt in653–654/PDF656–657 và Hán WYG_031-2a..4a. **60 ô** được kiểm bằng cùng bộ tính giờ, **5 marker Ngũ Bất Ngộ** trùng; duy nhất Bính Dần – giờ Tuất **Việt có Tư Mệnh, transcript Hán không có `司命`**. Có thêm 3 chỗ Hán bị tách bố cục một tên Thần giờ: không tự sửa chữ nguồn. Tổng **7/60 hàng, 84/720 ô chỉ về Thần giờ/Ngũ Bất Ngộ**, không phải full cell với mọi dấu hoặc 7 ngày/giờ đã được phép chọn.

## Ra soát hàng Q32 6–10, giữ sai khác Hán Minh Không (01/12/2026)

[Chứng cứ Kỷ Tị–Quý Dậu](d2-q32-next-five-hour-rows-source.md) đã đọc trực tiếp Việt Tập II in655–656/PDF658–659 và Hán WYG_031-4a..6a. Thêm **60 ô/7 Ngũ Bất Ngộ**; Hán **明空** trong Canh Ngọ–giờ Dậu khác Minh Đường ở Việt, bị khoá discrepancy riêng, không được chuẩn hoá thành bảng chọn giờ. Tổng source coverage hẹp: **12 hàng/144 ô** đã kiểm Thần giờ và Ngũ Bất Ngộ, vẫn không là oracle 720 ô đầy đủ.

## Bổ sung Giáp Tuất–Mậu Dần, giữ Ất Hợi/Tị khác chữ Hán (01/12/2026)

[Đã đọc trực tiếp Việt Tập II in657–658/PDF660–661 và Hán WYG_031-6a..8b](d2-q32-hours-11-15-source.md), có **60 ô Thần giờ + năm marker Ngũ Bất Ngộ**; Hán phiên chép tại **Ất Hợi giờ Tị** in `旬陳`, Việt in **Câu Trận** `勾陳`. Ba ô Hán còn lại tên Thần giờ bị chia bố cục. Tổng D2.4 **17/60 hàng / 204/720 ô hẹp**, chưa là phép chọn giờ.

## Bổ sung Kỷ Mão–Quý Mùi (01/12/2026)

[Đối chiếu trực tiếp 60 ô nguyên thư Việt Tập II in659–660/PDF662–663 và Hán WYG_031-8b..10b](d2-q32-hours-16-20-source.md). **Chỉ có 60 ô Thần giờ/7 Ngũ Bất Ngộ mới**; Hán có **54 chữ liền, 5 chữ bị ngắt bởi bố cục, 1 Kỷ Mão–Mùi Việt ghi Bảo Quang nhưng Hán không ghi \`寳光\`**. Tổng D2.4 **22/60 hàng, 264/720 ô hẹp**, vẫn chưa chọn ngày/giờ.

## Định vị Hán tiếp theo, chưa được tính vào oracle song ngữ (01/12/2026)

[Giáp Thân–Mậu Tý: Hán WYG_031-11a..13a, năm marker 五不 trong 60 khung giờ](d2-q32-hours-21-25-han-locator.md). Đã khóa SHA Hán, thứ tự heading và vị trí marker bằng test; **chưa đọc trang scan Việt nên không được đếm thêm 5 hàng/60 ô**, không công bố source-backed Thần giờ hoặc kết luận giờ tốt. Giữ nguyên **22/60 hàng, 264/720 ô đã so phạm vi hẹp**.

## Kết luận

**Q32 đã exact Việt/Hán structural-double-entry đủ 3/3 mục.** Ngũ Bất Ngộ operational mapping đã được exact Việt source-lock cùng hai defect Kanripo; oracle toàn bảng vẫn partial vì chưa claim mọi nhãn trong 60×12 cell. Quý Đăng Thiên Môn và Tứ Đại Cát Thời giữ blocked đúng theo input/time model.

## Bản Việt ngày 21–25 đã đối chiếu sau locator (01/12/2026)

[Giáp Thân–Mậu Tý: Tập II PDF 664–665/in 661–662 và Hán WYG_031-10b..13a](d2-q32-hours-21-25-bilingual-source.md), thêm 60 chứng cứ Thần giờ và **5 Ngũ Bất Ngộ**, 58 tên Hán liền/2 tên bị ngắt bố cục. Mốc **22/60, 264/720** ở các đoạn trước là trạng thái cũ; nay **27/60 hàng, 324/720 ô phạm vi hẹp**. Vẫn chưa phải oracle toàn bộ hoặc quyền chọn ngày/giờ.

## Đối chiếu tiếp Kỷ Sửu–Quý Tị (01/12/2026)

[Đã đọc Tập II PDF666–667/in663–664 và Hán WYG_031-13a..15b](d2-q32-hours-26-30-bilingual-source.md): thêm 60 ô Thần giờ + 7 Ngũ Bất Ngộ, 57 tên Hán viết liền / 3 tên tách bố cục. Tổng hiện tại **32/60 hàng, 384/720 ô hẹp**. Các mốc 27/324 và thấp hơn ở trên chỉ là lịch sử, không phải phạm vi oracle mới. Chưa có phép chọn giờ/ngày.

## Giáp Ngọ–Mậu Tuất: sai khác Bảo Quang cần giữ (01/12/2026)

[Bản Việt Tập II PDF668–669/in665–666 và Hán WYG_031-15a..17a](d2-q32-hours-31-35-bilingual-source.md): thêm 60 ô Thần giờ và 5 Ngũ Bất Ngộ; **55 tên Hán liền, 4 tách bố cục, 1 Giáp Ngọ–Sửu Việt ghi Bảo Quang mà Hán không ghi**. Tổng **37/60 hàng, 444/720 ô phạm vi hẹp**; 35 hàng đầu so Hán, không cấp phép chọn giờ/ngày.

## Canh Tý–Quý Mão: bốn hàng không đếm trùng Kỷ Hợi (01/12/2026)

[Đọc Tập II PDF670–671/in667–668, đối chiếu Hán WYG_031-17b..19b](d2-q32-hours-37-40-bilingual-source.md), xác minh **48 ô mới/5 dấu Ngũ Bất Ngộ**, 45 tên Hán liền/3 tách bố cục. Kỷ Hợi cùng trang đã khóa trong hai hàng trước, không tăng lại. **Tổng 41/60 hàng và 492/720 ô hẹp**, chưa được chọn giờ/ngày.

## Giáp Thìn–Mậu Thân, 60 ô song ngữ (01/12/2026)

[Việt Tập II PDF672–673/in669–670 và Hán WYG_031-19b..21b](d2-q32-hours-41-45-bilingual-source.md). Thêm **60 ô/5 五不**, 59 tên Hán liền, 1 Ất Tị–Thân tách chữ Thiên Hình. Tổng **46/60 hàng duy nhất, 552/720 ô hẹp**; Q10 chưa cấp full-day verdict, không chọn giờ/ngày.

## Kỷ Dậu–Quý Sửu: bốn hàng mới, giữ nguyên 4 dị bản (01/12/2026)

[Đọc Việt Tập II PDF674–675/in671–672 và Hán WYG_031-21b..23b](d2-q32-hours-46-50-bilingual-source.md); Nhâm Tý trong cùng bảng đã chứng riêng và **không đếm lại**. 48 ô/6 Ngũ Bất Ngộ; Hán 41 tên liền, 3 tách bố cục, **4 sai khác/thiếu tên so bản Việt**, không hòa giải. Tổng **50/60 hàng và 600/720 ô phạm vi hẹp**, chưa được kết luận giờ/ngày.

## Giáp Dần–Mậu Ngọ 5×12 ô (01/12/2026)

[Ảnh Tập II PDF676–677/in673–674 và Hán WYG_031-23b..25b](d2-q32-hours-51-55-bilingual-source.md): 60 ô/5 五不, Hán 57 tên liền, hai tách bố cục và dị chữ Ất Mão–Dậu **王堂 ≠ 玉堂** (Việt Ngọc Đường). Giữ source distinction, không tự sửa Hán. Tổng **55/60 hàng, 660/720 ô hẹp**, chưa xếp hạng ngày/giờ.

## Năm ngày cuối Kỷ Mùi–Quý Hợi: hoàn tất 60/60 hàng ở phạm vi hẹp (01/12/2026)

[Ảnh Tập II PDF678–679/in675–676 và Hán WYG_031-25b..28a](d2-q32-hours-56-60-bilingual-source.md): thêm 60 ô Thần giờ/7 五不, Hán 53 tên liền, 6 tên tách, 1 Canh Thân–Mùi **thiếu 玉堂** so Việt Ngọc Đường. **Tổng duy nhất 60/60 hàng và 720/720 ô hẹp**; các mốc thấp hơn phía trên là lịch sử; chưa kiểm đầy đủ Lộc/Mã/Hình/Không và điều kiện ngày/giờ tốt. Q10 0/31 full-day oracle; D2.4/D4 vẫn PARTIAL.

**Kiểm tra độc lập corpus Hán + mutation (01/12/2026):** xem [D2.4 Q32 independent Hán corpus mutation](d2-q32-independent-han-corpus-mutation-audit.md). 59/60 Hán rows thật, 708/708 NBN khớp, 659 tên giờ Hán–Việt nguyên chữ trùng, 2 khác tên được ghi minh thị, 47 không nguyên chữ, 12 Nhâm Tý thiếu cả hàng Hán. Test thực sự thay **từng ô** và xác nhận 1.369 lỗi được bắt, không tái tính expected từ engine; KHÔNG phải chứng nhận kết luận giờ.
