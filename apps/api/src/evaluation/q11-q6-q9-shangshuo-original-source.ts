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

/**
 * Q9 lists ten original year-stems mapped to exactly TEN day-CanChi.
 * A day outside ALL ten candidates cannot be Shangshuo in ANY possible
 * year-stem convention (even early-year). This is a necessary negative
 * ONLY, not a calendar Ji, and never resolves the missing Q11 等日 note.
 */
export function phuDinhThuongSocNgoaiMuoiCanChiQ9(
  canChiNgay: Readonly<CanChi>,
): 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU' {
  const matched = THIEN_CAN_THEO_THU_TU.some((canNam) => {
    const sourceDay = Q9_THUONG_SOC[canNam];
    return sourceDay.can === canChiNgay.can && sourceDay.chi === canChiNgay.chi;
  });
  return matched ? 'CHUA_DU_CHUNG_CU' : 'KHONG_KHOP_DIEU_KIEN';
}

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
  /** Source-negative under ALL 10 original possible year-stems. */
  phuDinhBatBienCanNam: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** The Q11 §2 note includes 禄空 and 等日; this one operand NEVER closes it. */
  /**
   * Original Q6/Q9 gives a YEAR STEM but does not explicitly pin every
   * NEW-YEAR convention. January/February are a conservative SOURCE
   * UNCERTAINTY region (not a rule of the book); even a Lập Xuân-based
   * calendar year may differ from a lunar/Gregorian year there. A day
   * OUTSIDE ALL TEN original Q9 candidates is nevertheless impossible.
   */
  phamViCanNam: 'CHI_KHOA_CAN_NAM_THANG_3_12_CHI_PHU_DINH_NGOAI_10_CAN_CHI_Q9';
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
 * January and February do NOT have a source-certified annual-stem epoch.
 * They can only be source-negative when their exact day CanChi is not in
 * ANY of the ten original Q9 source pairs. Otherwise remain UNKNOWN.
 * March–December use the original existing source-year check.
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
    phuDinhBatBienCanNam: phuDinhThuongSocNgoaiMuoiCanChiQ9(canChiNgay),
    phamViCanNam: 'CHI_KHOA_CAN_NAM_THANG_3_12_CHI_PHU_DINH_NGOAI_10_CAN_CHI_Q9',
    phuChuGocQ11Muc02: 'CHUA_DU_CHUNG_CU',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  } as const;

  // Unsupported years remain UNKNOWN. The 10-entry Q9 source day table
  // can refute an impossible day CanChi WITHOUT selecting an annual stem.
  if (nam < 1900 || nam > 2100) {
    return {
      ...baseline,
      canNamTheoLapXuan: null,
      canChiThuongSocTuBangQ9: null,
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
    };
  }
  if (thang <= 2) {
    return {
      ...baseline,
      canNamTheoLapXuan: null,
      canChiThuongSocTuBangQ9: null,
      ketQuaDieuKien: baseline.phuDinhBatBienCanNam,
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
