/**
 * Q11 §36 audit-only oracle for mapping SUPPLIED UTC phase instants to IANA civil days.
 *
 * Deliberately independent of the production ephemeris, civil-date timezone helper,
 * lunar calendar and Q10/Q11 certificate compiler. Callers MUST provide a
 * separately checked, complete set of instants before interpreting an absence.
 *
 * WYG_010-71a defines the geometry (朔弦朢); WYG_011-16a..16b
 * says 朔弦望日 separately from 每月十五日. Neither source supplies a
 * civil-date assignment convention. Therefore even an event ON a civil day
 * NEVER proves a positive source Ji, or a medical/date recommendation.
 */
export type GocPhaKiemToan = 0 | 90 | 180 | 270;
export type TinhTrangSieuPhu =
  | 'CO_PHA_TRONG_NGAY'
  | 'GAN_PHA_TRONG_BA_NGAY'
  | 'NGOAI_SIEU_KHOANG'
  | 'KHONG_DU_MOC';

export interface MocPhaDocLap {
  phaDo: GocPhaKiemToan;
  thoiDiemUtc: string;
}

export interface MocPhaTheoNgayDocLap extends MocPhaDocLap {
  ngayTaiMuiGio: string;
}

export interface KetQuaOracleNgayPhaDocLap {
  ngayDanSu: string;
  muiGio: string;
  trangThaiThienVan: TinhTrangSieuPhu;
  /** Conditional negative, only if event coverage has been independently certified. */
  ketQuaSieuPhu: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** Book never settles which local day receives the original phase label. */
  ketQuaNguyenThu: 'CHUA_DU_CHUNG_CU';
  phaTrongSieuKhoang: readonly MocPhaTheoNgayDocLap[];
  duocKetLuanNgay: false;
}

const GOC_HOP_LE: readonly number[] = [0, 90, 180, 270];
const BA_NGAY = 3;
const MOT_NGAY_MS = 86_400_000;

function chiSoNgay(ngay: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ngay);
  if (!match) throw new RangeError('Ngay dan su oracle khong dung dinh dang');
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const timestamp = Date.UTC(y, m - 1, d);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== ngay) {
    throw new RangeError('Ngay dan su oracle khong ton tai');
  }
  return timestamp / MOT_NGAY_MS;
}

/** No imports from production IANA conversion or date arithmetic. */
function chuyenMocSangNgay(moc: MocPhaDocLap, formatter: Intl.DateTimeFormat): string {
  if (!GOC_HOP_LE.includes(moc.phaDo)) throw new RangeError('Goc pha oracle khong hop le');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(moc.thoiDiemUtc)) {
    throw new RangeError('Moc oracle phai la UTC ISO-8601');
  }
  const instant = new Date(moc.thoiDiemUtc);
  const expectedUtc = moc.thoiDiemUtc.includes('.')
    ? moc.thoiDiemUtc
    : moc.thoiDiemUtc.replace('Z', '.000Z');
  if (!Number.isFinite(instant.getTime()) || instant.toISOString() !== expectedUtc) {
    throw new RangeError('Moc UTC khong hop le');
  }
  const parts = formatter.formatToParts(instant);
  const part = (kind: Intl.DateTimeFormatPartTypes): string => {
    const value = parts.find((item) => item.type === kind)?.value;
    if (!value) throw new Error('Moc UTC thieu thanh phan ngay');
    return value;
  };
  const day = [part('year').padStart(4, '0'), part('month'), part('day')].join('-');
  chiSoNgay(day);
  return day;
}

/**
 * daKiemDocLapDuMoc means an EXTERNAL witness guarantees coverage for the
 * queried period; the flag does not establish that the book defines those
 * moments. Without that witness, absence of events is always UNKNOWN.
 * This oracle is for review/test fixtures, never a production rule.
 */
export function doiChieuNgayPhaDocLap(
  ngayDanSu: string,
  muiGio: string,
  mocPha: readonly MocPhaDocLap[],
  daKiemDocLapDuMoc: boolean,
): Readonly<KetQuaOracleNgayPhaDocLap> {
  const dayNumber = chiSoNgay(ngayDanSu);
  if (!muiGio.trim()) throw new RangeError('Oracle thieu mui gio');
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: muiGio,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    calendar: 'gregory',
    numberingSystem: 'latn',
  });
  const seen = new Set<string>();
  const mapped = mocPha.map((moc) => {
    const key = `${moc.phaDo}|${moc.thoiDiemUtc}`;
    if (seen.has(key)) throw new RangeError('Moc pha oracle bi trung lap');
    seen.add(key);
    return { ...moc, ngayTaiMuiGio: chuyenMocSangNgay(moc, formatter) };
  });
  const nearby = mapped.filter(
    (moc) => Math.abs(chiSoNgay(moc.ngayTaiMuiGio) - dayNumber) <= BA_NGAY,
  );
  const exact = nearby.some((moc) => moc.ngayTaiMuiGio === ngayDanSu);
  const supported =
    Number(ngayDanSu.slice(0, 4)) >= 1900 && Number(ngayDanSu.slice(0, 4)) <= 2100;
  // A completeness flag alone or one nearby sample can never certify absence.
  // Require two distinct phase events bracketing this date for EACH of four
  // angles, all within a generously bounded 40-civil-day span.
  const complete =
    daKiemDocLapDuMoc &&
    supported &&
    GOC_HOP_LE.every((angle) => {
      const offsets = mapped
        .filter((moc) => moc.phaDo === angle)
        .map((moc) => chiSoNgay(moc.ngayTaiMuiGio) - dayNumber);
      return (
        offsets.length >= 2 &&
        offsets.some((offset) => offset <= 0 && offset >= -40) &&
        offsets.some((offset) => offset >= 0 && offset <= 40)
      );
    });
  const trangThaiThienVan: TinhTrangSieuPhu = exact
    ? 'CO_PHA_TRONG_NGAY'
    : nearby.length
      ? 'GAN_PHA_TRONG_BA_NGAY'
      : complete
        ? 'NGOAI_SIEU_KHOANG'
        : 'KHONG_DU_MOC';
  return {
    ngayDanSu,
    muiGio,
    trangThaiThienVan,
    ketQuaSieuPhu: complete && nearby.length === 0
      ? 'KHONG_KHOP_DIEU_KIEN'
      : 'CHUA_DU_CHUNG_CU',
    ketQuaNguyenThu: 'CHUA_DU_CHUNG_CU',
    phaTrongSieuKhoang: nearby,
    duocKetLuanNgay: false,
  };
}
