import { DiaChi, DIA_CHI_THEO_THU_TU } from '../calendar/domain/earthly-branch';
import { ThapNhiTruc } from '../calendar/domain/twelve-officer';
import { LoaiNguon } from '../sources/source-reference';
import { HAN_CORPUS_MANIFEST } from '../sources/han-source-manifest';
import { MaYeuTo } from './domain/factor-code';
import { DinhNghiaYeuToTheoChiThang } from './factor-definition';
import { DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4 } from './q4-shared-position-definitions';
import { layDacTaYeuToThangDaKhoaQ11 } from './q11-monthly-verified-registry';

/**
 * Hán Q4 WYG_004-1a LISTS 天狗 under 滿, then explicitly corrects that
 * the star is ONLY 申建戌日 (WYG_004-15a..16a).
 * Never promote every 滿 day to a Q11 ritual Ji. No second calendar engine.
 */
export const NGOAI_LE_THIEN_CAU_GOC_Q4 = {
  ma: MaYeuTo.THIEN_CAU,
  tenHan: '天狗',
  tenViet: 'Thiên Cẩu',
  quyen: 4 as const,
  trangViet: 311 as const,
  maNguon: 'Q4:THIEN_CAU:CHI_THAN_NGAY_TUAT' as const,
  folioBangTen: 'WYG_004-1a' as const,
  dongBangTen: '滿(福徳/)　(天巫/)　(天狗/)',
  folioGiaiThich: 'WYG_004-15a' as const,
  trichHanKhongMoRong: '天狗而謂不宜禱祀非謂凡為滿日皆天狗也',
  folioKetLuan: 'WYG_004-16a' as const,
  trichHanGioiHan: '按天狗為申建之戌止一位故不入圖',
  chiThang: DiaChi.THAN,
  chiNgay: DiaChi.TUAT,
  trucTuongUng: ThapNhiTruc.MAN,
  phamVi: 'NGUON_THANG_CHI_RIENG_KHONG_PHAI_MOI_NGAY_MAN' as const,
  duocPhepKetLuanNgay: false as const,
} as const;

/** Fail closed if the deployed static factor rows contradict the actual Q4 correction. */
export function kiemTraNgoaiLeThienCauTheoQ4(
  definitions: readonly DinhNghiaYeuToTheoChiThang[] = DINH_NGHIA_YEU_TO_QUAN_HE_THANG_QUYEN_4,
): readonly string[] {
  const errors: string[] = [];
  const witness = NGOAI_LE_THIEN_CAU_GOC_Q4;
  const manifest = HAN_CORPUS_MANIFEST.find((row) => row.quyen === witness.quyen);
  if (
    manifest?.tep !== 'KR3g0051_004.txt' ||
    manifest?.sha256 !== 'e6a130bd92c80a328af5872067d906e0734d47a6bce5ff62586d7796bca486ae'
  )
    errors.push('Sai nguồn Hán Q4 phiên bản 天狗');
  const spec = layDacTaYeuToThangDaKhoaQ11(MaYeuTo.THIEN_CAU);
  if (spec?.quyen !== 4 || spec?.tenHan !== witness.tenHan || spec.ma !== witness.ma) {
    errors.push('Thiên Cẩu sai cổng admission Q11 nguồn Q4');
  }
  const originals = definitions.filter((row) => row.ma === witness.ma);
  if (originals.length !== 1) {
    errors.push('Thiên Cẩu phải có đúng một định nghĩa theo tháng và Chi ngày');
    return errors;
  }
  const original = originals[0]!;
  if (
    Object.keys(original.chiNgayTheoChiThang).length !== 12 ||
    DIA_CHI_THEO_THU_TU.some((month) => {
      const values = original.chiNgayTheoChiThang[month];
      if (!Array.isArray(values)) return true;
      return month === witness.chiThang
        ? values.length !== 1 || values[0] !== witness.chiNgay
        : values.length !== 0;
    })
  )
    errors.push('Thiên Cẩu phải là duy nhất 申建戌日, không phải mọi 滿日');
  if (
    original.nguon.length !== 2 ||
    original.nguon[0]?.loaiNguon !== LoaiNguon.BAN_VIET ||
    original.nguon[0]?.tap !== 1 ||
    original.nguon[0]?.quyen !== 4 ||
    original.nguon[0]?.trang !== witness.trangViet ||
    original.nguon[0]?.tenGoc !== witness.tenHan ||
    original.nguon[0]?.daXacMinh !== true ||
    original.nguon[1]?.loaiNguon !== LoaiNguon.HAN_BAN ||
    original.nguon[1]?.quyen !== 4 ||
    original.nguon[1]?.tenGoc !== witness.tenHan ||
    original.nguon[1]?.daXacMinh !== true
  )
    errors.push('Thiên Cẩu sai source ref song bản Q4');
  return errors;
}
