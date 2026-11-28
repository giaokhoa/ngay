# ADR 0014 — Một hệ thống Hiệp Kỷ thống nhất, sản phẩm tổ chức theo nhu cầu

**Status: ACCEPTED (design direction, 2026-11-29).**
**Bổ sung** [ADR 0013](0013-book-led-core-flows.md);
**thay thế** thứ tự Q11-vertical trong roadmap cũ. Chưa sửa runtime.

## 1. Quyết định nguồn: CHỈ Hiệp Kỷ Biện Phương Thư

Phạm vi sản phẩm và engine là **duy nhất một tác phẩm**:
`欽定協紀辨方書` / _Hiệp Kỷ Biện Phương Thư_ (36 quyển).

- **Bản Việt 2 tập** là nguồn chính cho dịch thuật, tên gọi và giải thích.
- **Hán bản WYG pinned** dùng đối chiếu nguyên văn, công thức và ngoại lệ.
- Việt/Hán là **hai bản chứng của một tác phẩm**, không là hai bộ
  chọn thuật toán hay hai hệ phán đoán có thể hoán đổi.
- Không có mục tiêu multi-book, bộ đổi trường phái, engine
  Ngọc Hạp/Tượng Cát/Đổng Công, hoặc cơ chế trộn nhiều sách.
  **Không thiết kế schema và API giả định cần thêm sách khác.**

Phiên bản kỹ thuật tối thiểu: `sourceRevision` (fingerprints của 2 scan
Việt và pin Hán + Q14 fallback) + `ruleRevision` (rules đã kiểm chứng
đang chạy). Không cần `WorkId`, nhiều `SourcePack` hay cổng
`plugins` chỉ để dự phòng một yêu cầu không tồn tại.

### 36 quyển là một hệ thống, không phải 36 engine

- Q1–8: bản nguyên, nghĩa lệ, định nghĩa phép và các yếu tố.
- Q9, Q12–13, Q14–32: công thức và bảng niên/nguyệt/nhật/giờ;
  dữ kiện lịch và phép tra ứng với bối cảnh.
- Q10: **Nghi kị và Phô chú điều lệ** — luật hợp thành, cân bằng,
  điều kiện, ưu tiên, giữ/bỏ Kị, liên quan chéo giữa các việc.
- Q11: **Dụng sự** — tên việc và Nên/Kị ban đầu, **không**
  kết luận cuối cùng nếu chưa áp Q10.
- Q33–34: **Lợi dụng**, phục vụ lựa chọn có Long/Sơn/Hướng,
  chủ sự, quy mô việc và thời gian chuyên biệt.
- Q35: phụ lục, mức áp dụng phải source-lock; Q36: biện ngụy,
  các điều bị bác phải chặn từ source/rule registry.

**Một yếu tố xuất hiện trong nhiều quyển chỉ có một identity ngữ nghĩa
nếu thực sự cùng ý nghĩa.** Các yếu tố trùng tên nhưng khác phạm vi
(niên thần so với nhật thần) **không** được cưỡng ép làm một.

## 2. Kiến trúc chốt: một kernel, hai hướng truy vấn

**Product IA — học các trang lịch Trung Quốc, không học phép tính:**

1. **Xem lịch**: chọn ngày/tháng → lịch pháp → Nên/Kị phô chú
   **trong phạm vi đã xác minh** → truy nguồn.
2. **Chọn ngày**: bắt đầu từ việc → khoảng thời gian →
   điều kiện thực sự cần → các ngày/giờ ứng viên và luận cứ.
3. **Tra cứu**: mục lục 36 quyển, thần sát, Dụng sự, Q10
   và các điểm khác nhau Việt/Hán, trạng thái kiểm chứng.

Tuyển trạch công trình/phương vị/tang sự/giờ chuyên sâu là **nhánh
có điều kiện của luồng Chọn ngày**, không là những app hay engine độc lập.
Các nhóm việc hiện đại chỉ là tầng điều hướng/mapping tên.

**Unified domain runtime:**

```text
   SÁCH HIỆP KỶ (36 QUYỂN)
   Việt exact 2 tập ↔ Hán WYG pin (+ Q14 fallback)
           │ source provenance / discrepancy
           ▼
   REGISTRY TRI THỨC CÓ NGUỒN
   identities + bảng + công thức + Q10/Q11 rule graph
   + Q33–34 profiles + Q35 phụ lục + Q36 negative evidence
           │ cross-volume validation / independent oracle
           ▼
   ┌───────────────────────────────────────────┐
   │         UNIFIED HIEP-KY KERNEL            │
   │ calendar → factors/context →              │
   │ Q11 raw effects ⇄ Q10 resolution/annotation│
   │ + specialized selection dependencies       │
   │ → explainable outcome & coverage           │
   └────────────────┬──────────────────────────┘
                    │ một kết quả có truy nguyên
        ┌───────────┼────────────┐
        ▼           ▼            ▼
     Xem lịch    Chọn ngày      Tra cứu
```

Q10/Q11 có **liên hệ ngữ nghĩa hai chiều**; sơ đồ không hàm ý evaluator
chạy vòng tròn. Resolver có thứ tự thực thi/precedence xác định và
phải có cycle guard khi có delegation. Q33–34 có thể cung cấp ràng
buộc **trước** khi một ngày được gọi là ứng viên hợp lệ.

**Giữ modular monolith** và ranh giới code đang có:
`calendar`, `factors`, `activities`, `evaluation`,
`date-selection`, `sources`, `knowledge` (mirror optional),
`observability`, `web`. Không chuyển microservice, SQL rule engine
hoặc tạo “một package cho mỗi quyển”.

## 3. Domain contracts bắt buộc

- `SourceRef`: `sourceId` (Việt tập 1/2 hoặc Hán pin),
  `quyen`, `muc`, `trang`, `hanPage`,
  `sourceRevision`, `discrepancyId?`.
- `CalendarFacts`: Can Chi/âm dương/tiết khí/giờ theo
  timezone; **không** biết tốt/xấu hay người dùng.
- `FactorFacts`: yếu tố niên–nguyệt–nhật–giờ–không gian
  có phạm vi, formula/table source và độ kiểm chứng.
- `DungSu`: ID canonical của Q11, chữ Hán–Việt, alias,
  quan hệ với Dụng sự khác và các tác động Nên/Kị ban đầu.
- `Rule`: Q10/Q11 hoặc phép chuyên biệt có điều kiện,
  precedence, relation, effective action và source ref.
- `SelectionContext`: `việc`, `khoảng`, `timezone`,
  `nguoiLienQuan[role,namSinh?]`, `gio?`, `spatial?`,
  `quyMo?`; **không** bắt ngày sinh khi chỉ xem lịch.
- `Evidence`: facts + matched rules + suppressed rules +
  Q10 decisions + source trace + missing requirements + verified scope.
- `Outcome`: **ba chiều riêng**: source verification
  (`VERIFIED`/`PARTIAL`/`BLOCKED`/`MISSING_INPUT`),
  phô chú (`NEN`/`KY`/`CA_HAI`/`KHONG_CHU` với lý do)
  và khả năng chọn (`ELIGIBLE`/`EXCLUDED`/`NEEDS_REVIEW`).
  Không dùng `TRUNG_BINH` cho cả thiếu nguồn và cân bằng.

**Invariants:**

1. Cùng ngày + việc + ngữ cảnh + `ruleRevision`, màn hình lịch và
   tuyển ngày trả **cùng evidence** cho nghiệp vụ tương ứng.
2. Không xếp ngày bằng số lượng Dụng sự Nên/Kị, số cát/hung hoặc
   trọng số tự tạo.
3. Không dùng Q11 raw effects làm “đã phô chú” nếu chưa qua Q10.
4. Không tự hòa giải bất đồng Việt/Hán; giữ block khi chưa source-lock.
5. Không giữ/hủy chuyên kị nếu điều khoản Q10 không cho phép.
6. Không lấy quy tắc từ website Trung Quốc hoặc nguồn ngoài làm oracle.

## 4. “Chuyển sách sang code rồi ghép” — cách thực thi được phép

**Đúng:** lần lượt **số hóa tri thức/công thức/bảng/rule theo
dependencies**, kiểm chứng độc lập từng phần, lắp vào **một registry
và kernel đã có hợp đồng**, sau đó mới hoàn thiện product UI.

**Sai:** làm 36 engines cô lập rồi đến cuối mới ghép; chuyển hoàn
toàn Q11 thành page/API trước Q10; gộp tất cả text sách thành một
“database rules” không phân loại; đợi làm xong mọi quyển mới thử
luồng xem lịch/chọn ngày.

**Giai đoạn bắt buộc:**

- D0: chốt blueprint 36 quyển, contracts và roadmap.
- D1: source ledger, Q10 clause matrix, Q11 relationships,
  negative evidence Q36, context profiles.
- D2: calendar/factor/bảng, tests độc lập theo scope.
- D3: UX design tổ chức theo 3 điểm vào (có thể song song D2).
- D4: single evaluator, annotate/select parity, trace.
- D5: sản phẩm xem lịch/chọn ngày có phạm vi sử dụng thật.
- D6: chuyển 38 nghiệp vụ Q11 cũ vào registry/kernel, giảm clones.
- D7: công trình, năm/hướng/giờ theo Q2/Q3/Q8/Q14–19/Q32–34.
- D8: tra cứu và QA mở rộng Q35/Q36, nâng mức bao phủ có chọn lọc.

**Gate chi tiết**: [implementation-roadmap.md](../implementation-roadmap.md).
Việc Q11 mới bị đóng băng đến khi single evaluator có thể tiêu thụ
một mục Dụng sự dạng **data**, không cần mở page/endpoint mới.

## 5. Những lựa chọn bị bác

- Multi-book / “có thể đổi sách” / lắp nhiều ruleset.
- “Mỗi quyển một module độc lập rồi ghép sau”, vì quan hệ xuyên
  quyển là bản chất của tác phẩm.
- “Mỗi Dụng sự một evaluator/page/endpoint”.
- “Làm toàn bộ 36 quyển trước khi test kết quả xuyên hệ thống”.
- “Sao chép kết luận từ website Trung Quốc thay cho nguồn Việt/Hán”.
- “Chỉ thay giao diện rồi giữ nguyên các evaluator phân mảnh”.
- Rewrite toàn bộ code và tests đang có.

## 6. Chỉ dẫn kiểm chứng

Tập I bản Việt canonical tổng luận tr. 14–25;
Hán Q10 `WYG_010-33b–34a,73b–76b`;
Hán Q11 `WYG_011-1a–1b`;
Hán Q33 `WYG_032-1a,32b–33a` (quyển 33 nằm trong
file `KR3g0051_032.txt`). Xem
[tổng luận Việt–Hán](../research/t1-tong-luan-system-design.md),
[source catalog](../source-catalog.md) và
[benchmark IA Trung Quốc](../research/chinese-almanac-sites-benchmark-2026.md).

**ADR này khóa kiến trúc hệ thống; không xác nhận mọi rule đã thực hiện.**
