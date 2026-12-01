import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { OChungCuGioQ32 } from './q32-first-five-hour-rows-source';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { TenThanHoangHac } from './hoang-hac-dao';

/**
 * D2.4. Vietnamese Q32 Tập II printed pp655–656 / PDF pp658–659,
 * 5 day columns 己巳/庚午/辛未/壬申/癸酉 and 12 hours per column.
 * Hán KR3g0051_031 WYG_031-4a..6a has ONE exact glyph anomaly:
 * 庚午酉時(明空/) vs Vietnamese Minh Đường (expected 明堂).
 *
 * This is a 60-cell source-audit, not a new hour evaluator or an
 * auspicious-hour recommendation. No claim for full 720-cell day table.
 */
export interface DongGioSauDenMuoiQ32 {
  id: 'Q32:KY_TI' | 'Q32:CANH_NGO' | 'Q32:TAN_MUI' | 'Q32:NHAM_THAN' | 'Q32:QUY_DAU';
  canChiNgay: Readonly<CanChi>;
  trangInViet: readonly [655, 656];
  trangPdfViet: readonly [658, 659];
  folioHan:
    'WYG_031-4a..4b' | 'WYG_031-4b..5a' | 'WYG_031-5a..5b' | 'WYG_031-5b..6a' | 'WYG_031-6a';
  phamVi: 'CHU_THAN_HOANG_HAC_VA_NGU_BAT_NGO_12_GIO_CHUA_LUAN_NGAY';
  duocKetLuanGio: false;
  duocKetLuanNgay: false;
  oGio: readonly OChungCuGioQ32[];
}

function lapO(
  gods: readonly TenThanHoangHac[],
  nguBatNgo: readonly DiaChi[],
  hanKhacTai?: DiaChi,
): readonly OChungCuGioQ32[] {
  if (gods.length !== 12) throw new Error('Q32 đúng 12 giờ/1 ngày');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: gods[index]!,
    nguBatNgo: nguBatNgo.includes(chiGio),
    xacMinhThanGioHan:
      chiGio === hanKhacTai ? 'HAN_GHI_MINH_KHONG_VIET_MINH_DUONG' : 'DONG_HAI_BAN',
  }));
}

export const NAM_DONG_TIEP_NHAT_BIEU_Q32: readonly DongGioSauDenMuoiQ32[] = [
  {
    id: 'Q32:KY_TI',
    canChiNgay: { can: ThienCan.KY, chi: DiaChi.TI },
    trangInViet: [655, 656],
    trangPdfViet: [658, 659],
    folioHan: 'WYG_031-4a..4b',
    phamVi: 'CHU_THAN_HOANG_HAC_VA_NGU_BAT_NGO_12_GIO_CHUA_LUAN_NGAY',
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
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
      [DiaChi.SUU, DiaChi.HOI],
    ),
  },
  {
    id: 'Q32:CANH_NGO',
    canChiNgay: { can: ThienCan.CANH, chi: DiaChi.NGO },
    trangInViet: [655, 656],
    trangPdfViet: [658, 659],
    folioHan: 'WYG_031-4b..5a',
    phamVi: 'CHU_THAN_HOANG_HAC_VA_NGU_BAT_NGO_12_GIO_CHUA_LUAN_NGAY',
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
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
      [DiaChi.TY, DiaChi.TUAT],
      DiaChi.DAU,
    ),
  },
  {
    id: 'Q32:TAN_MUI',
    canChiNgay: { can: ThienCan.TAN, chi: DiaChi.MUI },
    trangInViet: [655, 656],
    trangPdfViet: [658, 659],
    folioHan: 'WYG_031-5a..5b',
    phamVi: 'CHU_THAN_HOANG_HAC_VA_NGU_BAT_NGO_12_GIO_CHUA_LUAN_NGAY',
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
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
      [DiaChi.DAU],
    ),
  },
  {
    id: 'Q32:NHAM_THAN',
    canChiNgay: { can: ThienCan.NHAM, chi: DiaChi.THAN },
    trangInViet: [655, 656],
    trangPdfViet: [658, 659],
    folioHan: 'WYG_031-5b..6a',
    phamVi: 'CHU_THAN_HOANG_HAC_VA_NGU_BAT_NGO_12_GIO_CHUA_LUAN_NGAY',
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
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
      [DiaChi.THAN],
    ),
  },
  {
    id: 'Q32:QUY_DAU',
    canChiNgay: { can: ThienCan.QUY, chi: DiaChi.DAU },
    trangInViet: [655, 656],
    trangPdfViet: [658, 659],
    folioHan: 'WYG_031-6a',
    phamVi: 'CHU_THAN_HOANG_HAC_VA_NGU_BAT_NGO_12_GIO_CHUA_LUAN_NGAY',
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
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
      [DiaChi.MUI],
    ),
  },
] as const;

export function kiemTraNamDongTiepQ32(
  source: readonly DongGioSauDenMuoiQ32[] = NAM_DONG_TIEP_NHAT_BIEU_Q32,
  compute: (
    arg: Parameters<typeof xetCacGioTrongNgay>[0],
  ) => readonly GioDuocChon[] = xetCacGioTrongNgay,
): readonly string[] {
  const errors: string[] = [];
  const pinned = HAN_CORPUS_MANIFEST.find((row) => row.quyen === 32);
  if (
    pinned?.tep !== 'KR3g0051_031.txt' ||
    pinned.sha256 !== '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce'
  ) {
    errors.push('Q32 6–10 thiếu bản Hán đúng revision');
  }
  const expected = [
    ['Q32:KY_TI', ThienCan.KY, DiaChi.TI, 'WYG_031-4a..4b', [DiaChi.SUU, DiaChi.HOI], null],
    [
      'Q32:CANH_NGO',
      ThienCan.CANH,
      DiaChi.NGO,
      'WYG_031-4b..5a',
      [DiaChi.TY, DiaChi.TUAT],
      DiaChi.DAU,
    ],
    ['Q32:TAN_MUI', ThienCan.TAN, DiaChi.MUI, 'WYG_031-5a..5b', [DiaChi.DAU], null],
    ['Q32:NHAM_THAN', ThienCan.NHAM, DiaChi.THAN, 'WYG_031-5b..6a', [DiaChi.THAN], null],
    ['Q32:QUY_DAU', ThienCan.QUY, DiaChi.DAU, 'WYG_031-6a', [DiaChi.MUI], null],
  ] as const;
  if (source.length !== 5 || new Set(source.map((row) => row.id)).size !== 5)
    errors.push('Không đúng 5 hàng nguồn Q32 số 6–10');
  for (let index = 0; index < expected.length; index++) {
    const [id, can, chi, folio, banned, diff] = expected[index]!;
    const row = source[index];
    if (!row) {
      errors.push('Thiếu hàng Q32 ' + id);
      continue;
    }
    if (
      row.id !== id ||
      row.canChiNgay.can !== can ||
      row.canChiNgay.chi !== chi ||
      row.folioHan !== folio ||
      JSON.stringify(row.trangInViet) !== '[655,656]' ||
      JSON.stringify(row.trangPdfViet) !== '[658,659]' ||
      row.phamVi !== 'CHU_THAN_HOANG_HAC_VA_NGU_BAT_NGO_12_GIO_CHUA_LUAN_NGAY' ||
      row.duocKetLuanGio !== false ||
      row.duocKetLuanNgay !== false ||
      row.oGio.length !== 12
    )
      errors.push('Sai phạm vi/ID/trang/cờ oracle Q32 ' + id);
    const actual = compute({
      canChiNgay: row.canChiNgay,
      canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
      canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
      nguoiLienQuan: [],
    });
    if (actual.length !== 12) errors.push('Không đủ giờ runtime ' + id);
    for (let h = 0; h < 12; h++) {
      const cell = row.oGio[h],
        got = actual[h],
        hour = DIA_CHI_THEO_THU_TU[h]!;
      const hanState = hour === diff ? 'HAN_GHI_MINH_KHONG_VIET_MINH_DUONG' : 'DONG_HAI_BAN';
      if (
        !cell ||
        !got ||
        cell.chiGio !== hour ||
        got.chiGio !== hour ||
        cell.thanGio !== got.thanHoangHac.ma ||
        cell.nguBatNgo !== (banned as readonly DiaChi[]).includes(hour) ||
        got.lyDoTranh.includes('Ngũ Bất Ngộ') !== cell.nguBatNgo ||
        cell.xacMinhThanGioHan !== hanState
      )
        errors.push('Lệch nguồn Q32 giờ ' + id + ':' + hour);
    }
  }
  return errors;
}
