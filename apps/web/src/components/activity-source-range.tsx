import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';

import { layDanhMucDungSuQ11, type DanhMucDungSuQ11Api } from '../api/book';
import {
  layChungCuNguonQ11TheoKhoang,
  type ChungCuNguonKhoangTheoViecQ11Api,
} from '../api/source-range';
import { taoDuongDanNguyenVanQ11 } from '../api/source-deep-links';

function homNayTaiVietNam(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
    numberingSystem: 'latn',
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return get('year') + '-' + get('month') + '-' + get('day');
}

/** J1↔J2 source-only lookup: never ranks/suggests a date before Q10 oracle. */
export function TraChungCuTheoViecTrongKhoang() {
  const [params] = useSearchParams();
  const [maMucTuDuongDan] = useState(() => params.get('maMucNguon') ?? '');
  const [ngayHomNay] = useState(homNayTaiVietNam);
  const [tuNgay, setTuNgay] = useState(() => params.get('tuNgay') ?? ngayHomNay);
  const [denNgay, setDenNgay] = useState(() => params.get('denNgay') ?? ngayHomNay);
  const [maMucNguon, setMaMucNguon] = useState(maMucTuDuongDan);
  const [danhMuc, setDanhMuc] = useState<DanhMucDungSuQ11Api | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [ketQua, setKetQua] = useState<ChungCuNguonKhoangTheoViecQ11Api | null>(null);
  const [dangTai, setDangTai] = useState(false);
  const active = useRef<AbortController | null>(null);

  useEffect(() => {
    const abort = new AbortController();
    layDanhMucDungSuQ11(abort.signal)
      .then((catalog) => {
        if (!abort.signal.aborted) {
          setDanhMuc(catalog);
          if (maMucTuDuongDan && !catalog.muc.some((row) => row.maMucNguon === maMucTuDuongDan)) {
            setMaMucNguon('');
            setLoi('Đường dẫn yêu cầu mục không có trong 73 đề mục nguồn');
          }
        }
      })
      .catch((error: unknown) => {
        if (!abort.signal.aborted) {
          setLoi(error instanceof Error ? error.message : 'Không tải được 73 mục nguồn Q11');
        }
      });
    return () => {
      abort.abort();
      active.current?.abort();
    };
  }, [maMucTuDuongDan]);

  function doiInput(sua: () => void) {
    active.current?.abort();
    setDangTai(false);
    setKetQua(null);
    setLoi(null);
    sua();
  }

  async function traNguon(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    active.current?.abort();
    const abort = new AbortController();
    active.current = abort;
    setDangTai(true);
    setKetQua(null);
    setLoi(null);
    try {
      const result = await layChungCuNguonQ11TheoKhoang(
        maMucNguon,
        tuNgay,
        denNgay,
        'Asia/Ho_Chi_Minh',
        abort.signal,
      );
      if (!abort.signal.aborted) setKetQua(result);
    } catch (error: unknown) {
      if (!abort.signal.aborted) {
        setLoi(error instanceof Error ? error.message : 'Không tra được chứng cứ nguồn');
      }
    } finally {
      if (!abort.signal.aborted) setDangTai(false);
    }
  }

  return (
    <section className="lk-source-range" aria-labelledby="lk-source-range-heading">
      <h2 id="lk-source-range-heading">Tra chứng cứ một việc trong khoảng ngày</h2>
      <p>
        Chọn một trong 73 mục nguyên thư Quyển 11. Tất cả ngày trong khoảng đều được hiển thị theo
        thứ tự lịch, kể cả ngày không khớp điều kiện gốc.{' '}
        <strong>Đây không phải danh sách ngày tốt hay ngày nên chọn</strong>: phép cân Quyển 10 và
        các ngoại lệ còn thiếu chứng cứ.
      </p>
      <form onSubmit={(event) => void traNguon(event)} className="lk-source-range-form">
        <label htmlFor="lk-source-range-use">Việc trong nguyên thư Quyển 11</label>
        <select
          id="lk-source-range-use"
          value={maMucNguon}
          onChange={(event) => doiInput(() => setMaMucNguon(event.target.value))}
          disabled={!danhMuc}
          required
        >
          <option value="">Chọn mục gốc (không phải 73 bộ chọn ngày)</option>
          {danhMuc?.muc.map((item) => (
            <option key={item.maMucNguon} value={item.maMucNguon}>
              {item.so}. {item.tenHan}
            </option>
          ))}
        </select>
        <div className="lk-source-range-dates">
          <label htmlFor="lk-source-range-from">
            Từ ngày
            <input
              id="lk-source-range-from"
              type="date"
              value={tuNgay}
              onChange={(event) => doiInput(() => setTuNgay(event.target.value))}
              required
            />
          </label>
          <label htmlFor="lk-source-range-to">
            Đến ngày
            <input
              id="lk-source-range-to"
              type="date"
              value={denNgay}
              onChange={(event) => doiInput(() => setDenNgay(event.target.value))}
              required
            />
          </label>
        </div>
        <p className="lk-muted">
          Tối đa 31 ngày trong cùng một tháng, múi giờ Việt Nam. Không cần ngày sinh.
        </p>
        <button type="submit" disabled={dangTai || !danhMuc || !maMucNguon}>
          {dangTai ? 'Đang đối chiếu nguồn…' : 'Tra chứng cứ nguồn'}
        </button>
      </form>
      {loi && (
        <p role="alert" className="lk-notice">
          Chưa tra được nguồn: {loi}
        </p>
      )}
      {ketQua && (
        <div className="lk-source-range-results" aria-live="polite">
          <h3>
            Chứng cứ gốc: <span lang="zh-Hant">{ketQua.tenHan}</span>
          </h3>
          <p role="status">
            {ketQua.soNgay} ngày đã đối chiếu.{' '}
            <strong>0 ngày được phép kết luận hoặc chọn theo sách</strong> vì chưa đủ phép cân Q10.
            Số dấu vết khớp dưới đây chỉ là các điều kiện riêng lẻ của Q11, không phải mức tốt/xấu.
          </p>
          <ol>
            {ketQua.theoNgay.map((row) => (
              <li key={row.ngayDanSu}>
                <Link to={'/lich/' + row.ngayDanSu}>{row.ngayDanSu}</Link>
                <span>
                  Dấu vết Nên gốc khớp: {row.soDieuKienNenNguonKhop} · Kị gốc khớp:{' '}
                  {row.soDieuKienKyNguonKhop}
                </span>
                <strong>Chưa đủ chứng cứ kết luận</strong>
              </li>
            ))}
          </ol>
          <p>
            <Link to={taoDuongDanNguyenVanQ11(ketQua.maMucNguon)}>Đọc nguyên văn đúng mục Q11</Link>
            {' · '}Mở từng ngày để xem dữ kiện lịch pháp, không suy ngày tốt từ số dấu vết.
          </p>
        </div>
      )}
    </section>
  );
}
