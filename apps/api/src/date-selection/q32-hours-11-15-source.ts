import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { TenThanHoangHac } from './hoang-hac-dao';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';

/**
 * Independent source ledger, NOT a new evaluator: Q32 11th–15th day rows
 * Tập II printed p657–658 / PDF660–661; pinned Hán WYG_031-6a..8b.
 * ONLY original hour-god and 五不遇 facts; never good/bad hour or day.
 */
export interface OQ32_11_15 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  /** Source comparison attached to this precise hour cell. */
  doiChieuHan: 'CO_TEN_THAN_GIO' | 'HAN_BO_CUC_TACH_CHU' | 'HAN_GHI_TUAN_TRAN_KHAC_CAU_TRAN';
}
export interface DongQ32_11_15 {
  id: 'Q32:GIAP_TUAT' | 'Q32:AT_HOI' | 'Q32:BINH_TY' | 'Q32:DINH_SUU' | 'Q32:MAU_DAN';
  canChiNgay: Readonly<CanChi>;
  folioHan: string;
  trangInViet: readonly [657, 658];
  trangPdfViet: readonly [660, 661];
  scope: 'CHUNG_CU_NGUON_GIO_KHONG_PHAI_XEP_NGAY';
  duocPhepKetLuanGio: false;
  duocPhepKetLuanNgay: false;
  oGio: readonly OQ32_11_15[];
}
function lap12(
  gods: readonly TenThanHoangHac[],
  no: DiaChi,
  hanSplit: readonly DiaChi[] = [],
  hanKhac?: DiaChi,
): readonly OQ32_11_15[] {
  if (gods.length !== 12) throw new Error('Q32: phải có đúng 12 ô');
  return DIA_CHI_THEO_THU_TU.map((chiGio, i) => ({
    chiGio,
    thanGio: gods[i]!,
    nguBatNgo: chiGio === no,
    doiChieuHan:
      chiGio === hanKhac
        ? 'HAN_GHI_TUAN_TRAN_KHAC_CAU_TRAN'
        : hanSplit.includes(chiGio)
          ? 'HAN_BO_CUC_TACH_CHU'
          : 'CO_TEN_THAN_GIO',
  }));
}

export const NAM_DONG_11_15_Q32: readonly DongQ32_11_15[] = [
  {
    id: 'Q32:GIAP_TUAT',
    canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.TUAT },
    folioHan: 'WYG_031-6a..6b',
    trangInViet: [657, 658],
    trangPdfViet: [660, 661],
    scope: 'CHUNG_CU_NGUON_GIO_KHONG_PHAI_XEP_NGAY',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lap12(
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
      DiaChi.NGO,
      [DiaChi.MUI],
    ),
  },
  {
    id: 'Q32:AT_HOI',
    canChiNgay: { can: ThienCan.AT, chi: DiaChi.HOI },
    folioHan: 'WYG_031-6b..7a',
    trangInViet: [657, 658],
    trangPdfViet: [660, 661],
    scope: 'CHUNG_CU_NGUON_GIO_KHONG_PHAI_XEP_NGAY',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lap12(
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
      DiaChi.TI,
      [DiaChi.THAN],
      DiaChi.TI,
    ),
  },
  {
    id: 'Q32:BINH_TY',
    canChiNgay: { can: ThienCan.BINH, chi: DiaChi.TY },
    folioHan: 'WYG_031-7a..7b',
    trangInViet: [657, 658],
    trangPdfViet: [660, 661],
    scope: 'CHUNG_CU_NGUON_GIO_KHONG_PHAI_XEP_NGAY',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lap12(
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
      DiaChi.THIN,
    ),
  },
  {
    id: 'Q32:DINH_SUU',
    canChiNgay: { can: ThienCan.DINH, chi: DiaChi.SUU },
    folioHan: 'WYG_031-7b..8a',
    trangInViet: [657, 658],
    trangPdfViet: [660, 661],
    scope: 'CHUNG_CU_NGUON_GIO_KHONG_PHAI_XEP_NGAY',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lap12(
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
      DiaChi.MAO,
    ),
  },
  {
    id: 'Q32:MAU_DAN',
    canChiNgay: { can: ThienCan.MAU, chi: DiaChi.DAN },
    folioHan: 'WYG_031-8a..8b',
    trangInViet: [657, 658],
    trangPdfViet: [660, 661],
    scope: 'CHUNG_CU_NGUON_GIO_KHONG_PHAI_XEP_NGAY',
    duocPhepKetLuanGio: false,
    duocPhepKetLuanNgay: false,
    oGio: lap12(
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
      DiaChi.DAN,
      [DiaChi.THAN],
    ),
  },
];

export function kiemTraNamDong11_15Q32(
  rows: readonly DongQ32_11_15[] = NAM_DONG_11_15_Q32,
  compute: (
    x: Parameters<typeof xetCacGioTrongNgay>[0],
  ) => readonly GioDuocChon[] = xetCacGioTrongNgay,
): readonly string[] {
  const errors: string[] = [];
  const pin = HAN_CORPUS_MANIFEST.find((row) => row.quyen === 32);
  if (
    pin?.tep !== 'KR3g0051_031.txt' ||
    pin.sha256 !== '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce'
  ) {
    errors.push('Sai pin Hán Q32');
  }
  const ids = ['Q32:GIAP_TUAT', 'Q32:AT_HOI', 'Q32:BINH_TY', 'Q32:DINH_SUU', 'Q32:MAU_DAN'];
  const cans = [ThienCan.GIAP, ThienCan.AT, ThienCan.BINH, ThienCan.DINH, ThienCan.MAU];
  const chis = [DiaChi.TUAT, DiaChi.HOI, DiaChi.TY, DiaChi.SUU, DiaChi.DAN];
  const folios = [
    'WYG_031-6a..6b',
    'WYG_031-6b..7a',
    'WYG_031-7a..7b',
    'WYG_031-7b..8a',
    'WYG_031-8a..8b',
  ];
  const banned = [DiaChi.NGO, DiaChi.TI, DiaChi.THIN, DiaChi.MAO, DiaChi.DAN];
  if (rows.length !== 5 || new Set(rows.map((row) => row.id)).size !== 5)
    errors.push('Sai 5 hàng ngày 11–15');
  for (let d = 0; d < 5; d++) {
    const row = rows[d];
    if (!row) {
      errors.push('Thiếu ngày ' + d);
      continue;
    }
    if (
      row.id !== ids[d] ||
      row.canChiNgay.can !== cans[d] ||
      row.canChiNgay.chi !== chis[d] ||
      row.folioHan !== folios[d] ||
      JSON.stringify(row.trangInViet) !== '[657,658]' ||
      JSON.stringify(row.trangPdfViet) !== '[660,661]' ||
      row.scope !== 'CHUNG_CU_NGUON_GIO_KHONG_PHAI_XEP_NGAY' ||
      row.duocPhepKetLuanGio !== false ||
      row.duocPhepKetLuanNgay !== false ||
      row.oGio.length !== 12
    )
      errors.push('Ngày Q32 11–15 sai source ID, trang hoặc cờ dùng ' + d);
    const actual = compute({
      canChiNgay: row.canChiNgay,
      canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
      canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
      nguoiLienQuan: [],
    });
    for (let h = 0; h < 12; h++) {
      const got = actual[h],
        cell = row.oGio[h],
        hour = DIA_CHI_THEO_THU_TU[h]!;
      if (
        !got ||
        !cell ||
        cell.chiGio !== hour ||
        got.chiGio !== hour ||
        got.thanHoangHac.ma !== cell.thanGio ||
        cell.nguBatNgo !== (hour === banned[d]) ||
        got.lyDoTranh.includes('Ngũ Bất Ngộ') !== cell.nguBatNgo ||
        cell.doiChieuHan !==
          ((d === 0 && hour === DiaChi.MUI) ||
          (d === 1 && hour === DiaChi.THAN) ||
          (d === 4 && hour === DiaChi.THAN)
            ? 'HAN_BO_CUC_TACH_CHU'
            : d === 1 && hour === DiaChi.TI
              ? 'HAN_GHI_TUAN_TRAN_KHAC_CAU_TRAN'
              : 'CO_TEN_THAN_GIO')
      )
        errors.push('Lệch giờ bản Việt/giờ runtime ' + row.id + ':' + hour);
    }
  }
  return errors;
}
