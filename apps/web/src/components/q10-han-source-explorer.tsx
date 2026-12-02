import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

import { NGHIA_CHU_SAU_DANG_Q10, layLoiDanSauDangQ10, layNguyenVanHanQ10 } from '../api/book';
import type {
  NguyenVanHanQ10Api,
  LoiDanSauDangQ10Api,
  SaiKhacPhoChuPC23Api,
  SaiKhacPhoChuPC30Api,
  SaiKhacPhoChuPC31Api,
} from '../api/book';

const NHAN_BAC_SAU_DANG_Q10 = [
  'Thượng cát thắng hung',
  'Thượng thứ cát đủ chống hung',
  'Trung cát không chống nổi hung',
  'Trung thứ hung thắng cát',
  'Hạ hung lại gặp hung',
  'Hạ nhất hung chồng đại hung',
] as const;

/**
 * Public, read-only Q10 METHOD source: six grades and TWO narrow Hán
 * examples of 專忌. Never accept a date or infer any usable Ji.
 * A click fetches source text once; no background calculation or DOB.
 */
export function TraLoiDanSauDangQ10() {
  const [nguon, setNguon] = useState<LoiDanSauDangQ10Api | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [dangTai, setDangTai] = useState(false);
  const activeRequest = useRef<AbortController | null>(null);

  useEffect(() => () => activeRequest.current?.abort(), []);

  async function docLoiDan() {
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setDangTai(true);
    setNguon(null);
    setLoi(null);
    try {
      const source = await layLoiDanSauDangQ10(controller.signal);
      if (!controller.signal.aborted) setNguon(source);
    } catch (error) {
      if (!controller.signal.aborted) {
        setLoi(error instanceof Error ? error.message : 'Không tải được lời dẫn gốc Q10');
      }
    } finally {
      if (!controller.signal.aborted) setDangTai(false);
    }
  }

  return (
    <section className="lk-han-source-reader" aria-labelledby="lk-q10-six-grade-heading">
      <h4 id="lk-q10-six-grade-heading">Đọc sáu đẳng cát–hung nguyên bản Hán Q10</h4>
      <p>
        Lời dẫn Hán WYG_010-33b–34a giải thích sáu đẳng và ngoại lệ Kiến/Phá, Chuyên Kị.
        <strong> Chưa biết ngày nào thật sự thuộc một đẳng; không phải bảng chọn ngày.</strong>
        Bản Việt lời nói đầu không được coi là bản dịch trực tiếp của đúng đoạn Hán này.
      </p>
      <button type="button" onClick={docLoiDan} disabled={dangTai}>
        {dangTai ? 'Đang đọc nguồn…' : 'Đọc lời dẫn và ví dụ Chuyên Kị'}
      </button>
      <div aria-live="polite">
        {loi && <p role="alert">{loi}</p>}
        {nguon && (
          <div className="lk-q11-han-source-result">
            <h5>Nguyên thư Hán Quyển 10 · WYG_010-33b–34a</h5>
            <p lang="zh-Hant" className="lk-q11-han-original-paragraph">
              {nguon.nguyenVanHan}
            </p>
            <p>
              Sáu đẳng bên dưới là ý nghĩa chữ gốc nếu đã biết đẳng, không phải sáu mức được tính
              cho ngày cụ thể. Ngày Kiến/Phá và Chuyên Kị có phạm vi riêng; các trường hợp khác còn
              chữ <span lang="zh-Hant">等日</span>.
            </p>
            <ol>
              {nguon.chungCu.cauNguonNghiepVu.map((row, index) => (
                <li key={row.bac}>
                  <strong>
                    Đẳng {index + 1} · {NHAN_BAC_SAU_DANG_Q10[index]}
                  </strong>
                  <p lang="zh-Hant">{row.chuHanChinhXac}</p>
                  <p>
                    Nếu gặp Đức, giả định đã chứng đúng đẳng:{' '}
                    {NGHIA_CHU_SAU_DANG_Q10[row.khiGapDuc]}.
                  </p>
                  <p>
                    Nếu không gặp Đức, giả định đã chứng đúng đẳng:{' '}
                    {NGHIA_CHU_SAU_DANG_Q10[row.khiKhongGapDuc]}.
                  </p>
                </li>
              ))}
            </ol>
            <h5>Hai ví dụ Hán Chuyên Kị theo phạm vi việc</h5>
            <ul>
              {nguon.chungCu.haiViDuChuyenKyTheoViec.map((row) => (
                <li key={row.chuHanYeuTo}>
                  <strong lang="zh-Hant">{row.chuHanYeuTo}</strong>
                  {' · '}
                  {row.trangHan}
                  <p lang="zh-Hant">{row.cauHanNguyenVan}</p>
                  <p>{row.cacViecHan.length} cụm chữ việc nguồn, không phải Kị chung mọi việc.</p>
                </li>
              ))}
            </ul>
            <p>
              <strong>Chưa có oracle cân cát–hung trọn ngày Quyển 10 (0/31 khoản).</strong>
              Không ghi Nên/Kị, không xếp hạng ngày/giờ hoặc hướng theo chứng thư này.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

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
