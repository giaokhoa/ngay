import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import type { CanChi } from '../calendar/domain/sexagenary-cycle';
import { HAN_CORPUS_MANIFEST, KANRIPO_KR3G0051_REVISION } from '../sources/han-source-manifest';
import { LoaiNguon, ThamChieuNguon } from '../sources/source-reference';

/** Original Q5 日干支 五行: 專日 (Chuyên) and 伐日 (Phạt), each exactly
 * TWELVE sexagenary pairs, independent of seasonal Jie-month. Their
 * ONLY original Q11 Ji scope is military §§20,21,22. 專日 != 八專.
 * Q5 original author resolves the older '專日 all-day Ji' dispute: 吉
 * elsewhere, only 忌行軍. Q10 WYG_010-66b still Ji with 德合/赦/願.
 */
export const NGUON_CHUYEN_PHAT_Q5_Q10 = {
  ma: 'Q5:專日/伐日',
  tenHan: ['專日', '伐日'],
  khongGopBatChuyen: '八專_KHAC_CHUYEN_NHAT',
  hanQ5: {
    tep: 'KR3g0051_005.txt',
    sha256: '93e4a01b085403bd50da4f1efdd107bab4e39a3b1e2247acb958e87dc51eb9c4',
    revision: KANRIPO_KR3G0051_REVISION,
    folio: 'WYG_005-51b..52b',
    phat: '伐日者庚午辛巳丙子戊寅己夘癸未癸丑甲申乙酉丁亥壬辰壬戌也',
    chuyen: '專日者甲寅乙夘丁巳丙午庚申辛酉癸亥壬子戊辰戊戌己丑己未',
    hieuDinh:
      '按淮南以專日為吉謂以專從事則有功而遁甲則以專日為凶今按專日所忌止在行軍其他固當從淮南並以吉日論',
  },
  banVietQ5: { tap: 1, quyen: 5, trangIn: [450, 451, 452], trangPdf: [457, 458, 459] },
  hanQ10: {
    tep: 'KR3g0051_010.txt',
    sha256: '48327766b9f9b1acaaac986e7f86a653d06a15e532d835dce9316ef40d8acdd5',
    revision: KANRIPO_KR3G0051_REVISION,
    folio: 'WYG_010-66b',
    gioiHanKy: '專日伐日忌安撫邊境選將訓兵出師',
    gapDucHopXaNguyen: '與德合赦願併猶忌',
  },
  banVietQ10: { tap: 1, quyen: 10, trangIn: 825, trangPdf: 832 },
  baMucQ11: ['Q11:SECTION_20', 'Q11:SECTION_21', 'Q11:SECTION_22'],
  khongDongNhatVoiBatChuyen: true,
  duocPhepXoaKyKhiGapDucHopXaNguyen: false,
  duocKetLuanNgay: false,
} as const;

/** Independent, source-table NOT hardcoded dates. Q5 says
 * both sets contain 12 exact day CAN/CHI pairs, order retained. */
const CAP_CHUYEN: readonly (readonly [ThienCan, DiaChi])[] = [
  [ThienCan.GIAP, DiaChi.DAN],
  [ThienCan.AT, DiaChi.MAO],
  [ThienCan.DINH, DiaChi.TI],
  [ThienCan.BINH, DiaChi.NGO],
  [ThienCan.CANH, DiaChi.THAN],
  [ThienCan.TAN, DiaChi.DAU],
  [ThienCan.QUY, DiaChi.HOI],
  [ThienCan.NHAM, DiaChi.TY],
  [ThienCan.MAU, DiaChi.THIN],
  [ThienCan.MAU, DiaChi.TUAT],
  [ThienCan.KY, DiaChi.SUU],
  [ThienCan.KY, DiaChi.MUI],
];
const CAP_PHAT: readonly (readonly [ThienCan, DiaChi])[] = [
  [ThienCan.CANH, DiaChi.NGO],
  [ThienCan.TAN, DiaChi.TI],
  [ThienCan.BINH, DiaChi.TY],
  [ThienCan.MAU, DiaChi.DAN],
  [ThienCan.KY, DiaChi.MAO],
  [ThienCan.QUY, DiaChi.MUI],
  [ThienCan.QUY, DiaChi.SUU],
  [ThienCan.GIAP, DiaChi.THAN],
  [ThienCan.AT, DiaChi.DAU],
  [ThienCan.DINH, DiaChi.HOI],
  [ThienCan.NHAM, DiaChi.THIN],
  [ThienCan.NHAM, DiaChi.TUAT],
];
export type LoaiChuyenPhatQ5 = '專日' | '伐日';
export interface ChungCuChuyenPhatQ5Q10 {
  ketQuaDieuKien: 'KHOP_DIEU_KIEN' | 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  loai: LoaiChuyenPhatQ5;
  capCanChiKhopNguon: readonly (readonly [ThienCan, DiaChi])[];
  thamChieu: readonly ThamChieuNguon[];
  phamViQ10: 'CHUYEN_PHAT_CHI_KY_BA_VIEC_QUAN_SU_GAP_DUC_HOP_XA_NGUYEN_VAN_KY';
  duocPhepXoaKyKhiGapDucHopXaNguyen: false;
  duocKetLuanNgay: false;
}

export function kiemTraNguonChuyenPhatQ5Q10(
  src: typeof NGUON_CHUYEN_PHAT_Q5_Q10 = NGUON_CHUYEN_PHAT_Q5_Q10,
): void {
  const q5 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 5),
    q10 = HAN_CORPUS_MANIFEST.find((x) => x.quyen === 10);
  const sourceChuyen: readonly (readonly [ThienCan, DiaChi])[] = [
    [ThienCan.GIAP, DiaChi.DAN],
    [ThienCan.AT, DiaChi.MAO],
    [ThienCan.DINH, DiaChi.TI],
    [ThienCan.BINH, DiaChi.NGO],
    [ThienCan.CANH, DiaChi.THAN],
    [ThienCan.TAN, DiaChi.DAU],
    [ThienCan.QUY, DiaChi.HOI],
    [ThienCan.NHAM, DiaChi.TY],
    [ThienCan.MAU, DiaChi.THIN],
    [ThienCan.MAU, DiaChi.TUAT],
    [ThienCan.KY, DiaChi.SUU],
    [ThienCan.KY, DiaChi.MUI],
  ];
  const sourcePhat: readonly (readonly [ThienCan, DiaChi])[] = [
    [ThienCan.CANH, DiaChi.NGO],
    [ThienCan.TAN, DiaChi.TI],
    [ThienCan.BINH, DiaChi.TY],
    [ThienCan.MAU, DiaChi.DAN],
    [ThienCan.KY, DiaChi.MAO],
    [ThienCan.QUY, DiaChi.MUI],
    [ThienCan.QUY, DiaChi.SUU],
    [ThienCan.GIAP, DiaChi.THAN],
    [ThienCan.AT, DiaChi.DAU],
    [ThienCan.DINH, DiaChi.HOI],
    [ThienCan.NHAM, DiaChi.THIN],
    [ThienCan.NHAM, DiaChi.TUAT],
  ];
  const match = (
    got: readonly (readonly [ThienCan, DiaChi])[],
    want: readonly (readonly [ThienCan, DiaChi])[],
  ) =>
    got.length === want.length &&
    got.every((x, i) => x[0] === want[i]?.[0] && x[1] === want[i]?.[1]);
  if (
    !q5 ||
    !q10 ||
    q5.tep !== src.hanQ5.tep ||
    q5.sha256 !== src.hanQ5.sha256 ||
    q5.revision !== src.hanQ5.revision ||
    q10.tep !== src.hanQ10.tep ||
    q10.sha256 !== src.hanQ10.sha256 ||
    q10.revision !== src.hanQ10.revision ||
    src.ma !== 'Q5:專日/伐日' ||
    src.tenHan.join(',') !== '專日,伐日' ||
    src.khongGopBatChuyen !== '八專_KHAC_CHUYEN_NHAT' ||
    src.hanQ5.folio !== 'WYG_005-51b..52b' ||
    src.hanQ5.phat !== '伐日者庚午辛巳丙子戊寅己夘癸未癸丑甲申乙酉丁亥壬辰壬戌也' ||
    src.hanQ5.chuyen !== '專日者甲寅乙夘丁巳丙午庚申辛酉癸亥壬子戊辰戊戌己丑己未' ||
    src.hanQ5.hieuDinh !==
      '按淮南以專日為吉謂以專從事則有功而遁甲則以專日為凶今按專日所忌止在行軍其他固當從淮南並以吉日論' ||
    src.banVietQ5.trangIn.join(',') !== '450,451,452' ||
    src.banVietQ5.trangPdf.join(',') !== '457,458,459' ||
    src.hanQ10.folio !== 'WYG_010-66b' ||
    src.hanQ10.gioiHanKy !== '專日伐日忌安撫邊境選將訓兵出師' ||
    src.hanQ10.gapDucHopXaNguyen !== '與德合赦願併猶忌' ||
    src.banVietQ10.trangIn !== 825 ||
    src.banVietQ10.trangPdf !== 832 ||
    src.baMucQ11.join(',') !== 'Q11:SECTION_20,Q11:SECTION_21,Q11:SECTION_22' ||
    src.khongDongNhatVoiBatChuyen !== true ||
    src.duocPhepXoaKyKhiGapDucHopXaNguyen !== false ||
    src.duocKetLuanNgay !== false ||
    !match(CAP_CHUYEN, sourceChuyen) ||
    !match(CAP_PHAT, sourcePhat) ||
    CAP_CHUYEN.some(([can, chi]) => CAP_PHAT.some(([c, d]) => c === can && d === chi))
  )
    throw new Error('Q5/Q10 專日/伐日: sai 24 CanChi, lẫn 八專 hay mở sai Kị quân sự');
}

export function doiChieuChuyenPhatNguonQ5Q10(
  loai: LoaiChuyenPhatQ5,
  canChiNgay: Readonly<CanChi> | undefined,
): Readonly<ChungCuChuyenPhatQ5Q10> {
  kiemTraNguonChuyenPhatQ5Q10();
  if (loai !== '專日' && loai !== '伐日') throw new Error('Q5 專/伐: tên thần sai nguyên bản');
  const pairs = loai === '專日' ? CAP_CHUYEN : CAP_PHAT;
  const thamChieu: readonly ThamChieuNguon[] = [
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 5,
      trang: 450,
      muc: 'Bảo–Nghĩa–Chế–Chuyên–Phạt nhật',
      tenGoc: loai,
      daXacMinh: true,
      ghiChu:
        'Việt I in450–452/PDF457–459: 12 ngày Chuyên/12 ngày Phạt; Thích ý Chuyên chỉ Kị xuất quân, ngoài quân sự sách xét cát.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 5,
      muc: '寶義制專伐日',
      tenGoc: loai,
      daXacMinh: true,
      ghiChu: 'WYG_005-51b..52b, 歴例 12+12 exact CanChi; 按專日所忌止在行軍其他...吉日論.',
    },
    {
      loaiNguon: LoaiNguon.BAN_VIET,
      tap: 1,
      quyen: 10,
      trang: 825,
      muc: 'Ngày Chuyên–Ngày Phạt',
      tenGoc: loai,
      daXacMinh: true,
      ghiChu: 'Việt I in825/PDF832: Kị đúng ba việc quân sự, gặp Đức Hợp/Xá/Nguyện vẫn Kị.',
    },
    {
      loaiNguon: LoaiNguon.HAN_BAN,
      quyen: 10,
      muc: '專日伐日',
      tenGoc: loai,
      daXacMinh: true,
      ghiChu: 'WYG_010-66b: 忌安撫邊境選將訓兵出師 與德合赦願併猶忌.',
    },
  ];
  const phamViQ10 = 'CHUYEN_PHAT_CHI_KY_BA_VIEC_QUAN_SU_GAP_DUC_HOP_XA_NGUYEN_VAN_KY' as const;
  if (!canChiNgay)
    return {
      ketQuaDieuKien: 'CHUA_DU_CHUNG_CU',
      loai,
      capCanChiKhopNguon: pairs,
      thamChieu,
      phamViQ10,
      duocPhepXoaKyKhiGapDucHopXaNguyen: false,
      duocKetLuanNgay: false,
    };
  const i = THIEN_CAN_THEO_THU_TU.indexOf(canChiNgay.can),
    j = DIA_CHI_THEO_THU_TU.indexOf(canChiNgay.chi);
  if (i < 0 || j < 0 || i % 2 !== j % 2)
    throw new Error('Q5 專/伐: Can Chi ngày không thuộc vòng 60 hợp lệ');
  return {
    ketQuaDieuKien: pairs.some(([can, chi]) => can === canChiNgay.can && chi === canChiNgay.chi)
      ? 'KHOP_DIEU_KIEN'
      : 'KHONG_KHOP_DIEU_KIEN',
    loai,
    capCanChiKhopNguon: pairs,
    thamChieu,
    phamViQ10,
    duocPhepXoaKyKhiGapDucHopXaNguyen: false,
    duocKetLuanNgay: false,
  };
}
