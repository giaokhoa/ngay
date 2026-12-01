import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4 original Vietnamese Tập II printed pp663–664 / PDF666–667,
 * five Q32 day columns (Kỷ Sửu–Quý Tị), Hán WYG_031-13a..15b.
 * 60 cells: only hour-god and 五不遇; NO day/hour verdict.
 */
export type TrangThaiHan26_30Q32 =
  | 'HAN_LIEN_CHU'
  | 'HAN_BO_CUC_TACH_HUYEN_VU'
  | 'HAN_BO_CUC_TACH_BACH_HO'
  | 'HAN_BO_CUC_TACH_CHU_TUOC';
export interface O26_30Q32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHan26_30Q32;
}
export interface Dong26_30Q32 {
  id: 'Q32:KY_SUU' | 'Q32:CANH_DAN' | 'Q32:TAN_MAO' | 'Q32:NHAM_THIN' | 'Q32:QUY_TI';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [663, 664];
  trangPdfViet: readonly [666, 667];
  sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly O26_30Q32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  nbn: readonly DiaChi[],
  dacBiet: Partial<Record<DiaChi, TrangThaiHan26_30Q32>>,
): readonly O26_30Q32[] {
  if (than.length !== 12) throw new Error('Q32: bảng phải đủ 12 giờ');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nbn.includes(chiGio),
    trangThaiHan: dacBiet[chiGio] ?? 'HAN_LIEN_CHU',
  }));
}
export const NAM_DONG_26_30_Q32: readonly Dong26_30Q32[] = [
  {
    id: 'Q32:KY_SUU',
    canChiNgay: { can: ThienCan.KY, chi: DiaChi.SUU },
    folioHan: 'WYG_031-13a..13b',
    trangInViet: [663, 664],
    trangPdfViet: [666, 667],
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
      { [DiaChi.MUI]: 'HAN_BO_CUC_TACH_HUYEN_VU' },
    ),
  },
  {
    id: 'Q32:CANH_DAN',
    canChiNgay: { can: ThienCan.CANH, chi: DiaChi.DAN },
    folioHan: 'WYG_031-13b..14a',
    trangInViet: [663, 664],
    trangPdfViet: [666, 667],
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
      { [DiaChi.NGO]: 'HAN_BO_CUC_TACH_BACH_HO' },
    ),
  },
  {
    id: 'Q32:TAN_MAO',
    canChiNgay: { can: ThienCan.TAN, chi: DiaChi.MAO },
    folioHan: 'WYG_031-14a..14b',
    trangInViet: [663, 664],
    trangPdfViet: [666, 667],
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
    id: 'Q32:NHAM_THIN',
    canChiNgay: { can: ThienCan.NHAM, chi: DiaChi.THIN },
    folioHan: 'WYG_031-14b..15a',
    trangInViet: [663, 664],
    trangPdfViet: [666, 667],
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
      {},
    ),
  },
  {
    id: 'Q32:QUY_TI',
    canChiNgay: { can: ThienCan.QUY, chi: DiaChi.TI },
    folioHan: 'WYG_031-15a..15b',
    trangInViet: [663, 664],
    trangPdfViet: [666, 667],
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
      {},
    ),
  },
];
export function kiemTraNamDong26_30Q32(
  rows: readonly Dong26_30Q32[] = NAM_DONG_26_30_Q32,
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
      id: 'Q32:KY_SUU',
      can: ThienCan.KY,
      chi: DiaChi.SUU,
      folio: 'WYG_031-13a..13b',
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
      special: { [DiaChi.MUI]: 'HAN_BO_CUC_TACH_HUYEN_VU' },
    },
    {
      id: 'Q32:CANH_DAN',
      can: ThienCan.CANH,
      chi: DiaChi.DAN,
      folio: 'WYG_031-13b..14a',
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
      special: { [DiaChi.NGO]: 'HAN_BO_CUC_TACH_BACH_HO' },
    },
    {
      id: 'Q32:TAN_MAO',
      can: ThienCan.TAN,
      chi: DiaChi.MAO,
      folio: 'WYG_031-14a..14b',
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
      id: 'Q32:NHAM_THIN',
      can: ThienCan.NHAM,
      chi: DiaChi.THIN,
      folio: 'WYG_031-14b..15a',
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
      special: {},
    },
    {
      id: 'Q32:QUY_TI',
      can: ThienCan.QUY,
      chi: DiaChi.TI,
      folio: 'WYG_031-15a..15b',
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
      special: {},
    },
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((r) => r.id)).size !== 5)
    errors.push('Sai số hàng Q32 26–30');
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
      JSON.stringify(row.trangInViet) !== '[663,664]' ||
      JSON.stringify(row.trangPdfViet) !== '[666,667]' ||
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
      const special = e.special as Partial<Record<DiaChi, TrangThaiHan26_30Q32>>;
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
