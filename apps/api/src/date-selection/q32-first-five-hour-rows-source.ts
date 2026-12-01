import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { GioDuocChon, xetCacGioTrongNgay } from './selected-hour';
import { TenThanHoangHac } from './hoang-hac-dao';

/**
 * D2.4: five explicitly transcribed original Q32 rows, NOT a generated
 * sexagenary table or an independent hour/day-selection evaluator.
 * Vietnamese Tập II printed p653–654 / PDF p656–657; Hán Q32
 * WYG_031-2a..4a, revision-pinned KR3g0051_031.txt.
 *
 * These are 60 individual facts about the Hoàng/Hắc hour officer and
 * whether the exact cell contains 五不遇. Other glyphs within those
 * printed cells (Lộc, Mã, Không, Hình) are NOT certified here.
 */
export interface OChungCuGioQ32 {
  chiGio: DiaChi;
  thanGio: TenThanHoangHac;
  nguBatNgo: boolean;
  /** Bính Dần giờ Tuất: Việt có Tư Mệnh, Hán transcript thiếu 司命. */
  xacMinhThanGioHan:
    'DONG_HAI_BAN' | 'CHI_CO_BAN_VIET_HAN_THIEU_TU_MENH' | 'HAN_GHI_MINH_KHONG_VIET_MINH_DUONG';
}
export interface DongDauNhatBieuQ32 {
  id: 'Q32:GIAP_TY' | 'Q32:AT_SUU' | 'Q32:BINH_DAN' | 'Q32:DINH_MAO' | 'Q32:MAU_THIN';
  canChiNgay: Readonly<CanChi>;
  folioHan:
    'WYG_031-2a..2b' | 'WYG_031-2b' | 'WYG_031-2b..3a' | 'WYG_031-3a..3b' | 'WYG_031-3b..4a';
  trangInViet: readonly [653, 654];
  trangPdfViet: readonly [656, 657];
  maChungBan: 'RA_SOAT_2_BAN_CO_1_O_HAN_THIEU_CHU_THAN';
  coDu60OChua: false;
  duocKetLuanGio: false;
  duocKetLuanNgay: false;
  oGio: readonly OChungCuGioQ32[];
}
function lapO(
  than: readonly TenThanHoangHac[],
  bannedAt: DiaChi,
  hanThieuTai?: DiaChi,
): readonly OChungCuGioQ32[] {
  if (than.length !== 12) throw new Error('Q32 phải đọc đủ 12 ô mỗi hàng');
  return DIA_CHI_THEO_THU_TU.map((chiGio, index) => ({
    chiGio,
    thanGio: than[index]!,
    nguBatNgo: chiGio === bannedAt,
    xacMinhThanGioHan:
      hanThieuTai === chiGio ? 'CHI_CO_BAN_VIET_HAN_THIEU_TU_MENH' : 'DONG_HAI_BAN',
  }));
}

export const NAM_DONG_DAU_NHAT_BIEU_Q32: readonly DongDauNhatBieuQ32[] = [
  {
    id: 'Q32:GIAP_TY',
    canChiNgay: { can: ThienCan.GIAP, chi: DiaChi.TY },
    folioHan: 'WYG_031-2a..2b',
    trangInViet: [653, 654],
    trangPdfViet: [656, 657],
    maChungBan: 'RA_SOAT_2_BAN_CO_1_O_HAN_THIEU_CHU_THAN',
    coDu60OChua: false,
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
      DiaChi.NGO,
    ),
  },
  {
    id: 'Q32:AT_SUU',
    canChiNgay: { can: ThienCan.AT, chi: DiaChi.SUU },
    folioHan: 'WYG_031-2b',
    trangInViet: [653, 654],
    trangPdfViet: [656, 657],
    maChungBan: 'RA_SOAT_2_BAN_CO_1_O_HAN_THIEU_CHU_THAN',
    coDu60OChua: false,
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
      DiaChi.TI,
    ),
  },
  {
    id: 'Q32:BINH_DAN',
    canChiNgay: { can: ThienCan.BINH, chi: DiaChi.DAN },
    folioHan: 'WYG_031-2b..3a',
    trangInViet: [653, 654],
    trangPdfViet: [656, 657],
    maChungBan: 'RA_SOAT_2_BAN_CO_1_O_HAN_THIEU_CHU_THAN',
    coDu60OChua: false,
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
      DiaChi.THIN,
      DiaChi.TUAT,
    ),
  },
  {
    id: 'Q32:DINH_MAO',
    canChiNgay: { can: ThienCan.DINH, chi: DiaChi.MAO },
    folioHan: 'WYG_031-3a..3b',
    trangInViet: [653, 654],
    trangPdfViet: [656, 657],
    maChungBan: 'RA_SOAT_2_BAN_CO_1_O_HAN_THIEU_CHU_THAN',
    coDu60OChua: false,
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
      DiaChi.MAO,
    ),
  },
  {
    id: 'Q32:MAU_THIN',
    canChiNgay: { can: ThienCan.MAU, chi: DiaChi.THIN },
    folioHan: 'WYG_031-3b..4a',
    trangInViet: [653, 654],
    trangPdfViet: [656, 657],
    maChungBan: 'RA_SOAT_2_BAN_CO_1_O_HAN_THIEU_CHU_THAN',
    coDu60OChua: false,
    duocKetLuanGio: false,
    duocKetLuanNgay: false,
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
      DiaChi.DAN,
    ),
  },
] as const;

/**
 * Compare independent source rows against the ONE existing hour engine.
 * No "NÊN_DÙNG" classification is allowed to arise from this audit.
 */
export function kiemTraNamDongDauQ32(
  rows: readonly DongDauNhatBieuQ32[] = NAM_DONG_DAU_NHAT_BIEU_Q32,
  compute: (
    input: Parameters<typeof xetCacGioTrongNgay>[0],
  ) => readonly GioDuocChon[] = xetCacGioTrongNgay,
): readonly string[] {
  const errors: string[] = [];
  const manifest = HAN_CORPUS_MANIFEST.find((item) => item.quyen === 32);
  if (
    manifest?.tep !== 'KR3g0051_031.txt' ||
    manifest.sha256 !== '6924cd0e4087bdf2f3f85293b44f21448550472b5a0371895b1e0695ceeaf4ce'
  )
    errors.push('Q32 không có đúng SHA corpus Hán đã ghim');

  const expected = [
    ['Q32:GIAP_TY', ThienCan.GIAP, DiaChi.TY, 'WYG_031-2a..2b', DiaChi.NGO],
    ['Q32:AT_SUU', ThienCan.AT, DiaChi.SUU, 'WYG_031-2b', DiaChi.TI],
    ['Q32:BINH_DAN', ThienCan.BINH, DiaChi.DAN, 'WYG_031-2b..3a', DiaChi.THIN],
    ['Q32:DINH_MAO', ThienCan.DINH, DiaChi.MAO, 'WYG_031-3a..3b', DiaChi.MAO],
    ['Q32:MAU_THIN', ThienCan.MAU, DiaChi.THIN, 'WYG_031-3b..4a', DiaChi.DAN],
  ] as const;
  if (rows.length !== 5 || new Set(rows.map((row) => row.id)).size !== 5) {
    errors.push('Q32 không đủ đúng năm hàng đầu Nhật biểu');
  }
  for (let r = 0; r < expected.length; r++) {
    const [id, can, chi, folio, nguBatNgo] = expected[r]!;
    const source = rows[r];
    if (!source) {
      errors.push('Q32 thiếu hàng ' + id);
      continue;
    }
    if (
      source.id !== id ||
      source.canChiNgay.can !== can ||
      source.canChiNgay.chi !== chi ||
      source.folioHan !== folio ||
      JSON.stringify(source.trangInViet) !== '[653,654]' ||
      JSON.stringify(source.trangPdfViet) !== '[656,657]' ||
      source.maChungBan !== 'RA_SOAT_2_BAN_CO_1_O_HAN_THIEU_CHU_THAN' ||
      source.coDu60OChua !== false ||
      source.duocKetLuanGio !== false ||
      source.duocKetLuanNgay !== false ||
      source.oGio.length !== 12
    ) {
      errors.push('Q32 sai định danh/folio/phạm vi 12 giờ ' + id);
    }
    const found = compute({
      canChiNgay: source.canChiNgay,
      canChiNam: { can: ThienCan.GIAP, chi: DiaChi.DAN },
      canChiThang: { can: ThienCan.BINH, chi: DiaChi.MAO },
      nguoiLienQuan: [],
    });
    if (found.length !== 12) errors.push('Q32 runtime không đủ 12 giờ ' + id);
    for (let h = 0; h < 12; h++) {
      const item = source.oGio[h];
      const got = found[h];
      const branch = DIA_CHI_THEO_THU_TU[h]!;
      if (
        !item ||
        !got ||
        item.chiGio !== branch ||
        got.chiGio !== branch ||
        item.nguBatNgo !== (branch === nguBatNgo) ||
        item.xacMinhThanGioHan !==
          (r === 2 && branch === DiaChi.TUAT
            ? 'CHI_CO_BAN_VIET_HAN_THIEU_TU_MENH'
            : 'DONG_HAI_BAN') ||
        got.lyDoTranh.includes('Ngũ Bất Ngộ') !== item.nguBatNgo ||
        got.thanHoangHac.ma !== item.thanGio
      )
        errors.push('Q32 nguồn/runtime lệch ô ' + id + ':' + branch);
    }
  }
  return errors;
}
