import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { laySaiKhacNguonHan } from '../sources/han-source-discrepancies';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { TenThanHoangHac } from './hoang-hac-dao';

/**
 * D2.4: exactly TWO original 12-hour Q32 source rows, directly read from
 * Vietnamese canonical Tập II PDF 670–671 and 674–675.
 * Hán WYG_031-17a/17b mis-transcribes 己亥 header as 巳亥;
 * Hán WYG_031-23a OMITS the whole 壬子 row, not the Vietnamese printing.
 *
 * This is an independent lookup oracle for 24 narrow source facts:
 * day+hour Hoàng/Hắc identity and Ngũ Bất Ngộ marker ONLY.
 * It does NOT certify the other printed signs, day score, or a chosen hour.
 */
export type NhanGioQ32 = Readonly<{
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
}>;

export interface DongGioNguonQ32 {
  maNguon: 'Q32:GIO_KY_HOI' | 'Q32:GIO_NHAM_TY';
  ngayCanChi: Readonly<CanChi>;
  trangInViet: readonly [number, number];
  trangPdfViet: readonly [number, number];
  folioHan: 'WYG_031-17a..17b' | 'WYG_031-23a';
  saiKhacId: 'Q32_KY_HOI_KANRIPO_JI_AS_SI' | 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED';
  maNghia: 'HAI_DONG_GIO_CHI_BAN_VIET_ORACLE_24_O';
  nguonHienTai: 'VIET_2_TRANG_HAN_PIN_CO_SAI_KHAC';
  oGio: readonly NhanGioQ32[];
  duocKetLuanGio: false;
  duocKetLuanNgay: false;
}

function gio(than: readonly TenThanHoangHac[], nguBat: readonly DiaChi[]): readonly NhanGioQ32[] {
  if (than.length !== 12) throw new Error('Q32 cần đủ 12 Thời chi nguồn Việt');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nguBat.includes(chiGio),
  }));
}

const KY_HOI_THAN = [
  'BACH_HO',
  'NGOC_DUONG',
  'THIEN_LAO',
  'HUYEN_VU',
  'TU_MENH',
  'CAU_TRAN',
  'THANH_LONG',
  'MINH_DUONG',
  'THIEN_HINH',
  'CHU_TUOC',
  'KIM_QUY',
  'BAO_QUANG',
] as const satisfies readonly TenThanHoangHac[];
const NHAM_TY_THAN = [
  'KIM_QUY',
  'BAO_QUANG',
  'BACH_HO',
  'NGOC_DUONG',
  'THIEN_LAO',
  'HUYEN_VU',
  'TU_MENH',
  'CAU_TRAN',
  'THANH_LONG',
  'MINH_DUONG',
  'THIEN_HINH',
  'CHU_TUOC',
] as const satisfies readonly TenThanHoangHac[];

export const HAI_DONG_12_GIO_NGUON_Q32: readonly DongGioNguonQ32[] = [
  {
    maNguon: 'Q32:GIO_KY_HOI',
    ngayCanChi: { can: ThienCan.KY, chi: DiaChi.HOI },
    trangInViet: [667, 668],
    trangPdfViet: [670, 671],
    folioHan: 'WYG_031-17a..17b',
    saiKhacId: 'Q32_KY_HOI_KANRIPO_JI_AS_SI',
    maNghia: 'HAI_DONG_GIO_CHI_BAN_VIET_ORACLE_24_O',
    nguonHienTai: 'VIET_2_TRANG_HAN_PIN_CO_SAI_KHAC',
    oGio: gio(KY_HOI_THAN, [DiaChi.SUU, DiaChi.HOI]),
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
  },
  {
    maNguon: 'Q32:GIO_NHAM_TY',
    ngayCanChi: { can: ThienCan.NHAM, chi: DiaChi.TY },
    trangInViet: [671, 672],
    trangPdfViet: [674, 675],
    folioHan: 'WYG_031-23a',
    saiKhacId: 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED',
    maNghia: 'HAI_DONG_GIO_CHI_BAN_VIET_ORACLE_24_O',
    nguonHienTai: 'VIET_2_TRANG_HAN_PIN_CO_SAI_KHAC',
    oGio: gio(NHAM_TY_THAN, [DiaChi.THAN]),
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
  },
] as const;

/**
 * A Q32 source-admission safety gate: all 24 source cells must match the
 * ONE existing shared operational hour implementation. Comparing the
 * produced labels to separately transcribed original-book rows is NOT a
 * proof that the ranking or the whole 60 x 12 Q32 table is correct.
 */
export function kiemTraHaiDongGioNguonQ32(
  rows: readonly DongGioNguonQ32[] = HAI_DONG_12_GIO_NGUON_Q32,
  compute: (
    input: Parameters<typeof xetCacGioTrongNgay>[0],
  ) => readonly GioDuocChon[] = xetCacGioTrongNgay,
): readonly string[] {
  const errors: string[] = [];
  const manifest = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 32);
  if (
    manifest?.tep !== 'KR3g0051_031.txt' ||
    manifest.sha256 !== '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce'
  )
    errors.push('Q32 không đúng pin Hán gốc 031');
  if (
    rows.length !== 2 ||
    new Set(rows.map((row) => row.maNguon)).size !== 2 ||
    rows[0]?.maNguon !== 'Q32:GIO_KY_HOI' ||
    rows[1]?.maNguon !== 'Q32:GIO_NHAM_TY'
  )
    errors.push('Q32 chưa đủ đúng hai source row Kỷ Hợi và Nhâm Tý');
  const allowed: readonly {
    key: DongGioNguonQ32['maNguon'];
    can: ThienCan;
    chi: DiaChi;
    printed: readonly [number, number];
    pdf: readonly [number, number];
    folio: DongGioNguonQ32['folioHan'];
    discrepancy: DongGioNguonQ32['saiKhacId'];
    forbidden: readonly DiaChi[];
  }[] = [
    {
      key: 'Q32:GIO_KY_HOI',
      can: ThienCan.KY,
      chi: DiaChi.HOI,
      printed: [667, 668],
      pdf: [670, 671],
      folio: 'WYG_031-17a..17b',
      discrepancy: 'Q32_KY_HOI_KANRIPO_JI_AS_SI',
      forbidden: [DiaChi.SUU, DiaChi.HOI],
    },
    {
      key: 'Q32:GIO_NHAM_TY',
      can: ThienCan.NHAM,
      chi: DiaChi.TY,
      printed: [671, 672],
      pdf: [674, 675],
      folio: 'WYG_031-23a',
      discrepancy: 'Q32_NHAM_TY_KANRIPO_ROW_OMITTED',
      forbidden: [DiaChi.THAN],
    },
  ];
  for (let rowIndex = 0; rowIndex < 2; rowIndex++) {
    const source = rows[rowIndex];
    const expected = allowed[rowIndex]!;
    if (!source || source.oGio.length !== 12) {
      errors.push('Q32 thiếu đúng 12 vị trí Thời ở hàng ' + expected.key);
      continue;
    }
    const mismatch =
      source.maNguon !== expected.key ||
      source.ngayCanChi.can !== expected.can ||
      source.ngayCanChi.chi !== expected.chi ||
      JSON.stringify(source.trangInViet) !== JSON.stringify(expected.printed) ||
      JSON.stringify(source.trangPdfViet) !== JSON.stringify(expected.pdf) ||
      source.folioHan !== expected.folio ||
      source.saiKhacId !== expected.discrepancy ||
      source.maNghia !== 'HAI_DONG_GIO_CHI_BAN_VIET_ORACLE_24_O' ||
      source.nguonHienTai !== 'VIET_2_TRANG_HAN_PIN_CO_SAI_KHAC' ||
      source.duocKetLuanGio !== false ||
      source.duocKetLuanNgay !== false;
    if (mismatch) errors.push('Q32 đổi định danh/cỡ/nguồn/giới hạn quyền ở ' + expected.key);
    const registered = laySaiKhacNguonHan(expected.discrepancy);
    if (
      registered?.quyen !== 32 ||
      (registered.loai !== 'TRANSCRIPTION_GLYPH' && registered?.loai !== 'TRANSCRIPTION_OMISSION')
    ) {
      errors.push('Q32 không còn discrepancy đã khóa ' + expected.discrepancy);
    }
    const actual = compute({
      canChiNgay: source.ngayCanChi,
      canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
      canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
      nguoiLienQuan: [],
    });
    if (actual.length !== 12) errors.push('Q32 runtime giờ không đủ 12 vị trí ' + expected.key);
    for (let index = 0; index < 12; index++) {
      const original = source.oGio[index];
      const implementation = actual[index];
      const chi = DIA_CHI_THEO_THU_TU[index]!;
      if (
        !original ||
        !implementation ||
        original.chiGio !== chi ||
        implementation.chiGio !== chi ||
        implementation.thanHoangHac.ma !== original.thanGio ||
        original.nguBatNgo !== expected.forbidden.includes(chi) ||
        implementation.lyDoTranh.includes('Ngũ Bất Ngộ') !== original.nguBatNgo
      )
        errors.push('Q32 sai thần giờ hoặc Ngũ Bất Ngộ ở ' + expected.key + ':' + chi);
    }
  }
  return errors;
}
