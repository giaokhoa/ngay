import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/** D2.4: Q32 Vietnamese Tập II printed pp659–660 / PDF662–663.
 * Independent day rows #16–20 (己夘..癸未), pinned Hán WYG_031-8b..10b.
 * Only hour-god identity and 五不遇. Never a whole-hour/day Xi/Ji.
 */
export type TrangThaiHanGioQ32 =
  'CO_TEN_THAN_LIEN_CHU' | 'CHU_THAN_BO_CUC_TACH' | 'HAN_THIEU_BAO_QUANG';
export interface OChungNguonQ32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  trangThaiHan: TrangThaiHanGioQ32;
}
export interface Dong16Den20Q32 {
  id: 'Q32:KY_MAO' | 'Q32:CANH_THIN' | 'Q32:TAN_TI' | 'Q32:NHAM_NGO' | 'Q32:QUY_MUI';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [659, 660];
  trangPdfViet: readonly [662, 663];
  sourceScope: '12_CHI_GIO_CHU_THAN_VA_NGU_BAT_NGO_KHONG_TUYEN_GIO';
  duocPhepKetLuanNgay: false;
  duocPhepKetLuanGio: false;
  oGio: readonly OChungNguonQ32[];
}
function lapSource(
  than: readonly TenThanHoangHac[],
  nbn: readonly DiaChi[],
  hanSplit: readonly DiaChi[],
  hanMissing?: DiaChi,
): readonly OChungNguonQ32[] {
  if (than.length !== 12) throw new Error('Q32 cần 12 ô giờ gốc');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: nbn.includes(chiGio),
    trangThaiHan:
      chiGio === hanMissing
        ? 'HAN_THIEU_BAO_QUANG'
        : hanSplit.includes(chiGio)
          ? 'CHU_THAN_BO_CUC_TACH'
          : 'CO_TEN_THAN_LIEN_CHU',
  }));
}
export const NAM_DONG_16_20_Q32: readonly Dong16Den20Q32[] = [
  {
    id: 'Q32:KY_MAO',
    canChiNgay: { can: ThienCan.KY, chi: DiaChi.MAO },
    folioHan: 'WYG_031-8b..9a',
    trangInViet: [659, 660],
    trangPdfViet: [662, 663],
    sourceScope: '12_CHI_GIO_CHU_THAN_VA_NGU_BAT_NGO_KHONG_TUYEN_GIO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapSource(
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
      [DiaChi.THAN],
      DiaChi.MUI,
    ),
  },
  {
    id: 'Q32:CANH_THIN',
    canChiNgay: { can: ThienCan.CANH, chi: DiaChi.THIN },
    folioHan: 'WYG_031-9a..9b',
    trangInViet: [659, 660],
    trangPdfViet: [662, 663],
    sourceScope: '12_CHI_GIO_CHU_THAN_VA_NGU_BAT_NGO_KHONG_TUYEN_GIO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapSource(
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
      [DiaChi.NGO, DiaChi.MUI],
    ),
  },
  {
    id: 'Q32:TAN_TI',
    canChiNgay: { can: ThienCan.TAN, chi: DiaChi.TI },
    folioHan: 'WYG_031-9b..10a',
    trangInViet: [659, 660],
    trangPdfViet: [662, 663],
    sourceScope: '12_CHI_GIO_CHU_THAN_VA_NGU_BAT_NGO_KHONG_TUYEN_GIO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapSource(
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
      [DiaChi.DAN, DiaChi.TI],
    ),
  },
  {
    id: 'Q32:NHAM_NGO',
    canChiNgay: { can: ThienCan.NHAM, chi: DiaChi.NGO },
    folioHan: 'WYG_031-9b..10a',
    trangInViet: [659, 660],
    trangPdfViet: [662, 663],
    sourceScope: '12_CHI_GIO_CHU_THAN_VA_NGU_BAT_NGO_KHONG_TUYEN_GIO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapSource(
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
      [DiaChi.THAN],
      [],
    ),
  },
  {
    id: 'Q32:QUY_MUI',
    canChiNgay: { can: ThienCan.QUY, chi: DiaChi.MUI },
    folioHan: 'WYG_031-10a..10b',
    trangInViet: [659, 660],
    trangPdfViet: [662, 663],
    sourceScope: '12_CHI_GIO_CHU_THAN_VA_NGU_BAT_NGO_KHONG_TUYEN_GIO',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lapSource(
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
      [],
    ),
  },
];

export function kiemTraNamDong16_20Q32(
  rows: readonly Dong16Den20Q32[] = NAM_DONG_16_20_Q32,
  compute: (
    arg: Parameters<typeof xetCacGioTrongNgay>[0],
  ) => readonly GioDuocChon[] = xetCacGioTrongNgay,
): readonly string[] {
  const errors: string[] = [];
  const pin = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 32);
  if (
    pin?.tep !== 'KR3g0051_031.txt' ||
    pin.sha256 !== '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce'
  )
    errors.push('Hán Q32 không đúng source pin');
  const expected = [
    [
      'Q32:KY_MAO',
      ThienCan.KY,
      DiaChi.MAO,
      'WYG_031-8b..9a',
      [DiaChi.SUU, DiaChi.HOI],
      [DiaChi.THAN],
    ],
    [
      'Q32:CANH_THIN',
      ThienCan.CANH,
      DiaChi.THIN,
      'WYG_031-9a..9b',
      [DiaChi.TY, DiaChi.TUAT],
      [DiaChi.NGO, DiaChi.MUI],
    ],
    [
      'Q32:TAN_TI',
      ThienCan.TAN,
      DiaChi.TI,
      'WYG_031-9b..10a',
      [DiaChi.DAU],
      [DiaChi.DAN, DiaChi.TI],
    ],
    ['Q32:NHAM_NGO', ThienCan.NHAM, DiaChi.NGO, 'WYG_031-9b..10a', [DiaChi.THAN], []],
    ['Q32:QUY_MUI', ThienCan.QUY, DiaChi.MUI, 'WYG_031-10a..10b', [DiaChi.MUI], []],
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((r) => r.id)).size !== 5)
    errors.push('Q32 16–20 không đủ năm hàng đúng thứ tự');
  for (let d = 0; d < 5; d++) {
    const row = rows[d],
      src = expected[d]!;
    if (!row) {
      errors.push('Thiếu hàng Q32 ' + d);
      continue;
    }
    const [id, can, chi, folio, nbn, splits] = src;
    const hanMissing = d === 0 ? DiaChi.MUI : null;
    if (
      row.id !== id ||
      row.canChiNgay.can !== can ||
      row.canChiNgay.chi !== chi ||
      row.folioHan !== folio ||
      JSON.stringify(row.trangInViet) !== '[659,660]' ||
      JSON.stringify(row.trangPdfViet) !== '[662,663]' ||
      row.sourceScope !== '12_CHI_GIO_CHU_THAN_VA_NGU_BAT_NGO_KHONG_TUYEN_GIO' ||
      row.duocPhepKetLuanGio !== false ||
      row.duocPhepKetLuanNgay !== false ||
      row.oGio.length !== 12
    )
      errors.push('Sai source/quyền Q32: ' + id);
    const out = compute({
      canChiNgay: row.canChiNgay,
      canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
      canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
      nguoiLienQuan: [],
    });
    for (let h = 0; h < 12; h++) {
      const expectedHour = DIA_CHI_THEO_THU_TU[h]!,
        cell = row.oGio[h],
        actual = out[h];
      if (
        !cell ||
        !actual ||
        cell.chiGio !== expectedHour ||
        actual.chiGio !== expectedHour ||
        actual.thanHoangHac.ma !== cell.thanGio ||
        cell.nguBatNgo !== (nbn as readonly DiaChi[]).includes(expectedHour) ||
        actual.lyDoTranh.includes('Ngũ Bất Ngộ') !== cell.nguBatNgo ||
        cell.trangThaiHan !==
          (expectedHour === hanMissing
            ? 'HAN_THIEU_BAO_QUANG'
            : (splits as readonly DiaChi[]).includes(expectedHour)
              ? 'CHU_THAN_BO_CUC_TACH'
              : 'CO_TEN_THAN_LIEN_CHU')
      )
        errors.push('Q32 giờ không đúng nguồn hoặc engine ' + id + ':' + expectedHour);
    }
  }
  return errors;
}
