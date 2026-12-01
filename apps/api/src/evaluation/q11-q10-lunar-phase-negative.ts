import { timThoiDiemPhaTrang } from '../calendar/astronomy/ephemeris';
import { NgayDanSu, phanTichNgayDanSu, soSanhNgayDanSu } from '../calendar/civil-date';
import { tinhNgayDanSuTaiMuiGio } from '../calendar/civil-date-timezone';

/**
 * Original Hán Q10 WYG_010-71a 朔弦朢:
 * 朔為日月同度, 弦為近一逺三, 朢為日月相對; 忌求醫療病.
 * Q11 WYG_011-16a uses the separate original Ji lexeme 朔弦望.
 * Việt Tập I printed Q10 p829/PDF836 and Q11 p853/PDF860.
 *
 * This is an overly inclusive astronomical *nonmatch* guard for Q11 §36.
 * It is NOT a verified lunar-phase-date positive oracle. Keep UNKNOWN
 * within THREE full LOCAL civil dates before/after every 0/90/180/270°
 * event, conservatively covering source calendar/phase-day ambiguity.
 * Prove FALSE only if a civil day is outside ALL of those broad windows.
 * The '十五日' lunar-month condition is separate and never inferred here.
 *
 * Only the existing shared astronomical ephemeris is used. Events are
 * memoized per UTC year for the high-volume single-day source compiler;
 * timezone conversion remains independent and local-date-correct.
 */
export type GocPhaTrangQ10 = 0 | 90 | 180 | 270;
export interface MocPhaTrangGanNgayNguonQ10 {
  phaDo: GocPhaTrangQ10;
  thoiDiemUtc: string;
  ngayTaiMuiGio: NgayDanSu;
}

export interface ChungCuPhaTrangQ10Q11AmTinh {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maMucNguon: 'Q11:SECTION_36';
  kieuMenhDe: '忌朔弦望日';
  phamVi: 'CHI_PHU_DINH_NGOAI_PHA_3_NGAY_KHONG_XAC_NHAN_KY_DUONG_TINH';
  /** ONLY those ephemeris events within ±3 local CIVIL dates, not all events. */
  phaTrongSieuKhoang: readonly MocPhaTrangGanNgayNguonQ10[];
  ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  duocKetLuanNgay: false;
}

const PHA: readonly GocPhaTrangQ10[] = [0, 90, 180, 270];
const MS_DAY = 86_400_000;
const SO_NGAY_DE_DU_VONG_CANDIDATE = 3;
/** Immutable UTC astronomy timestamps shared across day requests, not a new calendar. */
const nguonPhaTheoNam = new Map<number, readonly { phaDo: GocPhaTrangQ10; time: number }[]>();
const ngayPhaTheoNamMuiGio = new Map<string, readonly MocPhaTrangGanNgayNguonQ10[]>();

function lapMocThienVanTheoNam(nam: number): readonly { phaDo: GocPhaTrangQ10; time: number }[] {
  const saved = nguonPhaTheoNam.get(nam);
  if (saved) return saved;
  const start = Date.UTC(nam - 1, 11, 1);
  const stop = Date.UTC(nam + 1, 1, 1);
  const events: { phaDo: GocPhaTrangQ10; time: number }[] = [];
  for (const phaDo of PHA) {
    let cursor = start;
    let iterations = 0;
    while (cursor <= stop) {
      if (++iterations > 18) throw new Error('Q10 朔弦朢 vòng thiên văn không kết thúc');
      const phase = timThoiDiemPhaTrang(phaDo, new Date(cursor), 40);
      if (phase === null || !Number.isFinite(phase.getTime())) {
        throw new Error('Q10 朔弦朢 thiếu thời điểm pha trăng thiên văn nguồn chung');
      }
      const time = phase.getTime();
      if (time < cursor || time - cursor > 40 * MS_DAY) {
        throw new Error('Q10 朔弦朢 thiên văn vượt khoảng tìm pha');
      }
      events.push({ phaDo, time });
      cursor = time + MS_DAY;
    }
  }
  events.sort((a, b) => a.time - b.time || a.phaDo - b.phaDo);
  // Every phase angle occurs once per lunar cycle; guard against an
  // incomplete calendar covering the target year before caching.
  for (const phase of PHA) {
    const count = events.filter((x) => x.phaDo === phase).length;
    if (count < 13 || count > 17) throw new Error('Q10 朔弦朢 thiếu vòng Sóc của năm');
  }
  nguonPhaTheoNam.set(nam, events);
  return events;
}

/**
 * FALSE means only the Q11 original 朔弦望 Ji cannot be a named phase
 * day under a conservatively enlarged astronomy window; never "good day".
 */
export function phuDinhKySocHuyenVongNgoaiPhaNguonQ10Q11(
  ngayDanSu: NgayDanSu,
  muiGio: string,
): Readonly<ChungCuPhaTrangQ10Q11AmTinh> {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  if (!muiGio.trim()) throw new RangeError('Q10 Sóc Huyền Vọng thiếu múi giờ');
  // Constrain the source-negative proof to the range used for tested
  // cross-century ephemeris fixtures. Other years remain UNKNOWN.
  if (nam < 1900 || nam > 2100) {
    return {
      ngayDanSu,
      muiGio,
      maMucNguon: 'Q11:SECTION_36',
      kieuMenhDe: '忌朔弦望日',
      phamVi: 'CHI_PHU_DINH_NGOAI_PHA_3_NGAY_KHONG_XAC_NHAN_KY_DUONG_TINH',
      phaTrongSieuKhoang: [],
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      duocKetLuanNgay: false,
    };
  }
  const key = nam + '|' + muiGio;
  let localEvents = ngayPhaTheoNamMuiGio.get(key);
  if (!localEvents) {
    localEvents = lapMocThienVanTheoNam(nam).map(({ phaDo, time }) => ({
      phaDo,
      thoiDiemUtc: new Date(time).toISOString(),
      ngayTaiMuiGio: tinhNgayDanSuTaiMuiGio(new Date(time), muiGio),
    }));
    ngayPhaTheoNamMuiGio.set(key, localEvents);
  }
  const near = localEvents.filter(
    (p) => Math.abs(soSanhNgayDanSu(p.ngayTaiMuiGio, ngayDanSu)) <= SO_NGAY_DE_DU_VONG_CANDIDATE,
  );
  return {
    ngayDanSu,
    muiGio,
    maMucNguon: 'Q11:SECTION_36',
    kieuMenhDe: '忌朔弦望日',
    phamVi: 'CHI_PHU_DINH_NGOAI_PHA_3_NGAY_KHONG_XAC_NHAN_KY_DUONG_TINH',
    phaTrongSieuKhoang: near,
    ketQuaDieuKien: near.length ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN',
    duocKetLuanNgay: false,
  };
}
