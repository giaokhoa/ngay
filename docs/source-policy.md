# Source Policy

> **Scope cố định (ADR 0014):** dự án chỉ thực hiện **một tác phẩm**
> _Hiệp Kỷ Biện Phương Thư_ 36 quyển; bản Việt và Hán là **hai chứng bản
> đối chiếu** của cùng một nguồn tri thức. Không nhập thuật toán hoặc
> Dụng sự từ bất kỳ bộ sách khác; không lập `SourcePack` đa sách.
> [Thiết kế hệ thống](system-blueprint.md),
> [Roadmap](implementation-roadmap.md).

## Mục tiêu

Engine phải truy được từ kết quả về quy tắc và từ quy tắc về nguồn.

## Khả năng truy cập nguồn

Repository không lưu bản scan sách.

Fingerprint của các full scan canonical do người dùng cung cấp được ghi ở
`docs/source-catalog.md`. Khi exact attachment truy cập được, phải ưu tiên file
đó thay vì search lại bản Việt trên web.

Agent chỉ được nói đã kiểm tra nguồn khi execution context thực sự cho phép mở file hoặc trang nguồn đó. Tóm tắt từ Agent trước, issue cũ hoặc lịch sử chat không thay thế việc mở lại exact source khi task phụ thuộc chi tiết nguồn.

Nếu không truy cập được source cần thiết, đánh dấu blocked-source thay vì suy diễn.

## Nguồn chính

### Bản Việt

Bộ Hiệp Kỷ Biện Phương Thư trọn bộ 2 tập do người dùng cung cấp là nguồn chính để:

- chuẩn hóa thuật ngữ Hán-Việt;
- hiểu cách trình bày dành cho tiếng Việt;
- đối chiếu bảng và quy tắc;
- viết giải thích dễ hiểu cho người dùng.

Không chép văn sách dài vào UI. UI phải diễn giải ngắn, rõ nghĩa và không thay đổi logic.

### Hán bản

Hán bản dùng để:

- kiểm tra nguyên văn;
- xác minh chỗ bản Việt mơ hồ;
- phân biệt thuật ngữ gần nghĩa;
- kiểm tra công thức, bảng và ngoại lệ.

### Wikisource và nguồn số hóa

Chỉ dùng như công cụ tra cứu nhanh để tìm quyển/đoạn Hán văn hoặc đối chiếu text.

Không coi transcription web là bằng chứng cuối cùng nếu có thể kiểm tra ảnh scan/bản gốc.

## Nguồn ngoài

Không đưa Ngọc Hạp, Đổng Công, lịch vạn niên hiện đại, blog, app khác hoặc trường phái khác vào engine mặc định.

Nguồn ngoài chỉ được dùng:

- để nghiên cứu cách triển khai kỹ thuật;
- để phát hiện câu hỏi cần kiểm chứng;
- hoặc khi có ADR riêng chấp thuận mở rộng nguồn.

## Provenance bắt buộc

Mỗi rule nghiệp vụ nên lưu tối thiểu:

- mã nguồn;
- tập/quyển;
- trang hoặc section khi xác định được;
- thuật ngữ gốc nếu cần;
- ghi chú đối chiếu;
- mức tin cậy/xác minh.

Ví dụ khái niệm:

```ts
interface ThamChieuNguon {
  nguon: 'BAN_VIET' | 'HAN_BAN';
  tap?: number;
  quyen: number;
  trang?: number;
  muc?: string;
  nguyenVan?: string;
  ghiChu?: string;
}
```

Đây là contract định hướng; schema thực tế có thể thay đổi bằng ADR.

## Khi hai bản khác nhau

Không tự chọn bản thuận tiện hơn.

Quy trình:

1. ghi lại khác biệt;
2. kiểm tra Hán bản;
3. kiểm tra ngữ cảnh trước/sau;
4. kiểm tra bảng thực hành liên quan;
5. ghi quyết định và lý do;
6. thêm test cho trường hợp phân biệt.

Nếu vẫn chưa chắc, giữ task ở trạng thái research.
