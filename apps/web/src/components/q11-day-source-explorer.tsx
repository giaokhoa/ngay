import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';

import { layChungCuNguonQ11TheoNgay } from '../api/book';
import type { ChungCuNgayQ11Api } from '../api/book';

type MucNguonQ11 = { maMucNguon: string; tieuDeHan: string };

/**
 * A book-research view, never a recommended date picker. It cannot rank
 * dates and intentionally has no "select this date" CTA.
 */
export function TraChungCuNguonQ11TheoNgay({ muc }: { muc: readonly MucNguonQ11[] }) {
  const [ngayDanSu, setNgayDanSu] = useState('');
  const [maMucNguon, setMaMucNguon] = useState('');
  const [ketQua, setKetQua] = useState<ChungCuNgayQ11Api | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [dangTai, setDangTai] = useState(false);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  async function traChungCu(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    controller.current?.abort();
    const abort = new AbortController();
    controller.current = abort;
    setDangTai(true);
    setLoi(null);
    setKetQua(null);
    try {
      const got = await layChungCuNguonQ11TheoNgay(
        ngayDanSu,
        maMucNguon || undefined,
        'Asia/Ho_Chi_Minh',
        abort.signal,
      );
      if (!abort.signal.aborted) setKetQua(got);
    } catch (error) {
      if (!abort.signal.aborted) {
        setLoi(error instanceof Error ? error.message : 'Không đọc được nguồn Q11');
      }
    } finally {
      if (!abort.signal.aborted) setDangTai(false);
    }
  }

  return (
    <section className="tra-chung-cu-nguon-q11" aria-labelledby="tieu-de-chung-cu-q11">
      <h4 id="tieu-de-chung-cu-q11">Xem chứng cứ gốc theo một ngày</h4>
      <p>
        Đây là tra cứu các điều kiện Nên/Kị <strong>từng quy tắc nguyên bản Q11</strong>, chưa cân
        và phô chú theo Quyển 10. Một điều kiện Nên khớp
        <strong> không có nghĩa ngày tốt để làm việc đó</strong>. Không có chứng cứ trong code cũng
        không có nghĩa ngày xấu.
      </p>
      <form className="bo-chon-chung-cu-q11" onSubmit={traChungCu}>
        <label htmlFor="ngay-chung-cu-q11">Ngày dân sự</label>
        <input
          id="ngay-chung-cu-q11"
          type="date"
          required
          value={ngayDanSu}
          onChange={(event) => {
            setNgayDanSu(event.target.value);
            setKetQua(null);
          }}
        />
        <label htmlFor="muc-chung-cu-q11">Mục nguồn Quyển 11</label>
        <select
          id="muc-chung-cu-q11"
          value={maMucNguon}
          onChange={(event) => {
            setMaMucNguon(event.target.value);
            setKetQua(null);
          }}
        >
          <option value="">Toàn bộ mục có điều kiện nguồn khớp</option>
          {muc.map((item) => (
            <option key={item.maMucNguon} value={item.maMucNguon}>
              {item.maMucNguon} · {item.tieuDeHan}
            </option>
          ))}
        </select>
        <button type="submit" disabled={dangTai}>
          {dangTai ? 'Đang đối chiếu…' : 'Tra chứng cứ nguồn'}
        </button>
      </form>
      <div aria-live="polite">
        {loi && <p role="alert">{loi}</p>}
        {ketQua && (
          <div className="ket-qua-chung-cu-q11">
            <p>
              <strong>Ngày {ketQua.ngayDanSu}</strong> · {ketQua.muiGio}. Chỉ là chứng cứ nguồn gốc,
              <strong> chưa đủ nguồn để kết luận chọn ngày</strong>. Hiện có{' '}
              {ketQua.mucCoChungCuTungRule.length} đề mục có ít nhất một điều kiện được xác nhận
              khớp;
              {ketQua.soMucChuaCoCrosswalk} mục chưa có crosswalk.
            </p>
            {ketQua.maKhoanQ10BiChanNguon.length > 0 && (
              <p>
                Một số khoản Phô chú Q10 vẫn bị chặn nguồn; việc này không có nghĩa các khoản ấy áp
                dụng cho mọi mục.
              </p>
            )}
            {!ketQua.chiTietMucDaChon ? (
              <ul>
                {ketQua.mucCoChungCuTungRule.map((item) => (
                  <li key={item.maMucNguon}>
                    <strong>{item.tenHan}</strong> ({item.maMucNguon}): {item.soDieuKienNenNguon}{' '}
                    chứng cứ Nên gốc, {item.soDieuKienKyNguon} chứng cứ Kị gốc; chưa phô chú hoặc
                    kết luận
                  </li>
                ))}
              </ul>
            ) : (
              <div>
                <h5>
                  {ketQua.chiTietMucDaChon.tenHan} — {ketQua.chiTietMucDaChon.maMucNguon}
                </h5>
                <p>
                  Điều kiện Nên gốc khớp: {ketQua.chiTietMucDaChon.soDieuKienNenNguon}; điều kiện Kị
                  gốc khớp: {ketQua.chiTietMucDaChon.soDieuKienKyNguon}. Còn{' '}
                  {ketQua.chiTietMucDaChon.soRuleChuaDuPhuongPhap} quy tắc code chưa có phương pháp
                  đọc, {ketQua.chiTietMucDaChon.soRuleChuaDuNguon} quy tắc code chưa đủ nguồn.
                </p>
                {[
                  ...ketQua.chiTietMucDaChon.nenNguonTungRule,
                  ...ketQua.chiTietMucDaChon.kyNguonTungRule,
                ].map((rule) => (
                  <p key={rule.maRule}>
                    <strong>
                      {rule.tacDong === 'NEN' ? 'Điều kiện Nên gốc' : 'Điều kiện Kị gốc'}
                    </strong>
                    : {rule.maRule} · {rule.loaiDieuKien}
                    {rule.maYeuTo ? ' · ' + rule.maYeuTo : ''}
                    {' · Nguồn: '}
                    {rule.nguonQ11
                      .map(
                        (ref) =>
                          (ref.loaiNguon === 'HAN_BAN' ? 'Hán' : 'Việt') +
                          ' Q' +
                          ref.quyen +
                          (ref.trang ? ', tr.' + ref.trang : '') +
                          (ref.ghiChu ? ' (' + ref.ghiChu + ')' : ''),
                      )
                      .join('; ')}
                  </p>
                ))}
                <p>
                  <strong>Vẫn chưa được kết luận:</strong>{' '}
                  {ketQua.chiTietMucDaChon.lyDoChuaDuKetLuan.join('; ')}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
