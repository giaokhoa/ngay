import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4 original Vietnamese Tập II printed pp675–676 / PDF678–679,
 * five Q32 day columns (Kỷ Mùi–Quý Hợi), Hán WYG_031-25b..28a.
 * 60 cells: only hour-god and 五不遇; NO day/hour verdict.
 */
export type TrangThaiHan56_60Q32 =
  | 'HAN_LIEN_CHU'
  | 'HAN_BO_CUC_TACH_THIEN_HINH'
  | 'HAN_BO_CUC_TACH_BACH_HO'
  | 'HAN_THIEU_NGOC_DUONG'
  | 'HAN_BO_CUC_TACH_CHU_TUOC'
  | 'HAN_BO_CUC_TACH_CAU_TRAN';
export interface O56_60Q32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHan56_60Q32;
}
export interface Dong56_60Q32 {
  id: 'Q32:KY_MUI' | 'Q32:CANH_THAN' | 'Q32:TAN_DAU' | 'Q32:NHAM_TUAT' | 'Q32:QUY_HOI';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [675, 676];
  trangPdfViet: readonly [678, 679];
  sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly O56_60Q32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  nbn: readonly DiaChi[],
  dacBiet: Partial<Record<DiaChi, TrangThaiHan56_60Q32>>,
): readonly O56_60Q32[] {
  if (than.length !== 12) throw new Error('Q32: bảng phải đủ 12 giờ');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nbn.includes(chiGio),
    trangThaiHan: dacBiet[chiGio] ?? 'HAN_LIEN_CHU',
  }));
}
export const NAM_DONG_56_60_Q32: readonly Dong56_60Q32[] = [
  {
    id: 'Q32:KY_MUI',
    canChiNgay: { can: ThienCan.KY, chi: DiaChi.MUI },
    folioHan: 'WYG_031-25b..26a',
    trangInViet: [675, 676],
    trangPdfViet: [678, 679],
    sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapO(
      [
        'THIEN_HINH',
        'CHU_TUOC',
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
      ],
      [DiaChi.SUU, DiaChi.HOI],
      { [DiaChi.TY]: 'HAN_BO_CUC_TACH_THIEN_HINH' },
    ),
  },
  {
    id: 'Q32:CANH_THAN',
    canChiNgay: { can: ThienCan.CANH, chi: DiaChi.THAN },
    folioHan: 'WYG_031-26a..26b',
    trangInViet: [675, 676],
    trangPdfViet: [678, 679],
    sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapO(
      [
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
        'TU_MENH',
        'CAU_TRAN',
      ],
      [DiaChi.TY, DiaChi.TUAT],
      { [DiaChi.NGO]: 'HAN_BO_CUC_TACH_BACH_HO', [DiaChi.MUI]: 'HAN_THIEU_NGOC_DUONG' },
    ),
  },
  {
    id: 'Q32:TAN_DAU',
    canChiNgay: { can: ThienCan.TAN, chi: DiaChi.DAU },
    folioHan: 'WYG_031-26b..27a',
    trangInViet: [675, 676],
    trangPdfViet: [678, 679],
    sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapO(
      [
        'TU_MENH',
        'CAU_TRAN',
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
      ],
      [DiaChi.DAU],
      { [DiaChi.TI]: 'HAN_BO_CUC_TACH_CHU_TUOC' },
    ),
  },
  {
    id: 'Q32:NHAM_TUAT',
    canChiNgay: { can: ThienCan.NHAM, chi: DiaChi.TUAT },
    folioHan: 'WYG_031-27a..27b',
    trangInViet: [675, 676],
    trangPdfViet: [678, 679],
    sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapO(
      [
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
        'BACH_HO',
        'NGOC_DUONG',
      ],
      [DiaChi.THAN],
      { [DiaChi.MAO]: 'HAN_BO_CUC_TACH_CAU_TRAN', [DiaChi.MUI]: 'HAN_BO_CUC_TACH_CHU_TUOC' },
    ),
  },
  {
    id: 'Q32:QUY_HOI',
    canChiNgay: { can: ThienCan.QUY, chi: DiaChi.HOI },
    folioHan: 'WYG_031-27b..28a',
    trangInViet: [675, 676],
    trangPdfViet: [678, 679],
    sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapO(
      [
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
      ],
      [DiaChi.MUI],
      { [DiaChi.TI]: 'HAN_BO_CUC_TACH_CAU_TRAN' },
    ),
  },
];
export function kiemTraNamDong56_60Q32(
  rows: readonly Dong56_60Q32[] = NAM_DONG_56_60_Q32,
  compute: (
    x: Parameters<typeof xetCacGioTrongNgay>[0],
  ) => readonly GioDuocChon[] = xetCacGioTrongNgay,
): readonly string[] {
  const errors: string[] = [];
  const pin = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 32);
  if (
    pin?.tep !== 'KR3g0051_031.txt' ||
    pin.sha256 !== '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce'
  )
    errors.push('Sai pinned Hán Q32');
  const expected = [
    {
      id: 'Q32:KY_MUI',
      can: ThienCan.KY,
      chi: DiaChi.MUI,
      folio: 'WYG_031-25b..26a',
      nbn: [DiaChi.SUU, DiaChi.HOI],
      than: [
        'THIEN_HINH',
        'CHU_TUOC',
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
      ],
      special: { [DiaChi.TY]: 'HAN_BO_CUC_TACH_THIEN_HINH' },
    },
    {
      id: 'Q32:CANH_THAN',
      can: ThienCan.CANH,
      chi: DiaChi.THAN,
      folio: 'WYG_031-26a..26b',
      nbn: [DiaChi.TY, DiaChi.TUAT],
      than: [
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
        'TU_MENH',
        'CAU_TRAN',
      ],
      special: { [DiaChi.NGO]: 'HAN_BO_CUC_TACH_BACH_HO', [DiaChi.MUI]: 'HAN_THIEU_NGOC_DUONG' },
    },
    {
      id: 'Q32:TAN_DAU',
      can: ThienCan.TAN,
      chi: DiaChi.DAU,
      folio: 'WYG_031-26b..27a',
      nbn: [DiaChi.DAU],
      than: [
        'TU_MENH',
        'CAU_TRAN',
        'THANH_LONG',
        'MINH_DUONG',
        'THIEN_HINH',
        'CHU_TUOC',
        'KIM_QUY',
        'BAO_QUANG',
        'BACH_HO',
        'NGOC_DUONG',
        'THIEN_LAO',
        'HUYEN_VU',
      ],
      special: { [DiaChi.TI]: 'HAN_BO_CUC_TACH_CHU_TUOC' },
    },
    {
      id: 'Q32:NHAM_TUAT',
      can: ThienCan.NHAM,
      chi: DiaChi.TUAT,
      folio: 'WYG_031-27a..27b',
      nbn: [DiaChi.THAN],
      than: [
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
        'BACH_HO',
        'NGOC_DUONG',
      ],
      special: {
        [DiaChi.MAO]: 'HAN_BO_CUC_TACH_CAU_TRAN',
        [DiaChi.MUI]: 'HAN_BO_CUC_TACH_CHU_TUOC',
      },
    },
    {
      id: 'Q32:QUY_HOI',
      can: ThienCan.QUY,
      chi: DiaChi.HOI,
      folio: 'WYG_031-27b..28a',
      nbn: [DiaChi.MUI],
      than: [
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
      ],
      special: { [DiaChi.TI]: 'HAN_BO_CUC_TACH_CAU_TRAN' },
    },
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((r) => r.id)).size !== 5)
    errors.push('Sai số hàng Q32 56–60');
  for (let d = 0; d < 5; d++) {
    const row = rows[d],
      e = expected[d]!;
    if (!row) {
      errors.push('Thiếu hàng ' + d);
      continue;
    }
    if (
      row.id !== e.id ||
      row.canChiNgay.can !== e.can ||
      row.canChiNgay.chi !== e.chi ||
      row.folioHan !== e.folio ||
      JSON.stringify(row.trangInViet) !== '[675,676]' ||
      JSON.stringify(row.trangPdfViet) !== '[678,679]' ||
      row.sourceScope !== 'CHI_THAN_GIO_VA_NGU_BAT_NGO' ||
      row.duocPhepKetLuanGio !== false ||
      row.duocPhepKetLuanNgay !== false ||
      row.oGio.length !== 12
    )
      errors.push('Sai phạm vi/trang/cờ hàng ' + e.id);
    const result = compute({
      canChiNgay: row.canChiNgay,
      canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
      canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
      nguoiLienQuan: [],
    });
    for (let h = 0; h < 12; h++) {
      const hour = DIA_CHI_THEO_THU_TU[h]!,
        cell = row.oGio[h],
        actual = result[h];
      const special = e.special as Partial<Record<DiaChi, TrangThaiHan56_60Q32>>;
      if (
        !cell ||
        !actual ||
        cell.chiGio !== hour ||
        actual.chiGio !== hour ||
        cell.thanGio !== e.than[h] ||
        actual.thanHoangHac.ma !== cell.thanGio ||
        cell.nguBatNgo !== (e.nbn as readonly DiaChi[]).includes(hour) ||
        actual.lyDoTranh.includes('Ngũ Bất Ngộ') !== cell.nguBatNgo ||
        cell.trangThaiHan !== (special[hour] ?? 'HAN_LIEN_CHU')
      )
        errors.push('Q32 sai chứng ô ' + e.id + ':' + hour);
    }
  }
  return errors;
}
