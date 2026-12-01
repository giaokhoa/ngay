import { NgayDanSu, phanTichNgayDanSu, soSanhNgayDanSu } from './civil-date';
import { tinhNgayDanSuTaiMuiGio } from './civil-date-timezone';
import { TietKhi, DINH_NGHIA_TIET_KHI_THEO_NAM } from './domain/solar-term';
import type { TinhLichService } from './calendar.service';
import { tinhKinhDoMatTroiBieuKien } from './astronomy/ephemeris';

/**
 * Modern lunisolar astronomical MONTH witness only. This module uses the
 * existing solar terms and locally dated new moons to assign month ordinal,
 * with a winter-solstice month-11 anchor and a leap-month check.
 *
 * IMPORTANT SOURCE BOUNDARY: the astronomical mapping is independently
 * compared with HKO calendars. It is not, by itself, a certified formula
 * from Hiệp Kỷ Biện Phương Thư Q10 PC31: the latter's named-month
 * convention AND 徳合/赦/願 convergence still require book-level oracles.
 */
export type LichThangAmNguon = Pick<TinhLichService, 'tinhThongTinNgayAm' | 'tinhThoiDiemTietKhi'>;

export interface ThangAmDuongLich {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  ngaySoc: NgayDanSu;
  ngaySocKeTiep: NgayDanSu;
  thang: number | null;
  namAm: number | null;
  laThangNhuan: boolean | null;
  soThangGiuaHaiDongChi: 12 | 13 | null;
  chiSoThangNhuanTrongKhoang: number | null;
  tinhTrang: 'DA_TINH_THEO_QUY_UOC_THIEN_VAN_HIEN_DAI' | 'CHUA_KHOA_THANG_NHUAN_AM_DUONG';
  /** Q10 PC31 leap and month grammar still unverified from the book. */
  duocXacNhanThangGocQ10PC31: false;
  duocKetLuanNgay: false;
  phamVi: 'THANG_AM_THIEN_VAN_THAM_KHAO_KHONG_PHO_CHU_Q10';
}

interface Lunation {
  start: NgayDanSu;
  next: NgayDanSu;
  trungKhi: readonly TietKhi[];
  thang: number | null;
  namAm: number | null;
  leap: boolean | null;
}
interface SolsticeInterval {
  count: 12 | 13 | null;
  leapIndex: number | null;
  months: readonly Lunation[];
}
const trungKhi = DINH_NGHIA_TIET_KHI_THEO_NAM.filter((t) => !t.chiThangMoi).map((t) => t.tietKhi);
const known = new WeakMap<object, Map<string, SolsticeInterval>>();

const integerMonth = (index: number) => ((10 + index) % 12) + 1;

/** Reject a forged or stale provider solar-term instant before using its local
 * date as the month-11 anchor. This is cross-module arithmetic consistency,
 * NOT an independent Qing calendar source or a Q10 rule oracle. */
function kiemTraKinhDoDongChi(t: Date): void {
  if (!(t instanceof Date) || Number.isNaN(t.getTime()))
    throw new Error('Lịch tháng âm: mốc Đông chí không hợp lệ');
  const longitude = tinhKinhDoMatTroiBieuKien(t);
  const distance = Math.abs(((longitude - 270 + 540) % 360) - 180);
  if (!Number.isFinite(distance) || distance > 0.01)
    throw new Error('Lịch tháng âm: Đông chí không đúng hoàng kinh 270 độ');
}

/** 12/13 new-moon months from the lunar month CONTAINING one winter solstice
 * to the lunar month containing the next. Never infer month by month-branch.
 */
function intervalSolstices(
  solsticeYear: number,
  muiGio: string,
  lich: LichThangAmNguon,
): Readonly<SolsticeInterval> {
  const key = `${solsticeYear}|${muiGio}`;
  let cache = known.get(lich);
  if (!cache) {
    cache = new Map();
    known.set(lich, cache);
  }
  const prior = cache.get(key);
  if (prior) return prior;

  const solstice = lich.tinhThoiDiemTietKhi(solsticeYear, TietKhi.DONG_CHI);
  const nextSolstice = lich.tinhThoiDiemTietKhi(solsticeYear + 1, TietKhi.DONG_CHI);
  kiemTraKinhDoDongChi(solstice);
  kiemTraKinhDoDongChi(nextSolstice);
  if (
    !(solstice instanceof Date) ||
    !(nextSolstice instanceof Date) ||
    !(nextSolstice.getTime() > solstice.getTime())
  )
    throw new Error('Lịch tháng âm: hai Đông chí sai thứ tự');

  const firstDate = tinhNgayDanSuTaiMuiGio(solstice, muiGio);
  const lastDate = tinhNgayDanSuTaiMuiGio(nextSolstice, muiGio);
  const first = lich.tinhThongTinNgayAm(firstDate, muiGio).ngaySoc;
  const last = lich.tinhThongTinNgayAm(lastDate, muiGio).ngaySoc;
  if (soSanhNgayDanSu(first, last) >= 0)
    throw new Error('Lịch tháng âm: thiếu sóc đầu/cuối Đông chí');

  const major = [solsticeYear, solsticeYear + 1]
    .flatMap((year) =>
      trungKhi.map((tiet) => ({
        tiet,
        day: tinhNgayDanSuTaiMuiGio(lich.tinhThoiDiemTietKhi(year, tiet), muiGio),
      })),
    )
    .sort((a, b) => soSanhNgayDanSu(a.day, b.day));

  const months: Lunation[] = [];
  let cursor = first;
  for (let index = 0; index < 15 && soSanhNgayDanSu(cursor, last) < 0; index++) {
    const row = lich.tinhThongTinNgayAm(cursor, muiGio);
    if (
      row.ngaySoc !== cursor ||
      soSanhNgayDanSu(row.ngaySocKeTiep, cursor) <= 0 ||
      soSanhNgayDanSu(row.ngaySocKeTiep, last) > 0
    )
      throw new Error('Lịch tháng âm: Sóc kế tiếp bị lệch thứ tự');
    const trungs = major
      .filter(
        (x) => soSanhNgayDanSu(x.day, cursor) >= 0 && soSanhNgayDanSu(x.day, row.ngaySocKeTiep) < 0,
      )
      .map((x) => x.tiet);
    months.push({
      start: cursor,
      next: row.ngaySocKeTiep,
      trungKhi: trungs,
      thang: null,
      namAm: null,
      leap: null,
    });
    cursor = row.ngaySocKeTiep;
  }
  if (cursor !== last || !months.length)
    throw new Error('Lịch tháng âm: quá 14 sóc hoặc thiếu sóc mốc Đông chí');
  if (!months[0]!.trungKhi.includes(TietKhi.DONG_CHI))
    throw new Error('Lịch tháng âm: tháng 11 không chứa Đông chí');

  const count = months.length === 12 || months.length === 13 ? months.length : null;
  const leapCandidates =
    count === 13 ? months.flatMap((m, i) => (i > 0 && m.trungKhi.length === 0 ? [i] : [])) : [];
  // In a 13-month solstice interval the FIRST post-solstice lunar month
  // without a principal term is leap. In 2033 there are TWO such months;
  // the second must NOT become the leap (HKO 2033e: leap 11 starts Dec22).
  // If none exists, the evidence remains UNKNOWN rather than guessing.
  const leapIndex = count === 13 ? (leapCandidates[0] ?? null) : null;
  const certified = count === 12 || (count === 13 && leapIndex !== null);
  if (certified) {
    for (let i = 0; i < months.length; i++) {
      const serial = i - (leapIndex !== null && i >= leapIndex ? 1 : 0);
      const ordinal = integerMonth(serial);
      const year = ordinal >= 11 ? solsticeYear : solsticeYear + 1;
      months[i] = { ...months[i]!, thang: ordinal, namAm: year, leap: i === leapIndex };
    }
  }
  const out: SolsticeInterval = { count, leapIndex, months };
  // Bounded by module callers: no shared authority claim from cached results.
  if (cache.size >= 64) cache.clear();
  cache.set(key, out);
  return out;
}

/** Returns a computed modern lunisolar MONTH witness, NEVER a Q10 PC31 Ji waiver. */
export function tinhThangAmTuSocDongChi(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  lich: LichThangAmNguon,
): Readonly<ThangAmDuongLich> {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  // Calendar outputs are MODERN astronomical convention, QA spot-tested
  // against HKO 2023–28 and 2033, not exhaustively QA'd for all years.
  // Keep bounds narrow enough not to masquerade as a Qing historical calendar.
  if (nam < 1902 || nam > 2098)
    throw new RangeError('Tháng âm thiên văn: chỉ kiểm chứng quy ước hiện đại 1902..2098');
  const solsticeThisYear = lich.tinhThoiDiemTietKhi(nam, TietKhi.DONG_CHI);
  kiemTraKinhDoDongChi(solsticeThisYear);
  // A lunar month 11 starts on the civil NEW-MOON DATE that contains the
  // solstice, sometimes ~29 days BEFORE the solstice instant. The ordinal
  // switches on this new moon, NOT on December 21/22 itself.
  const solsticeMoonStart = lich.tinhThongTinNgayAm(
    tinhNgayDanSuTaiMuiGio(solsticeThisYear, muiGio),
    muiGio,
  ).ngaySoc;
  const solsticeYear = soSanhNgayDanSu(ngayDanSu, solsticeMoonStart) >= 0 ? nam : nam - 1;
  const window = intervalSolstices(solsticeYear, muiGio, lich);
  const month = window.months.find(
    (m) => soSanhNgayDanSu(m.start, ngayDanSu) <= 0 && soSanhNgayDanSu(ngayDanSu, m.next) < 0,
  );
  if (!month) throw new Error('Lịch tháng âm: không tìm được tháng Sóc của ngày đã chọn');
  const day = lich.tinhThongTinNgayAm(ngayDanSu, muiGio);
  if (day.ngaySoc !== month.start || day.ngaySocKeTiep !== month.next)
    throw new Error('Lịch tháng âm: thông tin Sóc ngày không khớp các tháng Đông chí');

  return {
    ngayDanSu,
    muiGio,
    ngaySoc: month.start,
    ngaySocKeTiep: month.next,
    thang: month.thang,
    namAm: month.namAm,
    laThangNhuan: month.leap,
    soThangGiuaHaiDongChi: window.count,
    chiSoThangNhuanTrongKhoang: window.leapIndex,
    tinhTrang:
      month.thang === null
        ? 'CHUA_KHOA_THANG_NHUAN_AM_DUONG'
        : 'DA_TINH_THEO_QUY_UOC_THIEN_VAN_HIEN_DAI',
    duocXacNhanThangGocQ10PC31: false,
    duocKetLuanNgay: false,
    phamVi: 'THANG_AM_THIEN_VAN_THAM_KHAO_KHONG_PHO_CHU_Q10',
  };
}
