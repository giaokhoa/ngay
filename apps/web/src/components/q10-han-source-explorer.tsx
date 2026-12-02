import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

import { layNguyenVanHanQ10 } from '../api/book';
import type {
  NguyenVanHanQ10Api,
  SaiKhacPhoChuPC23Api,
  SaiKhacPhoChuPC30Api,
  SaiKhacPhoChuPC31Api,
} from '../api/book';

/** Safe replay of the ONE actual Q10 PC23 bilingual omission. No fabricated Vietnamese rule. */
export function ChungCuSaiKhacPhoChuPC23({ saiKhac }: { saiKhac: SaiKhacPhoChuPC23Api }) {
  return (
    <div role="note">
      <strong>Chênh lệch hai chứng bản — không có câu Việt tương ứng:</strong>
      <p>
        Mã sai khác: {saiKhac.ma}; Hán Q10: {saiKhac.anchorHan}.
      </p>
      <p>
        Bản Việt Tập {saiKhac.tapVietKhaoSat} đã kiểm các trang in{' '}
        {saiKhac.trangInVietDaKhaoSat.join('–')} (PDF {saiKhac.trangPdfVietDaKhaoSat.join('–')}).
        Đây là trang khảo sát hai khoản kề bên,{' '}
        <strong>không phải nguồn Việt xác minh khoản PC23</strong>.
      </p>
      <p>
        Câu Hán về <span lang="zh-Hant">開倉庫出貨財</span> và <span lang="zh-Hant">專忌</span> phải
        được nghiên cứu riêng trước khi phô chú.{' '}
        <strong>Không kích hoạt quy tắc hoặc kết luận ngày.</strong>
      </p>
    </div>
  );
}

/** Q10 PC30 original Việt/Hán names two different Ji factors; do NOT choose one silently. */
export function ChungCuSaiKhacPhoChuPC30({ saiKhac }: { saiKhac: SaiKhacPhoChuPC30Api }) {
  return (
    <div role="note">
      <strong>Sai khác nguyên thư PC30: Nguyệt Kiến không phải Nguyệt Yếm.</strong>
      <p>
        Hán <span lang="zh-Hant">{saiKhac.anchorHan}</span> ghi{' '}
        <span lang="zh-Hant">{saiKhac.tenKyHan}</span> (Nguyệt Yếm); bản Việt Tập{' '}
        {saiKhac.tapVietKhaoSat} trang in {saiKhac.trangInVietDaKhaoSat[0]} (PDF{' '}
        {saiKhac.trangPdfVietDaKhaoSat[0]}) in <strong>{saiKhac.tenKyViet}</strong>.
      </p>
      <p>
        Hai tên thần sát không được đánh đồng; không tự sửa lời Việt thành Nguyệt Yếm và{' '}
        <strong>không dùng PC30 để xóa Kị hoặc kết luận ngày.</strong>
      </p>
    </div>
  );
}

/** Verbatim Q10 PC31: Hán has eight, Việt p837 only seven month×CanChi pairs. */
export function ChungCuSaiKhacPhoChuPC31({ saiKhac }: { saiKhac: SaiKhacPhoChuPC31Api }) {
  return (
    <div role="note">
      <strong>Sai khác nguyên thư: bản Hán có tám cặp, bản Việt chỉ bảy cặp.</strong>
      <p>
        Hán {saiKhac.anchorHan}: có <span lang="zh-Hant">{saiKhac.capThieuChinhXac}</span> (tháng
        bảy Mậu Thân). Việt Tập {saiKhac.tapVietKhaoSat} trang in {saiKhac.trangInVietDaKhaoSat[0]}{' '}
        (PDF {saiKhac.trangPdfVietDaKhaoSat[0]}) chuyển thẳng từ tháng sáu Giáp Tý sang tháng tám
        Canh Thìn; trang tiếp theo là Gợi ý.
      </p>
      <p>
        <strong>Không tự bổ sung vào bản Việt, không kết luận “mọi việc không Kị”.</strong>
        Chưa giải riêng phép Đức Hợp cùng Xá/Nguyện hội và phép cân cát–hung.
      </p>
    </div>
  );
}

/**
 * A single source reader for Q10's 30 凡 + final extraordinary case.
 * Does NOT imply 31 independent date evaluators or a final 宜忌 outcome.
 */
export function TraNguyenVanHanQ10() {
  const [maKhoan, setMaKhoan] = useState('');
  const [nguyenVan, setNguyenVan] = useState<NguyenVanHanQ10Api | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [dangTai, setDangTai] = useState(false);
  const activeRequest = useRef<AbortController | null>(null);

  useEffect(() => () => activeRequest.current?.abort(), []);

  async function tra(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setDangTai(true);
    setNguyenVan(null);
    setLoi(null);
    try {
      const clause = await layNguyenVanHanQ10(maKhoan, controller.signal);
      if (!controller.signal.aborted) setNguyenVan(clause);
    } catch (error) {
      if (!controller.signal.aborted) {
        setLoi(error instanceof Error ? error.message : 'Không tải được nguyên văn Q10');
      }
    } finally {
      if (!controller.signal.aborted) setDangTai(false);
    }
  }

  return (
    <section className="lk-han-source-reader" aria-labelledby="lk-q10-han-heading">
      <h4 id="lk-q10-han-heading">Đọc nguyên văn 31 khoản Phô chú Quyển 10</h4>
      <p>
        Đây là <strong>chữ Hán của điều lệ cân và ghi Nên/Kị</strong>, không phải 31 phép chọn ngày
        đã có oracle. Bản Việt Tập I trang 835–837 dùng để định vị; riêng khoản 23 bị lược trong bản
        Việt; khoản 30 bản Việt ghi Nguyệt Kiến khác Hán Nguyệt Yếm; khoản 31 bản Việt lược cặp
        tháng bảy Mậu Thân. Cả ba <strong>chưa đủ nguồn song bản</strong>.
      </p>
      <form className="bo-chon-chung-cu-q11" onSubmit={tra}>
        <label htmlFor="khoan-pho-chu-q10">Khoản nguyên thư</label>
        <select
          id="khoan-pho-chu-q10"
          required
          value={maKhoan}
          onChange={(event) => {
            setMaKhoan(event.target.value);
            setNguyenVan(null);
            setLoi(null);
          }}
        >
          <option value="">Chọn một trong 31 khoản</option>
          {Array.from({ length: 31 }, (_, i) => {
            const id = 'Q10:PHO_CHU_' + String(i + 1).padStart(2, '0');
            return (
              <option key={id} value={id}>
                Khoản {String(i + 1).padStart(2, '0')}
                {i === 22
                  ? ' · Thiếu câu Việt'
                  : i === 29
                    ? ' · Việt Nguyệt Kiến / Hán Nguyệt Yếm'
                    : i === 30
                      ? ' · Việt thiếu tháng bảy'
                      : ''}
              </option>
            );
          })}
        </select>
        <button type="submit" disabled={dangTai || !maKhoan}>
          {dangTai ? 'Đang đọc nguồn…' : 'Đọc khoản Phô chú'}
        </button>
      </form>
      <div aria-live="polite">
        {loi && <p role="alert">{loi}</p>}
        {nguyenVan && (
          <div className="lk-q11-han-source-result">
            <h5>
              {nguyenVan.maKhoan} · Hán {nguyenVan.trangHan.join(', ')}
            </h5>
            <p lang="zh-Hant" className="lk-q11-han-original-paragraph">
              {nguyenVan.nguyenVanHan}
            </p>
            {nguyenVan.chiTietSaiKhac ? (
              nguyenVan.chiTietSaiKhac.ma === 'Q10_PHO_CHU_PC23_VIET_OMISSION' ? (
                <ChungCuSaiKhacPhoChuPC23 saiKhac={nguyenVan.chiTietSaiKhac} />
              ) : nguyenVan.chiTietSaiKhac.ma ===
                'Q10_PHO_CHU_PC30_VIET_NGUYET_KIEN_HAN_NGUYET_YEM' ? (
                <ChungCuSaiKhacPhoChuPC30 saiKhac={nguyenVan.chiTietSaiKhac} />
              ) : (
                <ChungCuSaiKhacPhoChuPC31 saiKhac={nguyenVan.chiTietSaiKhac} />
              )
            ) : (
              <p>
                Trang định vị bản Việt Tập I: {nguyenVan.trangVietDinhVi}. Chưa phải bản dịch từng
                mệnh đề đã có oracle tính ngày.
              </p>
            )}
            <p>
              Chưa chứng minh đủ phép cân cát–hung, trình tự ưu tiên, các ngoại lệ 遇徳猶忌/專忌 và
              ngữ cảnh ngày thực. <strong>Không có kết luận chọn ngày.</strong>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
