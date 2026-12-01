# Testing Strategy

## Kiểm chứng khi GitHub CI tắt thủ công

**ADR 0016 (02/12/2026):** GitHub Actions workflow `CI` đang `disabled_manually` theo yêu cầu chủ repo; không tự bật lại, không đòi status `Verify` xanh để merge. Chỉ được tuyên bố **GitHub CI PASS** khi có kết quả nhà cung cấp thực sự; **local PASS không phải GitHub CI PASS**.

Trong mỗi PR, chạy focused tests có nguồn độc lập, typecheck và các bước thích hợp **trên commit/tree cuối**. Khi khả thi, dùng `bash scripts/verify-local.sh` trên cây Git sạch, ghi SHA commit/tree và kết quả:

1. `pnpm install --frozen-lockfile`;
2. `pnpm format:check`;
3. `pnpm lint`;
4. `pnpm typecheck`;
5. `pnpm test`;
6. `pnpm build`.

Tùy chọn `--with-docker` kiểm thêm `docker compose config`, build API image và Web image nếu môi trường có Docker. Nếu không chạy bước nào, ghi rõ **NOT_RUN**. Không merge khi các kiểm thử áp dụng thất bại. Các source gates Quyển 10/11, witness Việt–Hán và `UNKNOWN` độc lập với việc pipeline xanh.

## Các tầng test

### Primitive tests

Dùng cho:

- vòng Can Chi;
- quan hệ Can/Chi;
- tiết khí;
- Thập Nhị Trực;
- phép modulo/index.

Các test này kiểm công thức kỹ thuật.

### Rule tests

Mỗi rule Dụng sự/Nghi kị phải có:

- trường hợp match;
- trường hợp không match;
- ngoại lệ nếu có;
- source reference trong fixture hoặc mô tả test.

### Oracle tests

Quan trọng nhất.

Dùng bảng có sẵn trong sách để kiểm output engine độc lập với implementation.

Ví dụ định hướng:

- một tháng cụ thể -> danh sách vị trí thần sát theo Nguyệt biểu;
- một Can Chi cụ thể -> kết quả phải khớp bảng sách.

Không tạo expected bằng cùng function đang test.

### Hán double-entry oracle tests

`ORACLE_TESTED` không tự động có nghĩa expected đến từ Hán bản.

Khi có Hán source pin, dùng thêm nhãn logic `HAN_ORACLE_TESTED` cho scope đã có
expected/vector độc lập từ Hán source.

Yêu cầu:

- expected Hán không được derive/import từ production rule arrays;
- pin corpus revision + page anchor hoặc source revision;
- discrepancy Việt/Hán phải đăng ký explicit;
- nếu Hán transcription mơ hồ, test phải ghi policy resolve thay vì sửa âm thầm;
- một volume chỉ được gọi full-volume oracle khi toàn bộ section scope đã inventory/test.

Machine-readable source manifest:
`apps/api/src/sources/han-source-manifest.ts`.

Completeness:
`docs/han-source-completeness.md`.

### Regression tests

Mỗi bug nghiệp vụ phải tạo fixture tái hiện bug trước khi sửa.

Bug do Hán oracle phát hiện phải giữ cả:

- Hán source vector;
- regression test gần implementation bị lỗi.

## Quy tắc khi test fail

Không:

- sửa expected cho khớp code mà chưa đọc lại nguồn;
- bỏ test để CI xanh;
- giảm strictness typecheck vì một lỗi cục bộ.

Phải xác định lỗi nằm ở:

- source extraction;
- representation;
- implementation;
- fixture;
- timezone/calendar boundary.

## Timezone

Mọi test liên quan tiết khí hoặc ranh giới ngày phải ghi rõ timezone.

Không phụ thuộc timezone mặc định của runner CI.
