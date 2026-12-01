import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4 original Vietnamese Tập II printed pp673–674 / PDF676–677,
 * five Q32 day columns (Giáp Dần–Mậu Ngọ), Hán WYG_031-23b..25b.
 * 60 cells: only hour-god and 五不遇; NO day/hour verdict.
 */
export type TrangThaiHan51_55Q32 =
  | 'HAN_LIEN_CHU'
  | 'HAN_BO_CUC_TACH_HUYEN_VU'
  | 'HAN_GHI_VUONG_DUONG_KHAC_NGOC_DUONG'
  | 'HAN_BO_CUC_TACH_BACH_HO';
export interface O51_55Q32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHan51_55Q32;
}
export interface Dong51_55Q32 {
  id: 'Q32:GIAP_DAN' | 'Q32:AT_MAO' | 'Q32:BINH_THIN' | 'Q32:DINH_TI' | 'Q32:MAU_NGO';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [673, 674];
  trangPdfViet: readonly [676, 677];
  sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly O51_55Q32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  nbn: readonly DiaChi[],
  dacBiet: Partial<Record<DiaChi, TrangThaiHan51_55Q32>>,
): readonly O51_55Q32[] {
  if (than.length !== 12) throw new Error('Q32: bảng phải đủ 12 giờ');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nbn.includes(chiGio),
    trangThaiHan: dacBiet[chiGio] ?? 'HAN_LIEN_CHU',
  }));
}
export const NAM_DONG_51_55_Q32: readonly Dong51_55Q32[] = [
  {
    id: 'Q32:GIAP_DAN',
    canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.DAN },
    folioHan: 'WYG_031-23b..24a',
    trangInViet: [673, 674],
    trangPdfViet: [676, 677],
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
      [DiaChi.NGO],
      { [DiaChi.DAU]: 'HAN_BO_CUC_TACH_HUYEN_VU' },
    ),
  },
  {
    id: 'Q32:AT_MAO',
    canChiNgay: { can: ThienCan.AT, chi: DiaChi.MAO },
    folioHan: 'WYG_031-24a',
    trangInViet: [673, 674],
    trangPdfViet: [676, 677],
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
      [DiaChi.TI],
      { [DiaChi.DAU]: 'HAN_GHI_VUONG_DUONG_KHAC_NGOC_DUONG' },
    ),
  },
  {
    id: 'Q32:BINH_THIN',
    canChiNgay: { can: ThienCan.BINH, chi: DiaChi.THIN },
    folioHan: 'WYG_031-24a..24b',
    trangInViet: [673, 674],
    trangPdfViet: [676, 677],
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
      [DiaChi.THIN],
      { [DiaChi.TUAT]: 'HAN_BO_CUC_TACH_BACH_HO' },
    ),
  },
  {
    id: 'Q32:DINH_TI',
    canChiNgay: { can: ThienCan.DINH, chi: DiaChi.TI },
    folioHan: 'WYG_031-24b..25a',
    trangInViet: [673, 674],
    trangPdfViet: [676, 677],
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
      [DiaChi.MAO],
      {},
    ),
  },
  {
    id: 'Q32:MAU_NGO',
    canChiNgay: { can: ThienCan.MAU, chi: DiaChi.NGO },
    folioHan: 'WYG_031-25a..25b',
    trangInViet: [673, 674],
    trangPdfViet: [676, 677],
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
      [DiaChi.DAN],
      {},
    ),
  },
];
export function kiemTraNamDong51_55Q32(
  rows: readonly Dong51_55Q32[] = NAM_DONG_51_55_Q32,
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
      id: 'Q32:GIAP_DAN',
      can: ThienCan.GIAP,
      chi: DiaChi.DAN,
      folio: 'WYG_031-23b..24a',
      nbn: [DiaChi.NGO],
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
      id: 'Q32:AT_MAO',
      can: ThienCan.AT,
      chi: DiaChi.MAO,
      folio: 'WYG_031-24a',
      nbn: [DiaChi.TI],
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
      special: { [DiaChi.DAU]: 'HAN_GHI_VUONG_DUONG_KHAC_NGOC_DUONG' },
    },
    {
      id: 'Q32:BINH_THIN',
      can: ThienCan.BINH,
      chi: DiaChi.THIN,
      folio: 'WYG_031-24a..24b',
      nbn: [DiaChi.THIN],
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
      special: { [DiaChi.TUAT]: 'HAN_BO_CUC_TACH_BACH_HO' },
    },
    {
      id: 'Q32:DINH_TI',
      can: ThienCan.DINH,
      chi: DiaChi.TI,
      folio: 'WYG_031-24b..25a',
      nbn: [DiaChi.MAO],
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
      id: 'Q32:MAU_NGO',
      can: ThienCan.MAU,
      chi: DiaChi.NGO,
      folio: 'WYG_031-25a..25b',
      nbn: [DiaChi.DAN],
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
      special: {},
    },
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((r) => r.id)).size !== 5)
    errors.push('Sai số hàng Q32 51–55');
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
      JSON.stringify(row.trangInViet) !== '[673,674]' ||
      JSON.stringify(row.trangPdfViet) !== '[676,677]' ||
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
      const special = e.special as Partial<Record<DiaChi, TrangThaiHan51_55Q32>>;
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
