# ADR 0016 — Kiểm chứng cục bộ khi chủ repo chủ động tắt GitHub Actions

**Status: Accepted — 02/12/2026.** Quyết định vận hành theo chỉ đạo của chủ repo. Không thay đổi quy tắc trạch cát và không tự kích hoạt GitHub Actions.

## Bối cảnh

Sau khi xử lý hết 17 PR, nhánh `main` tại `aa0a86d` có **0 PR mở**. Workflow `CI` đang `disabled_manually`; branch protection đã bỏ required status check `Verify` nhưng vẫn không cho force push. Vấn đề thao tác merge #381 đã đóng. Quy tắc cũ trong AGENTS, README và roadmap còn ghi bắt buộc GitHub `Verify` xanh, mâu thuẫn cấu hình được chủ repo yêu cầu.

## Quyết định

1. **Không bật lại CI** và **không gắn required status check** khi chưa có yêu cầu rõ của chủ repo. CI tắt không phải lý do giữ PR đã kiểm chứng ở trạng thái OPEN.
2. Trước merge, bắt buộc kiểm đúng mã cuối cùng của PR với kiểm thử phù hợp (focused tests, TypeScript typecheck và những kiểm tra liên quan). Khi khả thi, chạy đủ `pnpm run ci` cục bộ; không coi một lần chạy trên commit cũ là chứng thực cho commit mới.
3. Lệnh `bash scripts/verify-local.sh` áp dụng cho **Git tree sạch và commit cố định**: frozen lockfile install, Prettier, lint, typecheck, tests, production builds. Có thể dùng `--with-docker` để kiểm thêm Compose và hai image nếu Docker có sẵn. Mọi thành phần không chạy phải báo là **NOT_RUN**, không báo PASS.
4. Mỗi PR phải ghi chính xác commit/tree, lệnh đã thực thi, kết quả, tập test, giới hạn kiểm thử. **Local PASS không tương đương GitHub Actions PASS**; không tạo hoặc ngụy tạo provider check.
5. Việc merge code **không** tự cho phép kết luận ngày. Các điều kiện chứng thư Việt–Hán, phép cân 31 khoản Q10, 73 chứng thư Q11 và thời điểm/không gian/người trong từng việc vẫn chịu riêng các source gates. Không biến `UNKNOWN` thành đúng/sai bằng cách sửa expected.
6. Khi chủ repo cho phép bật GitHub CI trong tương lai, phải đối chiếu lại chính sách và branch protection trong một thay đổi riêng, không tự động sửa vì ADR này.

## Cổng chấp nhận

- PR thay đổi nguồn: kiểm ảnh/chứng bản gốc, oracle độc lập, test chống giả chứng thư và hồi quy; giữ mọi sai khác chưa giải.
- PR vận hành: kiểm script (syntax, clean-tree refusal) và toàn bộ bước local được ghi trong comment/PR.
- PR không đạt các kiểm tra áp dụng: sửa rồi chạy lại; **không** lấy việc tắt provider CI để bỏ qua test.
- Không ép 4 vấn đề chưa khóa nguồn (#377/#390/#395/#388) đóng chỉ vì toàn bộ kiểm thử hiện hữu xanh.
