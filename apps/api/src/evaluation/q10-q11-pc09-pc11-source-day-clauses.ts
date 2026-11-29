import { CanChi } from '../calendar/domain/sexagenary-cycle';
import { DIA_CHI_THEO_THU_TU, DiaChi } from '../calendar/domain/earthly-branch';
import { THIEN_CAN_THEO_THU_TU, ThienCan } from '../calendar/domain/heavenly-stem';
import { DIEU_LE_PHO_CHU_Q10 } from '../sources/hiep-ky-q10-pho-chu';
import { layNguyenVanHanMucQ11 } from '../sources/hiep-ky-q11-han-clause-ledger';
import { DANH_MUC_73_DUNG_SU_Q11 } from '../sources/hiep-ky-q11-73-sections';
import { docBieuThucDieuKienNguon, KetQuaDieuKienNguon } from './source-condition';

/**
 * Q10's own CONDITIONAL NO-YI cross-use clauses, not a full-day Yi/Ji
 * annotation. Source identities and individual subactivities are distinct:
 *
 * PC09 凡巳日忌出行不註宜出師遣使
 *   出行 is in original Q11 §19 行幸遣使(出行同/).
 *   The two target annotations are Q11 §22 出師 and §19 遣使.
 * PC10 凡酉日忌宴㑹亦不註宜慶賜賞賀
 *   宴㑹 is the original Q11 §16 宴會(㑹親友同/) source scope,
 *   while 慶賜賞賀 is exactly target Q11 §15; no Yi is suppressed here.
 * PC11 凡丁日忌剃頭亦不註宜整容
 *   Both 剃頭 and 整容 are distinct SUBACTIVITIES in Q11 §34 整容剃頭.
 *
 * Only the canonical Can/Chi day predicate is proven, not that an original
 * Yi was present or that Q10 balancing had authorized its omission.
 */
export interface QuanHeNgayKhongChuNenQ10Q11 {
  maKhoanQ10: 'Q10:PHO_CHU_09' | 'Q10:PHO_CHU_10' | 'Q10:PHO_CHU_11';
  maMucKyNguonQ11: 'Q11:SECTION_19' | 'Q11:SECTION_16' | 'Q11:SECTION_34';
  maMucDichQ11: 'Q11:SECTION_19' | 'Q11:SECTION_22' | 'Q11:SECTION_15' | 'Q11:SECTION_34';
  viecConKyHan: '出行' | '宴㑹' | '剃頭';
  viecConDichKhongChuNenHan: '出師' | '遣使' | '慶賜賞賀' | '整容';
  /** Exact Hán Q10 operation (without initial 凡), including the target Yi. */
  chuThaoTacQ10Han: string;
  viTriThaoTacTrongKhoanQ10: number;
  /** Original §19/§34 Hán Ji lexical day token, NOT complete Q11 Ji scope. */
  chuDieuKienKyQ11Han: '巳日' | '酉日' | '丁日';
  viTriTrongDoanKyQ11: number;
  /** Exact source AST, no manual/local selector. */
  dieuKien:
    { loai: 'CHI_NGAY'; chi: DiaChi.TI | DiaChi.DAU } | { loai: 'CAN_NGAY'; can: ThienCan.DINH };
  ketQuaDieuKienNgayNguon: KetQuaDieuKienNguon;
  trangHanQ10: '74a' | '74b';
  trangHanQ11: '11a' | '10b' | '15b';
  trangVietQ10: 835;
  /** Historic API scope constant retained for clients; the common source
   *  reader now also covers PC10, WITHOUT granting annotation permission. */
  phamVi: 'PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU';
  duocPhepBoChuNen: false;
  duocKetLuanNgay: false;
}

type NguyenCau = Omit<
  QuanHeNgayKhongChuNenQ10Q11,
  | 'viTriThaoTacTrongKhoanQ10'
  | 'viTriTrongDoanKyQ11'
  | 'ketQuaDieuKienNgayNguon'
  | 'phamVi'
  | 'duocPhepBoChuNen'
  | 'duocKetLuanNgay'
>;

const NGUYEN_VAN_Q10_PC09 = '凡巳日忌出行不註宜出師遣使';
const NGUYEN_VAN_Q10_PC10 = '凡酉日忌宴㑹亦不註宜慶賜賞賀';
const NGUYEN_VAN_Q10_PC11 = '凡丁日忌剃頭亦不註宜整容';

const BA_GHEP_NGUON: readonly NguyenCau[] = Object.freeze([
  {
    maKhoanQ10: 'Q10:PHO_CHU_09',
    maMucKyNguonQ11: 'Q11:SECTION_19',
    maMucDichQ11: 'Q11:SECTION_22',
    viecConKyHan: '出行',
    viecConDichKhongChuNenHan: '出師',
    chuThaoTacQ10Han: '巳日忌出行不註宜出師遣使',
    chuDieuKienKyQ11Han: '巳日',
    dieuKien: { loai: 'CHI_NGAY', chi: DiaChi.TI },
    trangHanQ10: '74a',
    trangHanQ11: '11a',
    trangVietQ10: 835,
  },
  {
    maKhoanQ10: 'Q10:PHO_CHU_09',
    maMucKyNguonQ11: 'Q11:SECTION_19',
    maMucDichQ11: 'Q11:SECTION_19',
    viecConKyHan: '出行',
    viecConDichKhongChuNenHan: '遣使',
    chuThaoTacQ10Han: '巳日忌出行不註宜出師遣使',
    chuDieuKienKyQ11Han: '巳日',
    dieuKien: { loai: 'CHI_NGAY', chi: DiaChi.TI },
    trangHanQ10: '74a',
    trangHanQ11: '11a',
    trangVietQ10: 835,
  },
  {
    maKhoanQ10: 'Q10:PHO_CHU_10',
    maMucKyNguonQ11: 'Q11:SECTION_16',
    maMucDichQ11: 'Q11:SECTION_15',
    viecConKyHan: '宴㑹',
    viecConDichKhongChuNenHan: '慶賜賞賀',
    chuThaoTacQ10Han: '酉日忌宴㑹亦不註宜慶賜賞賀',
    chuDieuKienKyQ11Han: '酉日',
    dieuKien: { loai: 'CHI_NGAY', chi: DiaChi.DAU },
    trangHanQ10: '74b',
    trangHanQ11: '10b',
    trangVietQ10: 835,
  },
  {
    maKhoanQ10: 'Q10:PHO_CHU_11',
    maMucKyNguonQ11: 'Q11:SECTION_34',
    maMucDichQ11: 'Q11:SECTION_34',
    viecConKyHan: '剃頭',
    viecConDichKhongChuNenHan: '整容',
    chuThaoTacQ10Han: '丁日忌剃頭亦不註宜整容',
    chuDieuKienKyQ11Han: '丁日',
    dieuKien: { loai: 'CAN_NGAY', can: ThienCan.DINH },
    trangHanQ10: '74b',
    trangHanQ11: '15b',
    trangVietQ10: 835,
  },
]);

/** Book source registry is immutable and checked before any day output. */
function khoaNguyenCauPhoChuNguon(source: Readonly<NguyenCau>): {
  viTriQ10: number;
  viTriQ11: number;
} {
  const Q10 = DIEU_LE_PHO_CHU_Q10.find((x) => x.ma === source.maKhoanQ10);
  const Q11 = layNguyenVanHanMucQ11(source.maMucKyNguonQ11);
  const origin = DANH_MUC_73_DUNG_SU_Q11.find((x) => x.maMucNguon === source.maMucKyNguonQ11);
  const destination = DANH_MUC_73_DUNG_SU_Q11.find((x) => x.maMucNguon === source.maMucDichQ11);
  const expectedOriginal =
    source.maKhoanQ10 === 'Q10:PHO_CHU_09'
      ? NGUYEN_VAN_Q10_PC09
      : source.maKhoanQ10 === 'Q10:PHO_CHU_10'
        ? NGUYEN_VAN_Q10_PC10
        : NGUYEN_VAN_Q10_PC11;
  const viTriQ10 = Q10?.nguyenVanHan.indexOf(source.chuThaoTacQ10Han) ?? -1;
  const viTriQ11 = Q11?.kyHan.lastIndexOf(source.chuDieuKienKyQ11Han) ?? -1;
  if (
    !Q10 ||
    Q10.nguyenVanHan !== expectedOriginal ||
    Q10.trangHan.join(',') !== source.trangHanQ10 ||
    Q10.trangViet !== 835 ||
    Q10.banDichViet === 'BI_LUOC_KHOAN' ||
    viTriQ10 !== 1 ||
    !Q11 ||
    !origin ||
    !destination ||
    origin.tenHan !== Q11.tieuDeHan.replace(/\(.+$/u, '') ||
    origin.trangHanMoDau !== source.trangHanQ11 ||
    Q11.trangHanMoDau !== source.trangHanQ11 ||
    viTriQ11 < 0 ||
    (source.maKhoanQ10 === 'Q10:PHO_CHU_09' &&
      (origin.tieuDeHan !== '行幸遣使(出行同/)' ||
        source.viecConKyHan !== '出行' ||
        !['出師', '遣使'].includes(source.viecConDichKhongChuNenHan) ||
        destination.tenHan !==
          (source.viecConDichKhongChuNenHan === '出師' ? '出師' : '行幸遣使') ||
        !Q11.kyHan.endsWith('巳日'))) ||
    (source.maKhoanQ10 === 'Q10:PHO_CHU_10' &&
      (origin.tieuDeHan !== '宴會(㑹親友同/)' ||
        destination.tieuDeHan !== '慶賜賞賀' ||
        Q11.kyHan !== '忌月破平日收日閉日劫煞災煞月煞月刑月害月厭四廢五離酉日' ||
        source.viecConKyHan !== '宴㑹' ||
        source.viecConDichKhongChuNenHan !== '慶賜賞賀' ||
        viTriQ11 !== Q11.kyHan.length - '酉日'.length)) ||
    (source.maKhoanQ10 === 'Q10:PHO_CHU_11' &&
      (origin.tieuDeHan !== '整容剃頭' ||
        destination.tieuDeHan !== '整容剃頭' ||
        source.viecConKyHan !== '剃頭' ||
        source.viecConDichKhongChuNenHan !== '整容' ||
        !Q11.kyHan.includes('丁日每月十二日十五日')))
  ) {
    throw new Error('Q10 PC09/10/11 không đủ Hán Q10/Q11 và phạm vi gốc song sách');
  }
  return { viTriQ10, viTriQ11 };
}

/**
 * Original CanChi day source evidence only, not original Q11 raw Yi/Ji,
 * annotation, or an eligibility / date-selection verdict.
 *
 * An UNKNOWN day is not converted to false. An invalid sexagenary pairing
 * cannot be used to forge a cross-use suppression date.
 */
export function doiChieuPC09PC11TheoNgayNguonQ10Q11(
  context: Readonly<{ canChiNgay?: Readonly<CanChi> }>,
): readonly QuanHeNgayKhongChuNenQ10Q11[] {
  if (context.canChiNgay) {
    const stem = THIEN_CAN_THEO_THU_TU.indexOf(context.canChiNgay.can);
    const branch = DIA_CHI_THEO_THU_TU.indexOf(context.canChiNgay.chi);
    if (stem < 0 || branch < 0 || stem % 2 !== branch % 2)
      throw new Error('PC09/10/11 cần Can Chi ngày hợp lệ trong lục thập hoa giáp');
  }
  return BA_GHEP_NGUON.map((source) => {
    const { viTriQ10, viTriQ11 } = khoaNguyenCauPhoChuNguon(source);
    return {
      ...source,
      viTriThaoTacTrongKhoanQ10: viTriQ10,
      viTriTrongDoanKyQ11: viTriQ11,
      ketQuaDieuKienNgayNguon: docBieuThucDieuKienNguon(source.dieuKien, context),
      phamVi: 'PC09_PC11_CHI_DOI_CHIEU_NGAY_VA_PHAM_VI_CHUA_PHO_CHU' as const,
      duocPhepBoChuNen: false as const,
      duocKetLuanNgay: false as const,
    };
  });
}
