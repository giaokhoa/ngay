import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { NgayDanSu, phanTichNgayDanSu } from '../calendar/civil-date';
import { ThienCan } from '../calendar/domain/heavenly-stem';
import { DiaChi } from '../calendar/domain/earthly-branch';

/**
 * Strict ORIGINAL Q5 無禄 list (ten preliminary candidates), with Q9
 * WYG_009-33a corroboration and Q10 WYG_010-67a..68b explicit
 * 填實 / 二徳 / 歲月 exceptions.
 *
 * Việt Tập I printed Q5 p455–456, PDF p462–463 opened directly.
 * Hán Q5 KR3g0051_005 WYG_005-54b..55b, Q9 KR3g0051_009 WYG_009-33a.
 *
 * The list establishes a NECESSARY original-day membership ONLY:
 *  - Day NOT in these ten CanChi => source Vô Lộc CANNOT apply.
 *  - Day IN the ten CanChi => UNKNOWN pending complete year/month/virtue
 *    exceptions, including Q10 癸亥 special-case; NEVER TRUE here.
 *
 * Q11 §2 `禄空上朔等日` and Q10's post-balancing MUST remain UNKNOWN.
 * No named-day conclusions, medical/schedule instructions or new
 * per-activity evaluator.
 */
const SOURCE_CAN_CHI_10_Q5 = Object.freeze([
  Object.freeze({ can: ThienCan.GIAP, chi: DiaChi.THIN }), // 甲辰
  Object.freeze({ can: ThienCan.AT, chi: DiaChi.TI }), // 乙巳
  Object.freeze({ can: ThienCan.BINH, chi: DiaChi.THAN }), // 丙申
  Object.freeze({ can: ThienCan.DINH, chi: DiaChi.HOI }), // 丁亥
  Object.freeze({ can: ThienCan.MAU, chi: DiaChi.TUAT }), // 戊戌
  Object.freeze({ can: ThienCan.KY, chi: DiaChi.SUU }), // 己丑
  Object.freeze({ can: ThienCan.CANH, chi: DiaChi.THIN }), // 庚辰
  Object.freeze({ can: ThienCan.TAN, chi: DiaChi.TI }), // 辛巳
  Object.freeze({ can: ThienCan.NHAM, chi: DiaChi.THAN }), // 壬申
  Object.freeze({ can: ThienCan.QUY, chi: DiaChi.HOI }), // 癸亥
] as const);

export interface ChungCuUngVienVoLocQ5Q9AmTinh {
  ngayDanSu: NgayDanSu;
  muiGio: string;
  maNguon: 'Q5_Q9_VO_LOC_10_CAN_CHI_CAN_THIET';
  chuHanQ5: '無禄';
  chuHanQ11PhuChu: '禄空';
  banViet: 'T1_Q5_455_456';
  banHanQ5: 'WYG_005-54b..55b';
  bangHanQ9: 'WYG_009-33a';
  banHanQ10: 'WYG_010-67a..68b';
  canChiNgay: Readonly<CanChi>;
  phamVi: 'CHI_PHU_DINH_NGOAI_10_UNG_VIEN_KHONG_CO_DANH_SACH_NGAY_HUNG';
  ketQuaDieuKien: 'KHONG_KHOP_DIEU_KIEN' | 'CHUA_DU_CHUNG_CU';
  /** Q10 exceptions remain intentionally uncomputed by this source operand. */
  ngoaiLeDienThucTheoNamThang: 'CHUA_DU_CHUNG_CU';
  /** Q11 §2 open-ended 等日 and Q10 balancing still fully unresolved. */
  phuChuGocQ11Muc02: 'CHUA_DU_CHUNG_CU';
  duocPhepPhoChu: false;
  duocKetLuanNgay: false;
}

export function layMuoNgayUngVienVoLocGocQ5Q9(): readonly Readonly<CanChi>[] {
  return Object.freeze(SOURCE_CAN_CHI_10_Q5.map((x) => Object.freeze({ ...x })));
}

export function phuDinhVoLocNgoaiMuoUngVienQ5Q9(
  ngayDanSu: NgayDanSu,
  muiGio: string,
  canChiNgay: Readonly<CanChi>,
): Readonly<ChungCuUngVienVoLocQ5Q9AmTinh> {
  const { nam } = phanTichNgayDanSu(ngayDanSu);
  if (!muiGio.trim()) throw new RangeError('Q5 無禄 thiếu múi giờ chứng cứ ngày');
  const candidate = SOURCE_CAN_CHI_10_Q5.some(
    (x) => x.can === canChiNgay.can && x.chi === canChiNgay.chi,
  );
  return {
    ngayDanSu,
    muiGio,
    maNguon: 'Q5_Q9_VO_LOC_10_CAN_CHI_CAN_THIET',
    chuHanQ5: '無禄',
    chuHanQ11PhuChu: '禄空',
    banViet: 'T1_Q5_455_456',
    banHanQ5: 'WYG_005-54b..55b',
    bangHanQ9: 'WYG_009-33a',
    banHanQ10: 'WYG_010-67a..68b',
    canChiNgay: { ...canChiNgay },
    phamVi: 'CHI_PHU_DINH_NGOAI_10_UNG_VIEN_KHONG_CO_DANH_SACH_NGAY_HUNG',
    ketQuaDieuKien:
      nam >= 1900 && nam <= 2100 && !candidate ? 'KHONG_KHOP_DIEU_KIEN' : 'CHUA_DU_CHUNG_CU',
    ngoaiLeDienThucTheoNamThang: 'CHUA_DU_CHUNG_CU',
    phuChuGocQ11Muc02: 'CHUA_DU_CHUNG_CU',
    duocPhepPhoChu: false,
    duocKetLuanNgay: false,
  };
}
