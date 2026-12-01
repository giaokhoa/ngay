import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4 original Vietnamese Tập II printed pp661–662 / PDF664–665,
 * five Q32 day columns (Giáp Thân–Mậu Tý), Hán WYG_031-10b..13a.
 * 60 cells: only hour-god and 五不遇; NO day/hour verdict.
 */
export type TrangThaiHan21_25Q32 =
  'HAN_LIEN_CHU' | 'HAN_BO_CUC_TACH_HUYEN_VU' | 'HAN_BO_CUC_TACH_CAU_TRAN';
export interface O21_25Q32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHan21_25Q32;
}
export interface Dong21_25Q32 {
  id: 'Q32:GIAP_THAN' | 'Q32:AT_DAU' | 'Q32:BINH_TUAT' | 'Q32:DINH_HOI' | 'Q32:MAU_TY';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [661, 662];
  trangPdfViet: readonly [664, 665];
  sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly O21_25Q32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  nbn: DiaChi,
  dacBiet: Partial<Record<DiaChi, TrangThaiHan21_25Q32>>,
): readonly O21_25Q32[] {
  if (than.length !== 12) throw new Error('Q32: bảng phải đủ 12 giờ');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: chiGio === nbn,
    trangThaiHan: dacBiet[chiGio] ?? 'HAN_LIEN_CHU',
  }));
}
export const NAM_DONG_21_25_Q32: readonly Dong21_25Q32[] = [
  {
    id: 'Q32:GIAP_THAN',
    canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.THAN },
    folioHan: 'WYG_031-10b..11a',
    trangInViet: [661, 662],
    trangPdfViet: [664, 665],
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
      DiaChi.NGO,
      { [DiaChi.DAU]: 'HAN_BO_CUC_TACH_HUYEN_VU' },
    ),
  },
  {
    id: 'Q32:AT_DAU',
    canChiNgay: { can: ThienCan.AT, chi: DiaChi.DAU },
    folioHan: 'WYG_031-11a..11b',
    trangInViet: [661, 662],
    trangPdfViet: [664, 665],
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
      DiaChi.TI,
      {},
    ),
  },
  {
    id: 'Q32:BINH_TUAT',
    canChiNgay: { can: ThienCan.BINH, chi: DiaChi.TUAT },
    folioHan: 'WYG_031-11b..12a',
    trangInViet: [661, 662],
    trangPdfViet: [664, 665],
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
      DiaChi.THIN,
      {},
    ),
  },
  {
    id: 'Q32:DINH_HOI',
    canChiNgay: { can: ThienCan.DINH, chi: DiaChi.HOI },
    folioHan: 'WYG_031-12a..12b',
    trangInViet: [661, 662],
    trangPdfViet: [664, 665],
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
      DiaChi.MAO,
      {},
    ),
  },
  {
    id: 'Q32:MAU_TY',
    canChiNgay: { can: ThienCan.MAU, chi: DiaChi.TY },
    folioHan: 'WYG_031-12b..13a',
    trangInViet: [661, 662],
    trangPdfViet: [664, 665],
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
      DiaChi.DAN,
      { [DiaChi.MUI]: 'HAN_BO_CUC_TACH_CAU_TRAN' },
    ),
  },
];
export function kiemTraNamDong21_25Q32(
  rows: readonly Dong21_25Q32[] = NAM_DONG_21_25_Q32,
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
      id: 'Q32:GIAP_THAN',
      can: ThienCan.GIAP,
      chi: DiaChi.THAN,
      folio: 'WYG_031-10b..11a',
      nbn: DiaChi.NGO,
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
      special: { [DiaChi.DAU]: 'HAN_BO_CUC_TACH_HUYEN_VU' },
    },
    {
      id: 'Q32:AT_DAU',
      can: ThienCan.AT,
      chi: DiaChi.DAU,
      folio: 'WYG_031-11a..11b',
      nbn: DiaChi.TI,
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
      id: 'Q32:BINH_TUAT',
      can: ThienCan.BINH,
      chi: DiaChi.TUAT,
      folio: 'WYG_031-11b..12a',
      nbn: DiaChi.THIN,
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
      id: 'Q32:DINH_HOI',
      can: ThienCan.DINH,
      chi: DiaChi.HOI,
      folio: 'WYG_031-12a..12b',
      nbn: DiaChi.MAO,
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
    {
      id: 'Q32:MAU_TY',
      can: ThienCan.MAU,
      chi: DiaChi.TY,
      folio: 'WYG_031-12b..13a',
      nbn: DiaChi.DAN,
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
      special: { [DiaChi.MUI]: 'HAN_BO_CUC_TACH_CAU_TRAN' },
    },
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((r) => r.id)).size !== 5)
    errors.push('Sai số hàng Q32 21–25');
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
      JSON.stringify(row.trangInViet) !== '[661,662]' ||
      JSON.stringify(row.trangPdfViet) !== '[664,665]' ||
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
      const special = e.special as Partial<Record<DiaChi, TrangThaiHan21_25Q32>>;
      if (
        !cell ||
        !actual ||
        cell.chiGio !== hour ||
        actual.chiGio !== hour ||
        cell.thanGio !== e.than[h] ||
        actual.thanHoangHac.ma !== cell.thanGio ||
        cell.nguBatNgo !== (hour === e.nbn) ||
        actual.lyDoTranh.includes('Ngũ Bất Ngộ') !== cell.nguBatNgo ||
        cell.trangThaiHan !== (special[hour] ?? 'HAN_LIEN_CHU')
      )
        errors.push('Q32 sai chứng ô ' + e.id + ':' + hour);
    }
  }
  return errors;
}
