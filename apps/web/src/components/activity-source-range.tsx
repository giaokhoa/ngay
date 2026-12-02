import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';

import { layDanhMucDungSuQ11, type DanhMucDungSuQ11Api } from '../api/book';
import {
  layChungCuNguonQ11TheoKhoang,
  type ChungCuNguonKhoangTheoViecQ11Api,
} from '../api/source-range';
import {
  taoDuongDanLichTheoNgay,
  taoDuongDanNguyenVanQ11,
  xacNhanMuiGioTuDuongDan,
} from '../api/source-deep-links';
import { LienKetChungCuQ11DungNgay } from './q11-day-source-links';
import { layTrangChungCuNguonQ11, type TrangChungCuNguonQ11Api } from '../api/source-pages';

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
  const [muiGio, setMuiGio] = useState(() =>
    params.has('muiGio')
      ? (xacNhanMuiGioTuDuongDan(params.get('muiGio') ?? '') ?? '')
      : 'Asia/Ho_Chi_Minh',
  );
  const [danhMuc, setDanhMuc] = useState<DanhMucDungSuQ11Api | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [ketQua, setKetQua] = useState<ChungCuNguonKhoangTheoViecQ11Api | null>(null);
  const [traNhieuThang, setTraNhieuThang] = useState(
    () => params.get('traNhieuThang') === '1' || tuNgay.slice(0, 7) !== denNgay.slice(0, 7),
  );
  const [trangNguon, setTrangNguon] = useState<TrangChungCuNguonQ11Api | null>(null);
  const [dongNguon, setDongNguon] = useState<TrangChungCuNguonQ11Api['dong']>([]);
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
    setTrangNguon(null);
    setDongNguon([]);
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
    setTrangNguon(null);
    setDongNguon([]);
    setLoi(null);
    try {
      if (!xacNhanMuiGioTuDuongDan(muiGio)) throw new Error('Múi giờ IANA không hợp lệ');
      if (traNhieuThang) {
        const result = await layTrangChungCuNguonQ11(
          maMucNguon,
          tuNgay,
          denNgay,
          muiGio,
          undefined,
          31,
          abort.signal,
        );
        if (!abort.signal.aborted) {
          setTrangNguon(result);
          setDongNguon(result.dong);
        }
        return;
      }
      const result = await layChungCuNguonQ11TheoKhoang(
        maMucNguon,
        tuNgay,
        denNgay,
        muiGio,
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

  async function xemTrangTiep() {
    if (!trangNguon?.conTroTiepTheo || dangTai) return;
    active.current?.abort();
    const abort = new AbortController();
    active.current = abort;
    setDangTai(true);
    setLoi(null);
    try {
      const result = await layTrangChungCuNguonQ11(
        maMucNguon,
        tuNgay,
        denNgay,
        muiGio,
        trangNguon.conTroTiepTheo,
        31,
        abort.signal,
      );
      if (!abort.signal.aborted) {
        setTrangNguon(result);
        setDongNguon((previous) => [...previous, ...result.dong]);
      }
    } catch (error: unknown) {
      if (!abort.signal.aborted)
        setLoi(error instanceof Error ? error.message : 'Không tra được trang chứng cứ tiếp theo');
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
        <label htmlFor="lk-source-range-zone">
          Múi giờ IANA
          <input
            id="lk-source-range-zone"
            type="text"
            required
            value={muiGio}
            onChange={(event) => doiInput(() => setMuiGio(event.target.value))}
            placeholder="Asia/Ho_Chi_Minh"
          />
        </label>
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
        <label className="lk-source-range-multi-month">
          <input
            type="checkbox"
            checked={traNhieuThang}
            onChange={(event) => doiInput(() => setTraNhieuThang(event.target.checked))}
          />
          Tra nhiều tháng (tối đa 366 ngày; mỗi trang chứng cứ 31 ngày)
        </label>
        <p className="lk-muted">
          {traNhieuThang
            ? 'Tối đa 366 ngày liên tục, xem từng trang tối đa 31 ngày. Không xếp hạng hay chọn ngày.'
            : 'Tối đa 31 ngày trong cùng một tháng.'}{' '}
          Không cần ngày sinh.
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
      {trangNguon && (
        <div className="lk-source-range-results" aria-live="polite">
          <h3>Chứng cứ nguồn qua nhiều tháng, chưa được chọn ngày</h3>
          <p role="status">
            Đã đọc {dongNguon.length} ngày từ {trangNguon.tuNgay} đến {trangNguon.denNgay}.{' '}
            <strong>0 ngày được kết luận theo sách</strong>: Q10 chưa đủ oracle phô chú. Mọi hàng là
            chứng cứ cần đối chiếu, không phải ngày được đề xuất.
          </p>
          <ol>
            {dongNguon.map((row) => (
              <li key={row.ngayIso}>
                <Link to={taoDuongDanLichTheoNgay(row.ngayIso, trangNguon.muiGio)}>
                  {row.ngayIso}
                </Link>
                {' · '}
                <LienKetChungCuQ11DungNgay
                  ngayDanSu={row.ngayIso}
                  maMucNguon={trangNguon.maMucNguonQ11}
                  muiGio={trangNguon.muiGio}
                />
                <span>
                  Dấu vết Nên gốc khớp: {row.chungCuNguon.soDieuKienNenNguonKhop} · Kị gốc khớp:{' '}
                  {row.chungCuNguon.soDieuKienKyNguonKhop}
                </span>
                <span>
                  Quyển 11: đã đối chiếu văn bản 73/73 mục, nhưng chỉ xác minh đầy đủ điều kiện theo
                  ngày {row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11DaKhoaDieuKienTrongNgay}/73
                  mục. Còn{' '}
                  {row.chungCuNguon.trangThaiNguonNgayPC01.soMucQ11ChuaKhoaDieuKienTrongNgay} mục
                  chưa đủ điều kiện; đây không phải số ngày tốt.
                </span>
                <span>
                  Riêng việc {row.chungCuNguon.trangThaiMucDaChonPC01.maMucNguon}:{' '}
                  {row.chungCuNguon.trangThaiMucDaChonPC01.duDieuKienNguonQ11TheoNgay
                    ? 'đã kiểm đủ các điều kiện mệnh đề Q11 trong ngày.'
                    : 'còn ' +
                      row.chungCuNguon.trangThaiMucDaChonPC01.soMenhDeGocChuaDinhNguonTrongNgay +
                      ' mệnh đề Q11 chưa xác định theo ngày.'}{' '}
                  Dù Q11 đủ cho riêng việc này, Quyển 10 vẫn chưa cân cát–hung và ngoại lệ.
                </span>
                {row.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu
                  .length > 0 && (
                  <details>
                    <summary>
                      Xem tối đa 5 nhóm mệnh đề gốc còn UNKNOWN trong ngày (
                      {row.chungCuNguon.trangThaiNguonNgayPC01.soNhomMenhDeGocChuaKhoa} nhóm)
                    </summary>
                    <ul>
                      {row.chungCuNguon.trangThaiNguonNgayPC01.namNhomMenhDeGocChuaKhoaXuatHienNhieu.map(
                        (group) => (
                          <li key={group.loai + group.chuHan}>
                            <span lang="zh-Hant">{group.chuHan}</span> · {group.soMucLienQuan} mục
                            Q11 còn UNKNOWN.{' '}
                            <span>
                              {group.mucLienQuan
                                .map(
                                  (ref) =>
                                    ref.maMucNguon +
                                    ' (Việt tr. ' +
                                    ref.trangViet +
                                    ', Hán WYG_011-' +
                                    ref.trangHanMoDau +
                                    ')',
                                )
                                .join(' · ')}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                    <p>
                      Nhóm lặp nhiều nhất chỉ để định hướng xác minh nguồn; không phải thứ hạng
                      ngày. Ngày giao tiết có thể làm UNKNOWN dù phương pháp tháng đã được kiểm.
                    </p>
                  </details>
                )}
                {row.chungCuNguon.loaiTruSauDangQ10TheoViec?.trangThai ===
                  'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG' && (
                  <span>
                    {' · Q10: Không áp dụng cân sáu bậc thông thường'}
                    {row.chungCuNguon.loaiTruSauDangQ10TheoViec.nhanToKyChuyenBietTrungNgay.length
                      ? ' vì Chuyên Kị ' +
                        row.chungCuNguon.loaiTruSauDangQ10TheoViec.nhanToKyChuyenBietTrungNgay.join(
                          ', ',
                        )
                      : ' do ngày Kiến/Phá'}
                    .{' Chưa kết luận tốt/xấu.'}
                  </span>
                )}
                {(row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.bangKyQ11SauNgoaiLeKiepSatQ10
                  ?.soKyDaBoRiengTheoQ10 ?? 0) > 0 && (
                  <strong>
                    {' · Q10 bỏ '}
                    {
                      row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec
                        ?.bangKyQ11SauNgoaiLeKiepSatQ10.soKyDaBoRiengTheoQ10
                    }
                    {' lá Kị gốc đúng nguồn; còn '}
                    {
                      row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec
                        ?.bangKyQ11SauNgoaiLeKiepSatQ10.soKyKhopConSauRiengNgoaiLeKiepSat
                    }
                    {' lá Kị Q11 gốc khớp chưa cân hết.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec
                  ?.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec?.duocBoRiengKyTuKhiQ11 && (
                  <strong>
                    {' · Q10: bỏ riêng Tử Khí 死氣 khi có bốn Đức Q5, không phạm Nguyệt Yếm.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeDaiThoiHamTriQ10TheoViec
                  ?.ketQuaKyGocQ11 === 'DONG_YEU_TO_KY_KHOP' &&
                  row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeDaiThoiHamTriQ10TheoViec
                    ?.ketQuaNguonNgayPC29 === 'KHOP_DIEU_KIEN' && (
                    <strong>
                      {' · Q10 khoản 29: Tứ Phế/Tuế Bạc/Trục Trận chặn miễn Kị 大時/咸池.'}
                    </strong>
                  )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeDaiThoiHamTriQ10TheoViec
                  ?.duocBoRiengKyDaiThoiHamTriQ11 && (
                  <strong>
                    {
                      ' · Q10: bỏ riêng Đại Thời/Hàm Trì đúng Quan Nhật/Lục Hợp/hai Đức nguồn; giữ Kị khác.'
                    }
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec
                  ?.ngoaiLeYemDoiChieuDieuQ10TheoViec?.duocBoRiengKyYemDoiChieuDieuQ11 && (
                  <strong>
                    {' · Q10: chỉ bỏ riêng Kị Yếm Đối / Chiêu Dao khi gặp Đức/Xá, Kị khác giữ.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec
                  ?.ngoaiLeNguyetHaiHaiDucQ10TheoViec?.duocBoRiengKyNguyetHaiQ11 && (
                  <strong>
                    {' · Q10: bỏ riêng Nguyệt Hại 月害 nhờ hai Đức và Thủ Nhật/Đại Thời gốc.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec
                  ?.ngoaiLeNguyetHinhTiBinhQ10TheoViec?.duocBoRiengKyNguyetHinhQ11 && (
                  <strong>
                    {' · Q10: bỏ riêng Nguyệt Hình 月刑 nhờ Đức/Nguyện Q5, giữ Kị khác.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec
                  ?.ngoaiLeNguyetSatDucNguyenQ10TheoViec?.duocBoRiengKyNguyetSatQ11 && (
                  <strong>
                    {
                      ' · Q10: đã bỏ riêng Nguyệt Sát 月煞 theo Nguyệt Đức/Thiên Nguyện, Kị khác không bị xóa.'
                    }
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeTaiSatDucQ10TheoViec
                  ?.duocBoRiengKyTaiSatQ11 && (
                  <strong>
                    {' · Q10: bỏ riêng Tai Sát 災煞 đúng việc nhờ Đức Q5; Kị khác vẫn giữ.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeKyKiepSatThuQ10TheoViec
                  ?.duocBoRiengKyKiepSatQ11 && (
                  <strong>
                    {' · Q10: điều khoản Thu–Kiếp Sát đã áp dụng, chưa thể chọn ngày.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.beNhatChuDaoTheoViec
                  ?.kyHuyetChiChuyenKham && (
                  <strong>
                    {' · Q10 Bế: 血支 chuyên Kị châm cứu; không bỏ bằng cân sáu bậc.'}
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.manNhatChuDaoTheoViec
                  ?.kyTeTuThienCauGapDucVanKy && (
                  <strong>
                    {
                      ' · Mãn tháng Thân: 天狗 Kị riêng cúng tế dù có Đức. Không xóa Kị bằng cân sáu bậc.'
                    }
                  </strong>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.thuNhatChuDaoTheoViec
                  ?.nhanToChuDao && (
                  <span>
                    {' · Q10 Thu nhật: theo nhân tố '}
                    <span lang="zh-Hant">
                      {
                        row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec.thuNhatChuDaoTheoViec
                          .nhanToChuDao
                      }
                    </span>
                    {' — chưa phô chú.'}
                  </span>
                )}
                {row.chungCuNguon.phepCanSauDangGiaDinhQ10TheoViec?.trangThaiPhepCan ===
                  'CHI_MO_PHONG_DIEU_KIEN_DO_CHUA_XAC_DINH_DANG_VA_DUC' && (
                  <span>
                    {' · Q10: Đã đối chiếu 12 nhánh giả định sáu bậc×Đức; chưa biết bậc thực.'}
                  </span>
                )}
                {row.chungCuNguon.kyChuyenBietBoSungQ10TheoViec
                  ?.filter((r) => r.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN')
                  .map((r) => (
                    <span key={r.nhanToKy}>
                      {' · Chuyên Kị Q10 '}
                      <span lang="zh-Hant">{r.nhanToKy}</span>
                      {r.viecConHan ? ' chỉ cho việc con ' + r.viecConHan : ' cho đúng mục Q11'}
                      {' vẫn giữ khi gặp Đức. Không phải Kị cả ngày.'}
                    </span>
                  ))}
                {row.chungCuNguon.khongChuNenQ10TheoViec
                  ?.filter((r) => r.trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10')
                  .map((r) => (
                    <strong key={r.maKhoanQ10 + ':' + r.viecConHan}>
                      {' · '}
                      {r.maKhoanQ10}: Không ghi Nên
                      {r.viecConHan ? ' cho ' + r.viecConHan : ' cho việc này'}. Không phải Kị toàn
                      ngày.
                    </strong>
                  ))}
                <strong>Chưa đủ chứng cứ kết luận</strong>
              </li>
            ))}
          </ol>
          {trangNguon.conTroTiepTheo && (
            <button type="button" onClick={() => void xemTrangTiep()} disabled={dangTai}>
              {dangTai ? 'Đang đọc thêm nguồn…' : 'Xem trang chứng cứ tiếp theo (tối đa 31 ngày)'}
            </button>
          )}
          <p>
            <Link to={taoDuongDanNguyenVanQ11(trangNguon.maMucNguonQ11)}>
              Đọc nguyên văn mục Q11 được tra
            </Link>
            {' · '}Bảng này không phải danh sách ngày tốt hoặc ngày đã được xếp hạng.
          </p>
        </div>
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
                <Link to={taoDuongDanLichTheoNgay(row.ngayDanSu, ketQua.muiGio)}>
                  {row.ngayDanSu}
                </Link>
                {' · '}
                <LienKetChungCuQ11DungNgay
                  ngayDanSu={row.ngayDanSu}
                  maMucNguon={ketQua.maMucNguon}
                  muiGio={ketQua.muiGio}
                />
                <span>
                  Dấu vết Nên gốc khớp: {row.soDieuKienNenNguonKhop} · Kị gốc khớp:{' '}
                  {row.soDieuKienKyNguonKhop}
                </span>
                {row.loaiTruSauDangQ10TheoViec?.trangThai ===
                  'DA_CHUNG_MINH_NGOAI_DUONG_CAN_SAU_DANG' && (
                  <span>
                    {' · Q10: Không dùng bảng cân sáu bậc thông thường'}
                    {row.loaiTruSauDangQ10TheoViec.nhanToKyChuyenBietTrungNgay.length
                      ? ' vì Chuyên Kị ' +
                        row.loaiTruSauDangQ10TheoViec.nhanToKyChuyenBietTrungNgay.join(', ')
                      : ' do Kiến/Phá'}
                    .{' Không phải kết luận ngày xấu.'}
                  </span>
                )}
                {(row.phepCanSauDangGiaDinhQ10TheoViec?.bangKyQ11SauNgoaiLeKiepSatQ10
                  ?.soKyDaBoRiengTheoQ10 ?? 0) > 0 && (
                  <strong>
                    {' · Q10 bỏ '}
                    {
                      row.phepCanSauDangGiaDinhQ10TheoViec?.bangKyQ11SauNgoaiLeKiepSatQ10
                        .soKyDaBoRiengTheoQ10
                    }
                    {' lá Kị đúng nguồn, còn '}
                    {
                      row.phepCanSauDangGiaDinhQ10TheoViec?.bangKyQ11SauNgoaiLeKiepSatQ10
                        .soKyKhopConSauRiengNgoaiLeKiepSat
                    }
                    {' Kị nguồn Q11 khớp.'}
                  </strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeTuKhiBonDucNguyetYemQ10TheoViec
                  ?.duocBoRiengKyTuKhiQ11 && (
                  <strong>
                    {' · Q10 bỏ riêng 死氣 theo Đức Q5; Kị khác vẫn giữ, chưa chọn ngày.'}
                  </strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeDaiThoiHamTriQ10TheoViec
                  ?.ketQuaKyGocQ11 === 'DONG_YEU_TO_KY_KHOP' &&
                  row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeDaiThoiHamTriQ10TheoViec
                    ?.ketQuaNguonNgayPC29 === 'KHOP_DIEU_KIEN' && (
                    <strong>{' · Q10 khoản 29 chặn bỏ 大時/咸池 khi gặp 四廢/嵗薄/逐陣.'}</strong>
                  )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeDaiThoiHamTriQ10TheoViec
                  ?.duocBoRiengKyDaiThoiHamTriQ11 && (
                  <strong>{' · Q10 bỏ riêng 大時/咸池, chưa đủ chọn ngày.'}</strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeYemDoiChieuDieuQ10TheoViec
                  ?.duocBoRiengKyYemDoiChieuDieuQ11 && (
                  <strong>
                    {' · Q10: Yếm Đối/Chiêu Dao được bỏ riêng đúng việc; chưa đủ chọn ngày.'}
                  </strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeNguyetHaiHaiDucQ10TheoViec
                  ?.duocBoRiengKyNguyetHaiQ11 && (
                  <strong>{' · Q10 bỏ riêng 月害 theo nguồn Q5/Q11, chưa chọn được ngày.'}</strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeNguyetHinhTiBinhQ10TheoViec
                  ?.duocBoRiengKyNguyetHinhQ11 && (
                  <strong>
                    {' · Q10 bỏ riêng 月刑 theo Đức/Nguyện Q5, chưa đủ quyền chọn ngày.'}
                  </strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeNguyetSatDucNguyenQ10TheoViec
                  ?.duocBoRiengKyNguyetSatQ11 && (
                  <strong>{' · Q10 bỏ riêng 月煞 theo Đức/Nguyện Q5, chưa được chọn ngày.'}</strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeTaiSatDucQ10TheoViec
                  ?.duocBoRiengKyTaiSatQ11 && (
                  <strong>
                    {' · Q10: Đức Q5 cho phép bỏ riêng Tai Sát 災煞, không xóa Kị khác.'}
                  </strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.ngoaiLeKyKiepSatThuQ10TheoViec
                  ?.duocBoRiengKyKiepSatQ11 && (
                  <strong>
                    {' · Q10: điều khoản Thu–Kiếp Sát đã áp dụng; các khoản khác chưa khóa.'}
                  </strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.beNhatChuDaoTheoViec
                  ?.kyHuyetChiChuyenKham && (
                  <strong>{' · Bế nhật: 血支 chuyên Kị châm cứu, không Kị toàn ngày.'}</strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.manNhatChuDaoTheoViec
                  ?.kyTeTuThienCauGapDucVanKy && (
                  <strong>
                    {' · Mãn tháng Thân: 天狗 Kị cúng tế dù gặp Đức; không phô chú cả ngày.'}
                  </strong>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.thuNhatChuDaoTheoViec?.nhanToChuDao && (
                  <span>
                    {' · Q10 Thu nhật: theo '}
                    <span lang="zh-Hant">
                      {row.phepCanSauDangGiaDinhQ10TheoViec.thuNhatChuDaoTheoViec.nhanToChuDao}
                    </span>
                    {' (không phải verdict).'}
                  </span>
                )}
                {row.phepCanSauDangGiaDinhQ10TheoViec?.trangThaiPhepCan ===
                  'CHI_MO_PHONG_DIEU_KIEN_DO_CHUA_XAC_DINH_DANG_VA_DUC' && (
                  <span>{' · Q10: Đã đối chiếu 12 nhánh giả định sáu bậc×Đức; chưa xếp bậc.'}</span>
                )}
                {row.kyChuyenBietBoSungQ10TheoViec
                  ?.filter((r) => r.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN')
                  .map((r) => (
                    <span key={r.nhanToKy}>
                      {' · Chuyên Kị Q10 '}
                      <span lang="zh-Hant">{r.nhanToKy}</span>
                      {r.viecConHan ? ' chỉ cho việc con ' + r.viecConHan : ' theo mục Q11'}
                      {' không tự hóa giải. Chưa cân cả ngày.'}
                    </span>
                  ))}
                {row.khongChuNenQ10TheoViec
                  ?.filter((r) => r.trangThai === 'KHONG_DUOC_CHU_NEN_THEO_Q10')
                  .map((r) => (
                    <strong key={r.maKhoanQ10 + ':' + r.viecConHan}>
                      {' · '}
                      {r.maKhoanQ10}: Không ghi Nên
                      {r.viecConHan ? ' cho ' + r.viecConHan : ' cho việc này'}
                      {' (không đồng nghĩa Kị/ngày xấu).'}
                    </strong>
                  ))}
                {row.canBinhThangHoiQ10?.soKyNguonDuocGiaiRieng ? (
                  <span>
                    {' · Q10 Bình tháng Hợi: '}
                    {row.canBinhThangHoiQ10.soKyNguonDuocGiaiRieng}
                    {' Kị gốc của riêng Bình/Tử Thần được giải, các Kị khác vẫn chưa cân.'}
                  </span>
                ) : row.canBinhThangHoiQ10?.soKyNguonVanGiu ? (
                  <span>{' · Q10 Bình tháng Hợi: vẫn giữ Kị Bình/Tử Thần cho việc này.'}</span>
                ) : null}
                {row.kyChuyenBietKhongHoaGiaiQ10?.map((chungCu) => (
                  <span key={chungCu.nhanToKy}>
                    {' · Q10 '}
                    {chungCu.nhanToKy}
                    {': '}
                    {chungCu.ketQuaMenhDeQ11 === 'KHOP_DIEU_KIEN'
                      ? 'Kị chuyên biệt gốc khớp, gặp Đức vẫn giữ (chưa cân toàn ngày)'
                      : chungCu.ketQuaMenhDeQ11 === 'KHONG_KHOP_DIEU_KIEN'
                        ? 'không khớp Kị riêng này (không suy ngày tốt)'
                        : 'chưa xác định được nhân tố trọn ngày'}
                  </span>
                ))}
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
