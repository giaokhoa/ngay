import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4 original Vietnamese Tập II printed pp665–666 / PDF668–669,
 * five Q32 day columns (Giáp Ngọ–Mậu Tuất), Hán WYG_031-15a..17a.
 * 60 cells: only hour-god and 五不遇; NO day/hour verdict.
 */
export type TrangThaiHan31_35Q32 =
  | 'HAN_LIEN_CHU'
  | 'HAN_THIEU_BAO_QUANG'
  | 'HAN_BO_CUC_TACH_THIEN_HINH'
  | 'HAN_BO_CUC_TACH_CAU_TRAN'
  | 'HAN_BO_CUC_TACH_HUYEN_VU'
  | 'HAN_BO_CUC_TACH_CHU_TUOC';
export interface O31_35Q32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHan31_35Q32;
}
export interface Dong31_35Q32 {
  id: 'Q32:GIAP_NGO' | 'Q32:AT_MUI' | 'Q32:BINH_THAN' | 'Q32:DINH_DAU' | 'Q32:MAU_TUAT';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [665, 666];
  trangPdfViet: readonly [668, 669];
  sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly O31_35Q32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  nbn: readonly DiaChi[],
  dacBiet: Partial<Record<DiaChi, TrangThaiHan31_35Q32>>,
): readonly O31_35Q32[] {
  if (than.length !== 12) throw new Error('Q32: bảng phải đủ 12 giờ');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nbn.includes(chiGio),
    trangThaiHan: dacBiet[chiGio] ?? 'HAN_LIEN_CHU',
  }));
}
export const NAM_DONG_31_35_Q32: readonly Dong31_35Q32[] = [
  {
    id: 'Q32:GIAP_NGO',
    canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.NGO },
    folioHan: 'WYG_031-15a..15b',
    trangInViet: [665, 666],
    trangPdfViet: [668, 669],
    sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapO(
      [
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
      ],
      [DiaChi.NGO],
      { [DiaChi.SUU]: 'HAN_THIEU_BAO_QUANG' },
    ),
  },
  {
    id: 'Q32:AT_MUI',
    canChiNgay: { can: ThienCan.AT, chi: DiaChi.MUI },
    folioHan: 'WYG_031-15b..16a',
    trangInViet: [665, 666],
    trangPdfViet: [668, 669],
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
      [DiaChi.TI],
      { [DiaChi.TY]: 'HAN_BO_CUC_TACH_THIEN_HINH' },
    ),
  },
  {
    id: 'Q32:BINH_THAN',
    canChiNgay: { can: ThienCan.BINH, chi: DiaChi.THAN },
    folioHan: 'WYG_031-16a..16b',
    trangInViet: [665, 666],
    trangPdfViet: [668, 669],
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
      [DiaChi.THIN],
      { [DiaChi.HOI]: 'HAN_BO_CUC_TACH_CAU_TRAN' },
    ),
  },
  {
    id: 'Q32:DINH_DAU',
    canChiNgay: { can: ThienCan.DINH, chi: DiaChi.DAU },
    folioHan: 'WYG_031-16b',
    trangInViet: [665, 666],
    trangPdfViet: [668, 669],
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
      [DiaChi.MAO],
      {},
    ),
  },
  {
    id: 'Q32:MAU_TUAT',
    canChiNgay: { can: ThienCan.MAU, chi: DiaChi.TUAT },
    folioHan: 'WYG_031-16b..17a',
    trangInViet: [665, 666],
    trangPdfViet: [668, 669],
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
      [DiaChi.DAN],
      { [DiaChi.SUU]: 'HAN_BO_CUC_TACH_HUYEN_VU', [DiaChi.MUI]: 'HAN_BO_CUC_TACH_CHU_TUOC' },
    ),
  },
];
export function kiemTraNamDong31_35Q32(
  rows: readonly Dong31_35Q32[] = NAM_DONG_31_35_Q32,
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
      id: 'Q32:GIAP_NGO',
      can: ThienCan.GIAP,
      chi: DiaChi.NGO,
      folio: 'WYG_031-15a..15b',
      nbn: [DiaChi.NGO],
      than: [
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
      ],
      special: { [DiaChi.SUU]: 'HAN_THIEU_BAO_QUANG' },
    },
    {
      id: 'Q32:AT_MUI',
      can: ThienCan.AT,
      chi: DiaChi.MUI,
      folio: 'WYG_031-15b..16a',
      nbn: [DiaChi.TI],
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
      id: 'Q32:BINH_THAN',
      can: ThienCan.BINH,
      chi: DiaChi.THAN,
      folio: 'WYG_031-16a..16b',
      nbn: [DiaChi.THIN],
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
      special: { [DiaChi.HOI]: 'HAN_BO_CUC_TACH_CAU_TRAN' },
    },
    {
      id: 'Q32:DINH_DAU',
      can: ThienCan.DINH,
      chi: DiaChi.DAU,
      folio: 'WYG_031-16b',
      nbn: [DiaChi.MAO],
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
      special: {},
    },
    {
      id: 'Q32:MAU_TUAT',
      can: ThienCan.MAU,
      chi: DiaChi.TUAT,
      folio: 'WYG_031-16b..17a',
      nbn: [DiaChi.DAN],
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
        [DiaChi.SUU]: 'HAN_BO_CUC_TACH_HUYEN_VU',
        [DiaChi.MUI]: 'HAN_BO_CUC_TACH_CHU_TUOC',
      },
    },
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((r) => r.id)).size !== 5)
    errors.push('Sai số hàng Q32 31–35');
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
      JSON.stringify(row.trangInViet) !== '[665,666]' ||
      JSON.stringify(row.trangPdfViet) !== '[668,669]' ||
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
      const special = e.special as Partial<Record<DiaChi, TrangThaiHan31_35Q32>>;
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
