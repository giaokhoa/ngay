import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4 original Vietnamese Tập II printed pp669–670 / PDF672–673,
 * five Q32 day columns (Giáp Thìn–Mậu Thân), Hán WYG_031-19b..21b.
 * 60 cells: only hour-god and 五不遇; NO day/hour verdict.
 */
export type TrangThaiHan41_45Q32 = 'HAN_LIEN_CHU' | 'HAN_BO_CUC_TACH_THIEN_HINH';
export interface O41_45Q32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHan41_45Q32;
}
export interface Dong41_45Q32 {
  id: 'Q32:GIAP_THIN' | 'Q32:AT_TI' | 'Q32:BINH_NGO' | 'Q32:DINH_MUI' | 'Q32:MAU_THAN';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [669, 670];
  trangPdfViet: readonly [672, 673];
  sourceScope: 'CHI_THAN_GIO_VA_NGU_BAT_NGO';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly O41_45Q32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  nbn: readonly DiaChi[],
  dacBiet: Partial<Record<DiaChi, TrangThaiHan41_45Q32>>,
): readonly O41_45Q32[] {
  if (than.length !== 12) throw new Error('Q32: bảng phải đủ 12 giờ');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nbn.includes(chiGio),
    trangThaiHan: dacBiet[chiGio] ?? 'HAN_LIEN_CHU',
  }));
}
export const NAM_DONG_41_45_Q32: readonly Dong41_45Q32[] = [
  {
    id: 'Q32:GIAP_THIN',
    canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.THIN },
    folioHan: 'WYG_031-19b..20a',
    trangInViet: [669, 670],
    trangPdfViet: [672, 673],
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
      [DiaChi.NGO],
      {},
    ),
  },
  {
    id: 'Q32:AT_TI',
    canChiNgay: { can: ThienCan.AT, chi: DiaChi.TI },
    folioHan: 'WYG_031-20a',
    trangInViet: [669, 670],
    trangPdfViet: [672, 673],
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
      [DiaChi.TI],
      { [DiaChi.THAN]: 'HAN_BO_CUC_TACH_THIEN_HINH' },
    ),
  },
  {
    id: 'Q32:BINH_NGO',
    canChiNgay: { can: ThienCan.BINH, chi: DiaChi.NGO },
    folioHan: 'WYG_031-20a..20b',
    trangInViet: [669, 670],
    trangPdfViet: [672, 673],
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
      [DiaChi.THIN],
      {},
    ),
  },
  {
    id: 'Q32:DINH_MUI',
    canChiNgay: { can: ThienCan.DINH, chi: DiaChi.MUI },
    folioHan: 'WYG_031-20b..21a',
    trangInViet: [669, 670],
    trangPdfViet: [672, 673],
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
      [DiaChi.MAO],
      {},
    ),
  },
  {
    id: 'Q32:MAU_THAN',
    canChiNgay: { can: ThienCan.MAU, chi: DiaChi.THAN },
    folioHan: 'WYG_031-21a..21b',
    trangInViet: [669, 670],
    trangPdfViet: [672, 673],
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
      [DiaChi.DAN],
      {},
    ),
  },
];
export function kiemTraNamDong41_45Q32(
  rows: readonly Dong41_45Q32[] = NAM_DONG_41_45_Q32,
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
      id: 'Q32:GIAP_THIN',
      can: ThienCan.GIAP,
      chi: DiaChi.THIN,
      folio: 'WYG_031-19b..20a',
      nbn: [DiaChi.NGO],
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
      id: 'Q32:AT_TI',
      can: ThienCan.AT,
      chi: DiaChi.TI,
      folio: 'WYG_031-20a',
      nbn: [DiaChi.TI],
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
      special: { [DiaChi.THAN]: 'HAN_BO_CUC_TACH_THIEN_HINH' },
    },
    {
      id: 'Q32:BINH_NGO',
      can: ThienCan.BINH,
      chi: DiaChi.NGO,
      folio: 'WYG_031-20a..20b',
      nbn: [DiaChi.THIN],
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
    {
      id: 'Q32:DINH_MUI',
      can: ThienCan.DINH,
      chi: DiaChi.MUI,
      folio: 'WYG_031-20b..21a',
      nbn: [DiaChi.MAO],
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
      special: {},
    },
    {
      id: 'Q32:MAU_THAN',
      can: ThienCan.MAU,
      chi: DiaChi.THAN,
      folio: 'WYG_031-21a..21b',
      nbn: [DiaChi.DAN],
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
      special: {},
    },
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((r) => r.id)).size !== 5)
    errors.push('Sai số hàng Q32 41–45');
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
      JSON.stringify(row.trangInViet) !== '[669,670]' ||
      JSON.stringify(row.trangPdfViet) !== '[672,673]' ||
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
      const special = e.special as Partial<Record<DiaChi, TrangThaiHan41_45Q32>>;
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
