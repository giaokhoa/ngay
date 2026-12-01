import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import {
  taoThoiDiemGiuaNgayTaiMuiGio,
  tinhNgayDanSuTaiMuiGio,
} from '../calendar/civil-date-timezone';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { ThienCan, THIEN_CAN_THEO_THU_TU } from '../calendar/domain/heavenly-stem';
import { DiaChi } from '../calendar/domain/earthly-branch';
import { TietKhi } from '../calendar/domain/solar-term';
import { TinhLichService } from '../calendar/calendar.service';

/**
 * Strict Q9 立成 day-star table: pinned Hán KR3g0051_009.txt,
 * WYG_009-33a..33b; verified against Q6 WYG_006-70b..71a
 * and Việt Tập I Q6 printed pp556–557/PDF pp563–564.
 *
 * This is ONLY an independent source operand. Q11 §2 text
 * "(又忌禄空上朔等日/見鋪註條例餘倣此)" has unbounded 等日 and
 * Q10 balancing/exception context. NEVER certify that parent clause
 * or a favorable/unfavorable civil day from this one named factor.
 */
const Q9_THUONG_SOC: Readonly<Record<ThienCan, Readonly<CanChi>>> = Object.freeze({
  [ThienCan.GIAP]: { can: ThienCan.QUY, chi: DiaChi.HOI },
  [ThienCan.AT]: { can: ThienCan.KY, chi: DiaChi.TI },
  [ThienCan.BINH]: { can: ThienCan.AT, chi: DiaChi.HOI },
  [ThienCan.DINH]: { can: ThienCan.TAN, chi: DiaChi.TI },
  [ThienCan.MAU]: { can: ThienCan.DINH, chi: DiaChi.HOI },
  [ThienCan.KY]: { can: ThienCan.QUY, chi: DiaChi.TI },
  [ThienCan.CANH]: { can: ThienCan.KY, chi: DiaChi.HOI },
  [ThienCan.TAN]: { can: ThienCan.AT, chi: DiaChi.TI },
  [ThienCan.NHAM]: { can: ThienCan.TAN, chi: DiaChi.HOI },
  [ThienCan.QUY]: { can: ThienCan.DINH, chi: DiaChi.TI },
});

export interface ChungCuThuongSocQ6Q9Nguon {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maNguon: 'Q6_Q9_THUONG_SOC_YEAR_DAY';
  nguonViet: 'T1_Q6_556_557';
  nguonHanQ6: 'WYG_006-70b..71a';
  nguonHanQ9: 'WYG_009-33a..33b';
  chuHan: '上朔';
  canChiNgay: Readonly<CanChi>;
  canNamTheoLapXuan: ThienCan | null;
  canChiThuongSocTuBangQ9: Readonly<CanChi> | null;
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** The Q11 §2 note includes 禄空 and 等日; this one operand NEVER closes it. */
  /**
   * Original Q6/Q9 gives a YEAR STEM but does not explicitly pin every
   * NEW-YEAR convention. January/February are a conservative SOURCE
   * UNCERTAINTY region (not a rule of the book); even a Lập Xuân-based
   * calendar year may differ from a lunar/Gregorian year there.
   */
  phamViCanNam: 'CHI_KHOA_THANG_3_DEN_12_GIU_UNKNOWN_THANG_1_2';
  phuChuGocQ11Muc02: 'CHUA_DU_CHUNG_CU';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function layBangThuongSocQ9GhimNguon(): Readonly<Record<ThienCan, Readonly<CanChi>>> {
  // Do NOT expose a mutable reference to the private original-book table.
  // Returned lookup is deeply immutable; modifying a client fixture cannot
  // rewrite evidence against which the independent compiler rechecks.
  return Object.freeze(
    Object.fromEntries(
      THIEN_CAN_THEO_THU_TU.map((can) => [can, Object.freeze({ ...Q9_THUONG_SOC[can] })]),
    ) as Record<ThienCan, Readonly<CanChi>>,
  );
}

/**
 * First hold January and February UNKNOWN for unresolved source year
 * conventions; only March–December are eligible for a source-day match.
 *
 * Map the *same* local-civil day and shared solar-term Lập Xuân instant to
 * a year stem. On any civil day that CONTAINS Lập Xuân, return UNKNOWN even
 * if midday year happens to agree with one side. No accidental Jan 1 or
 * lunar-new-year boundary; fixed sexagenary Gregorian anchor 1984=甲子
 * is the one used by the existing calendar/sexagenary-year-month module.
 *
 * Independently tested vs TinhLichService.tinhCanChiNamTaiThoiDiem,
 * including the 3 IANA-local civil days of each Lập Xuân.
 */
export function lapChungCuThuongSocQ6Q9TheoNgay(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  canChiNgay: Readonly<CanChi>,
  lich: Pick<TinhLichService, 'tinhThoiDiemTietKhi'>,
): Readonly<ChungCuThuongSocQ6Q9Nguon> {
  const { nam, thang } = phanTichNgayDanSu(ngayDanSu);
  const baseline = {
    ngayDanSu,
    muiGio,
    maNguon: 'Q6_Q9_THUONG_SOC_YEAR_DAY',
    nguonViet: 'T1_Q6_556_557',
    nguonHanQ6: 'WYG_006-70b..71a',
    nguonHanQ9: 'WYG_009-33a..33b',
    chuHan: '上朔',
    canChiNgay: { ...canChiNgay },
    phamViCanNam: 'CHI_KHOA_THANG_3_DEN_12_GIU_UNKNOWN_THANG_1_2',
    phuChuGocQ11Muc02: 'CHUA_DU_CHUNG_CU',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  } as const;

  // Out-of-range, original source cannot establish that astronomy/year
  // convention for those dates from this local proof. Never infer FALSE.
  // The Q6/Q9 source does not independently establish which
  // annual-stem boundary governs 上朔 in every early-year civil date.
  // Not even a NEGATIVE named-star result is permitted in Jan or Feb.
  // This deliberately wider unknown interval exceeds both usual
  // Lập Xuân and new-year shifts. It is an engineering guard only.
  if (nam < 1900 || nam > 2100 || thang <= 2) {
    return {
      ...baseline,
      canNamTheoLapXuan: null,
      canChiThuongSocTuBangQ9: null,
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
    };
  }
  const noon = taoThoiDiemGiuaNgayTaiMuiGio(ngayDanSu, muiGio);
  const lapXuan = lich.tinhThoiDiemTietKhi(nam, TietKhi.LAP_XUAN);
  if (tinhNgayDanSuTaiMuiGio(lapXuan, muiGio) === ngayDanSu) {
    return {
      ...baseline,
      canNamTheoLapXuan: null,
      canChiThuongSocTuBangQ9: null,
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
    };
  }
  const sourceYear = noon.getTime() < lapXuan.getTime() ? nam - 1 : nam;
  const stemIndex = (((sourceYear - 1984) % 10) + 10) % 10;
  const canNamTheoLapXuan = THIEN_CAN_THEO_THU_TU[stemIndex]!;
  const sourceDay = Q9_THUONG_SOC[canNamTheoLapXuan];
  return {
    ...baseline,
    canNamTheoLapXuan,
    canChiThuongSocTuBangQ9: { ...sourceDay },
    ketQuaDieuKien:
      sourceDay.can === canChiNgay.can && sourceDay.chi === canChiNgay.chi
        ? 'KHOP_DIEU_KIEN'
        : 'KHONG_KHOP_DIEU_KIEN',
  };
}
