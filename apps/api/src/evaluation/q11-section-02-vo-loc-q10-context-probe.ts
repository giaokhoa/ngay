import { ThienCan } from '../calendar/domain/heavenly-stem';
import { DiaChi } from '../calendar/domain/earthly-branch';
import type { CanChi } from '../calendar/domain/sexagenary-cycle';

/**
 * A2 source-research matrix ONLY: Q10 WYG_010-67a..68b, Vietnamese T1
 * printed 825–827 / PDF 832–834 (byte-exact full scan confirmed).
 *
 * Inputs are deliberately HYPOTHETICAL year/month/solar-term contexts,
 * not civil-day chronology. They are not allowed to reach date-selection.
 * "Thái dương sau tiết" denotes a book source expression; it does not
 * assert how long "after" lasts, or that today's calculated Jie authorizes it.
 */
type CapCanChi = Readonly<CanChi>;
type MenhDeTheoChi = Readonly<{ ngay: CapCanChi; chi: DiaChi }>;
type MenhDeTheoCan = Readonly<{ ngay: CapCanChi; can: ThienCan }>;
type MenhDeTheoNamThang = Readonly<{
  ngay: CapCanChi;
  canNam: readonly ThienCan[];
  chiThang: readonly DiaChi[];
}>;
type MenhDeTheoThaiDuong = Readonly<{ ngay: CapCanChi; tietKhiSau: string }>;

const ngay = (can: ThienCan, chi: DiaChi): CapCanChi => Object.freeze({ can, chi });

/** Seven source branches by 年月 (YEAR OR MONTH branch; not an AND). */
const DIEN_THUC_THEO_CHI: readonly MenhDeTheoChi[] = Object.freeze(
  [
    { ngay: ngay(ThienCan.GIAP, DiaChi.THIN), chi: DiaChi.DAN },
    { ngay: ngay(ThienCan.AT, DiaChi.TI), chi: DiaChi.MAO },
    { ngay: ngay(ThienCan.BINH, DiaChi.THAN), chi: DiaChi.TI },
    { ngay: ngay(ThienCan.MAU, DiaChi.TUAT), chi: DiaChi.TI },
    { ngay: ngay(ThienCan.DINH, DiaChi.HOI), chi: DiaChi.NGO },
    { ngay: ngay(ThienCan.KY, DiaChi.SUU), chi: DiaChi.NGO },
    { ngay: ngay(ThienCan.CANH, DiaChi.THIN), chi: DiaChi.THAN },
    { ngay: ngay(ThienCan.TAN, DiaChi.TI), chi: DiaChi.DAU },
    { ngay: ngay(ThienCan.NHAM, DiaChi.THAN), chi: DiaChi.HOI },
  ].map((x) => Object.freeze(x)),
);

/** Seven seasonal pairs; "after" is NOT a proven closed period. */
const DIEN_THUC_THAI_DUONG: readonly MenhDeTheoThaiDuong[] = Object.freeze(
  [
    { ngay: ngay(ThienCan.NHAM, DiaChi.THAN), tietKhiSau: '雨水' },
    { ngay: ngay(ThienCan.TAN, DiaChi.TI), tietKhiSau: '榖雨' },
    { ngay: ngay(ThienCan.CANH, DiaChi.THIN), tietKhiSau: '小滿' },
    { ngay: ngay(ThienCan.DINH, DiaChi.HOI), tietKhiSau: '大暑' },
    { ngay: ngay(ThienCan.KY, DiaChi.SUU), tietKhiSau: '大暑' },
    { ngay: ngay(ThienCan.BINH, DiaChi.THAN), tietKhiSau: '處暑' },
    { ngay: ngay(ThienCan.MAU, DiaChi.TUAT), tietKhiSau: '處暑' },
    { ngay: ngay(ThienCan.AT, DiaChi.TI), tietKhiSau: '霜降' },
    { ngay: ngay(ThienCan.GIAP, DiaChi.THIN), tietKhiSau: '小雪' },
  ].map((x) => Object.freeze(x)),
);

/** 歲德合月德合: year stem pair AND month branch set AND specified day. */
const HOI_TUE_DUC_NGUYET_DUC: readonly MenhDeTheoNamThang[] = Object.freeze(
  [
    {
      ngay: ngay(ThienCan.KY, DiaChi.SUU),
      canNam: Object.freeze([ThienCan.GIAP, ThienCan.KY]),
      chiThang: Object.freeze([DiaChi.HOI, DiaChi.MAO, DiaChi.MUI]),
    },
    {
      ngay: ngay(ThienCan.AT, DiaChi.TI),
      canNam: Object.freeze([ThienCan.AT, ThienCan.CANH]),
      chiThang: Object.freeze([DiaChi.TI, DiaChi.DAU, DiaChi.SUU]),
    },
    {
      ngay: ngay(ThienCan.TAN, DiaChi.TI),
      canNam: Object.freeze([ThienCan.BINH, ThienCan.TAN]),
      chiThang: Object.freeze([DiaChi.DAN, DiaChi.NGO, DiaChi.TUAT]),
    },
    {
      ngay: ngay(ThienCan.DINH, DiaChi.HOI),
      canNam: Object.freeze([ThienCan.DINH, ThienCan.NHAM]),
      chiThang: Object.freeze([DiaChi.THAN, DiaChi.TY, DiaChi.THIN]),
    },
  ].map((x) => Object.freeze(x)),
);

/** 天德合歲德: one month branch and one day for each source year pair. */
const HOI_THIEN_DUC_TUE_DUC: readonly MenhDeTheoNamThang[] = Object.freeze(
  [
    {
      ngay: ngay(ThienCan.CANH, DiaChi.THIN),
      canNam: Object.freeze([ThienCan.AT, ThienCan.CANH]),
      chiThang: Object.freeze([DiaChi.HOI]),
    },
    {
      ngay: ngay(ThienCan.BINH, DiaChi.THAN),
      canNam: Object.freeze([ThienCan.BINH, ThienCan.TAN]),
      chiThang: Object.freeze([DiaChi.TI]),
    },
    {
      ngay: ngay(ThienCan.NHAM, DiaChi.THAN),
      canNam: Object.freeze([ThienCan.DINH, ThienCan.NHAM]),
      chiThang: Object.freeze([DiaChi.DAN]),
    },
    {
      ngay: ngay(ThienCan.MAU, DiaChi.TUAT),
      canNam: Object.freeze([ThienCan.MAU, ThienCan.QUY]),
      chiThang: Object.freeze([DiaChi.THAN]),
    },
  ].map((x) => Object.freeze(x)),
);

/** 歲德歲德合天干三朋: year OR month has the named STEM, Q10 excludes 癸亥. */
const TAM_BANG: readonly MenhDeTheoCan[] = Object.freeze(
  [
    { ngay: ngay(ThienCan.GIAP, DiaChi.THIN), can: ThienCan.GIAP },
    { ngay: ngay(ThienCan.AT, DiaChi.TI), can: ThienCan.AT },
    { ngay: ngay(ThienCan.BINH, DiaChi.THAN), can: ThienCan.BINH },
    { ngay: ngay(ThienCan.DINH, DiaChi.HOI), can: ThienCan.DINH },
    { ngay: ngay(ThienCan.MAU, DiaChi.TUAT), can: ThienCan.MAU },
    { ngay: ngay(ThienCan.KY, DiaChi.SUU), can: ThienCan.KY },
    { ngay: ngay(ThienCan.CANH, DiaChi.THIN), can: ThienCan.CANH },
    { ngay: ngay(ThienCan.TAN, DiaChi.TI), can: ThienCan.TAN },
    { ngay: ngay(ThienCan.NHAM, DiaChi.THAN), can: ThienCan.NHAM },
  ].map((x) => Object.freeze(x)),
);

export type LoaiDienThucQ10A2 =
  | 'THIEN_DUC_NGUYET_DUC'
  | 'DIEN_THUC_NAM_HOAC_THANG'
  | 'THAI_DUONG_SAU_TIET_GIA_DINH'
  | 'TUE_DUC_HOP_NGUYET_DUC_HOP'
  | 'THIEN_DUC_HOP_TUE_DUC'
  | 'TAM_BANG_CAN_NAM_HOAC_THANG';

export interface NguCanhGiaDinhQ10A2 {
  ngay: CapCanChi;
  canNam: ThienCan;
  chiNam: DiaChi;
  canThang: ThienCan;
  chiThang: DiaChi;
  /** Supplied assumptions, not from a day implementation or a Q10 oracle. */
  coThienDucHoacNguyetDuc: boolean | null;
  /** A hypothesized interpretation of 太陽 fill-in, not a dated term proof. */
  cacTietDuocGiaDinhHieuLuc: readonly string[];
}

export interface DoiChieuNguCanhGiaDinhQ10A2 {
  nguCanhLaGiaDinh: true;
  cacNhanhKhopNeuGiaDinhDung: readonly LoaiDienThucQ10A2[];
  /** Hán pinned uses 巳/己 inconsistently with Vietnamese p826; no silent normalization. */
  saiBietChuHanViet: readonly (
    'Q10_67b_HAN_甲巳_VIET_GIAP_KY' | 'Q10_67b_HAN_己酉丑_VIET_TI_DAU_SUU'
  )[];
  truongHopQuyHoiBatBien: boolean;
  /** Even an exception matching one assumption is NOT a Q11 §2 day-ji. */
  ketQuaVoLocNgayThuc: 'CHUA_DU_CHUNG_CU';
  ketQuaToanPhuChuQ11: 'CHUA_DU_CHUNG_CU';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

const khopNgay = (a: CapCanChi, b: CapCanChi) => a.can === b.can && a.chi === b.chi;

/** Conditional source counterexample only. All date-level outputs UNKNOWN. */
export function doiChieuNgoaiLeVoLocQ10GiaDinhA2(
  c: Readonly<NguCanhGiaDinhQ10A2>,
): Readonly<DoiChieuNguCanhGiaDinhQ10A2> {
  const quyHoi = c.ngay.can === ThienCan.QUY && c.ngay.chi === DiaChi.HOI;
  const matched: LoaiDienThucQ10A2[] = [];
  // The unqualified virtues relation can be true/false/null on a hypothetical context.
  if (c.coThienDucHoacNguyetDuc === true) matched.push('THIEN_DUC_NGUYET_DUC');
  if (
    DIEN_THUC_THEO_CHI.some(
      (x) => khopNgay(x.ngay, c.ngay) && (x.chi === c.chiNam || x.chi === c.chiThang),
    )
  ) {
    matched.push('DIEN_THUC_NAM_HOAC_THANG');
  }
  if (
    DIEN_THUC_THAI_DUONG.some(
      (x) => khopNgay(x.ngay, c.ngay) && c.cacTietDuocGiaDinhHieuLuc.includes(x.tietKhiSau),
    )
  ) {
    matched.push('THAI_DUONG_SAU_TIET_GIA_DINH');
  }
  if (
    HOI_TUE_DUC_NGUYET_DUC.some(
      (x) =>
        khopNgay(x.ngay, c.ngay) && x.canNam.includes(c.canNam) && x.chiThang.includes(c.chiThang),
    )
  ) {
    matched.push('TUE_DUC_HOP_NGUYET_DUC_HOP');
  }
  if (
    HOI_THIEN_DUC_TUE_DUC.some(
      (x) =>
        khopNgay(x.ngay, c.ngay) && x.canNam.includes(c.canNam) && x.chiThang.includes(c.chiThang),
    )
  ) {
    matched.push('THIEN_DUC_HOP_TUE_DUC');
  }
  if (
    TAM_BANG.some((x) => khopNgay(x.ngay, c.ngay) && (x.can === c.canNam || x.can === c.canThang))
  ) {
    matched.push('TAM_BANG_CAN_NAM_HOAC_THANG');
  }
  // The pinned Hán glyphs 甲巳 / 己酉丑 are NOT silently rewritten to
  // Vietnamese Giáp-Kỷ and Tị-Dậu-Sửu (T1 p826/PDF833). A row can be
  // conditionally illustrated, but source agreement is not certified.
  const saiBiet: DoiChieuNguCanhGiaDinhQ10A2['saiBietChuHanViet'][number][] = [];
  const hoiTieuBieu = matched.includes('TUE_DUC_HOP_NGUYET_DUC_HOP');
  if (hoiTieuBieu && khopNgay(c.ngay, ngay(ThienCan.KY, DiaChi.SUU))) {
    saiBiet.push('Q10_67b_HAN_甲巳_VIET_GIAP_KY');
  }
  if (hoiTieuBieu && khopNgay(c.ngay, ngay(ThienCan.AT, DiaChi.TI))) {
    saiBiet.push('Q10_67b_HAN_己酉丑_VIET_TI_DAU_SUU');
  }
  // 癸亥 remains 無禄 under all of the source's fill-in scenarios.
  return Object.freeze({
    nguCanhLaGiaDinh: true,
    cacNhanhKhopNeuGiaDinhDung: Object.freeze(matched),
    saiBietChuHanViet: Object.freeze(saiBiet),
    truongHopQuyHoiBatBien: quyHoi,
    ketQuaVoLocNgayThuc: 'CHUA_DU_CHUNG_CU',
    ketQuaToanPhuChuQ11: 'CHUA_DU_CHUNG_CU',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  });
}
