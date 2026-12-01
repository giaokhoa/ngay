import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4 original Vietnamese Tập II printed pp671–672 / PDF674–675,
 * five Q32 day columns (Kỷ Dậu–Quý Sửu), Hán WYG_031-21b..23b.
 * 60 cells: only hour-god and 五不遇; NO day/hour verdict.
 */
export type TrangThaiHan46_50Q32 =
  | 'HAN_LIEN_CHU'
  | 'HAN_BO_CUC_TACH_BACH_HO'
  | 'HAN_BO_CUC_TACH_THIEN_HINH'
  | 'HAN_KHAC_KIM_QUY_GHI_THIEN_HINH'
  | 'HAN_KHAC_BAO_QUANG_GHI_CHU_TUOC'
  | 'HAN_THIEU_THIEN_LAO'
  | 'HAN_GHI_LA_VU_KHAC_HUYEN_VU';
export interface O46_50Q32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHan46_50Q32;
}
export interface Dong46_50Q32 {
  id: 'Q32:KY_DAU' | 'Q32:CANH_TUAT' | 'Q32:TAN_HOI' | 'Q32:QUY_SUU';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [671, 672];
  trangPdfViet: readonly [674, 675];
  sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly O46_50Q32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  nbn: readonly DiaChi[],
  dacBiet: Partial<Record<DiaChi, TrangThaiHan46_50Q32>>,
): readonly O46_50Q32[] {
  if (than.length !== 12) throw new Error('Q32: bảng phải đủ 12 giờ');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nbn.includes(chiGio),
    trangThaiHan: dacBiet[chiGio] ?? 'HAN_LIEN_CHU',
  }));
}
export const NAM_DONG_46_50_Q32: readonly Dong46_50Q32[] = [
  {
    id: 'Q32:KY_DAU',
    canChiNgay: { can: ThienCan.KY, chi: DiaChi.DAU },
    folioHan: 'WYG_031-21b..22a',
    trangInViet: [671, 672],
    trangPdfViet: [674, 675],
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
      [DiaChi.SUU, DiaChi.HOI],
      { [DiaChi.THAN]: 'HAN_BO_CUC_TACH_BACH_HO' },
    ),
  },
  {
    id: 'Q32:CANH_TUAT',
    canChiNgay: { can: ThienCan.CANH, chi: DiaChi.TUAT },
    folioHan: 'WYG_031-22a..22b',
    trangInViet: [671, 672],
    trangPdfViet: [674, 675],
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
      [DiaChi.TY, DiaChi.TUAT],
      { [DiaChi.NGO]: 'HAN_BO_CUC_TACH_THIEN_HINH', [DiaChi.TUAT]: 'HAN_BO_CUC_TACH_BACH_HO' },
    ),
  },
  {
    id: 'Q32:TAN_HOI',
    canChiNgay: { can: ThienCan.TAN, chi: DiaChi.HOI },
    folioHan: 'WYG_031-22b..23a',
    trangInViet: [671, 672],
    trangPdfViet: [674, 675],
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
      [DiaChi.DAU],
      {
        [DiaChi.TUAT]: 'HAN_KHAC_KIM_QUY_GHI_THIEN_HINH',
        [DiaChi.HOI]: 'HAN_KHAC_BAO_QUANG_GHI_CHU_TUOC',
      },
    ),
  },
  {
    id: 'Q32:QUY_SUU',
    canChiNgay: { can: ThienCan.QUY, chi: DiaChi.SUU },
    folioHan: 'WYG_031-23a..23b',
    trangInViet: [671, 672],
    trangPdfViet: [674, 675],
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
      [DiaChi.MUI],
      { [DiaChi.NGO]: 'HAN_THIEU_THIEN_LAO', [DiaChi.MUI]: 'HAN_GHI_LA_VU_KHAC_HUYEN_VU' },
    ),
  },
];
export function kiemTraNamDong46_50Q32(
  rows: readonly Dong46_50Q32[] = NAM_DONG_46_50_Q32,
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
      id: 'Q32:KY_DAU',
      can: ThienCan.KY,
      chi: DiaChi.DAU,
      folio: 'WYG_031-21b..22a',
      nbn: [DiaChi.SUU, DiaChi.HOI],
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
      special: { [DiaChi.THAN]: 'HAN_BO_CUC_TACH_BACH_HO' },
    },
    {
      id: 'Q32:CANH_TUAT',
      can: ThienCan.CANH,
      chi: DiaChi.TUAT,
      folio: 'WYG_031-22a..22b',
      nbn: [DiaChi.TY, DiaChi.TUAT],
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
        [DiaChi.NGO]: 'HAN_BO_CUC_TACH_THIEN_HINH',
        [DiaChi.TUAT]: 'HAN_BO_CUC_TACH_BACH_HO',
      },
    },
    {
      id: 'Q32:TAN_HOI',
      can: ThienCan.TAN,
      chi: DiaChi.HOI,
      folio: 'WYG_031-22b..23a',
      nbn: [DiaChi.DAU],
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
      special: {
        [DiaChi.TUAT]: 'HAN_KHAC_KIM_QUY_GHI_THIEN_HINH',
        [DiaChi.HOI]: 'HAN_KHAC_BAO_QUANG_GHI_CHU_TUOC',
      },
    },
    {
      id: 'Q32:QUY_SUU',
      can: ThienCan.QUY,
      chi: DiaChi.SUU,
      folio: 'WYG_031-23a..23b',
      nbn: [DiaChi.MUI],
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
      special: { [DiaChi.NGO]: 'HAN_THIEU_THIEN_LAO', [DiaChi.MUI]: 'HAN_GHI_LA_VU_KHAC_HUYEN_VU' },
    },
  ] as const;
  if (rows.length !== 4 || new Set(rows.map((r) => r.id)).size !== 4)
    errors.push('Sai số hàng Q32 46–50');
  for (let d = 0; d < 4; d++) {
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
      JSON.stringify(row.trangInViet) !== '[671,672]' ||
      JSON.stringify(row.trangPdfViet) !== '[674,675]' ||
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
      const special = e.special as Partial<Record<DiaChi, TrangThaiHan46_50Q32>>;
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
